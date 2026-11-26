const test = require('node:test');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { WebSocket } = require('ws');
const { createService } = require('./app');

async function request(baseUrl, method, route, { token, body } = {}) {
  const isForm = body instanceof FormData;
  const response = await fetch(`${baseUrl}/api/v1${route}`, {
    method,
    headers: {
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(body !== undefined && !isForm ? { 'Content-Type': 'application/json' } : {}),
    },
    body: body === undefined ? undefined : isForm ? body : JSON.stringify(body),
  });
  const text = await response.text();
  let payload;
  try {
    payload = JSON.parse(text);
  } catch {
    assert.fail(`${method} ${route} 返回了非 JSON 响应 (${response.status}): ${text.slice(0, 200)}`);
  }
  assert.equal(response.status, 200, `${method} ${route}: ${text}`);
  assert.equal(payload.code, 0, `${method} ${route}: ${text}`);
  return payload.data;
}

async function expectStatus(baseUrl, status, method, route, { token, body } = {}) {
  const response = await fetch(`${baseUrl}/api/v1${route}`, {
    method,
    headers: {
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(body !== undefined ? { 'Content-Type': 'application/json' } : {}),
    },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const text = await response.text();
  let payload;
  try {
    payload = JSON.parse(text);
  } catch {
    assert.fail(`${method} ${route} 返回了非 JSON 响应 (${response.status}): ${text.slice(0, 200)}`);
  }
  assert.equal(response.status, status, `${method} ${route}: ${text}`);
  assert.notEqual(payload.code, 0, `${method} ${route}: ${text}`);
  return payload;
}

function connectWs(baseUrl, token) {
  const wsUrl = `${baseUrl.replace(/^http/, 'ws')}/api/v1/ws?device_type=web&token=${encodeURIComponent(token)}`;
  const socket = new WebSocket(wsUrl);
  const client = { socket, waiters: new Set() };
  socket.on('message', (raw) => {
    const event = JSON.parse(raw.toString());
    for (const waiter of [...client.waiters]) {
      if (waiter.type !== event.type || !waiter.predicate(event)) continue;
      client.waiters.delete(waiter);
      clearTimeout(waiter.timer);
      waiter.resolve(event);
    }
  });
  client.opened = new Promise((resolve, reject) => {
    socket.once('open', resolve);
    socket.once('error', reject);
  });
  client.waitFor = (type, predicate = () => true, timeout = 3000) => new Promise((resolve, reject) => {
    const waiter = { type, predicate, resolve };
    waiter.timer = setTimeout(() => {
      client.waiters.delete(waiter);
      reject(new Error(`等待 WebSocket ${type} 超时`));
    }, timeout);
    client.waiters.add(waiter);
  });
  return client;
}

test('双账号核心流程：认证、好友、单聊/群聊、同步、已读、上传和 WebSocket', async (t) => {
  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'xcp-im-server-test-'));
  const service = createService({
    dataDir: tempDir,
    jwtSecret: crypto.randomBytes(32).toString('hex'),
    logger: false,
  });
  const sockets = [];
  t.after(async () => {
    for (const socket of sockets) socket.close();
    await service.close();
    fs.rmSync(tempDir, { recursive: true, force: true });
  });

  await new Promise((resolve, reject) => {
    service.server.once('error', reject);
    service.server.listen(0, '127.0.0.1', resolve);
  });
  const baseUrl = `http://127.0.0.1:${service.server.address().port}`;
  const call = (method, route, options) => request(baseUrl, method, route, options);

  assert.deepEqual(await call('GET', '/ping'), { status: 'pong' });
  assert.equal((await call('GET', '/app/settings')).require_phone_bind, false);
  assert.equal((await call('GET', '/system/settings')).require_phone_bind, false);
  assert.equal(await call('GET', '/call/pending'), null);

  const suffix = crypto.randomBytes(4).toString('hex');
  const credentials = [
    { username: `alice_${suffix}`, password: 'password-a', nickname: 'Alice' },
    { username: `bob_${suffix}`, password: 'password-b', nickname: 'Bob' },
  ];
  const registered = [];
  for (const item of credentials) {
    const data = await call('POST', '/auth/register', { body: { ...item, device_type: 'web', device_id: `test-${item.username}` } });
    assert.ok(data.token);
    assert.ok(data.user.uuid);
    assert.equal(data.user.username, item.username);
    assert.equal(Object.hasOwn(data.user, 'password_hash'), false);
    registered.push(data);
  }
  const [aliceRegistration, bobRegistration] = registered;
  const stored = service.db.prepare('SELECT password_hash FROM users WHERE uuid = ?').get(aliceRegistration.user.uuid);
  assert.notEqual(stored.password_hash, credentials[0].password);
  assert.match(stored.password_hash, /^\$2[aby]\$/);

  const aliceLogin = await call('POST', '/auth/login', { body: credentials[0] });
  const bobLogin = await call('POST', '/auth/login', { body: credentials[1] });
  const aliceToken = aliceLogin.token;
  const bobToken = bobLogin.token;
  const aliceId = aliceLogin.user.uuid;
  const bobId = bobLogin.user.uuid;
  assert.equal(aliceId, aliceRegistration.user.uuid);
  assert.equal(bobId, bobRegistration.user.uuid);

  const refreshed = await call('POST', '/auth/refresh', { token: aliceToken, body: {} });
  assert.ok(refreshed.token);
  assert.equal((await call('GET', '/user/me', { token: refreshed.token })).uuid, aliceId);
  const updatedProfile = await call('PUT', '/user/me', {
    token: aliceToken,
    body: { nickname: 'Alice Test', signature: '本地测试', notification_enabled: false },
  });
  assert.equal(updatedProfile.nickname, 'Alice Test');
  assert.equal(updatedProfile.bio, '本地测试');
  assert.equal(updatedProfile.notification_enabled, false);
  assert.equal((await call('GET', '/user/me', { token: aliceToken })).signature, '本地测试');

  const search = await call('GET', `/user/search-all?keyword=${encodeURIComponent(credentials[1].username)}&type=user`, { token: aliceToken });
  assert.ok(search.list.some((user) => user.uuid === bobId));
  assert.equal((await call('GET', `/user/${bobId}`, { token: aliceToken })).uuid, bobId);
  assert.equal(await call('GET', '/call/pending', { token: aliceToken }), null);

  const aliceWs = connectWs(baseUrl, aliceToken);
  const bobWs = connectWs(baseUrl, bobToken);
  sockets.push(aliceWs.socket, bobWs.socket);
  await Promise.all([aliceWs.opened, bobWs.opened]);

  const added = await call('POST', '/contact/add', {
    token: aliceToken,
    body: { user_id: bobId, remark: 'Bob 同事' },
  });
  assert.equal(added.request.status, 'pending');
  const incoming = await call('GET', '/contact/requests?direction=incoming', { token: bobToken });
  const requestItem = incoming.list.find((item) => item.id === added.request.id);
  assert.ok(requestItem);
  assert.equal(requestItem.user_id, aliceId);
  const accepted = await call('POST', `/contact/requests/${added.request.id}/accept`, { token: bobToken, body: {} });
  assert.equal(accepted.accepted, true);
  const aliceContacts = await call('GET', '/contact/list?page=1&page_size=50', { token: aliceToken });
  assert.ok(aliceContacts.list.some((contact) => contact.uuid === bobId && contact.remark === 'Bob 同事'));
  const bobContacts = await call('GET', '/contact/list', { token: bobToken });
  assert.ok(bobContacts.list.some((contact) => contact.uuid === aliceId));
  const remarked = await call('PUT', `/contact/${bobId}/remark`, { token: aliceToken, body: { remark: 'Bob 新备注' } });
  assert.equal(remarked.remark, 'Bob 新备注');

  const chat = await call('POST', '/chat/create', {
    token: aliceToken,
    body: { type: 1, member_ids: [bobId], is_public: false },
  });
  assert.equal(chat.type, 1);
  assert.equal(chat.target_uuid, bobId);
  const duplicateChat = await call('POST', '/chat/create', {
    token: bobToken,
    body: { type: 1, member_ids: [aliceId] },
  });
  assert.equal(duplicateChat.chat_id, chat.chat_id);
  assert.ok((await call('GET', '/chat/list', { token: bobToken })).list.some((item) => item.chat_id === chat.chat_id));
  assert.equal((await call('GET', `/chat/${chat.chat_id}`, { token: aliceToken })).target_uuid, bobId);
  assert.equal((await call('GET', `/chat/${chat.chat_id}/members`, { token: aliceToken })).list.length, 2);

  await call('PUT', '/user/e2ee/key-backup', { token: aliceToken, body: { backup: 'encrypted-test-backup' } });
  assert.equal((await call('GET', '/user/e2ee/key-backup', { token: aliceToken })).backup, 'encrypted-test-backup');
  const deviceKey = await call('PUT', '/user/e2ee/device-key', {
    token: aliceToken,
    body: { public_key: '{"kty":"RSA"}', algo: 'rsa-jwk-oaep-2048' },
  });
  assert.ok(deviceKey.device_id);
  const deviceKeys = await call('GET', `/message/e2ee/device-keys?chat_id=${chat.chat_id}`, { token: bobToken });
  assert.deepEqual(deviceKeys.members.sort(), [aliceId, bobId].sort());
  assert.ok(deviceKeys.devices.some((device) => device.user_id === aliceId && device.public_key.includes('RSA')));

  for (const [client, token] of [[aliceWs, aliceToken], [bobWs, bobToken]]) {
    const subscribed = client.waitFor('subscribed', (event) => event.data.chat_ids.includes(chat.chat_id));
    client.socket.send(JSON.stringify({ type: 'subscribe', seq: 1, data: { chat_ids: [chat.chat_id] } }));
    await subscribed;
  }

  const outgoing = { chat_id: chat.chat_id, type: 1, msg_id: crypto.randomUUID(), content: { text: '你好，实时消息' } };
  const aliceReceived = aliceWs.waitFor('new_message', (event) => event.data.message?.msg_id === outgoing.msg_id);
  const bobReceived = bobWs.waitFor('new_message', (event) => event.data.message?.msg_id === outgoing.msg_id);
  const sent = await call('POST', '/message/send', { token: aliceToken, body: outgoing });
  assert.equal(sent.seq, 1);
  assert.equal(sent.msg_id, outgoing.msg_id);
  assert.equal(sent.sender_uuid, aliceId);
  assert.deepEqual(sent.content, { text: '你好，实时消息' });
  const [aliceEvent, bobEvent] = await Promise.all([aliceReceived, bobReceived]);
  assert.equal(aliceEvent.data.message.content.text, outgoing.content.text);
  assert.equal(bobEvent.data.message.content.text, outgoing.content.text);
  assert.equal(bobEvent.data.message.sender_uuid, aliceId);
  assert.equal(bobEvent.data.message.seq, 1);

  const history = await call('GET', `/message/list?chat_id=${chat.chat_id}&limit=50`, { token: bobToken });
  assert.equal(history.list.length, 1);
  assert.equal(history.list[0].content.text, outgoing.content.text);
  assert.equal(history.list[0].seq, 1);
  const sync = await call('POST', '/message/sync', { token: bobToken, body: { chat_id: chat.chat_id, last_seq: 0 } });
  assert.equal(sync.messages.length, 1);
  assert.equal(sync.last_seq, 1);
  const emptySync = await call('POST', '/message/sync', { token: bobToken, body: { chat_id: chat.chat_id, last_seq: 1 } });
  assert.equal(emptySync.messages.length, 0);
  assert.equal(emptySync.last_seq, 1);

  const duplicateSend = await call('POST', '/message/send', { token: aliceToken, body: outgoing });
  assert.equal(duplicateSend.seq, 1);
  assert.equal((await call('GET', `/message/list?chat_id=${chat.chat_id}`, { token: bobToken })).list.length, 1);

  const pinned = await call('POST', `/chat/${chat.chat_id}/pin-message`, {
    token: aliceToken,
    body: { message_id: outgoing.msg_id },
  });
  assert.equal(pinned.message_id, outgoing.msg_id);
  assert.equal((await call('GET', `/chat/${chat.chat_id}/pin-message`, { token: bobToken })).message_id, outgoing.msg_id);
  await call('DELETE', `/chat/${chat.chat_id}/pin-message`, { token: aliceToken });
  assert.equal(await call('GET', `/chat/${chat.chat_id}/pin-message`, { token: bobToken }), null);

  const receipt = aliceWs.waitFor('read_receipt', (event) => event.data.chat_id === chat.chat_id && event.data.msg_seq === 1);
  const read = await call('POST', '/message/read', { token: bobToken, body: { chat_id: chat.chat_id, msg_seq: 1 } });
  assert.equal(read.last_read_seq, 1);
  await receipt;
  assert.equal((await call('GET', `/chat/${chat.chat_id}`, { token: aliceToken })).peer_last_read_seq, 1);

  const group = await call('POST', '/chat/create', {
    token: aliceToken,
    body: { type: 2, name: '测试群', description: '双人群聊', member_ids: [bobId] },
  });
  assert.equal(group.type, 2);
  assert.equal(group.member_count, 2);
  assert.equal(group.my_role, 3);
  assert.equal((await call('GET', `/chat/${group.chat_id}/members`, { token: bobToken })).list.length, 2);
  const groupFirst = await call('POST', '/message/send', {
    token: bobToken,
    body: { chat_id: group.chat_id, type: 1, content: { text: '群消息 1' } },
  });
  const groupSecond = await call('POST', '/message/send', {
    token: aliceToken,
    body: { chat_id: group.chat_id, type: 1, content: { text: '群消息 2' } },
  });
  assert.equal(groupFirst.seq, 1);
  assert.equal(groupSecond.seq, 2);
  const groupSync = await call('POST', '/message/sync', { token: aliceToken, body: { chat_id: group.chat_id, last_seq: 0 } });
  assert.deepEqual(groupSync.messages.map((message) => message.seq), [1, 2]);

  const revoked = await call('POST', '/message/revoke', {
    token: aliceToken,
    body: { chat_id: chat.chat_id, msg_id: outgoing.msg_id },
  });
  assert.equal(revoked.is_revoked, true);
  assert.equal(revoked.revoked_by, aliceId);

  const form = new FormData();
  const png = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=', 'base64');
  form.append('file', new Blob([png], { type: 'image/png' }), '../../avatar.png');
  const uploaded = await call('POST', '/upload/avatar', { token: aliceToken, body: form });
  assert.match(uploaded.url, /^\/uploads\/avatar\/[0-9a-f-]+\.png$/);
  assert.equal(uploaded.size, png.length);
  const staticResponse = await fetch(`${baseUrl}${uploaded.url}`);
  assert.equal(staticResponse.status, 200);
  assert.equal(staticResponse.headers.get('Cross-Origin-Resource-Policy'), 'cross-origin');
  assert.deepEqual(Buffer.from(await staticResponse.arrayBuffer()), png);
  assert.equal((await call('PUT', '/user/me', { token: aliceToken, body: { faceURL: uploaded.url } })).avatar, uploaded.url);

  const deleted = await call('DELETE', `/contact/${bobId}`, { token: aliceToken });
  assert.equal(deleted.deleted, true);
  assert.equal((await call('GET', '/contact/list', { token: aliceToken })).list.length, 0);
});

test('三账号扩展流程：群管理、消息操作、外围设置与动态权限', async (t) => {
  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'xcp-im-extended-test-'));
  const service = createService({
    dataDir: tempDir,
    jwtSecret: crypto.randomBytes(32).toString('hex'),
    logger: false,
  });
  t.after(async () => {
    await service.close();
    fs.rmSync(tempDir, { recursive: true, force: true });
  });
  await new Promise((resolve, reject) => {
    service.server.once('error', reject);
    service.server.listen(0, '127.0.0.1', resolve);
  });
  const baseUrl = `http://127.0.0.1:${service.server.address().port}`;
  const call = (method, route, options) => request(baseUrl, method, route, options);
  const deny = (status, method, route, options) => expectStatus(baseUrl, status, method, route, options);
  const suffix = crypto.randomBytes(4).toString('hex');
  const accounts = {};
  for (const name of ['alice', 'bob', 'charlie']) {
    const registration = await call('POST', '/auth/register', {
      body: {
        username: `${name}_extended_${suffix}`,
        password: `password-${name}`,
        nickname: name,
        device_id: `${name}-main`,
        device_type: 'web',
        device_name: `${name} main device`,
      },
    });
    accounts[name] = {
      token: registration.token,
      id: registration.user.uuid,
      numericId: registration.user.numeric_id,
      username: registration.user.username,
      password: `password-${name}`,
    };
  }
  const { alice, bob, charlie } = accounts;

  const direct = await call('POST', '/chat/create', {
    token: alice.token,
    body: { type: 1, member_ids: [bob.id] },
  });
  const group = await call('POST', '/chat/create', {
    token: alice.token,
    body: { type: 2, name: '扩展测试群', member_ids: [bob.id] },
  });
  const groupMessage = await call('POST', '/message/send', {
    token: alice.token,
    body: { chat_id: group.chat_id, type: 1, content: { text: '群公告前的普通消息' } },
  });

  await deny(403, 'GET', `/chat/${group.chat_id}/members`, { token: charlie.token });
  await deny(403, 'GET', `/message/list?chat_id=${group.chat_id}`, { token: charlie.token });
  await deny(403, 'POST', '/message/send', {
    token: charlie.token,
    body: { chat_id: group.chat_id, content: { text: '越权消息' } },
  });
  await deny(403, 'PUT', `/chat/${group.chat_id}`, { token: bob.token, body: { name: '越权改名' } });
  await deny(403, 'PUT', `/chat/${group.chat_id}/members/${bob.id}/role`, { token: bob.token, body: { role: 2 } });
  await deny(403, 'POST', `/chat/${group.chat_id}/mute`, {
    token: bob.token,
    body: { user_id: charlie.id, duration: 10 },
  });
  await deny(403, 'POST', `/chat/${group.chat_id}/announcements`, { token: bob.token, body: { content: '越权公告' } });
  await deny(403, 'POST', `/chat/${group.chat_id}/clear-both`, { token: bob.token, body: {} });
  await deny(403, 'DELETE', `/chat/${group.chat_id}`, { token: bob.token });
  await deny(403, 'POST', `/chat/${group.chat_id}/pin-message`, {
    token: bob.token,
    body: { message_id: groupMessage.msg_id },
  });

  const publicGroup = await call('PUT', `/chat/${group.chat_id}`, {
    token: alice.token,
    body: {
      name: '公开扩展群',
      description: '本地群管理',
      username: `group_${suffix}`,
      is_public: true,
      join_approval: true,
    },
  });
  assert.equal(publicGroup.username, `group_${suffix}`);
  assert.equal(publicGroup.is_public, true);
  assert.equal(publicGroup.join_approval, true);
  const join = await call('POST', `/chat/${group.chat_id}/join`, {
    token: charlie.token,
    body: { message: '申请加入测试' },
  });
  assert.equal(join.requires_approval, true);
  await deny(403, 'GET', `/chat/${group.chat_id}/join-requests`, { token: bob.token });
  await deny(403, 'POST', `/chat/${group.chat_id}/join-requests/${join.request_id}/review`, {
    token: bob.token,
    body: { approve: true },
  });
  const pending = await call('GET', `/chat/${group.chat_id}/join-requests`, { token: alice.token });
  assert.equal(pending.list[0].user_id, charlie.id);
  const approved = await call('POST', `/chat/${group.chat_id}/join-requests/${join.request_id}/review`, {
    token: alice.token,
    body: { approve: true },
  });
  assert.equal(approved.request.status, 'approved');
  assert.equal((await call('GET', `/chat/${group.chat_id}`, { token: charlie.token })).my_role, 1);
  assert.equal((await call('POST', `/chat/${group.chat_id}/join`, { token: charlie.token, body: {} })).already_member, true);

  const promoted = await call('PUT', `/chat/${group.chat_id}/members/${bob.id}/role`, {
    token: alice.token,
    body: { role: 2 },
  });
  assert.equal(promoted.role, 2);
  assert.equal((await call('PUT', `/chat/${group.chat_id}/members/${bob.id}/role`, {
    token: alice.token,
    body: { role: 1 },
  })).role, 1);
  const transferred = await call('POST', `/chat/${group.chat_id}/transfer`, {
    token: alice.token,
    body: { user_id: bob.id },
  });
  assert.equal(transferred.owner_id, bob.id);
  assert.equal(transferred.my_role, 2);
  await call('POST', `/chat/${group.chat_id}/transfer`, { token: bob.token, body: { user_id: alice.id } });
  assert.equal((await call('GET', `/chat/${group.chat_id}`, { token: alice.token })).my_role, 3);
  await call('PUT', `/chat/${group.chat_id}/members/${bob.id}/role`, { token: alice.token, body: { role: 1 } });
  await deny(409, 'POST', `/chat/${group.chat_id}/leave`, { token: alice.token, body: {} });

  const announcement = await call('POST', `/chat/${group.chat_id}/announcements`, {
    token: alice.token,
    body: { content: '第一条本地公告' },
  });
  assert.equal(announcement.publisher_id, alice.id);
  const announcements = await call('GET', `/chat/${group.chat_id}/announcements?page=1&page_size=20`, { token: bob.token });
  assert.equal(announcements.total, 1);
  assert.equal(announcements.list[0].content, '第一条本地公告');

  const muted = await call('POST', `/chat/${group.chat_id}/mute`, {
    token: alice.token,
    body: { user_id: bob.id, duration: 10 },
  });
  assert.equal(muted.is_muted, true);
  assert.ok(muted.mute_end_time);
  assert.equal((await call('GET', `/chat/${group.chat_id}/mute-status?user_id=${bob.id}`, { token: bob.token })).is_muted, true);
  await deny(403, 'POST', '/message/send', {
    token: bob.token,
    body: { chat_id: group.chat_id, content: { text: '禁言消息' } },
  });
  await call('POST', `/chat/${group.chat_id}/unmute`, { token: alice.token, body: { user_id: bob.id } });
  assert.equal((await call('GET', `/chat/${group.chat_id}/mute-status?user_id=${bob.id}`, { token: bob.token })).is_muted, false);

  await call('PUT', `/chat/${group.chat_id}`, { token: alice.token, body: { can_send_message: false } });
  await deny(403, 'POST', '/message/send', {
    token: bob.token,
    body: { chat_id: group.chat_id, content: { text: '全员禁言消息' } },
  });
  await call('PUT', `/chat/${group.chat_id}`, {
    token: alice.token,
    body: { can_send_message: true, can_send_media: false, can_send_links: false, can_add_members: false },
  });
  await deny(403, 'POST', '/message/send', {
    token: bob.token,
    body: { chat_id: group.chat_id, type: 2, content: { media: { url: '/uploads/image/test.png' } } },
  });
  await deny(403, 'POST', '/message/send', {
    token: bob.token,
    body: { chat_id: group.chat_id, content: { text: 'https://example.com' } },
  });
  await deny(403, 'POST', `/chat/${group.chat_id}/members`, { token: bob.token, body: { member_ids: [charlie.id] } });
  const allowedGroupMessage = await call('POST', '/message/send', {
    token: bob.token,
    body: { chat_id: group.chat_id, content: { text: '普通文本仍可发送' } },
  });
  assert.equal(allowedGroupMessage.sender_id, bob.id);
  await call('PUT', `/chat/${group.chat_id}`, { token: alice.token, body: { can_pin_messages: true } });
  assert.equal((await call('POST', `/chat/${group.chat_id}/pin-message`, {
    token: bob.token,
    body: { message_id: groupMessage.msg_id },
  })).message_id, groupMessage.msg_id);
  await call('DELETE', `/chat/${group.chat_id}/pin-message`, { token: alice.token });

  assert.equal((await call('DELETE', `/chat/${group.chat_id}/members/${charlie.id}`, { token: alice.token })).removed, true);
  const addedMember = await call('POST', `/chat/${group.chat_id}/members`, {
    token: alice.token,
    body: { member_ids: [charlie.id] },
  });
  assert.deepEqual(addedMember.added, [charlie.id]);
  assert.equal((await call('POST', `/chat/${group.chat_id}/leave`, { token: charlie.token, body: {} })).left, true);
  const rejectedJoin = await call('POST', `/chat/${group.chat_id}/join`, { token: charlie.token, body: { message: '再次申请' } });
  const rejected = await call('POST', `/chat/${group.chat_id}/join-requests/${rejectedJoin.request_id}/review`, {
    token: alice.token,
    body: { approve: false },
  });
  assert.equal(rejected.request.status, 'rejected');

  const original = await call('POST', '/message/send', {
    token: alice.token,
    body: { chat_id: direct.chat_id, content: { text: '原始消息' } },
  });
  await deny(403, 'POST', '/message/edit', {
    token: bob.token,
    body: { chat_id: direct.chat_id, msg_id: original.msg_id, content: { text: '越权编辑' } },
  });
  const edited = await call('POST', '/message/edit', {
    token: alice.token,
    body: { chat_id: direct.chat_id, msg_id: original.msg_id, content: { text: '已编辑消息' } },
  });
  assert.equal(edited.is_edited, true);
  assert.equal(edited.edited_by, alice.id);
  assert.equal(edited.content.text, '已编辑消息');
  const reacted = await call('POST', '/message/reaction/add', {
    token: bob.token,
    body: { chat_id: direct.chat_id, msg_id: original.msg_id, emoji: '👍' },
  });
  assert.equal(reacted.reactions.length, 1);
  assert.equal(reacted.reactions[0].user_id, bob.id);
  await call('POST', '/message/reaction/add', {
    token: bob.token,
    body: { chat_id: direct.chat_id, msg_id: original.msg_id, emoji: '👍' },
  });
  const unreaction = await call('POST', '/message/reaction/remove', {
    token: bob.token,
    body: { chat_id: direct.chat_id, msg_id: original.msg_id, emoji: '👍' },
  });
  assert.equal(unreaction.reactions.length, 0);
  const forwarded = await call('POST', '/message/forward', {
    token: bob.token,
    body: { source_chat_id: direct.chat_id, source_msg_id: original.msg_id, target_chat_id: group.chat_id },
  });
  assert.equal(forwarded.chat_id, group.chat_id);
  assert.equal(forwarded.content.text, '已编辑消息');
  assert.ok((await call('GET', `/chat/${direct.chat_id}/search?keyword=${encodeURIComponent('已编辑')}`, { token: bob.token })).list.length >= 1);

  await call('POST', '/message/send', {
    token: alice.token,
    body: { chat_id: direct.chat_id, type: 2, content: { media: { url: '/uploads/image/pic.png' } } },
  });
  await call('POST', '/message/send', {
    token: alice.token,
    body: { chat_id: direct.chat_id, type: 5, content: { file: { url: '/uploads/file/a.txt', name: 'a.txt' } } },
  });
  await call('POST', '/message/send', {
    token: alice.token,
    body: { chat_id: direct.chat_id, type: 4, content: { voice: { url: '/uploads/voice/a.mp3' } } },
  });
  await call('POST', '/message/send', {
    token: alice.token,
    body: { chat_id: direct.chat_id, content: { text: '链接 https://example.com/docs' } },
  });
  assert.deepEqual(await call('GET', `/message/media/count?chat_id=${direct.chat_id}`, { token: bob.token }), {
    media: 1,
    file: 1,
    link: 1,
    voice: 1,
  });
  assert.equal((await call('GET', `/message/media?chat_id=${direct.chat_id}&type=media&page=1&limit=40`, { token: bob.token })).total, 1);
  assert.equal((await call('GET', `/message/media?chat_id=${direct.chat_id}&type=link&page=1&limit=40`, { token: bob.token })).total, 1);

  await call('POST', '/message/delete', {
    token: bob.token,
    body: { chat_id: direct.chat_id, msg_id: original.msg_id },
  });
  assert.ok(!(await call('GET', `/message/list?chat_id=${direct.chat_id}`, { token: bob.token })).list.some((message) => message.msg_id === original.msg_id));
  assert.ok((await call('GET', `/message/list?chat_id=${direct.chat_id}`, { token: alice.token })).list.some((message) => message.msg_id === original.msg_id));
  assert.equal((await call('POST', `/chat/${direct.chat_id}/toggle-unread`, { token: bob.token, body: {} })).unread_count, 0);
  assert.equal((await call('POST', `/chat/${direct.chat_id}/toggle-unread`, { token: bob.token, body: {} })).unread_count, 1);
  assert.equal((await call('POST', `/chat/${direct.chat_id}/pin`, { token: bob.token, body: {} })).is_pinned, true);
  assert.equal((await call('POST', `/chat/${direct.chat_id}/mute-chat`, { token: bob.token, body: {} })).is_muted, true);
  await call('POST', `/chat/${direct.chat_id}/hide`, { token: bob.token, body: {} });
  assert.ok(!(await call('GET', '/chat/list', { token: bob.token })).list.some((chat) => chat.chat_id === direct.chat_id));
  await call('POST', '/message/send', {
    token: alice.token,
    body: { chat_id: direct.chat_id, content: { text: '新消息取消隐藏' } },
  });
  assert.ok((await call('GET', '/chat/list', { token: bob.token })).list.some((chat) => chat.chat_id === direct.chat_id));
  await call('POST', `/chat/${direct.chat_id}/clear`, { token: bob.token, body: {} });
  assert.equal((await call('GET', `/message/list?chat_id=${direct.chat_id}`, { token: bob.token })).list.length, 0);
  assert.ok((await call('GET', `/message/list?chat_id=${direct.chat_id}`, { token: alice.token })).list.length > 0);
  const lastSeq = (await call('GET', `/chat/${direct.chat_id}`, { token: alice.token })).last_msg_seq;
  await call('POST', `/chat/${direct.chat_id}/clear-both`, { token: bob.token, body: {} });
  assert.equal((await call('GET', `/message/list?chat_id=${direct.chat_id}`, { token: alice.token })).list.length, 0);
  assert.equal((await call('GET', `/chat/${direct.chat_id}`, { token: alice.token })).last_msg_seq, lastSeq);
  assert.equal((await call('POST', '/message/send', {
    token: alice.token,
    body: { chat_id: direct.chat_id, content: { text: '清空后的新消息' } },
  })).seq, lastSeq + 1);

  await call('POST', '/user/blocked', { token: alice.token, body: { user_id: bob.id } });
  assert.ok((await call('GET', '/user/blocked', { token: alice.token })).list.some((user) => user.uuid === bob.id));
  assert.equal((await call('DELETE', `/user/blocked/${bob.id}`, { token: alice.token })).deleted, true);
  const privacy = await call('PUT', '/user/privacy', {
    token: alice.token,
    body: { lastSeenVisibility: '联系人', allowPhoneSearch: false, deviceLockEnabled: true },
  });
  assert.equal(privacy.last_seen_visibility, '联系人');
  assert.equal(privacy.allow_phone_search, false);
  assert.equal((await call('GET', '/user/privacy', { token: alice.token })).device_lock_enabled, true);

  const aliceSecondary = await call('POST', '/auth/login', {
    body: { username: alice.username, password: alice.password, device_id: 'alice-secondary', device_type: 'web' },
  });
  assert.equal((await call('GET', '/user/devices', { token: alice.token })).devices.length, 2);
  assert.equal((await call('POST', '/user/devices/terminate-others', { token: alice.token, body: {} })).terminated, 1);
  await deny(401, 'GET', '/user/me', { token: aliceSecondary.token });
  const bobSecondary = await call('POST', '/auth/login', {
    body: { username: bob.username, password: bob.password, device_id: 'bob-secondary', device_type: 'web' },
  });
  assert.ok(bobSecondary.token);
  assert.equal((await call('DELETE', '/user/devices/bob-secondary', { token: bob.token })).deleted, true);
  await call('POST', '/user/push-token', {
    token: alice.token,
    body: { push_token: 'local-push-token', device_type: 'web', push_channel: 'web' },
  });
  assert.equal((await call('DELETE', '/user/push-token', { token: alice.token })).deleted, true);
  assert.equal((await call('PUT', '/user/push-settings', { token: alice.token, body: { show_preview: false } })).show_preview, false);

  const scheduled = await call('POST', '/user/scheduled-messages', {
    token: alice.token,
    body: {
      chat_id: direct.chat_id,
      content: '未来提醒',
      repeat_type: 'once',
      scheduled_date: '2099-01-02',
      time_of_day: '03:04',
      weekdays: [],
      timezone_offset: 480,
      enabled: true,
    },
  });
  assert.ok(scheduled.id);
  assert.ok(scheduled.next_run_at);
  const updatedSchedule = await call('PUT', `/user/scheduled-messages/${scheduled.id}`, {
    token: alice.token,
    body: { ...scheduled, content: '修改后的提醒', enabled: false },
  });
  assert.equal(updatedSchedule.enabled, false);
  assert.equal(updatedSchedule.content, '修改后的提醒');
  assert.equal((await call('GET', '/user/scheduled-messages', { token: alice.token })).total, 1);
  await call('DELETE', `/user/scheduled-messages/${scheduled.id}`, { token: alice.token });
  assert.equal((await call('GET', '/user/scheduled-messages', { token: alice.token })).total, 0);

  const emojiStore = await call('PUT', '/user/emoji-store', {
    token: alice.token,
    body: {
      installed_pack_ids: ['default'],
      favorite_codes: ['smile'],
      custom_emojis: [{ id: 'custom-1', url: '/uploads/emoji/custom.webp' }],
      base_updated_at: '2026-01-01T00:00:00.000Z',
    },
  });
  assert.deepEqual(emojiStore.installed_pack_ids, ['default']);
  assert.equal((await call('GET', '/user/emoji-store', { token: alice.token })).custom_emojis.length, 1);
  assert.ok((await call('GET', '/user/emoji-store/catalog', { token: alice.token })).list.some((pack) => pack.id === 'default'));

  assert.deepEqual(await call('GET', '/app/discovery'), { list: [] });
  service.db.prepare(`INSERT INTO discovery_entries (id, title, url, icon_url, open_mode, sort_order)
                      VALUES (?, ?, ?, ?, ?, ?)`).run('local', '本地入口', 'https://example.com', '', 'webview', 0);
  assert.equal((await call('GET', '/app/discovery')).list[0].id, 'local');

  const momentInsert = service.db.prepare(`INSERT INTO moments
    (user_id, content, content_type, media_urls_json, topics_json, created_at)
    VALUES (?, ?, ?, ?, ?, ?)`).run(alice.numericId, '本地动态', 1, '[]', JSON.stringify(['本地']), new Date().toISOString());
  const momentId = Number(momentInsert.lastInsertRowid);
  const moments = await call('GET', `/moment/list?topic=${encodeURIComponent('本地')}&page=1&page_size=20`, { token: bob.token });
  assert.equal(moments.total, 1);
  assert.equal(moments.list[0].like_count, 0);
  assert.equal((await call('GET', `/moment/${momentId}`, { token: bob.token })).id, momentId);
  const comment = await call('POST', `/moment/${momentId}/comment`, { token: bob.token, body: { content: '第一条评论' } });
  await call('POST', `/moment/${momentId}/comment`, {
    token: alice.token,
    body: { content: '回复评论', parent_id: comment.id, reply_to_id: comment.id },
  });
  assert.equal((await call('GET', `/moment/${momentId}/comments`, { token: bob.token })).total, 2);
  assert.equal((await call('POST', `/moment/${momentId}/like`, { token: bob.token, body: {} })).like_count, 1);
  assert.equal((await call('POST', `/moment/${momentId}/like`, { token: bob.token, body: {} })).like_count, 1);
  assert.equal((await call('GET', `/moment/${momentId}`, { token: bob.token })).is_liked, true);
  assert.equal((await call('POST', `/moment/${momentId}/unlike`, { token: bob.token, body: {} })).like_count, 0);
  await deny(404, 'GET', '/moment/999999', { token: bob.token });

  assert.equal((await call('DELETE', `/chat/${group.chat_id}`, { token: alice.token })).deleted, true);
  await deny(404, 'GET', `/chat/${group.chat_id}`, { token: alice.token });
});
