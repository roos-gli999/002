const test = require('node:test');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { createService } = require('./app');

async function callApi(baseUrl, prefix, method, route, options = {}) {
  const response = await fetch(`${baseUrl}${prefix}${route}`, {
    method,
    headers: {
      ...(options.token ? { Authorization: `Bearer ${options.token}` } : {}),
      ...(options.body !== undefined ? { 'Content-Type': 'application/json' } : {}),
    },
    body: options.body === undefined ? undefined : JSON.stringify(options.body),
  });
  const text = await response.text();
  let payload;
  try {
    payload = JSON.parse(text);
  } catch {
    assert.fail(`${method} ${prefix}${route} 返回了非 JSON 响应 (${response.status}): ${text.slice(0, 200)}`);
  }
  assert.equal(response.status, 200, `${method} ${prefix}${route}: ${text}`);
  assert.equal(payload.code, 0, `${method} ${prefix}${route}: ${text}`);
  return payload.data;
}

async function expectStatus(baseUrl, prefix, status, method, route, options = {}) {
  const response = await fetch(`${baseUrl}${prefix}${route}`, {
    method,
    headers: {
      ...(options.token ? { Authorization: `Bearer ${options.token}` } : {}),
      ...(options.body !== undefined ? { 'Content-Type': 'application/json' } : {}),
    },
    body: options.body === undefined ? undefined : JSON.stringify(options.body),
  });
  const text = await response.text();
  const payload = JSON.parse(text);
  assert.equal(response.status, status, `${method} ${prefix}${route}: ${text}`);
  assert.notEqual(payload.code, 0, `${method} ${prefix}${route}: ${text}`);
  return payload;
}

async function exportCsv(baseUrl, token, route) {
  const response = await fetch(`${baseUrl}/api/admin${route}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const buffer = Buffer.from(await response.arrayBuffer());
  return { response, buffer, text: buffer.toString('utf8') };
}

test('管理后台：鉴权、封禁、举报、敏感词、动态审核、公告与导出', async (t) => {
  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'xcp-im-admin-test-'));
  const service = createService({
    dataDir: tempDir,
    jwtSecret: crypto.randomBytes(32).toString('hex'),
    logger: false,
    adminUsername: 'admin',
    adminPassword: 'admin123456',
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
  const admin = (method, route, options) => callApi(baseUrl, '/api/admin', method, route, options);
  const user = (method, route, options) => callApi(baseUrl, '/api/v1', method, route, options);
  const denyAdmin = (status, method, route, options) => expectStatus(baseUrl, '/api/admin', status, method, route, options);
  const denyUser = (status, method, route, options) => expectStatus(baseUrl, '/api/v1', status, method, route, options);

  await denyAdmin(401, 'POST', '/auth/login', { body: { username: 'admin', password: 'wrong-password' } });
  const initialLogin = await admin('POST', '/auth/login', {
    body: { username: 'admin', password: 'admin123456' },
  });
  assert.ok(initialLogin.token);
  assert.equal(initialLogin.admin.username, 'admin');
  assert.equal(initialLogin.admin.must_change_password, true);
  let adminToken = initialLogin.token;

  const suffix = crypto.randomBytes(4).toString('hex');
  const aliceRegistration = await user('POST', '/auth/register', {
    body: { username: `admin_alice_${suffix}`, password: 'password-a', nickname: 'Alice', device_type: 'web', device_id: 'alice-main' },
  });
  const bobRegistration = await user('POST', '/auth/register', {
    body: { username: `admin_bob_${suffix}`, password: 'password-b', nickname: 'Bob', device_type: 'web', device_id: 'bob-main' },
  });
  const alice = { token: aliceRegistration.token, uuid: aliceRegistration.user.uuid, numericId: aliceRegistration.user.numeric_id, username: aliceRegistration.user.username };
  const bob = { token: bobRegistration.token, uuid: bobRegistration.user.uuid, numericId: bobRegistration.user.numeric_id, username: bobRegistration.user.username };

  await denyAdmin(401, 'GET', '/stats/overview', { token: alice.token });
  await denyUser(401, 'GET', '/user/me', { token: adminToken });

  const me = await admin('GET', '/auth/me', { token: adminToken });
  assert.equal(me.username, 'admin');
  assert.equal(me.must_change_password, true);
  const passwordChanged = await admin('POST', '/auth/password', {
    token: adminToken,
    body: { old_password: 'admin123456', new_password: 'admin654321' },
  });
  assert.equal(passwordChanged.changed, true);
  const relogin = await admin('POST', '/auth/login', { body: { username: 'admin', password: 'admin654321' } });
  assert.equal(relogin.admin.must_change_password, false);
  adminToken = relogin.token;

  const overview = await admin('GET', '/stats/overview', { token: adminToken });
  for (const key of ['users', 'today_users', 'groups', 'messages', 'today_messages', 'moments', 'pending_reports', 'online_connections']) {
    assert.equal(typeof overview[key], 'number', `overview.${key} 应为数字`);
  }
  assert.ok(overview.users >= 2);
  const trend = await admin('GET', '/stats/trend?days=7', { token: adminToken });
  assert.equal(trend.list.length, 7);
  for (const item of trend.list) {
    assert.match(item.date, /^\d{4}-\d{2}-\d{2}$/);
    assert.equal(typeof item.new_users, 'number');
    assert.equal(typeof item.new_messages, 'number');
  }

  const userList = await admin('GET', `/users?keyword=${encodeURIComponent(alice.username)}`, { token: adminToken });
  assert.ok(userList.list.some((item) => item.uuid === alice.uuid && item.username === alice.username));
  const userDetail = await admin('GET', `/users/${alice.numericId}`, { token: adminToken });
  assert.equal(userDetail.uuid, alice.uuid);
  assert.equal(typeof userDetail.message_count, 'number');
  assert.equal(typeof userDetail.chat_count, 'number');
  assert.equal(typeof userDetail.device_count, 'number');

  const banned = await admin('POST', `/users/${bob.numericId}/ban`, {
    token: adminToken,
    body: { reason: '违规测试' },
  });
  assert.equal(banned.is_banned, true);
  assert.equal(banned.ban_reason, '违规测试');
  await denyUser(403, 'POST', '/auth/login', { body: { username: bob.username, password: 'password-b' } });
  await denyUser(403, 'GET', '/user/me', { token: bob.token });
  const bannedList = await admin('GET', '/users?status=banned', { token: adminToken });
  assert.ok(bannedList.list.some((item) => item.uuid === bob.uuid));

  const unbanned = await admin('POST', `/users/${bob.numericId}/unban`, { token: adminToken, body: {} });
  assert.equal(unbanned.is_banned, false);
  const bobRelogin = await user('POST', '/auth/login', { body: { username: bob.username, password: 'password-b' } });
  assert.ok(bobRelogin.token);
  bob.token = bobRelogin.token;

  const report = await user('POST', '/report', {
    token: alice.token,
    body: { target_id: bob.uuid, target_type: 'user', reason: '垃圾信息', description: '测试举报描述' },
  });
  assert.equal(report.status, 'pending');
  let reportList = await admin('GET', '/reports?status=pending', { token: adminToken });
  const reportItem = reportList.list.find((item) => item.id === report.id);
  assert.ok(reportItem);
  assert.equal(reportItem.reporter_name, 'Alice');
  assert.ok(reportItem.target_summary.includes('Bob'));
  const resolved = await admin('POST', `/reports/${report.id}/resolve`, {
    token: adminToken,
    body: { action: 'resolve', note: '已处理' },
  });
  assert.equal(resolved.status, 'resolved');
  reportList = await admin('GET', '/reports?status=resolved', { token: adminToken });
  assert.ok(reportList.list.some((item) => item.id === report.id && item.handle_note === '已处理'));

  const directChat = await user('POST', '/chat/create', {
    token: alice.token,
    body: { type: 1, member_ids: [bob.uuid] },
  });
  const wordsAdded = await admin('POST', '/sensitive-words', {
    token: adminToken,
    body: { words: ['坏词', '违禁'] },
  });
  assert.deepEqual(wordsAdded.added.sort(), ['坏词', '违禁'].sort());
  assert.equal((await admin('GET', '/settings', { token: adminToken })).sensitive_mode, 'block');
  await denyUser(400, 'POST', '/message/send', {
    token: alice.token,
    body: { chat_id: directChat.chat_id, content: { text: '这是一条坏词消息' } },
  });
  await admin('PUT', '/settings', { token: adminToken, body: { sensitive_mode: 'review' } });
  const reviewed = await user('POST', '/message/send', {
    token: alice.token,
    body: { chat_id: directChat.chat_id, content: { text: '这是一条坏词消息' } },
  });
  assert.equal(reviewed.content.text, '这是一条***消息');
  const wordList = await admin('GET', '/sensitive-words', { token: adminToken });
  const badWord = wordList.list.find((item) => item.word === '坏词');
  assert.ok(badWord);
  await admin('DELETE', `/sensitive-words/${badWord.id}`, { token: adminToken });
  assert.equal((await admin('GET', '/sensitive-words', { token: adminToken })).list.length, 1);

  const momentInsert = service.db.prepare(`INSERT INTO moments
    (user_id, content, content_type, media_urls_json, topics_json, status, created_at)
    VALUES (?, ?, 1, '[]', '[]', 1, ?)`).run(alice.numericId, '测试待审核动态', new Date().toISOString());
  const momentId = Number(momentInsert.lastInsertRowid);
  let momentList = await admin('GET', '/moments?status=approved', { token: adminToken });
  assert.ok(momentList.list.some((item) => item.id === momentId));
  const rejected = await admin('POST', `/moments/${momentId}/review`, {
    token: adminToken,
    body: { action: 'reject', reason: '内容违规' },
  });
  assert.equal(rejected.status, 2);
  momentList = await admin('GET', '/moments?status=rejected', { token: adminToken });
  const rejectedItem = momentList.list.find((item) => item.id === momentId);
  assert.ok(rejectedItem);
  assert.equal(rejectedItem.review_reason, '内容违规');
  const approved = await admin('POST', `/moments/${momentId}/review`, {
    token: adminToken,
    body: { action: 'approve', reason: '' },
  });
  assert.equal(approved.status, 1);

  const announcement = await admin('POST', '/announcements', {
    token: adminToken,
    body: { title: '维护通知', content: '今晚 23 点系统维护' },
  });
  assert.ok(announcement.sent_count >= 2);
  const aliceChats = await user('GET', '/chat/list', { token: alice.token });
  const systemChat = aliceChats.list.find((chat) => String(chat.last_msg_text).includes('维护通知'));
  assert.ok(systemChat, '公告应出现在用户会话列表');
  const systemMessages = await user('GET', `/message/list?chat_id=${systemChat.chat_id}`, { token: alice.token });
  const announcementMessage = systemMessages.list.find((message) => String(message.content.text).includes('【公告】维护通知'));
  assert.ok(announcementMessage);
  assert.ok(announcementMessage.content.text.includes('今晚 23 点系统维护'));
  const announcementList = await admin('GET', '/announcements', { token: adminToken });
  assert.ok(announcementList.list.some((item) => item.title === '维护通知' && item.sent_count >= 2));

  const logs = await admin('GET', '/logs', { token: adminToken });
  assert.ok(logs.total > 0);
  assert.ok(logs.list.some((log) => log.action === 'user.ban'));

  for (const [route, filename] of [['/export/users.csv', 'users.csv'], ['/export/messages.csv', 'messages.csv'], ['/export/reports.csv', 'reports.csv']]) {
    const { response, buffer, text } = await exportCsv(baseUrl, adminToken, route);
    assert.equal(response.status, 200, `${route} 应返回 200`);
    assert.match(response.headers.get('content-type') || '', /text\/csv/);
    assert.match(response.headers.get('content-disposition') || '', /attachment/);
    assert.deepEqual([...buffer.subarray(0, 3)], [0xef, 0xbb, 0xbf], `${route} 应包含 UTF-8 BOM`);
    assert.ok(text.length > 1, `${route} 应包含表头`);
    if (filename === 'users.csv') {
      assert.ok(text.includes('uuid') && text.includes('username'));
    }
    if (filename === 'messages.csv') {
      assert.ok(text.includes('chat_id') && text.includes('seq'));
    }
    if (filename === 'reports.csv') {
      assert.ok(text.includes('target_type') && text.includes('status'));
    }
  }

  const groups = await admin('GET', `/groups?keyword=${encodeURIComponent('')}`, { token: adminToken });
  assert.ok(Array.isArray(groups.list));
});
