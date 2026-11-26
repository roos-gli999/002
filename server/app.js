const crypto = require('node:crypto');
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const multer = require('multer');
const { WebSocketServer, WebSocket } = require('ws');
const {
  createDatabase,
  getUserById,
  getUserByRef,
  parseJson,
  serializeUser,
  transaction,
} = require('./db');

const now = () => new Date().toISOString();
const SYSTEM_SETTINGS = Object.freeze({
  system_name: 'XCP IM',
  system_version: '1.0.0',
  display_name: 'XCP IM',
  official_users: [],
  official_groups: [],
  official_channels: [],
  require_phone_bind: false,
  sms_bind_ready: false,
  message_crypto_mode: 'plain',
  vapid_public_key: '',
  custom_portal_enabled: false,
  custom_portal_title: '',
  custom_portal_url: '',
  custom_portal_icon_url: '',
  burn_after_read_enabled: true,
  revoke_message_minutes: 2,
  enable_moment_post: false,
  moment_post_review_enabled: false,
});

class HttpError extends Error {
  constructor(status, message, code = status) {
    super(message);
    this.status = status;
    this.code = code;
  }
}

function resolveJwtSecret(dataDir, configuredSecret) {
  if (configuredSecret) return configuredSecret;
  fs.mkdirSync(dataDir, { recursive: true });
  const filename = path.join(dataDir, '.jwt-secret');
  try {
    const existing = fs.readFileSync(filename, 'utf8').trim();
    if (existing) return existing;
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
  }
  const secret = crypto.randomBytes(48).toString('hex');
  try {
    fs.writeFileSync(filename, secret, { mode: 0o600, flag: 'wx' });
    return secret;
  } catch (error) {
    if (error.code !== 'EEXIST') throw error;
    return fs.readFileSync(filename, 'utf8').trim();
  }
}

function isAllowedOrigin(origin) {
  try {
    const url = new URL(origin);
    const localHost = ['localhost', '127.0.0.1', '[::1]', '::1'].includes(url.hostname);
    if (['http:', 'https:'].includes(url.protocol) && localHost) return true;
    return ['capacitor:', 'ionic:'].includes(url.protocol) && url.hostname === 'localhost';
  } catch {
    return false;
  }
}

function pagination(query, defaultSize = 50, maxSize = 500) {
  const page = Math.max(1, Number.parseInt(query.page || '1', 10) || 1);
  const requested = Number.parseInt(query.page_size || String(defaultSize), 10) || defaultSize;
  const pageSize = Math.min(maxSize, Math.max(1, requested));
  return { page, pageSize, offset: (page - 1) * pageSize };
}

function requireString(value, label, maxLength, minLength = 1) {
  const text = String(value ?? '').trim();
  if (text.length < minLength || text.length > maxLength) {
    throw new HttpError(400, `${label}长度应为 ${minLength}-${maxLength} 个字符`);
  }
  return text;
}

function booleanValue(value, fallback = false) {
  if (value == null) return fallback;
  if (typeof value === 'boolean') return value;
  if (typeof value === 'number') return value !== 0;
  const normalized = String(value).trim().toLowerCase();
  if (['true', '1', 'yes', 'on'].includes(normalized)) return true;
  if (['false', '0', 'no', 'off', ''].includes(normalized)) return false;
  return fallback;
}

function likePattern(keyword) {
  const escaped = keyword.replace(/[\\%_]/g, (character) => `\\${character}`);
  return `%${escaped}%`;
}

function messagePreview(type, content, revoked) {
  if (revoked) return '消息已撤回';
  const value = content && typeof content === 'object' ? content : { text: String(content || '') };
  if (Number(type) === 2) return '[图片]';
  if (Number(type) === 3) return '[视频]';
  if (Number(type) === 4) return '[语音]';
  if (Number(type) === 5) return `[文件] ${value.file?.name || value.name || ''}`.trim();
  if (Number(type) === 6) return '[位置]';
  if (Number(type) === 8) return '[贴纸]';
  if (Number(type) === 10) return '[名片]';
  return String(value.text || value.content || (typeof value === 'string' ? value : '') || '');
}

const MESSAGE_SELECT = `
  SELECT m.*, u.uuid AS sender_uuid, u.nickname AS sender_name,
         u.avatar AS sender_avatar, revoked_user.uuid AS revoked_by_uuid,
         edited_user.uuid AS edited_by_uuid
  FROM messages m
  JOIN users u ON u.id = m.sender_id
  LEFT JOIN users revoked_user ON revoked_user.id = m.revoked_by
  LEFT JOIN users edited_user ON edited_user.id = m.edited_by
`;

function createService(options = {}) {
  const dataDir = options.dataDir || path.join(__dirname, 'data');
  const uploadsDir = path.join(dataDir, 'uploads');
  fs.mkdirSync(uploadsDir, { recursive: true });
  const db = createDatabase(dataDir, options.dbPath || '');
  const jwtSecret = resolveJwtSecret(dataDir, options.jwtSecret || process.env.JWT_SECRET || '');
  const app = express();
  const server = http.createServer(app);
  const clients = new Map();

  function issueToken(user, device = {}) {
    return jwt.sign(
      {
        uuid: user.uuid,
        device_id: String(device.device_id || 'web-default').slice(0, 128),
        device_type: String(device.device_type || 'web').slice(0, 32),
      },
      jwtSecret,
      { subject: String(user.id), expiresIn: '7d' },
    );
  }

  function recordDevice(user, device = {}, ip = '') {
    const timestamp = now();
    const deviceId = String(device.device_id || 'web-default').slice(0, 128);
    const deviceType = String(device.device_type || 'web').slice(0, 32);
    db.prepare(`INSERT INTO devices
      (user_id, device_id, device_type, device_name, ip, last_active, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT(user_id, device_id) DO UPDATE SET device_type = excluded.device_type,
        device_name = excluded.device_name, ip = excluded.ip, last_active = excluded.last_active,
        revoked_at = NULL`)
      .run(user.id, deviceId, deviceType, String(device.device_name || '').slice(0, 160),
        String(ip || '').slice(0, 80), timestamp, timestamp);
  }

  function verifyToken(token, ignoreExpiration = false) {
    try {
      const payload = jwt.verify(token, jwtSecret, { ignoreExpiration });
      if (payload.scope === 'admin') throw new Error('admin token');
      const user = getUserById(db, Number(payload.sub));
      if (!user || user.uuid !== payload.uuid) throw new Error('user mismatch');
      if (payload.device_id) {
        const device = db.prepare('SELECT revoked_at FROM devices WHERE user_id = ? AND device_id = ?')
          .get(user.id, payload.device_id);
        if (device?.revoked_at) throw new Error('device revoked');
      }
      return { payload, user };
    } catch {
      throw new HttpError(401, '登录状态无效或已过期', 401);
    }
  }

  function bearerToken(req) {
    const match = /^Bearer\s+(.+)$/i.exec(req.get('Authorization') || '');
    return match ? match[1].trim() : '';
  }

  function auth(req, _res, next) {
    const token = bearerToken(req);
    if (!token) return next(new HttpError(401, '请先登录', 401));
    const { user, payload } = verifyToken(token);
    if (user.is_banned) return next(new HttpError(403, '账号已被封禁', 403));
    req.user = user;
    req.tokenPayload = payload;
    if (payload.device_id) {
      db.prepare(`UPDATE devices SET last_active = ? WHERE user_id = ? AND device_id = ? AND revoked_at IS NULL`)
        .run(now(), user.id, payload.device_id);
    }
    next();
  }

  function optionalAuth(req, _res, next) {
    const token = bearerToken(req);
    if (!token) return next();
    try {
      req.user = verifyToken(token).user;
    } catch {
      // The startup pending-call probe is intentionally safe before login.
    }
    next();
  }

  function ok(res, data) {
    res.json({ code: 0, data });
  }

  function asyncRoute(handler) {
    return (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);
  }

  const adminUsername = String(options.adminUsername || process.env.ADMIN_USERNAME || 'admin').trim().slice(0, 64) || 'admin';
  const adminPassword = String(options.adminPassword || process.env.ADMIN_PASSWORD || 'admin123456');

  function adminView(row) {
    if (!row) return null;
    return {
      id: row.id,
      username: row.username,
      role: row.role,
      must_change_password: !!row.must_change_password,
      created_at: row.created_at,
      last_login_at: row.last_login_at,
    };
  }

  function ensureDefaultAdmin() {
    const existing = db.prepare('SELECT * FROM admins WHERE username = ? COLLATE NOCASE').get(adminUsername);
    if (existing) return existing;
    const timestamp = now();
    const passwordHash = bcrypt.hashSync(adminPassword, 10);
    db.prepare(`INSERT INTO admins (username, password_hash, role, must_change_password, created_at)
                VALUES (?, ?, 'admin', 1, ?)`).run(adminUsername, passwordHash, timestamp);
    return db.prepare('SELECT * FROM admins WHERE username = ? COLLATE NOCASE').get(adminUsername);
  }

  ensureDefaultAdmin();

  function issueAdminToken(admin) {
    return jwt.sign(
      { scope: 'admin', username: admin.username, role: admin.role },
      jwtSecret,
      { subject: String(admin.id), expiresIn: '12h' },
    );
  }

  function adminAuth(req, _res, next) {
    const token = bearerToken(req);
    if (!token) return next(new HttpError(401, '请先登录管理后台', 401));
    let payload;
    try {
      payload = jwt.verify(token, jwtSecret);
    } catch {
      return next(new HttpError(401, '管理登录已过期，请重新登录', 401));
    }
    if (payload.scope !== 'admin') return next(new HttpError(401, '需要管理员权限', 401));
    const admin = db.prepare('SELECT * FROM admins WHERE id = ?').get(Number(payload.sub));
    if (!admin) return next(new HttpError(401, '管理员不存在', 401));
    req.admin = admin;
    next();
  }

  function recordAdminLog(req, action, targetType, targetId, detail) {
    db.prepare(`INSERT INTO admin_logs
      (admin_id, admin_name, action, target_type, target_id, detail_json, ip, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)`)
      .run(req.admin?.id ?? null, req.admin?.username || '', action,
        String(targetType || ''), String(targetId ?? ''), JSON.stringify(detail || {}),
        String(req.ip || '').slice(0, 80), now());
  }

  function sensitiveWordList() {
    return db.prepare('SELECT word FROM sensitive_words ORDER BY length(word) DESC, id').all()
      .map((row) => row.word)
      .filter(Boolean);
  }

  function sensitiveMode() {
    const row = db.prepare("SELECT value FROM admin_settings WHERE key = 'sensitive_mode'").get();
    return row?.value === 'review' ? 'review' : 'block';
  }

  function filterSensitiveText(text) {
    const value = String(text ?? '');
    if (!value) return value;
    const words = sensitiveWordList();
    if (!words.length) return value;
    const hits = words.filter((word) => value.includes(word));
    if (!hits.length) return value;
    if (sensitiveMode() === 'block') throw new HttpError(400, '内容包含敏感词');
    return hits.reduce((result, word) => result.split(word).join('***'), value);
  }

  function filterSensitiveContent(content) {
    if (typeof content === 'string') return filterSensitiveText(content);
    if (!content || typeof content !== 'object') return content;
    const result = { ...content };
    if (typeof result.text === 'string') result.text = filterSensitiveText(result.text);
    else if (typeof result.content === 'string') result.content = filterSensitiveText(result.content);
    return result;
  }

  function membership(chatId, userId) {
    return db.prepare('SELECT * FROM chat_members WHERE chat_id = ? AND user_id = ?')
      .get(chatId, userId) || null;
  }

  function requireMembership(chatId, userId) {
    const chat = db.prepare('SELECT * FROM chats WHERE id = ?').get(chatId);
    if (!chat) throw new HttpError(404, '会话不存在');
    const member = membership(chatId, userId);
    if (!member) throw new HttpError(403, '不是该会话成员');
    return { chat, member };
  }

  function requireManager(chatId, userId) {
    const context = requireMembership(chatId, userId);
    if (context.chat.type === 1 || context.member.role < 2) {
      throw new HttpError(403, '需要群主或管理员权限');
    }
    return context;
  }

  function requireOwner(chatId, userId) {
    const context = requireMembership(chatId, userId);
    if (context.chat.type === 1 || context.member.role !== 3 || context.chat.owner_id !== userId) {
      throw new HttpError(403, '需要群主权限');
    }
    return context;
  }

  function isSendMuted(member) {
    if (!member?.send_muted) return false;
    if (!member.mute_end_time) return true;
    return Date.parse(member.mute_end_time) > Date.now();
  }

  function canPinMessage(chat, member) {
    return chat.type === 1 || member.role >= 2 || !!chat.can_pin_messages;
  }

  function findVisibleMessage(chatId, messageId, userId) {
    const context = requireMembership(chatId, userId);
    const reference = String(messageId || '');
    const message = db.prepare(`${MESSAGE_SELECT}
      WHERE m.chat_id = ? AND (m.msg_id = ? OR CAST(m.id AS TEXT) = ?) AND m.seq > ?
        AND NOT EXISTS (SELECT 1 FROM message_deletions md WHERE md.message_pk = m.id AND md.user_id = ?)`)
      .get(chatId, reference, reference, context.member.cleared_seq, userId);
    if (!message) throw new HttpError(404, '消息不存在');
    return { ...context, message };
  }

  function serializeJoinRequest(row) {
    const user = getUserById(db, row.user_id);
    return {
      id: row.id,
      request_id: row.id,
      chat_id: row.chat_id,
      user_id: user?.uuid || '',
      nickname: user?.nickname || '',
      avatar: user?.avatar || '',
      message: row.message,
      status: row.status,
      created_at: row.created_at,
      reviewed_at: row.reviewed_at,
      reviewed_by: row.reviewed_by ? getUserById(db, row.reviewed_by)?.uuid || '' : '',
    };
  }

  function serializeAnnouncement(row) {
    return {
      id: row.id,
      chat_id: row.chat_id,
      content: row.content,
      publisher_id: row.publisher_uuid,
      user_id: row.publisher_uuid,
      publisher_name: row.publisher_name,
      nickname: row.publisher_name,
      created_at: row.created_at,
    };
  }

  function addClient(userId, ws) {
    if (!clients.has(userId)) clients.set(userId, new Set());
    clients.get(userId).add(ws);
  }

  function removeClient(userId, ws) {
    const sockets = clients.get(userId);
    if (!sockets) return;
    sockets.delete(ws);
    if (!sockets.size) clients.delete(userId);
  }

  function sendToSocket(ws, type, data) {
    if (ws.readyState !== WebSocket.OPEN) return;
    try {
      ws.send(JSON.stringify({ type, data }));
    } catch {
      // A concurrent close is handled by the socket close event.
    }
  }

  function sendToUser(userId, type, data) {
    for (const ws of clients.get(userId) || []) sendToSocket(ws, type, data);
  }

  function chatMemberIds(chatId) {
    return db.prepare('SELECT user_id FROM chat_members WHERE chat_id = ?').all(chatId)
      .map((row) => row.user_id);
  }

  function broadcastChat(chatId, type, dataForUser, excludeUserId = 0) {
    for (const userId of chatMemberIds(chatId)) {
      if (userId === excludeUserId) continue;
      const data = typeof dataForUser === 'function' ? dataForUser(userId) : dataForUser;
      sendToUser(userId, type, data);
    }
  }

  function serializeChat(chat, userId) {
    const currentMembership = membership(chat.id, userId);
    if (!currentMembership) throw new HttpError(403, '不是该会话成员');
    const memberCount = db.prepare('SELECT COUNT(*) AS count FROM chat_members WHERE chat_id = ?')
      .get(chat.id).count;
    const owner = getUserById(db, chat.owner_id);
    const other = chat.type === 1
      ? db.prepare(`SELECT u.* FROM chat_members cm JOIN users u ON u.id = cm.user_id
                    WHERE cm.chat_id = ? AND cm.user_id <> ? LIMIT 1`).get(chat.id, userId)
      : null;
    const lastMessage = db.prepare(`${MESSAGE_SELECT}
      WHERE m.chat_id = ? AND m.seq > ?
        AND NOT EXISTS (SELECT 1 FROM message_deletions md WHERE md.message_pk = m.id AND md.user_id = ?)
      ORDER BY m.seq DESC LIMIT 1`).get(chat.id, currentMembership.cleared_seq, userId) || null;
    const peerRead = chat.type === 1
      ? db.prepare(`SELECT last_read_seq FROM chat_members
                    WHERE chat_id = ? AND user_id <> ? LIMIT 1`).get(chat.id, userId)
      : null;
    const pendingRequestCount = chat.type !== 1 && currentMembership.role >= 2
      ? db.prepare(`SELECT COUNT(*) AS count FROM join_requests WHERE chat_id = ? AND status = 'pending'`)
        .get(chat.id).count
      : 0;
    const lastContent = lastMessage ? parseJson(lastMessage.content_json, {}) : {};
    return {
      id: chat.id,
      chat_id: chat.id,
      type: chat.type,
      name: other ? other.nickname : chat.name,
      avatar: other ? other.avatar : chat.avatar,
      description: chat.description,
      username: chat.username || '',
      owner_id: owner?.uuid || '',
      owner_uuid: owner?.uuid || '',
      target_id: other?.uuid || '',
      target_uuid: other?.uuid || '',
      target: serializeUser(other),
      is_public: !!chat.is_public,
      member_count: memberCount,
      my_role: currentMembership.role,
      can_send_message: chat.type === 1 ? true : !!chat.can_send_message,
      can_send_media: chat.type === 1 ? true : !!chat.can_send_media,
      can_send_links: chat.type === 1 ? true : !!chat.can_send_links,
      can_add_members: chat.type === 1 ? false : !!chat.can_add_members,
      can_pin_messages: chat.type === 1 ? true : !!chat.can_pin_messages,
      member_protection: !!chat.member_protection,
      join_approval: !!chat.join_approval,
      invite_link: '',
      pending_request: pendingRequestCount > 0,
      pending_request_count: pendingRequestCount,
      is_pinned: !!currentMembership.is_pinned,
      is_muted: !!currentMembership.is_muted,
      is_hidden: !!currentMembership.is_hidden,
      unread_count: currentMembership.unread_count,
      last_read_seq: currentMembership.last_read_seq,
      peer_last_read_seq: peerRead?.last_read_seq || 0,
      last_msg_seq: chat.last_msg_seq,
      last_msg_type: lastMessage?.type || 1,
      last_msg_text: lastMessage
        ? messagePreview(lastMessage.type, lastContent, !!lastMessage.revoked_at)
        : '',
      last_msg_sender: lastMessage?.sender_name || '',
      last_msg_time: lastMessage?.created_at || null,
      created_at: chat.created_at,
      updated_at: chat.updated_at,
    };
  }

  function serializeMessage(row, viewerId) {
    const ownMembership = membership(row.chat_id, viewerId);
    let isRead = false;
    if (row.sender_id === viewerId) {
      const peer = db.prepare(`SELECT MAX(last_read_seq) AS seq FROM chat_members
                               WHERE chat_id = ? AND user_id <> ?`).get(row.chat_id, viewerId);
      isRead = Number(peer?.seq || 0) >= row.seq;
    } else {
      isRead = Number(ownMembership?.last_read_seq || 0) >= row.seq;
    }
    const reactions = db.prepare(`SELECT r.emoji, u.uuid AS user_id, u.nickname AS user_name
                                  FROM message_reactions r JOIN users u ON u.id = r.user_id
                                  WHERE r.message_pk = ? ORDER BY r.created_at, r.emoji, u.id`).all(row.id);
    return {
      id: row.msg_id,
      msg_id: row.msg_id,
      message_id: row.msg_id,
      chat_id: row.chat_id,
      seq: row.seq,
      msg_seq: row.seq,
      sender_id: row.sender_uuid,
      sender_uuid: row.sender_uuid,
      sender_name: row.sender_name,
      sender_avatar: row.sender_avatar,
      type: row.type,
      content: parseJson(row.content_json, {}),
      reply_to: parseJson(row.reply_to_json, null),
      mentions: parseJson(row.mentions_json, []),
      e2ee: parseJson(row.e2ee_json, null),
      reactions,
      created_at: row.created_at,
      is_edited: !!row.edited_at,
      edited_at: row.edited_at,
      edited_by: row.edited_by_uuid || '',
      status: isRead ? 3 : 2,
      is_read: isRead,
      is_revoked: !!row.revoked_at,
      revoked_at: row.revoked_at,
      revoked_by: row.revoked_by_uuid || '',
    };
  }

  function broadcastMessage(row) {
    broadcastChat(row.chat_id, 'new_message', (userId) => ({
      message: serializeMessage(row, userId),
      chat_id: row.chat_id,
      last_msg_seq: row.seq,
    }));
  }

  function countUnread(chatId, userId) {
    return db.prepare(`SELECT COUNT(*) AS count FROM messages m
                       JOIN chat_members cm ON cm.chat_id = m.chat_id AND cm.user_id = ?
                       WHERE m.chat_id = ? AND m.sender_id <> ? AND m.seq > cm.last_read_seq
                         AND m.seq > cm.cleared_seq
                         AND NOT EXISTS (SELECT 1 FROM message_deletions md
                                         WHERE md.message_pk = m.id AND md.user_id = ?)`)
      .get(userId, chatId, userId, userId).count;
  }

  function markRead(user, chatId, requestedSeq) {
    const { chat } = requireMembership(chatId, user.id);
    const requested = requestedSeq == null || requestedSeq === ''
      ? chat.last_msg_seq
      : Number(requestedSeq);
    if (!Number.isInteger(requested) || requested < 0) {
      throw new HttpError(400, 'msg_seq 必须是非负整数');
    }
    const readSeq = Math.min(requested, chat.last_msg_seq);
    transaction(db, () => {
      db.prepare(`UPDATE chat_members
                  SET last_read_seq = MAX(last_read_seq, ?)
                  WHERE chat_id = ? AND user_id = ?`).run(readSeq, chatId, user.id);
      db.prepare('UPDATE chat_members SET unread_count = ? WHERE chat_id = ? AND user_id = ?')
        .run(countUnread(chatId, user.id), chatId, user.id);
    });
    const data = {
      chat_id: chatId,
      user_id: user.uuid,
      reader_id: user.uuid,
      msg_seq: readSeq,
      last_read_seq: readSeq,
    };
    broadcastChat(chatId, 'read_receipt', data);
    return { ...data, unread_count: countUnread(chatId, user.id) };
  }

  function contactView(row) {
    const user = serializeUser(row);
    return {
      ...user,
      remark: row.contact_remark || '',
      contact_created_at: row.contact_created_at,
      user: { ...user },
      contact: { ...user },
    };
  }

  function getContactRow(userId, targetId) {
    return db.prepare(`SELECT u.*, c.remark AS contact_remark, c.created_at AS contact_created_at
                       FROM contacts c JOIN users u ON u.id = c.contact_id
                       WHERE c.user_id = ? AND c.contact_id = ?`).get(userId, targetId) || null;
  }

  function serializeRequest(request, viewerId) {
    const incoming = request.target_id === viewerId;
    const other = getUserById(db, incoming ? request.requester_id : request.target_id);
    const user = serializeUser(other);
    return {
      ...user,
      id: request.id,
      request_id: request.id,
      user_id: other.uuid,
      requester_id: getUserById(db, request.requester_id).uuid,
      target_id: getUserById(db, request.target_id).uuid,
      direction: incoming ? 'incoming' : 'outgoing',
      status: request.status,
      remark: request.remark,
      message: request.remark,
      created_at: request.created_at,
      updated_at: request.updated_at,
    };
  }

  function acceptContactRequest(request, user) {
    const result = transaction(db, () => {
      const current = db.prepare('SELECT * FROM contact_requests WHERE id = ?').get(request.id);
      if (!current || current.target_id !== user.id) throw new HttpError(404, '好友申请不存在');
      if (current.status !== 'pending') throw new HttpError(409, '好友申请已处理');
      const timestamp = now();
      db.prepare(`UPDATE contact_requests SET status = 'accepted', updated_at = ? WHERE id = ?`)
        .run(timestamp, current.id);
      db.prepare(`INSERT INTO contacts (user_id, contact_id, remark, created_at) VALUES (?, ?, ?, ?)
                  ON CONFLICT(user_id, contact_id) DO UPDATE SET remark = excluded.remark`)
        .run(current.requester_id, current.target_id, current.remark, timestamp);
      db.prepare(`INSERT INTO contacts (user_id, contact_id, remark, created_at) VALUES (?, ?, '', ?)
                  ON CONFLICT(user_id, contact_id) DO NOTHING`)
        .run(current.target_id, current.requester_id, timestamp);
      return db.prepare('SELECT * FROM contact_requests WHERE id = ?').get(current.id);
    });
    const requesterId = result.requester_id;
    const targetId = result.target_id;
    sendToUser(targetId, 'friend_added', { user_id: getUserById(db, requesterId).uuid });
    sendToUser(requesterId, 'friend_added', { user_id: getUserById(db, targetId).uuid });
    return result;
  }

  app.disable('x-powered-by');
  app.use((req, res, next) => {
    const origin = req.get('Origin');
    if (origin && isAllowedOrigin(origin)) {
      res.setHeader('Access-Control-Allow-Origin', origin);
      res.setHeader('Vary', 'Origin');
      res.setHeader('Access-Control-Allow-Methods', 'GET,POST,PUT,DELETE,OPTIONS');
      res.setHeader('Access-Control-Allow-Headers', 'Authorization,Content-Type,X-Requested-With');
      res.setHeader('Access-Control-Max-Age', '600');
    }
    if (req.method === 'OPTIONS') return res.sendStatus(204);
    next();
  });
  app.use(express.json({ limit: '2mb' }));
  app.use('/uploads', (req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Cross-Origin-Resource-Policy', 'cross-origin');
    next();
  }, express.static(uploadsDir, { dotfiles: 'deny', index: false, maxAge: '1h' }));

  const api = express.Router();
  api.get('/ping', (_req, res) => ok(res, { status: 'pong' }));
  api.get('/app/settings', (_req, res) => ok(res, SYSTEM_SETTINGS));
  api.get('/system/settings', (_req, res) => ok(res, SYSTEM_SETTINGS));
  api.get('/app/discovery', (_req, res) => {
    const list = db.prepare(`SELECT id, title, url, icon_url, open_mode FROM discovery_entries
                             WHERE enabled = 1 ORDER BY sort_order, id`).all();
    ok(res, { list });
  });

  api.post('/auth/register', asyncRoute(async (req, res) => {
    const username = requireString(req.body?.username, '用户名', 32, 3);
    if (!/^[A-Za-z0-9_]+$/.test(username)) {
      throw new HttpError(400, '用户名只能包含字母、数字和下划线');
    }
    const password = String(req.body?.password || '');
    if (password.length < 6 || password.length > 128) {
      throw new HttpError(400, '密码长度应为 6-128 个字符');
    }
    const nickname = requireString(req.body?.nickname || username, '昵称', 50);
    if (db.prepare('SELECT 1 FROM users WHERE username = ? COLLATE NOCASE').get(username)) {
      throw new HttpError(409, '用户名已存在');
    }
    const passwordHash = await bcrypt.hash(password, 10);
    const timestamp = now();
    const user = {
      uuid: crypto.randomUUID(),
      username,
      nickname,
    };
    try {
      const result = db.prepare(`INSERT INTO users
        (uuid, username, password_hash, nickname, created_at, updated_at)
        VALUES (?, ?, ?, ?, ?, ?)`)
        .run(user.uuid, username, passwordHash, nickname, timestamp, timestamp);
      user.id = Number(result.lastInsertRowid);
    } catch (error) {
      if (String(error.code).includes('CONSTRAINT')) throw new HttpError(409, '用户名已存在');
      throw error;
    }
    const storedUser = getUserById(db, user.id);
    recordDevice(storedUser, req.body, req.ip);
    const token = issueToken(storedUser, req.body);
    ok(res, { token, access_token: token, user: serializeUser(storedUser) });
  }));

  api.post('/auth/login', asyncRoute(async (req, res) => {
    const username = requireString(req.body?.username, '用户名', 32);
    const password = String(req.body?.password || '');
    const user = db.prepare('SELECT * FROM users WHERE username = ? COLLATE NOCASE').get(username);
    if (!user || !(await bcrypt.compare(password, user.password_hash))) {
      throw new HttpError(401, '用户名或密码错误', 401);
    }
    if (user.is_banned) throw new HttpError(403, '账号已被封禁', 403);
    recordDevice(user, req.body, req.ip);
    const token = issueToken(user, req.body);
    ok(res, { token, access_token: token, user: serializeUser(user) });
  }));

  api.post('/auth/refresh', (req, res) => {
    const token = bearerToken(req);
    if (!token) throw new HttpError(401, '缺少 Token', 401);
    const { user, payload } = verifyToken(token, true);
    const refreshed = issueToken(user, {
      device_id: payload.device_id,
      device_type: payload.device_type,
    });
    ok(res, { token: refreshed, access_token: refreshed, user: serializeUser(user) });
  });

  api.get('/call/pending', optionalAuth, (req, res) => {
    if (!req.user) return ok(res, null);
    const call = db.prepare(`SELECT c.*, caller.uuid AS caller_uuid, callee.uuid AS callee_uuid
                             FROM calls c
                             JOIN users caller ON caller.id = c.caller_id
                             JOIN users callee ON callee.id = c.callee_id
                             WHERE c.callee_id = ? AND c.status = 'pending'
                             ORDER BY c.created_at DESC LIMIT 1`).get(req.user.id) || null;
    ok(res, call ? {
      id: call.id,
      call_id: call.id,
      caller_id: call.caller_uuid,
      callee_id: call.callee_uuid,
      target_user_id: call.caller_uuid,
      call_type: call.call_type,
      status: call.status,
      created_at: call.created_at,
    } : null);
  });

  api.use(auth);

  api.get('/user/e2ee/key-backup', (req, res) => {
    const row = db.prepare('SELECT backup FROM e2ee_backups WHERE user_id = ?').get(req.user.id);
    ok(res, { backup: row?.backup || '' });
  });

  api.put('/user/e2ee/key-backup', (req, res) => {
    const backup = String(req.body?.backup || '');
    if (!backup || backup.length > 1_500_000) throw new HttpError(400, '密钥备份为空或过大');
    db.prepare(`INSERT INTO e2ee_backups (user_id, backup, updated_at) VALUES (?, ?, ?)
                ON CONFLICT(user_id) DO UPDATE SET backup = excluded.backup, updated_at = excluded.updated_at`)
      .run(req.user.id, backup, now());
    ok(res, { saved: true });
  });

  api.put('/user/e2ee/device-key', (req, res) => {
    const publicKey = typeof req.body?.public_key === 'string'
      ? req.body.public_key
      : JSON.stringify(req.body?.public_key || '');
    const algo = String(req.body?.algo || '');
    if (!publicKey || publicKey.length > 16_384 || !algo || algo.length > 64) {
      throw new HttpError(400, '设备公钥或算法无效');
    }
    const deviceId = String(req.tokenPayload.device_id || 'web-default').slice(0, 128);
    const deviceType = String(req.tokenPayload.device_type || 'web').slice(0, 32);
    db.prepare(`INSERT INTO e2ee_device_keys
                (user_id, device_id, device_type, public_key, algo, updated_at) VALUES (?, ?, ?, ?, ?, ?)
                ON CONFLICT(user_id, device_id) DO UPDATE SET public_key = excluded.public_key,
                algo = excluded.algo, device_type = excluded.device_type, updated_at = excluded.updated_at`)
      .run(req.user.id, deviceId, deviceType, publicKey, algo, now());
    ok(res, { device_id: deviceId, device_type: deviceType, public_key: publicKey, algo });
  });

  api.get('/message/e2ee/device-keys', (req, res) => {
    const chatId = String(req.query.chat_id || '');
    requireMembership(chatId, req.user.id);
    const members = db.prepare(`SELECT u.uuid FROM chat_members cm JOIN users u ON u.id = cm.user_id
                                WHERE cm.chat_id = ?`).all(chatId).map((row) => row.uuid);
    const devices = db.prepare(`SELECT u.uuid AS user_id, k.device_id, k.device_type, k.public_key, k.algo
                                FROM e2ee_device_keys k JOIN users u ON u.id = k.user_id
                                JOIN chat_members cm ON cm.user_id = k.user_id AND cm.chat_id = ?
                                ORDER BY u.uuid, k.device_id`).all(chatId);
    ok(res, { members, devices });
  });

  api.get('/user/me', (req, res) => ok(res, serializeUser(req.user)));

  api.post('/report', (req, res) => {
    const targetType = String(req.body?.target_type || 'user').trim().toLowerCase();
    if (!['user', 'group', 'chat', 'message', 'moment'].includes(targetType)) {
      throw new HttpError(400, '举报对象类型无效');
    }
    const targetId = requireString(req.body?.target_id, '举报对象', 200);
    const reason = requireString(req.body?.reason, '举报原因', 200);
    const description = String(req.body?.description || '').trim().slice(0, 2000);
    const timestamp = now();
    const result = db.prepare(`INSERT INTO reports
      (reporter_id, target_type, target_id, reason, description, status, created_at)
      VALUES (?, ?, ?, ?, ?, 'pending', ?)`)
      .run(req.user.id, targetType, targetId, reason, description, timestamp);
    ok(res, { id: Number(result.lastInsertRowid), status: 'pending', created_at: timestamp });
  });
  const preferenceFields = [
    'last_seen_visibility', 'phone_visibility', 'group_invite_permission',
    'allow_phone_search', 'allow_short_id_search', 'device_lock_enabled',
    'notification_enabled', 'message_notifications', 'notifications', 'privacy',
    'push_enabled', 'sound_enabled', 'vibration_enabled', 'show_preview',
  ];
  api.put('/user/me', (req, res) => {
    const body = req.body || {};
    const values = [];
    const assignments = [];
    const fields = [
      ['nickname', 'nickname'],
      ['avatar', 'avatar'],
      ['bio', 'bio'],
      ['phone', 'phone'],
      ['emoji_avatar', 'emoji_avatar'],
      ['nickname_color', 'nickname_color'],
    ];
    const aliases = { avatar: 'faceURL', bio: 'signature', phone: 'phoneNumber' };
    for (const [input, column] of fields) {
      const key = Object.hasOwn(body, input) ? input : aliases[input] && Object.hasOwn(body, aliases[input]) ? aliases[input] : null;
      if (!key) continue;
      const maximum = ['avatar', 'emoji_avatar'].includes(column) ? 2048 : column === 'bio' ? 1000 : column === 'phone' ? 32 : 100;
      const value = String(body[key] ?? '').trim();
      if (value.length > maximum) throw new HttpError(400, `${input} 过长`);
      if (column === 'nickname' && !value) throw new HttpError(400, '昵称不能为空');
      assignments.push(`${column} = ?`);
      values.push(value);
    }
    const preferences = parseJson(req.user.preferences_json, {});
    let preferencesChanged = false;
    for (const key of preferenceFields) {
      if (Object.hasOwn(body, key)) {
        preferences[key] = body[key];
        preferencesChanged = true;
      }
    }
    if (preferencesChanged) {
      assignments.push('preferences_json = ?');
      values.push(JSON.stringify(preferences));
    }
    if (assignments.length) {
      assignments.push('updated_at = ?');
      values.push(now(), req.user.id);
      db.prepare(`UPDATE users SET ${assignments.join(', ')} WHERE id = ?`).run(...values);
    }
    ok(res, serializeUser(getUserById(db, req.user.id)));
  });

  api.get('/user/search-all', (req, res) => {
    const keyword = String(req.query.keyword || '').trim().slice(0, 100);
    const requestedType = String(req.query.type || 'all').toLowerCase();
    const type = requestedType.replace(/s$/, '');
    if (!['all', 'user', 'group', 'channel'].includes(type)) {
      throw new HttpError(400, '不支持的搜索类型');
    }
    if (!keyword) return ok(res, { list: [], users: [], groups: [], channels: [], total: 0 });
    const pattern = likePattern(keyword);
    const users = type === 'all' || type === 'user'
      ? db.prepare(`SELECT * FROM users
                    WHERE username LIKE ? ESCAPE '\\' OR nickname LIKE ? ESCAPE '\\'
                       OR uuid LIKE ? ESCAPE '\\' OR phone LIKE ? ESCAPE '\\'
                    ORDER BY id LIMIT 50`).all(pattern, pattern, pattern, pattern).map((user) => ({
        ...serializeUser(user),
        type: 'user',
        is_contact: !!db.prepare('SELECT 1 FROM contacts WHERE user_id = ? AND contact_id = ?')
          .get(req.user.id, user.id),
        has_pending_request: !!db.prepare(`SELECT 1 FROM contact_requests
          WHERE requester_id = ? AND target_id = ? AND status = 'pending'`).get(req.user.id, user.id),
      }))
      : [];
    const chatTypes = type === 'all' ? [2, 3] : type === 'group' ? [2] : type === 'channel' ? [3] : [];
    const chats = chatTypes.length
      ? db.prepare(`SELECT c.*,
                      EXISTS(SELECT 1 FROM chat_members WHERE chat_id = c.id AND user_id = ?) AS is_member,
                      (SELECT COUNT(*) FROM chat_members WHERE chat_id = c.id) AS member_count
                    FROM chats c
                    WHERE c.type IN (${chatTypes.map(() => '?').join(',')})
                      AND (c.is_public = 1 OR EXISTS(
                        SELECT 1 FROM chat_members WHERE chat_id = c.id AND user_id = ?
                      ))
                      AND (c.name LIKE ? ESCAPE '\\' OR c.description LIKE ? ESCAPE '\\')
                    ORDER BY c.created_at DESC LIMIT 50`)
        .all(req.user.id, ...chatTypes, req.user.id, pattern, pattern)
        .map((chat) => ({
          id: chat.id,
          chat_id: chat.id,
          type: chat.type === 3 ? 'channel' : 'group',
          chat_type: chat.type,
          name: chat.name,
          avatar: chat.avatar,
          description: chat.description,
          bio: chat.description,
          member_count: chat.member_count,
          is_member: !!chat.is_member,
          is_public: !!chat.is_public,
        }))
      : [];
    const groups = chats.filter((chat) => chat.type === 'group');
    const channels = chats.filter((chat) => chat.type === 'channel');
    ok(res, { list: [...users, ...groups, ...channels], users, groups, channels, total: users.length + chats.length });
  });

  function privacyView(user) {
    const preferences = parseJson(user.preferences_json, {});
    return {
      last_seen_visibility: preferences.last_seen_visibility || '所有人',
      phone_visibility: preferences.phone_visibility || '联系人',
      group_invite_permission: preferences.group_invite_permission || '所有人',
      allow_phone_search: preferences.allow_phone_search !== false,
      allow_short_id_search: preferences.allow_short_id_search !== false,
      device_lock_enabled: !!preferences.device_lock_enabled,
      two_step_enabled: false,
    };
  }

  api.get('/user/privacy', (req, res) => ok(res, privacyView(req.user)));

  api.put('/user/privacy', (req, res) => {
    const body = req.body || {};
    const preferences = parseJson(req.user.preferences_json, {});
    const fields = {
      last_seen_visibility: 'lastSeenVisibility',
      phone_visibility: 'phoneVisibility',
      group_invite_permission: 'groupInvitePermission',
      allow_phone_search: 'allowPhoneSearch',
      allow_short_id_search: 'allowShortIdSearch',
      device_lock_enabled: 'deviceLockEnabled',
    };
    for (const [field, alias] of Object.entries(fields)) {
      const key = Object.hasOwn(body, field) ? field : Object.hasOwn(body, alias) ? alias : null;
      if (!key) continue;
      preferences[field] = ['allow_phone_search', 'allow_short_id_search', 'device_lock_enabled'].includes(field)
        ? booleanValue(body[key], true)
        : String(body[key] ?? '').slice(0, 32);
    }
    db.prepare('UPDATE users SET preferences_json = ?, updated_at = ? WHERE id = ?')
      .run(JSON.stringify(preferences), now(), req.user.id);
    ok(res, privacyView(getUserById(db, req.user.id)));
  });

  api.get('/user/blocked', (req, res) => {
    const rows = db.prepare(`SELECT u.*, b.created_at AS blocked_at FROM blocked_users b
                             JOIN users u ON u.id = b.blocked_id WHERE b.user_id = ?
                             ORDER BY b.created_at DESC, u.id DESC`).all(req.user.id);
    ok(res, { list: rows.map((row) => ({ ...serializeUser(row), blocked_at: row.blocked_at })), total: rows.length });
  });

  api.post('/user/blocked', (req, res) => {
    const target = getUserByRef(db, req.body?.user_id);
    if (!target) throw new HttpError(404, '用户不存在');
    if (target.id === req.user.id) throw new HttpError(400, '不能拉黑自己');
    db.prepare(`INSERT INTO blocked_users (user_id, blocked_id, created_at) VALUES (?, ?, ?)
                ON CONFLICT(user_id, blocked_id) DO NOTHING`).run(req.user.id, target.id, now());
    ok(res, { blocked: true, user_id: target.uuid, user: serializeUser(target) });
  });

  api.delete('/user/blocked/:id', (req, res) => {
    const target = getUserByRef(db, req.params.id);
    if (!target) throw new HttpError(404, '用户不存在');
    const result = db.prepare('DELETE FROM blocked_users WHERE user_id = ? AND blocked_id = ?')
      .run(req.user.id, target.id);
    if (!result.changes) throw new HttpError(404, '该用户不在黑名单中');
    ok(res, { blocked: false, deleted: true, user_id: target.uuid });
  });

  api.get('/user/devices', (req, res) => {
    const currentDeviceId = String(req.tokenPayload.device_id || 'web-default');
    const devices = db.prepare(`SELECT * FROM devices WHERE user_id = ? AND revoked_at IS NULL
                                ORDER BY last_active DESC, id DESC`).all(req.user.id).map((device) => ({
      id: device.id,
      device_id: device.device_id,
      device_type: device.device_type,
      device_name: device.device_name,
      ip: device.ip,
      location: device.location,
      is_current: device.device_id === currentDeviceId,
      last_active: device.last_active,
      created_at: device.created_at,
    }));
    ok(res, { list: devices, devices, total: devices.length });
  });

  api.delete('/user/devices/:deviceId', (req, res) => {
    const timestamp = now();
    const result = db.prepare(`UPDATE devices SET revoked_at = ?
                               WHERE user_id = ? AND device_id = ? AND revoked_at IS NULL`)
      .run(timestamp, req.user.id, String(req.params.deviceId));
    if (!result.changes) throw new HttpError(404, '登录设备不存在');
    ok(res, { deleted: true, device_id: req.params.deviceId });
  });

  api.post('/user/devices/terminate-others', (req, res) => {
    const currentDeviceId = String(req.tokenPayload.device_id || 'web-default');
    const result = db.prepare(`UPDATE devices SET revoked_at = ?
                               WHERE user_id = ? AND device_id <> ? AND revoked_at IS NULL`)
      .run(now(), req.user.id, currentDeviceId);
    ok(res, { terminated: result.changes });
  });

  api.post('/user/push-token', (req, res) => {
    const pushToken = requireString(req.body?.push_token, '推送 Token', 4096);
    const deviceId = String(req.tokenPayload.device_id || 'web-default');
    const deviceType = String(req.body?.device_type || req.tokenPayload.device_type || 'web').slice(0, 32);
    const pushChannel = String(req.body?.push_channel || '').slice(0, 64);
    const timestamp = now();
    db.prepare(`INSERT INTO push_tokens
      (user_id, device_id, push_token, device_type, push_channel, created_at, updated_at)
      VALUES (?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT(user_id, device_id) DO UPDATE SET push_token = excluded.push_token,
        device_type = excluded.device_type, push_channel = excluded.push_channel, updated_at = excluded.updated_at`)
      .run(req.user.id, deviceId, pushToken, deviceType, pushChannel, timestamp, timestamp);
    ok(res, { saved: true, device_id: deviceId });
  });

  api.delete('/user/push-token', (req, res) => {
    const deviceId = String(req.tokenPayload.device_id || 'web-default');
    if (req.body?.push_token) {
      db.prepare('DELETE FROM push_tokens WHERE user_id = ? AND push_token = ?')
        .run(req.user.id, String(req.body.push_token));
    } else {
      db.prepare('DELETE FROM push_tokens WHERE user_id = ? AND device_id = ?').run(req.user.id, deviceId);
    }
    ok(res, { deleted: true, device_id: deviceId });
  });

  api.put('/user/push-settings', (req, res) => {
    const preferences = parseJson(req.user.preferences_json, {});
    if (Object.hasOwn(req.body || {}, 'show_preview')) preferences.show_preview = !!req.body.show_preview;
    db.prepare('UPDATE users SET preferences_json = ?, updated_at = ? WHERE id = ?')
      .run(JSON.stringify(preferences), now(), req.user.id);
    ok(res, { saved: true, show_preview: preferences.show_preview !== false });
  });

  function calculateNextRun(schedule) {
    const [hours, minutes] = schedule.time_of_day.split(':').map(Number);
    const offset = Number(schedule.timezone_offset || 0) * 60000;
    if (schedule.repeat_type === 'once') {
      const timestamp = Date.parse(`${schedule.scheduled_date}T${schedule.time_of_day}:00.000Z`) - offset;
      return Number.isFinite(timestamp) ? new Date(timestamp).toISOString() : '';
    }
    const shiftedNow = new Date(Date.now() + offset);
    for (let dayOffset = 0; dayOffset <= 7; dayOffset += 1) {
      const localDate = new Date(shiftedNow.getTime() + dayOffset * 86400000);
      const weekday = localDate.getUTCDay() || 7;
      if (schedule.repeat_type === 'weekly'
        && !schedule.weekdays.includes(weekday)
        && !(weekday === 7 && schedule.weekdays.includes(0))) continue;
      const timestamp = Date.UTC(
        localDate.getUTCFullYear(), localDate.getUTCMonth(), localDate.getUTCDate(), hours, minutes, 0, 0,
      ) - offset;
      if (timestamp > Date.now()) return new Date(timestamp).toISOString();
    }
    return '';
  }

  function serializeScheduled(row) {
    if (!row) return null;
    const recipient = row.recipient_id ? getUserById(db, row.recipient_id) : null;
    return {
      id: row.id,
      uuid: row.id,
      chat_id: row.chat_id,
      chat_uuid: row.chat_id,
      recipient_id: recipient?.uuid || '',
      content: row.content,
      repeat_type: row.repeat_type,
      scheduled_date: row.scheduled_date,
      time_of_day: row.time_of_day,
      weekdays: parseJson(row.weekdays_json, []),
      timezone_offset: row.timezone_offset,
      next_run_at: row.next_run_at,
      last_run_at: row.last_run_at,
      last_error: row.last_error,
      enabled: !!row.enabled,
      created_at: row.created_at,
      updated_at: row.updated_at,
    };
  }

  function scheduleInput(body, user, existing = null) {
    const source = { ...(existing ? serializeScheduled(existing) : {}), ...(body || {}) };
    const chatId = String(source.chat_id || source.chat_uuid || '');
    requireMembership(chatId, user.id);
    const content = requireString(source.content, '消息内容', 10000);
    const repeatType = String(source.repeat_type || 'once');
    if (!['once', 'daily', 'weekly'].includes(repeatType)) throw new HttpError(400, '重复类型无效');
    const scheduledDate = String(source.scheduled_date || '');
    if (repeatType === 'once' && !/^\d{4}-\d{2}-\d{2}$/.test(scheduledDate)) {
      throw new HttpError(400, '单次定时消息需要有效日期');
    }
    const timeOfDay = String(source.time_of_day || '');
    const timeMatch = /^(\d{2}):(\d{2})$/.exec(timeOfDay);
    if (!timeMatch || Number(timeMatch[1]) > 23 || Number(timeMatch[2]) > 59) {
      throw new HttpError(400, '定时消息时间无效');
    }
    const weekdays = Array.isArray(source.weekdays)
      ? [...new Set(source.weekdays.map(Number).filter((day) => Number.isInteger(day) && day >= 0 && day <= 7))]
      : [];
    if (repeatType === 'weekly' && !weekdays.length) throw new HttpError(400, '每周定时消息至少选择一天');
    const timezoneOffset = Number(source.timezone_offset || 0);
    if (!Number.isFinite(timezoneOffset) || Math.abs(timezoneOffset) > 840) throw new HttpError(400, '时区偏移无效');
    let recipientId = null;
    if (source.recipient_id) {
      const recipient = getUserByRef(db, source.recipient_id);
      if (!recipient) throw new HttpError(404, '接收人不存在');
      recipientId = recipient.id;
    }
    const result = {
      chatId,
      recipientId,
      content,
      repeatType,
      scheduledDate: repeatType === 'once' ? scheduledDate : '',
      timeOfDay,
      weekdays: repeatType === 'weekly' ? weekdays : [],
      timezoneOffset,
      enabled: booleanValue(source.enabled, true),
    };
    result.nextRunAt = result.enabled ? calculateNextRun({
      repeat_type: result.repeatType,
      scheduled_date: result.scheduledDate,
      time_of_day: result.timeOfDay,
      weekdays: result.weekdays,
      timezone_offset: result.timezoneOffset,
    }) : '';
    return result;
  }

  api.get('/user/scheduled-messages', (req, res) => {
    const rows = db.prepare('SELECT * FROM scheduled_messages WHERE user_id = ? ORDER BY created_at DESC, id DESC').all(req.user.id);
    ok(res, { list: rows.map(serializeScheduled), total: rows.length });
  });

  api.post('/user/scheduled-messages', (req, res) => {
    const input = scheduleInput(req.body, req.user);
    const id = crypto.randomUUID();
    const timestamp = now();
    db.prepare(`INSERT INTO scheduled_messages
      (id, user_id, chat_id, recipient_id, content, repeat_type, scheduled_date, time_of_day,
       weekdays_json, timezone_offset, next_run_at, enabled, created_at, updated_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`)
      .run(id, req.user.id, input.chatId, input.recipientId, input.content, input.repeatType,
        input.scheduledDate, input.timeOfDay, JSON.stringify(input.weekdays), input.timezoneOffset,
        input.nextRunAt, input.enabled ? 1 : 0, timestamp, timestamp);
    ok(res, serializeScheduled(db.prepare('SELECT * FROM scheduled_messages WHERE id = ?').get(id)));
  });

  api.put('/user/scheduled-messages/:id', (req, res) => {
    const existing = db.prepare('SELECT * FROM scheduled_messages WHERE id = ? AND user_id = ?')
      .get(req.params.id, req.user.id);
    if (!existing) throw new HttpError(404, '定时消息不存在');
    const input = scheduleInput(req.body, req.user, existing);
    db.prepare(`UPDATE scheduled_messages SET chat_id = ?, recipient_id = ?, content = ?, repeat_type = ?,
      scheduled_date = ?, time_of_day = ?, weekdays_json = ?, timezone_offset = ?, next_run_at = ?,
      enabled = ?, updated_at = ? WHERE id = ? AND user_id = ?`)
      .run(input.chatId, input.recipientId, input.content, input.repeatType, input.scheduledDate,
        input.timeOfDay, JSON.stringify(input.weekdays), input.timezoneOffset, input.nextRunAt,
        input.enabled ? 1 : 0, now(), existing.id, req.user.id);
    ok(res, serializeScheduled(db.prepare('SELECT * FROM scheduled_messages WHERE id = ?').get(existing.id)));
  });

  api.delete('/user/scheduled-messages/:id', (req, res) => {
    const result = db.prepare('DELETE FROM scheduled_messages WHERE id = ? AND user_id = ?')
      .run(req.params.id, req.user.id);
    if (!result.changes) throw new HttpError(404, '定时消息不存在');
    ok(res, { deleted: true, id: req.params.id });
  });

  function emojiStoreView(userId) {
    const row = db.prepare('SELECT * FROM emoji_store WHERE user_id = ?').get(userId);
    return {
      installed_pack_ids: parseJson(row?.installed_pack_ids_json, []),
      favorite_codes: parseJson(row?.favorite_codes_json, []),
      custom_emojis: parseJson(row?.custom_emojis_json, []),
      base_updated_at: row?.base_updated_at || '',
      updated_at: row?.updated_at || '',
    };
  }

  api.get('/user/emoji-store', (req, res) => ok(res, emojiStoreView(req.user.id)));

  api.put('/user/emoji-store', (req, res) => {
    const installed = Array.isArray(req.body?.installed_pack_ids) ? req.body.installed_pack_ids.slice(0, 500).map(String) : [];
    const favorites = Array.isArray(req.body?.favorite_codes) ? req.body.favorite_codes.slice(0, 1000).map(String) : [];
    const custom = Array.isArray(req.body?.custom_emojis) ? req.body.custom_emojis.slice(0, 500) : [];
    const customJson = JSON.stringify(custom);
    if (Buffer.byteLength(customJson) > 1_000_000) throw new HttpError(413, '自定义表情数据过大');
    const timestamp = now();
    db.prepare(`INSERT INTO emoji_store
      (user_id, installed_pack_ids_json, favorite_codes_json, custom_emojis_json, base_updated_at, updated_at)
      VALUES (?, ?, ?, ?, ?, ?)
      ON CONFLICT(user_id) DO UPDATE SET installed_pack_ids_json = excluded.installed_pack_ids_json,
        favorite_codes_json = excluded.favorite_codes_json, custom_emojis_json = excluded.custom_emojis_json,
        base_updated_at = excluded.base_updated_at, updated_at = excluded.updated_at`)
      .run(req.user.id, JSON.stringify(installed), JSON.stringify(favorites), customJson,
        String(req.body?.base_updated_at || '').slice(0, 100), timestamp);
    ok(res, emojiStoreView(req.user.id));
  });

  api.get('/user/emoji-store/catalog', (req, res) => {
    const list = db.prepare('SELECT * FROM emoji_catalog ORDER BY sort_order, id').all().map((pack) => ({
      id: pack.id,
      name: pack.name,
      preview_emoji: pack.preview_emoji,
      preview_file: pack.preview_file,
      sticker_files: parseJson(pack.sticker_files_json, []),
      is_built_in: !!pack.is_built_in,
    }));
    ok(res, { list, total: list.length });
  });

  api.get('/user/:id', (req, res) => {
    const user = getUserByRef(db, req.params.id);
    if (!user) throw new HttpError(404, '用户不存在');
    ok(res, {
      ...serializeUser(user),
      is_contact: !!db.prepare('SELECT 1 FROM contacts WHERE user_id = ? AND contact_id = ?')
        .get(req.user.id, user.id),
    });
  });

  api.get('/contact/list', (req, res) => {
    const { page, pageSize, offset } = pagination(req.query);
    const total = db.prepare('SELECT COUNT(*) AS count FROM contacts WHERE user_id = ?').get(req.user.id).count;
    const rows = db.prepare(`SELECT u.*, c.remark AS contact_remark, c.created_at AS contact_created_at
                             FROM contacts c JOIN users u ON u.id = c.contact_id
                             WHERE c.user_id = ? ORDER BY c.created_at DESC, u.id DESC
                             LIMIT ? OFFSET ?`).all(req.user.id, pageSize, offset);
    ok(res, { list: rows.map(contactView), total, page, page_size: pageSize });
  });

  api.post('/contact/add', (req, res) => {
    const target = getUserByRef(db, req.body?.user_id);
    if (!target) throw new HttpError(404, '用户不存在');
    if (target.id === req.user.id) throw new HttpError(400, '不能添加自己为好友');
    const remark = String(req.body?.remark || '').trim().slice(0, 100);
    const existing = getContactRow(req.user.id, target.id);
    if (existing) return ok(res, { already_contact: true, contact: contactView(existing), request: null });
    const timestamp = now();
    transaction(db, () => {
      db.prepare(`INSERT INTO contact_requests (requester_id, target_id, remark, status, created_at, updated_at)
                  VALUES (?, ?, ?, 'pending', ?, ?)
                  ON CONFLICT(requester_id, target_id) DO UPDATE SET
                    remark = excluded.remark, status = 'pending', updated_at = excluded.updated_at`)
        .run(req.user.id, target.id, remark, timestamp, timestamp);
    });
    const request = db.prepare('SELECT * FROM contact_requests WHERE requester_id = ? AND target_id = ?')
      .get(req.user.id, target.id);
    sendToUser(target.id, 'friend_request', serializeRequest(request, target.id));
    ok(res, { request: serializeRequest(request, req.user.id), already_contact: false });
  });

  api.get('/contact/requests', (req, res) => {
    const direction = String(req.query.direction || 'all');
    if (!['all', 'incoming', 'outgoing', ''].includes(direction)) {
      throw new HttpError(400, 'direction 应为 incoming 或 outgoing');
    }
    const condition = direction === 'incoming'
      ? 'WHERE target_id = ?'
      : direction === 'outgoing'
        ? 'WHERE requester_id = ?'
        : 'WHERE target_id = ? OR requester_id = ?';
    const params = direction === 'incoming' || direction === 'outgoing'
      ? [req.user.id]
      : [req.user.id, req.user.id];
    const rows = db.prepare(`SELECT * FROM contact_requests ${condition} ORDER BY created_at DESC`).all(...params);
    ok(res, { list: rows.map((row) => serializeRequest(row, req.user.id)), total: rows.length });
  });

  api.post('/contact/requests/:requestId/accept', (req, res) => {
    const requestId = Number(req.params.requestId);
    if (!Number.isInteger(requestId)) throw new HttpError(400, '申请 ID 无效');
    const request = db.prepare('SELECT * FROM contact_requests WHERE id = ?').get(requestId);
    if (!request) throw new HttpError(404, '好友申请不存在');
    const accepted = acceptContactRequest(request, req.user);
    ok(res, { request: serializeRequest(accepted, req.user.id), accepted: true });
  });

  api.post('/contact/requests/:requestId/reject', (req, res) => {
    const requestId = Number(req.params.requestId);
    if (!Number.isInteger(requestId)) throw new HttpError(400, '申请 ID 无效');
    const timestamp = now();
    const result = db.prepare(`UPDATE contact_requests SET status = 'rejected', updated_at = ?
                               WHERE id = ? AND target_id = ? AND status = 'pending'`)
      .run(timestamp, requestId, req.user.id);
    if (!result.changes) throw new HttpError(404, '待处理好友申请不存在');
    const request = db.prepare('SELECT * FROM contact_requests WHERE id = ?').get(requestId);
    ok(res, { request: serializeRequest(request, req.user.id), rejected: true });
  });

  api.delete('/contact/:id', (req, res) => {
    const target = getUserByRef(db, req.params.id);
    if (!target) throw new HttpError(404, '用户不存在');
    transaction(db, () => {
      db.prepare('DELETE FROM contacts WHERE (user_id = ? AND contact_id = ?) OR (user_id = ? AND contact_id = ?)')
        .run(req.user.id, target.id, target.id, req.user.id);
    });
    ok(res, { deleted: true, user_id: target.uuid });
  });

  api.put('/contact/:id/remark', (req, res) => {
    const target = getUserByRef(db, req.params.id);
    if (!target) throw new HttpError(404, '用户不存在');
    const remark = String(req.body?.remark || '').trim().slice(0, 100);
    const result = db.prepare('UPDATE contacts SET remark = ? WHERE user_id = ? AND contact_id = ?')
      .run(remark, req.user.id, target.id);
    if (!result.changes) throw new HttpError(404, '联系人不存在');
    ok(res, contactView(getContactRow(req.user.id, target.id)));
  });

  function serializeMoment(row) {
    return {
      id: row.id,
      user_id: row.user_uuid,
      user_name: row.user_name,
      user_avatar: row.user_avatar,
      content: row.content,
      content_type: row.content_type,
      media_urls: parseJson(row.media_urls_json, []),
      video_thumbnail: row.video_thumbnail,
      topics: parseJson(row.topics_json, []),
      created_at: row.created_at,
      like_count: row.like_count,
      comment_count: row.comment_count,
      share_count: row.share_count,
      is_liked: !!row.is_liked,
      status: row.status,
      review_reason: row.review_reason,
    };
  }

  function momentRow(id, viewerId) {
    const momentId = Number(id);
    if (!Number.isInteger(momentId) || momentId < 1) throw new HttpError(404, '动态不存在');
    const row = db.prepare(`SELECT m.*, u.uuid AS user_uuid, u.nickname AS user_name, u.avatar AS user_avatar,
      (SELECT COUNT(*) FROM moment_likes ml WHERE ml.moment_id = m.id) AS like_count,
      (SELECT COUNT(*) FROM moment_comments mc WHERE mc.moment_id = m.id) AS comment_count,
      EXISTS(SELECT 1 FROM moment_likes own WHERE own.moment_id = m.id AND own.user_id = ?) AS is_liked
      FROM moments m JOIN users u ON u.id = m.user_id WHERE m.id = ?`).get(viewerId, momentId);
    if (!row || (row.status !== 1 && row.user_id !== viewerId)) throw new HttpError(404, '动态不存在');
    return row;
  }

  api.get('/moment/list', (req, res) => {
    const { page, pageSize, offset } = pagination(req.query, 20);
    const topic = String(req.query.topic || '').trim();
    let rows = db.prepare(`SELECT m.*, u.uuid AS user_uuid, u.nickname AS user_name, u.avatar AS user_avatar,
      (SELECT COUNT(*) FROM moment_likes ml WHERE ml.moment_id = m.id) AS like_count,
      (SELECT COUNT(*) FROM moment_comments mc WHERE mc.moment_id = m.id) AS comment_count,
      EXISTS(SELECT 1 FROM moment_likes own WHERE own.moment_id = m.id AND own.user_id = ?) AS is_liked
      FROM moments m JOIN users u ON u.id = m.user_id WHERE m.status = 1
      ORDER BY m.created_at DESC, m.id DESC`).all(req.user.id);
    if (topic) rows = rows.filter((row) => parseJson(row.topics_json, []).includes(topic));
    ok(res, {
      list: rows.slice(offset, offset + pageSize).map(serializeMoment),
      total: rows.length,
      page,
      page_size: pageSize,
      has_more: offset + pageSize < rows.length,
    });
  });

  api.post('/moment/publish', (req, res) => {
    const rawContent = String(req.body?.content ?? '').trim();
    if (rawContent.length > 5000) throw new HttpError(400, '动态内容过长');
    const mediaUrls = Array.isArray(req.body?.media_urls) ? req.body.media_urls.slice(0, 20).map(String) : [];
    const topics = Array.isArray(req.body?.topics) ? req.body.topics.slice(0, 20).map((topic) => String(topic).slice(0, 50)) : [];
    if (!rawContent && !mediaUrls.length) throw new HttpError(400, '动态内容不能为空');
    const content = filterSensitiveText(rawContent);
    const contentType = Number(req.body?.content_type || 1);
    const timestamp = now();
    const result = db.prepare(`INSERT INTO moments
      (user_id, content, content_type, media_urls_json, video_thumbnail, topics_json, status, created_at)
      VALUES (?, ?, ?, ?, ?, ?, 1, ?)`)
      .run(req.user.id, content, Number.isInteger(contentType) ? contentType : 1,
        JSON.stringify(mediaUrls), String(req.body?.video_thumbnail || '').slice(0, 2048),
        JSON.stringify(topics), timestamp);
    ok(res, serializeMoment(momentRow(Number(result.lastInsertRowid), req.user.id)));
  });

  api.get('/moment/:id', (req, res) => {
    const moment = momentRow(req.params.id, req.user.id);
    ok(res, { ...serializeMoment(moment), moment: serializeMoment(moment) });
  });

  api.get('/moment/:id/comments', (req, res) => {
    const moment = momentRow(req.params.id, req.user.id);
    const { page, pageSize, offset } = pagination(req.query, 20);
    const total = db.prepare('SELECT COUNT(*) AS count FROM moment_comments WHERE moment_id = ?').get(moment.id).count;
    const rows = db.prepare(`SELECT c.*, u.uuid AS user_uuid, u.nickname AS user_name, u.avatar AS user_avatar
                             FROM moment_comments c JOIN users u ON u.id = c.user_id
                             WHERE c.moment_id = ? ORDER BY c.created_at, c.id LIMIT ? OFFSET ?`)
      .all(moment.id, pageSize, offset);
    ok(res, {
      list: rows.map((row) => ({
        id: row.id,
        moment_id: row.moment_id,
        user_id: row.user_uuid,
        user_name: row.user_name,
        user_avatar: row.user_avatar,
        content: row.content,
        parent_id: row.parent_id,
        reply_to_id: row.reply_to_id,
        created_at: row.created_at,
      })),
      total,
      page,
      page_size: pageSize,
      has_more: offset + pageSize < total,
    });
  });

  api.post('/moment/:id/comment', (req, res) => {
    const moment = momentRow(req.params.id, req.user.id);
    const content = filterSensitiveText(requireString(req.body?.content, '评论内容', 2000));
    let parentId = null;
    if (req.body?.parent_id != null && req.body.parent_id !== '') {
      parentId = Number(req.body.parent_id);
      if (!Number.isInteger(parentId)
        || !db.prepare('SELECT 1 FROM moment_comments WHERE id = ? AND moment_id = ?').get(parentId, moment.id)) {
        throw new HttpError(400, '父评论无效');
      }
    }
    const replyToId = req.body?.reply_to_id == null || req.body.reply_to_id === '' ? null : req.body.reply_to_id;
    const timestamp = now();
    const result = db.prepare(`INSERT INTO moment_comments
      (moment_id, user_id, content, parent_id, reply_to_id, created_at) VALUES (?, ?, ?, ?, ?, ?)`)
      .run(moment.id, req.user.id, content, parentId, replyToId, timestamp);
    const comment = db.prepare(`SELECT c.*, u.uuid AS user_uuid, u.nickname AS user_name, u.avatar AS user_avatar
                                FROM moment_comments c JOIN users u ON u.id = c.user_id WHERE c.id = ?`)
      .get(Number(result.lastInsertRowid));
    ok(res, {
      id: comment.id,
      moment_id: comment.moment_id,
      user_id: comment.user_uuid,
      user_name: comment.user_name,
      user_avatar: comment.user_avatar,
      content: comment.content,
      parent_id: comment.parent_id,
      reply_to_id: comment.reply_to_id,
      created_at: comment.created_at,
    });
  });

  api.post('/moment/:id/like', (req, res) => {
    const moment = momentRow(req.params.id, req.user.id);
    db.prepare(`INSERT INTO moment_likes (moment_id, user_id, created_at) VALUES (?, ?, ?)
                ON CONFLICT(moment_id, user_id) DO NOTHING`).run(moment.id, req.user.id, now());
    const updated = momentRow(moment.id, req.user.id);
    ok(res, { liked: true, is_liked: true, like_count: updated.like_count });
  });

  api.post('/moment/:id/unlike', (req, res) => {
    const moment = momentRow(req.params.id, req.user.id);
    db.prepare('DELETE FROM moment_likes WHERE moment_id = ? AND user_id = ?').run(moment.id, req.user.id);
    const updated = momentRow(moment.id, req.user.id);
    ok(res, { liked: false, is_liked: false, like_count: updated.like_count });
  });

  api.post('/chat/create', (req, res) => {
    const type = Number(req.body?.type || 1);
    if (![1, 2, 3].includes(type)) throw new HttpError(400, '会话类型应为单聊、群聊或频道');
    const memberIds = Array.isArray(req.body?.member_ids) ? req.body.member_ids : [];
    if (memberIds.length > 100) throw new HttpError(400, '成员数量过多');
    const members = new Map();
    for (const reference of memberIds) {
      const member = getUserByRef(db, reference);
      if (!member) throw new HttpError(404, `成员不存在: ${String(reference).slice(0, 80)}`);
      if (member.id !== req.user.id) members.set(member.id, member);
    }
    if (type === 1 && members.size !== 1) throw new HttpError(400, '单聊必须且只能指定一位对方成员');
    if (type === 2 && members.size < 1) throw new HttpError(400, '群聊至少需要一位其他成员');
    const directKey = type === 1
      ? [req.user.id, [...members.keys()][0]].sort((a, b) => a - b).join(':')
      : null;
    if (directKey) {
      const existing = db.prepare('SELECT * FROM chats WHERE direct_key = ?').get(directKey);
      if (existing) return ok(res, serializeChat(existing, req.user.id));
    }
    const chatId = crypto.randomUUID();
    const timestamp = now();
    const name = type === 1 ? '' : requireString(req.body?.name, type === 3 ? '频道名称' : '群名称', 100);
    transaction(db, () => {
      db.prepare(`INSERT INTO chats
        (id, type, name, description, avatar, owner_id, direct_key, is_public, join_approval,
         can_send_message, can_send_media, can_send_links, can_add_members, can_pin_messages,
         member_protection, created_at, updated_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 1, 1, 1, 1, 0, 0, ?, ?)`)
        .run(chatId, type, name, String(req.body?.description || '').slice(0, 1000),
          String(req.body?.avatar || '').slice(0, 2048), req.user.id, directKey,
          booleanValue(req.body?.is_public) ? 1 : 0,
          type === 1 ? 0 : booleanValue(req.body?.join_approval) ? 1 : 0, timestamp, timestamp);
      db.prepare(`INSERT INTO chat_members (chat_id, user_id, role, joined_at) VALUES (?, ?, ?, ?)`)
        .run(chatId, req.user.id, type === 1 ? 1 : 3, timestamp);
      for (const memberId of members.keys()) {
        db.prepare('INSERT INTO chat_members (chat_id, user_id, role, joined_at) VALUES (?, ?, 1, ?)')
          .run(chatId, memberId, timestamp);
      }
    });
    const chat = db.prepare('SELECT * FROM chats WHERE id = ?').get(chatId);
    broadcastChat(chatId, 'new_chat', (userId) => serializeChat(chat, userId));
    ok(res, serializeChat(chat, req.user.id));
  });

  api.get('/chat/list', (req, res) => {
    const { page, pageSize, offset } = pagination(req.query, 100);
    const total = db.prepare('SELECT COUNT(*) AS count FROM chat_members WHERE user_id = ? AND is_hidden = 0').get(req.user.id).count;
    const rows = db.prepare(`SELECT c.* FROM chats c JOIN chat_members cm ON cm.chat_id = c.id
                             WHERE cm.user_id = ? AND cm.is_hidden = 0
                             ORDER BY cm.is_pinned DESC, c.updated_at DESC, c.id DESC
                             LIMIT ? OFFSET ?`).all(req.user.id, pageSize, offset);
    ok(res, { list: rows.map((chat) => serializeChat(chat, req.user.id)), total, page, page_size: pageSize });
  });

  api.get('/chat/:id', (req, res) => {
    const { chat } = requireMembership(req.params.id, req.user.id);
    ok(res, serializeChat(chat, req.user.id));
  });

  api.get('/chat/:id/members', (req, res) => {
    requireMembership(req.params.id, req.user.id);
    const { page, pageSize, offset } = pagination(req.query);
    const total = db.prepare('SELECT COUNT(*) AS count FROM chat_members WHERE chat_id = ?').get(req.params.id).count;
    const rows = db.prepare(`SELECT u.*, cm.role, cm.joined_at, cm.send_muted, cm.mute_end_time
                             FROM chat_members cm JOIN users u ON u.id = cm.user_id
                             WHERE cm.chat_id = ? ORDER BY cm.role DESC, cm.joined_at, u.id
                             LIMIT ? OFFSET ?`).all(req.params.id, pageSize, offset);
    ok(res, {
      list: rows.map((row) => ({
        ...serializeUser(row),
        role: row.role,
        joined_at: row.joined_at,
        is_muted: isSendMuted(row),
        mute_end_time: isSendMuted(row) ? row.mute_end_time : null,
      })),
      total,
      page,
      page_size: pageSize,
    });
  });

  api.put('/chat/:id', (req, res) => {
    const { chat, member } = requireMembership(req.params.id, req.user.id);
    if (chat.type === 1 || member.role < 2) throw new HttpError(403, '需要群主或管理员权限');
    const body = req.body || {};
    const assignments = [];
    const values = [];
    const textFields = {
      name: 100,
      description: 1000,
      avatar: 2048,
      username: 32,
    };
    for (const [field, maximum] of Object.entries(textFields)) {
      if (!Object.hasOwn(body, field)) continue;
      const value = field === 'name'
        ? requireString(body[field], chat.type === 3 ? '频道名称' : '群名称', maximum)
        : String(body[field] ?? '').trim();
      if (value.length > maximum) throw new HttpError(400, `${field} 过长`);
      if (field === 'username' && value && !/^[A-Za-z0-9_]{3,32}$/.test(value)) {
        throw new HttpError(400, '会话用户名应为 3-32 位字母、数字或下划线');
      }
      if (field === 'username' && value && db.prepare(
        'SELECT 1 FROM chats WHERE username = ? COLLATE NOCASE AND id <> ?',
      ).get(value, chat.id)) {
        throw new HttpError(409, '会话用户名已被使用');
      }
      assignments.push(`${field} = ?`);
      values.push(value);
    }
    const booleanFields = [
      'is_public', 'join_approval', 'can_send_message', 'can_send_media',
      'can_send_links', 'can_add_members', 'can_pin_messages', 'member_protection',
    ];
    for (const field of booleanFields) {
      if (!Object.hasOwn(body, field)) continue;
      assignments.push(`${field} = ?`);
      values.push(booleanValue(body[field]) ? 1 : 0);
    }
    if (assignments.length) {
      assignments.push('updated_at = ?');
      values.push(now(), chat.id);
      db.prepare(`UPDATE chats SET ${assignments.join(', ')} WHERE id = ?`).run(...values);
    }
    const updated = db.prepare('SELECT * FROM chats WHERE id = ?').get(chat.id);
    broadcastChat(chat.id, 'chat_updated', (userId) => serializeChat(updated, userId));
    ok(res, serializeChat(updated, req.user.id));
  });

  api.post('/chat/:id/members', (req, res) => {
    const { chat, member } = requireMembership(req.params.id, req.user.id);
    if (chat.type === 1) throw new HttpError(400, '单聊不能添加成员');
    if (member.role < 2 && !chat.can_add_members) throw new HttpError(403, '当前会话仅管理员可添加成员');
    const references = Array.isArray(req.body?.member_ids) ? req.body.member_ids.slice(0, 100) : [];
    if (!references.length) throw new HttpError(400, 'member_ids 不能为空');
    const users = references.map((reference) => {
      const user = getUserByRef(db, reference);
      if (!user) throw new HttpError(404, `成员不存在: ${String(reference).slice(0, 80)}`);
      return user;
    });
    const added = [];
    const timestamp = now();
    transaction(db, () => {
      for (const user of users) {
        if (membership(chat.id, user.id)) continue;
        db.prepare('INSERT INTO chat_members (chat_id, user_id, role, joined_at) VALUES (?, ?, 1, ?)')
          .run(chat.id, user.id, timestamp);
        added.push(user);
      }
      if (added.length) db.prepare('UPDATE chats SET updated_at = ? WHERE id = ?').run(timestamp, chat.id);
    });
    const updated = db.prepare('SELECT * FROM chats WHERE id = ?').get(chat.id);
    if (added.length) broadcastChat(chat.id, 'new_chat', (userId) => serializeChat(updated, userId));
    ok(res, {
      added: added.map((user) => user.uuid),
      member_ids: added.map((user) => user.uuid),
      chat: serializeChat(updated, req.user.id),
    });
  });

  api.delete('/chat/:id/members/:userId', (req, res) => {
    const { chat, member } = requireManager(req.params.id, req.user.id);
    const target = getUserByRef(db, req.params.userId);
    if (!target) throw new HttpError(404, '用户不存在');
    const targetMember = membership(chat.id, target.id);
    if (!targetMember) throw new HttpError(404, '成员不存在');
    if (target.id === req.user.id) throw new HttpError(400, '退出会话请使用 leave 接口');
    if (targetMember.role === 3 || (member.role === 2 && targetMember.role >= 2)) {
      throw new HttpError(403, '不能移除该成员');
    }
    db.prepare('DELETE FROM chat_members WHERE chat_id = ? AND user_id = ?').run(chat.id, target.id);
    db.prepare('UPDATE chats SET updated_at = ? WHERE id = ?').run(now(), chat.id);
    sendToUser(target.id, 'member_removed', { chat_id: chat.id, operator_id: req.user.uuid });
    broadcastChat(chat.id, 'member_removed', { chat_id: chat.id, user_id: target.uuid, operator_id: req.user.uuid });
    ok(res, { removed: true, user_id: target.uuid });
  });

  api.put('/chat/:id/members/:userId/role', (req, res) => {
    const { chat } = requireOwner(req.params.id, req.user.id);
    const role = Number(req.body?.role);
    if (![1, 2].includes(role)) throw new HttpError(400, 'role 只能设置为普通成员或管理员');
    const target = getUserByRef(db, req.params.userId);
    const targetMember = target && membership(chat.id, target.id);
    if (!target || !targetMember) throw new HttpError(404, '成员不存在');
    if (targetMember.role === 3) throw new HttpError(400, '请使用 transfer 接口转让群主');
    db.prepare('UPDATE chat_members SET role = ? WHERE chat_id = ? AND user_id = ?')
      .run(role, chat.id, target.id);
    const updated = db.prepare(`SELECT u.*, cm.role, cm.joined_at, cm.send_muted, cm.mute_end_time
                                FROM chat_members cm JOIN users u ON u.id = cm.user_id
                                WHERE cm.chat_id = ? AND cm.user_id = ?`).get(chat.id, target.id);
    broadcastChat(chat.id, 'member_role_updated', { chat_id: chat.id, user_id: target.uuid, role });
    ok(res, {
      ...serializeUser(updated),
      role: updated.role,
      joined_at: updated.joined_at,
      is_muted: isSendMuted(updated),
      mute_end_time: isSendMuted(updated) ? updated.mute_end_time : null,
    });
  });

  api.post('/chat/:id/transfer', (req, res) => {
    const { chat } = requireOwner(req.params.id, req.user.id);
    const target = getUserByRef(db, req.body?.user_id);
    const targetMember = target && membership(chat.id, target.id);
    if (!target || !targetMember) throw new HttpError(404, '成员不存在');
    if (target.id === req.user.id) return ok(res, serializeChat(chat, req.user.id));
    transaction(db, () => {
      db.prepare('UPDATE chat_members SET role = 2 WHERE chat_id = ? AND user_id = ?').run(chat.id, req.user.id);
      db.prepare('UPDATE chat_members SET role = 3 WHERE chat_id = ? AND user_id = ?').run(chat.id, target.id);
      db.prepare('UPDATE chats SET owner_id = ?, updated_at = ? WHERE id = ?').run(target.id, now(), chat.id);
    });
    const updated = db.prepare('SELECT * FROM chats WHERE id = ?').get(chat.id);
    broadcastChat(chat.id, 'chat_updated', (userId) => serializeChat(updated, userId));
    ok(res, serializeChat(updated, req.user.id));
  });

  api.post('/chat/:id/leave', (req, res) => {
    const { chat } = requireMembership(req.params.id, req.user.id);
    if (chat.type === 1) throw new HttpError(400, '单聊不能退出');
    if (chat.owner_id === req.user.id) throw new HttpError(409, '群主退出前请先转让群主');
    db.prepare('DELETE FROM chat_members WHERE chat_id = ? AND user_id = ?').run(chat.id, req.user.id);
    db.prepare('UPDATE chats SET updated_at = ? WHERE id = ?').run(now(), chat.id);
    broadcastChat(chat.id, 'member_left', { chat_id: chat.id, user_id: req.user.uuid });
    ok(res, { left: true, chat_id: chat.id });
  });

  api.post('/chat/:id/join', (req, res) => {
    const chat = db.prepare('SELECT * FROM chats WHERE id = ?').get(req.params.id);
    if (!chat || chat.type === 1) throw new HttpError(404, '群聊或频道不存在');
    if (membership(chat.id, req.user.id)) {
      return ok(res, { joined: true, already_member: true, requires_approval: false, chat: serializeChat(chat, req.user.id) });
    }
    if (!chat.is_public) throw new HttpError(403, '该会话不允许直接加入');
    const message = String(req.body?.message || '').trim().slice(0, 500);
    if (chat.join_approval) {
      const request = transaction(db, () => {
        const existing = db.prepare(`SELECT * FROM join_requests
                                     WHERE chat_id = ? AND user_id = ? AND status = 'pending'`).get(chat.id, req.user.id);
        if (existing) return existing;
        const timestamp = now();
        const result = db.prepare(`INSERT INTO join_requests (chat_id, user_id, message, created_at)
                                   VALUES (?, ?, ?, ?)`).run(chat.id, req.user.id, message, timestamp);
        return db.prepare('SELECT * FROM join_requests WHERE id = ?').get(Number(result.lastInsertRowid));
      });
      const managers = db.prepare('SELECT user_id FROM chat_members WHERE chat_id = ? AND role >= 2').all(chat.id);
      for (const manager of managers) sendToUser(manager.user_id, 'join_request', serializeJoinRequest(request));
      return ok(res, {
        joined: false,
        requires_approval: true,
        request_id: request.id,
        message: '加入申请已提交，请等待管理员审核',
        request: serializeJoinRequest(request),
      });
    }
    transaction(db, () => {
      db.prepare('INSERT INTO chat_members (chat_id, user_id, role, joined_at) VALUES (?, ?, 1, ?)')
        .run(chat.id, req.user.id, now());
      db.prepare('UPDATE chats SET updated_at = ? WHERE id = ?').run(now(), chat.id);
    });
    const updated = db.prepare('SELECT * FROM chats WHERE id = ?').get(chat.id);
    broadcastChat(chat.id, 'new_chat', (userId) => serializeChat(updated, userId));
    ok(res, { joined: true, requires_approval: false, message: '已加入', chat: serializeChat(updated, req.user.id) });
  });

  api.delete('/chat/:id', (req, res) => {
    const { chat } = requireOwner(req.params.id, req.user.id);
    broadcastChat(chat.id, 'chat_deleted', { chat_id: chat.id, operator_id: req.user.uuid });
    db.prepare('DELETE FROM chats WHERE id = ?').run(chat.id);
    ok(res, { deleted: true, chat_id: chat.id });
  });

  api.get('/chat/:id/mute-status', (req, res) => {
    const { chat } = requireMembership(req.params.id, req.user.id);
    const target = req.query.user_id ? getUserByRef(db, req.query.user_id) : req.user;
    const targetMember = target && membership(chat.id, target.id);
    if (!target || !targetMember) throw new HttpError(404, '成员不存在');
    ok(res, {
      chat_id: chat.id,
      user_id: target.uuid,
      is_muted: isSendMuted(targetMember),
      mute_end_time: isSendMuted(targetMember) ? targetMember.mute_end_time : null,
    });
  });

  api.post('/chat/:id/mute', (req, res) => {
    const { chat, member } = requireManager(req.params.id, req.user.id);
    const target = getUserByRef(db, req.body?.user_id);
    const targetMember = target && membership(chat.id, target.id);
    if (!target || !targetMember) throw new HttpError(404, '成员不存在');
    if (targetMember.role === 3 || (member.role === 2 && targetMember.role >= 2)) {
      throw new HttpError(403, '不能禁言该成员');
    }
    const duration = Number(req.body?.duration || 0);
    if (!Number.isFinite(duration) || duration < 0 || duration > 5_256_000) {
      throw new HttpError(400, '禁言时长应是非负分钟数');
    }
    const muteEndTime = duration > 0 ? new Date(Date.now() + duration * 60000).toISOString() : null;
    db.prepare('UPDATE chat_members SET send_muted = 1, mute_end_time = ? WHERE chat_id = ? AND user_id = ?')
      .run(muteEndTime, chat.id, target.id);
    ok(res, { chat_id: chat.id, user_id: target.uuid, is_muted: true, mute_end_time: muteEndTime });
  });

  api.post('/chat/:id/unmute', (req, res) => {
    const { chat, member } = requireManager(req.params.id, req.user.id);
    const target = getUserByRef(db, req.body?.user_id);
    const targetMember = target && membership(chat.id, target.id);
    if (!target || !targetMember) throw new HttpError(404, '成员不存在');
    if (targetMember.role === 3 || (member.role === 2 && targetMember.role >= 2)) {
      throw new HttpError(403, '不能操作该成员');
    }
    db.prepare('UPDATE chat_members SET send_muted = 0, mute_end_time = NULL WHERE chat_id = ? AND user_id = ?')
      .run(chat.id, target.id);
    ok(res, { chat_id: chat.id, user_id: target.uuid, is_muted: false, mute_end_time: null });
  });

  api.get('/chat/:id/join-requests', (req, res) => {
    const { chat } = requireManager(req.params.id, req.user.id);
    const status = String(req.query.status || 'pending');
    if (!['pending', 'approved', 'rejected', 'all'].includes(status)) {
      throw new HttpError(400, '申请状态无效');
    }
    const rows = status === 'all'
      ? db.prepare('SELECT * FROM join_requests WHERE chat_id = ? ORDER BY created_at DESC, id DESC').all(chat.id)
      : db.prepare('SELECT * FROM join_requests WHERE chat_id = ? AND status = ? ORDER BY created_at DESC, id DESC')
        .all(chat.id, status);
    ok(res, { list: rows.map(serializeJoinRequest), total: rows.length });
  });

  api.post('/chat/:id/join-requests/:requestId/review', (req, res) => {
    const { chat } = requireManager(req.params.id, req.user.id);
    const requestId = Number(req.params.requestId);
    if (!Number.isInteger(requestId) || requestId < 1) throw new HttpError(400, '申请 ID 无效');
    const request = db.prepare('SELECT * FROM join_requests WHERE id = ? AND chat_id = ?').get(requestId, chat.id);
    if (!request) throw new HttpError(404, '加入申请不存在');
    if (request.status !== 'pending') throw new HttpError(409, '加入申请已处理');
    const approve = booleanValue(req.body?.approve);
    const timestamp = now();
    transaction(db, () => {
      if (approve && !membership(chat.id, request.user_id)) {
        db.prepare('INSERT INTO chat_members (chat_id, user_id, role, joined_at) VALUES (?, ?, 1, ?)')
          .run(chat.id, request.user_id, timestamp);
      }
      db.prepare(`UPDATE join_requests SET status = ?, reviewed_by = ?, reviewed_at = ? WHERE id = ?`)
        .run(approve ? 'approved' : 'rejected', req.user.id, timestamp, request.id);
      if (approve) db.prepare('UPDATE chats SET updated_at = ? WHERE id = ?').run(timestamp, chat.id);
    });
    const updatedRequest = db.prepare('SELECT * FROM join_requests WHERE id = ?').get(request.id);
    if (approve) {
      const updated = db.prepare('SELECT * FROM chats WHERE id = ?').get(chat.id);
      broadcastChat(chat.id, 'new_chat', (userId) => serializeChat(updated, userId));
    }
    ok(res, { approved: approve, rejected: !approve, request: serializeJoinRequest(updatedRequest) });
  });

  api.get('/chat/:id/announcements', (req, res) => {
    const { chat } = requireMembership(req.params.id, req.user.id);
    const { page, pageSize, offset } = pagination(req.query, 20);
    const total = db.prepare('SELECT COUNT(*) AS count FROM announcements WHERE chat_id = ?').get(chat.id).count;
    const rows = db.prepare(`SELECT a.*, u.uuid AS publisher_uuid, u.nickname AS publisher_name
                             FROM announcements a JOIN users u ON u.id = a.publisher_id
                             WHERE a.chat_id = ? ORDER BY a.created_at DESC, a.id DESC LIMIT ? OFFSET ?`)
      .all(chat.id, pageSize, offset);
    ok(res, { list: rows.map(serializeAnnouncement), total, page, page_size: pageSize });
  });

  api.post('/chat/:id/announcements', (req, res) => {
    const { chat } = requireManager(req.params.id, req.user.id);
    const content = requireString(req.body?.content, '公告内容', 5000);
    const timestamp = now();
    const result = db.prepare('INSERT INTO announcements (chat_id, publisher_id, content, created_at) VALUES (?, ?, ?, ?)')
      .run(chat.id, req.user.id, content, timestamp);
    const announcement = db.prepare(`SELECT a.*, u.uuid AS publisher_uuid, u.nickname AS publisher_name
                                     FROM announcements a JOIN users u ON u.id = a.publisher_id WHERE a.id = ?`)
      .get(Number(result.lastInsertRowid));
    const serialized = serializeAnnouncement(announcement);
    broadcastChat(chat.id, 'announcement_created', serialized);
    ok(res, serialized);
  });

  api.get('/message/list', (req, res) => {
    const chatId = String(req.query.chat_id || '');
    const { member } = requireMembership(chatId, req.user.id);
    const limit = Math.min(200, Math.max(1, Number.parseInt(req.query.limit || '50', 10) || 50));
    let beforeSeq = null;
    if (req.query.before_seq != null && req.query.before_seq !== '') {
      beforeSeq = Number(req.query.before_seq);
      if (!Number.isInteger(beforeSeq) || beforeSeq < 0) throw new HttpError(400, 'before_seq 无效');
    }
    const visibility = `m.seq > ? AND NOT EXISTS
      (SELECT 1 FROM message_deletions md WHERE md.message_pk = m.id AND md.user_id = ?)`;
    const rows = beforeSeq == null
      ? db.prepare(`${MESSAGE_SELECT} WHERE m.chat_id = ? AND ${visibility} ORDER BY m.seq DESC LIMIT ?`)
        .all(chatId, member.cleared_seq, req.user.id, limit + 1)
      : db.prepare(`${MESSAGE_SELECT} WHERE m.chat_id = ? AND m.seq < ? AND ${visibility} ORDER BY m.seq DESC LIMIT ?`)
        .all(chatId, beforeSeq, member.cleared_seq, req.user.id, limit + 1);
    const hasMore = rows.length > limit;
    const list = rows.slice(0, limit).reverse().map((row) => serializeMessage(row, req.user.id));
    ok(res, { list, has_more: hasMore });
  });

  api.post('/message/sync', (req, res) => {
    const chatId = String(req.body?.chat_id || '');
    const { chat, member } = requireMembership(chatId, req.user.id);
    const lastSeq = Number(req.body?.last_seq || 0);
    if (!Number.isInteger(lastSeq) || lastSeq < 0) throw new HttpError(400, 'last_seq 无效');
    const effectiveLastSeq = Math.max(lastSeq, member.cleared_seq);
    const limit = 1000;
    const rows = db.prepare(`${MESSAGE_SELECT}
      WHERE m.chat_id = ? AND m.seq > ?
        AND NOT EXISTS (SELECT 1 FROM message_deletions md WHERE md.message_pk = m.id AND md.user_id = ?)
      ORDER BY m.seq LIMIT ?`).all(chatId, effectiveLastSeq, req.user.id, limit + 1);
    const hasMore = rows.length > limit;
    const selected = rows.slice(0, limit);
    const messages = selected.map((row) => serializeMessage(row, req.user.id));
    const nextSeq = selected.length ? selected[selected.length - 1].seq : effectiveLastSeq;
    ok(res, { messages, list: messages, last_seq: nextSeq, server_seq: chat.last_msg_seq, has_more: hasMore });
  });

  function createMessage(user, chatId, body = {}) {
    const { chat, member } = requireMembership(chatId, user.id);
    const type = Number(body.type || 1);
    if (!Number.isInteger(type) || type < 1 || type > 999) throw new HttpError(400, '消息类型无效');
    const isManager = member.role >= 2;
    if (chat.type === 3 && !isManager) throw new HttpError(403, '频道仅管理员可发布内容');
    if (chat.type !== 1 && !chat.can_send_message && !isManager) throw new HttpError(403, '当前会话已开启全员禁言');
    if (isSendMuted(member)) throw new HttpError(403, '您已被禁言');
    if (chat.type !== 1 && !chat.can_send_media && !isManager && [2, 3, 4, 5, 8].includes(type)) {
      throw new HttpError(403, '当前会话不允许发送媒体消息');
    }
    const msgId = String(body.msg_id || crypto.randomUUID()).trim();
    if (!msgId || msgId.length > 128) throw new HttpError(400, 'msg_id 长度应为 1-128 个字符');
    if (body.content == null && body.e2ee == null) throw new HttpError(400, '消息内容不能为空');
    const content = body.content == null ? {} : body.content;
    if (!['object', 'string'].includes(typeof content) || Array.isArray(content)) {
      throw new HttpError(400, 'content 应为对象或字符串');
    }
    const plainText = typeof content === 'string' ? content : String(content.text || content.content || '');
    if (chat.type !== 1 && !chat.can_send_links && !isManager && /(?:https?:\/\/|www\.)/i.test(plainText)) {
      throw new HttpError(403, '当前会话不允许发送链接');
    }
    const filteredContent = filterSensitiveContent(content);
    const contentJson = JSON.stringify(filteredContent);
    const replyToJson = body.reply_to == null ? null : JSON.stringify(body.reply_to);
    const e2eeJson = body.e2ee == null ? null : JSON.stringify(body.e2ee);
    const mentions = Array.isArray(body.mentions) ? body.mentions.slice(0, 100).map(String) : [];
    if (Buffer.byteLength(contentJson) + Buffer.byteLength(replyToJson || '') + Buffer.byteLength(e2eeJson || '') > 131072) {
      throw new HttpError(413, '消息内容过大');
    }
    const result = transaction(db, () => {
      const existing = db.prepare(`${MESSAGE_SELECT} WHERE m.chat_id = ? AND m.msg_id = ?`).get(chatId, msgId);
      if (existing) {
        if (existing.sender_id !== user.id) throw new HttpError(409, 'msg_id 已被使用');
        return { row: existing, duplicate: true };
      }
      const timestamp = now();
      const updated = db.prepare(`UPDATE chats SET last_msg_seq = last_msg_seq + 1, updated_at = ?
                                  WHERE id = ? RETURNING last_msg_seq`).get(timestamp, chatId);
      db.prepare(`INSERT INTO messages
        (msg_id, chat_id, seq, sender_id, type, content_json, reply_to_json, mentions_json, e2ee_json, created_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`)
        .run(msgId, chatId, updated.last_msg_seq, user.id, type, contentJson,
          replyToJson, JSON.stringify(mentions), e2eeJson, timestamp);
      db.prepare(`UPDATE chat_members SET unread_count = unread_count + 1, is_hidden = 0
                  WHERE chat_id = ? AND user_id <> ?`).run(chatId, user.id);
      return {
        row: db.prepare(`${MESSAGE_SELECT} WHERE m.chat_id = ? AND m.seq = ?`).get(chatId, updated.last_msg_seq),
        duplicate: false,
      };
    });
    if (!result.duplicate) broadcastMessage(result.row);
    return serializeMessage(result.row, user.id);
  }

  api.post('/message/send', (req, res) => {
    ok(res, createMessage(req.user, String(req.body?.chat_id || ''), req.body || {}));
  });

  api.post('/message/edit', (req, res) => {
    const chatId = String(req.body?.chat_id || '');
    const msgId = String(req.body?.msg_id || '');
    const { message } = findVisibleMessage(chatId, msgId, req.user.id);
    if (message.sender_id !== req.user.id) throw new HttpError(403, '只能编辑自己的消息');
    if (message.revoked_at) throw new HttpError(409, '已撤回消息不能编辑');
    if (req.body?.content == null && req.body?.e2ee == null) throw new HttpError(400, '编辑内容不能为空');
    let contentJson = message.content_json;
    if (req.body?.content != null) {
      const content = req.body.content;
      if (!['object', 'string'].includes(typeof content) || Array.isArray(content)) {
        throw new HttpError(400, 'content 应为对象或字符串');
      }
      contentJson = JSON.stringify(content);
    }
    const e2eeJson = req.body?.e2ee == null ? message.e2ee_json : JSON.stringify(req.body.e2ee);
    if (Buffer.byteLength(contentJson) + Buffer.byteLength(e2eeJson || '') > 131072) {
      throw new HttpError(413, '消息内容过大');
    }
    const timestamp = now();
    db.prepare('UPDATE messages SET content_json = ?, e2ee_json = ?, edited_at = ?, edited_by = ? WHERE id = ?')
      .run(contentJson, e2eeJson, timestamp, req.user.id, message.id);
    const updated = db.prepare(`${MESSAGE_SELECT} WHERE m.id = ?`).get(message.id);
    broadcastChat(chatId, 'message_updated', (userId) => ({ message: serializeMessage(updated, userId) }));
    ok(res, serializeMessage(updated, req.user.id));
  });

  api.post('/message/forward', (req, res) => {
    const sourceChatId = String(req.body?.source_chat_id || '');
    const targetChatId = String(req.body?.target_chat_id || '');
    const { message } = findVisibleMessage(sourceChatId, req.body?.source_msg_id, req.user.id);
    if (message.revoked_at) throw new HttpError(409, '已撤回消息不能转发');
    const forwarded = createMessage(req.user, targetChatId, {
      type: message.type,
      content: parseJson(message.content_json, {}),
      e2ee: parseJson(message.e2ee_json, null),
      mentions: parseJson(message.mentions_json, []),
    });
    ok(res, forwarded);
  });

  api.post('/message/delete', (req, res) => {
    const chatId = String(req.body?.chat_id || '');
    const msgId = String(req.body?.msg_id || '');
    const { message } = findVisibleMessage(chatId, msgId, req.user.id);
    transaction(db, () => {
      db.prepare(`INSERT INTO message_deletions (message_pk, user_id, created_at) VALUES (?, ?, ?)
                  ON CONFLICT(message_pk, user_id) DO NOTHING`).run(message.id, req.user.id, now());
      db.prepare('UPDATE chat_members SET unread_count = ? WHERE chat_id = ? AND user_id = ?')
        .run(countUnread(chatId, req.user.id), chatId, req.user.id);
    });
    ok(res, { deleted: true, chat_id: chatId, msg_id: message.msg_id });
  });

  function changeReaction(req, res, add) {
    const chatId = String(req.body?.chat_id || '');
    const msgId = String(req.body?.msg_id || '');
    const emoji = requireString(req.body?.emoji, '表情', 32);
    const { message } = findVisibleMessage(chatId, msgId, req.user.id);
    if (message.revoked_at) throw new HttpError(409, '已撤回消息不能添加回应');
    if (add) {
      db.prepare(`INSERT INTO message_reactions (message_pk, user_id, emoji, created_at) VALUES (?, ?, ?, ?)
                  ON CONFLICT(message_pk, user_id, emoji) DO NOTHING`).run(message.id, req.user.id, emoji, now());
    } else {
      db.prepare('DELETE FROM message_reactions WHERE message_pk = ? AND user_id = ? AND emoji = ?')
        .run(message.id, req.user.id, emoji);
    }
    const updated = db.prepare(`${MESSAGE_SELECT} WHERE m.id = ?`).get(message.id);
    broadcastChat(chatId, 'message_reaction_updated', (userId) => ({ message: serializeMessage(updated, userId) }));
    ok(res, serializeMessage(updated, req.user.id));
  }

  api.post('/message/reaction/add', (req, res) => changeReaction(req, res, true));
  api.post('/message/reaction/remove', (req, res) => changeReaction(req, res, false));

  api.get('/chat/:id/search', (req, res) => {
    const chatId = String(req.params.id);
    const { member } = requireMembership(chatId, req.user.id);
    const keyword = requireString(req.query.keyword, '搜索关键词', 200);
    const rows = db.prepare(`${MESSAGE_SELECT}
      WHERE m.chat_id = ? AND m.content_json LIKE ? ESCAPE '\\' AND m.revoked_at IS NULL AND m.seq > ?
        AND NOT EXISTS (SELECT 1 FROM message_deletions md WHERE md.message_pk = m.id AND md.user_id = ?)
      ORDER BY m.seq DESC LIMIT 200`).all(chatId, likePattern(keyword), member.cleared_seq, req.user.id);
    const list = rows.map((row) => serializeMessage(row, req.user.id));
    ok(res, { list, messages: list, total: list.length });
  });

  api.post('/message/read', (req, res) => {
    ok(res, markRead(req.user, String(req.body?.chat_id || ''), req.body?.msg_seq));
  });

  api.post('/message/revoke', (req, res) => {
    const chatId = String(req.body?.chat_id || '');
    const msgId = String(req.body?.msg_id || '');
    const { member } = requireMembership(chatId, req.user.id);
    const message = db.prepare(`${MESSAGE_SELECT} WHERE m.chat_id = ? AND (m.msg_id = ? OR CAST(m.id AS TEXT) = ?)`)
      .get(chatId, msgId, msgId);
    if (!message) throw new HttpError(404, '消息不存在');
    const isSender = message.sender_id === req.user.id;
    if (!isSender && member.role < 2) throw new HttpError(403, '只能撤回自己的消息');
    if (isSender && member.role < 2 && Date.now() - Date.parse(message.created_at) >= SYSTEM_SETTINGS.revoke_message_minutes * 60000) {
      throw new HttpError(403, '已超过可撤回时间');
    }
    if (!message.revoked_at) {
      db.prepare('UPDATE messages SET revoked_at = ?, revoked_by = ? WHERE id = ?')
        .run(now(), req.user.id, message.id);
      broadcastChat(chatId, 'message_revoked', {
        chat_id: chatId,
        msg_id: message.msg_id,
        revoked_by: req.user.uuid,
        operator_id: req.user.uuid,
      });
    }
    const updated = db.prepare(`${MESSAGE_SELECT} WHERE m.id = ?`).get(message.id);
    ok(res, serializeMessage(updated, req.user.id));
  });

  api.post('/chat/:id/toggle-unread', (req, res) => {
    const { chat, member } = requireMembership(req.params.id, req.user.id);
    const unreadCount = member.unread_count > 0 ? 0 : 1;
    transaction(db, () => {
      if (unreadCount === 0) {
        db.prepare(`UPDATE chat_members SET unread_count = 0, last_read_seq = MAX(last_read_seq, ?)
                    WHERE chat_id = ? AND user_id = ?`).run(chat.last_msg_seq, chat.id, req.user.id);
      } else {
        db.prepare('UPDATE chat_members SET unread_count = 1 WHERE chat_id = ? AND user_id = ?').run(chat.id, req.user.id);
      }
    });
    ok(res, { chat_id: chat.id, unread_count: unreadCount, unreadCount });
  });

  api.post('/chat/:id/pin', (req, res) => {
    const { chat, member } = requireMembership(req.params.id, req.user.id);
    const pinned = !member.is_pinned;
    db.prepare('UPDATE chat_members SET is_pinned = ? WHERE chat_id = ? AND user_id = ?')
      .run(pinned ? 1 : 0, chat.id, req.user.id);
    ok(res, { chat_id: chat.id, is_pinned: pinned });
  });

  api.post('/chat/:id/mute-chat', (req, res) => {
    const { chat, member } = requireMembership(req.params.id, req.user.id);
    const muted = !member.is_muted;
    db.prepare('UPDATE chat_members SET is_muted = ? WHERE chat_id = ? AND user_id = ?')
      .run(muted ? 1 : 0, chat.id, req.user.id);
    ok(res, { chat_id: chat.id, is_muted: muted });
  });

  api.post('/chat/:id/hide', (req, res) => {
    const { chat } = requireMembership(req.params.id, req.user.id);
    db.prepare('UPDATE chat_members SET is_hidden = 1 WHERE chat_id = ? AND user_id = ?').run(chat.id, req.user.id);
    ok(res, { chat_id: chat.id, hidden: true, is_hidden: true });
  });

  api.post('/chat/:id/clear', (req, res) => {
    const { chat } = requireMembership(req.params.id, req.user.id);
    db.prepare(`UPDATE chat_members SET cleared_seq = ?, unread_count = 0 WHERE chat_id = ? AND user_id = ?`)
      .run(chat.last_msg_seq, chat.id, req.user.id);
    ok(res, { cleared: true, chat_id: chat.id, cleared_seq: chat.last_msg_seq });
  });

  api.post('/chat/:id/clear-both', (req, res) => {
    const { chat, member } = requireMembership(req.params.id, req.user.id);
    if (chat.type !== 1 && member.role < 2) throw new HttpError(403, '仅管理员可清空全体成员消息');
    transaction(db, () => {
      db.prepare('DELETE FROM messages WHERE chat_id = ?').run(chat.id);
      db.prepare('DELETE FROM pinned_messages WHERE chat_id = ?').run(chat.id);
      db.prepare(`UPDATE chat_members SET cleared_seq = ?, unread_count = 0 WHERE chat_id = ?`)
        .run(chat.last_msg_seq, chat.id);
      db.prepare('UPDATE chats SET updated_at = ? WHERE id = ?').run(now(), chat.id);
    });
    broadcastChat(chat.id, 'chat_cleared', { chat_id: chat.id, cleared_seq: chat.last_msg_seq, operator_id: req.user.uuid });
    ok(res, { cleared: true, chat_id: chat.id, cleared_seq: chat.last_msg_seq, last_msg_seq: chat.last_msg_seq });
  });

  function visibleMessageRows(chatId, userId) {
    const { member } = requireMembership(chatId, userId);
    return db.prepare(`${MESSAGE_SELECT}
      WHERE m.chat_id = ? AND m.revoked_at IS NULL AND m.seq > ?
        AND NOT EXISTS (SELECT 1 FROM message_deletions md WHERE md.message_pk = m.id AND md.user_id = ?)
      ORDER BY m.seq DESC`).all(chatId, member.cleared_seq, userId);
  }

  function isLinkMessage(row) {
    if (row.type !== 1) return false;
    const content = parseJson(row.content_json, {});
    const text = typeof content === 'string' ? content : String(content.text || content.content || '');
    return /(?:https?:\/\/|www\.)/i.test(text);
  }

  api.get('/message/media/count', (req, res) => {
    const rows = visibleMessageRows(String(req.query.chat_id || ''), req.user.id);
    ok(res, {
      media: rows.filter((row) => [2, 3].includes(row.type)).length,
      file: rows.filter((row) => row.type === 5).length,
      link: rows.filter(isLinkMessage).length,
      voice: rows.filter((row) => row.type === 4).length,
    });
  });

  api.get('/message/media', (req, res) => {
    const chatId = String(req.query.chat_id || '');
    const type = String(req.query.type || 'media');
    const types = {
      media: [2, 3],
      image: [2],
      video: [3],
      file: [5],
      voice: [4],
      link: [1],
    };
    if (!Object.hasOwn(types, type)) throw new HttpError(400, '媒体类型无效');
    const filtered = visibleMessageRows(chatId, req.user.id)
      .filter((row) => types[type].includes(row.type) && (type !== 'link' || isLinkMessage(row)));
    const page = Math.max(1, Number.parseInt(req.query.page || '1', 10) || 1);
    const limit = Math.min(200, Math.max(1, Number.parseInt(req.query.limit || '40', 10) || 40));
    const rows = filtered.slice((page - 1) * limit, page * limit);
    ok(res, {
      list: rows.map((row) => ({ ...serializeMessage(row, req.user.id), msg_type: row.type })),
      total: filtered.length,
      page,
      limit,
      has_more: page * limit < filtered.length,
    });
  });

  api.get('/chat/:id/pin-message', (req, res) => {
    const chatId = String(req.params.id);
    requireMembership(chatId, req.user.id);
    const row = db.prepare(`SELECT p.*, u.uuid AS pinned_by_uuid FROM pinned_messages p
                            JOIN users u ON u.id = p.pinned_by WHERE p.chat_id = ?`).get(chatId);
    const message = row && db.prepare('SELECT type, content_json, revoked_at FROM messages WHERE chat_id = ? AND msg_id = ?')
      .get(chatId, row.message_id);
    ok(res, row ? {
      message_id: row.message_id,
      pinned_message_id: row.message_id,
      msg_id: row.message_id,
      chat_id: chatId,
      pinned_by: row.pinned_by_uuid,
      message_text: message ? messagePreview(message.type, parseJson(message.content_json, {}), !!message.revoked_at) : '[置顶消息]',
      created_at: row.created_at,
    } : null);
  });

  api.post('/chat/:id/pin-message', (req, res) => {
    const chatId = String(req.params.id);
    const messageId = String(req.body?.message_id || '');
    const { chat, member } = requireMembership(chatId, req.user.id);
    if (!canPinMessage(chat, member)) throw new HttpError(403, '当前成员不能置顶消息');
    if (!messageId || !db.prepare('SELECT 1 FROM messages WHERE chat_id = ? AND msg_id = ?').get(chatId, messageId)) {
      throw new HttpError(404, '消息不存在');
    }
    const timestamp = now();
    db.prepare(`INSERT INTO pinned_messages (chat_id, message_id, pinned_by, created_at) VALUES (?, ?, ?, ?)
                ON CONFLICT(chat_id) DO UPDATE SET message_id = excluded.message_id,
                pinned_by = excluded.pinned_by, created_at = excluded.created_at`)
      .run(chatId, messageId, req.user.id, timestamp);
    ok(res, { message_id: messageId, pinned_message_id: messageId, msg_id: messageId, chat_id: chatId, pinned_by: req.user.uuid, created_at: timestamp });
  });

  api.delete('/chat/:id/pin-message', (req, res) => {
    const chatId = String(req.params.id);
    const { chat, member } = requireMembership(chatId, req.user.id);
    if (!canPinMessage(chat, member)) throw new HttpError(403, '当前成员不能取消置顶消息');
    db.prepare('DELETE FROM pinned_messages WHERE chat_id = ?').run(chatId);
    ok(res, { removed: true });
  });

  const uploadLimits = {
    avatar: 5 * 1024 * 1024,
    emoji: 5 * 1024 * 1024,
    image: 10 * 1024 * 1024,
    voice: 10 * 1024 * 1024,
    video: 50 * 1024 * 1024,
    file: 50 * 1024 * 1024,
  };
  const extensions = {
    avatar: ['.jpg', '.jpeg', '.png', '.gif', '.webp'],
    emoji: ['.jpg', '.jpeg', '.png', '.gif', '.webp'],
    image: ['.jpg', '.jpeg', '.png', '.gif', '.webp'],
    voice: ['.mp3', '.wav', '.ogg', '.m4a', '.aac', '.webm'],
    video: ['.mp4', '.webm', '.mov', '.m4v'],
    file: ['.txt', '.pdf', '.zip', '.doc', '.docx', '.xls', '.xlsx', '.ppt', '.pptx', '.csv', '.json', '.jpg', '.jpeg', '.png', '.gif', '.webp', '.mp3', '.mp4'],
  };
  const uploaders = {};
  for (const [kind, fileSize] of Object.entries(uploadLimits)) {
    const destination = path.join(uploadsDir, kind);
    fs.mkdirSync(destination, { recursive: true });
    const storage = multer.diskStorage({
      destination: (_req, _file, callback) => callback(null, destination),
      filename: (_req, file, callback) => {
        const originalExtension = path.extname(file.originalname).toLowerCase();
        const extension = extensions[kind].includes(originalExtension) ? originalExtension : kind === 'file' ? '.bin' : '';
        callback(null, `${crypto.randomUUID()}${extension}`);
      },
    });
    uploaders[kind] = multer({ storage, limits: { fileSize, files: 1, fields: 10 } }).single('file');
  }
  api.post('/upload/:kind', (req, res, next) => {
    const kind = req.params.kind;
    if (!Object.hasOwn(uploaders, kind)) return next(new HttpError(404, '不支持的上传类型'));
    uploaders[kind](req, res, (error) => {
      if (error) return next(error);
      if (!req.file) return next(new HttpError(400, '请使用 multipart 字段 file 上传文件'));
      const relativePath = `/uploads/${kind}/${req.file.filename}`;
      ok(res, {
        url: relativePath,
        path: relativePath,
        name: path.basename(req.file.originalname).slice(0, 255),
        size: req.file.size,
        mime_type: req.file.mimetype || 'application/octet-stream',
        duration: Math.max(0, Number(req.body?.duration) || 0),
      });
    });
  });

  const adminDir = options.adminDir || path.join(__dirname, '..', 'admin');
  if (fs.existsSync(adminDir)) {
    app.use('/admin', express.static(adminDir, { index: 'index.html', maxAge: 0 }));
    app.get(['/admin', '/admin/*'], (_req, res) => {
      res.sendFile(path.join(adminDir, 'index.html'));
    });
  }

  function csvEscape(value) {
    const text = value == null ? '' : String(value);
    return `"${text.replace(/"/g, '""')}"`;
  }

  function sendCsv(res, filename, header, rows) {
    const lines = [header, ...rows].map((cells) => cells.map(csvEscape).join(','));
    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
    res.setHeader('Cache-Control', 'no-store');
    res.send(`\uFEFF${lines.join('\r\n')}`);
  }

  function startOfDay(date = new Date()) {
    const copy = new Date(date.getTime());
    copy.setHours(0, 0, 0, 0);
    return copy;
  }

  function findAdminUser(ref) {
    const user = getUserByRef(db, ref);
    if (!user) throw new HttpError(404, '用户不存在');
    return user;
  }

  function adminUserView(user) {
    return {
      id: user.id,
      uuid: user.uuid,
      username: user.username,
      nickname: user.nickname,
      avatar: user.avatar,
      phone: user.phone,
      bio: user.bio,
      created_at: user.created_at,
      updated_at: user.updated_at,
      is_banned: !!user.is_banned,
      ban_reason: user.ban_reason || '',
      banned_at: user.banned_at || null,
    };
  }

  function reportTargetSummary(targetType, targetId) {
    if (targetType === 'user') {
      const user = getUserByRef(db, targetId);
      return user ? `${user.nickname} (@${user.username})` : targetId;
    }
    if (targetType === 'group' || targetType === 'chat') {
      const chat = db.prepare('SELECT id, name FROM chats WHERE id = ?').get(targetId);
      return chat ? (chat.name || chat.id) : targetId;
    }
    if (targetType === 'message') {
      const message = db.prepare('SELECT content_json FROM messages WHERE msg_id = ? ORDER BY id DESC LIMIT 1').get(targetId);
      return message ? messagePreview(1, parseJson(message.content_json, {}), false).slice(0, 120) : targetId;
    }
    if (targetType === 'moment') {
      const moment = db.prepare('SELECT content FROM moments WHERE id = ?').get(Number(targetId));
      return moment ? String(moment.content || '').slice(0, 120) : targetId;
    }
    return targetId;
  }

  const adminApi = express.Router();

  adminApi.post('/auth/login', asyncRoute(async (req, res) => {
    const username = requireString(req.body?.username, '管理员用户名', 64);
    const password = String(req.body?.password || '');
    const admin = db.prepare('SELECT * FROM admins WHERE username = ? COLLATE NOCASE').get(username);
    if (!admin || !(await bcrypt.compare(password, admin.password_hash))) {
      throw new HttpError(401, '用户名或密码错误', 401);
    }
    db.prepare('UPDATE admins SET last_login_at = ? WHERE id = ?').run(now(), admin.id);
    const token = issueAdminToken(admin);
    const refreshed = db.prepare('SELECT * FROM admins WHERE id = ?').get(admin.id);
    ok(res, { token, access_token: token, admin: adminView(refreshed) });
  }));

  adminApi.use(adminAuth);

  adminApi.get('/auth/me', (req, res) => ok(res, adminView(req.admin)));

  adminApi.post('/auth/password', asyncRoute(async (req, res) => {
    const oldPassword = String(req.body?.old_password || '');
    const newPassword = String(req.body?.new_password || '');
    if (newPassword.length < 6 || newPassword.length > 128) {
      throw new HttpError(400, '新密码长度应为 6-128 个字符');
    }
    if (!(await bcrypt.compare(oldPassword, req.admin.password_hash))) {
      throw new HttpError(400, '原密码错误');
    }
    const passwordHash = await bcrypt.hash(newPassword, 10);
    db.prepare('UPDATE admins SET password_hash = ?, must_change_password = 0 WHERE id = ?')
      .run(passwordHash, req.admin.id);
    recordAdminLog(req, 'admin.password_change', 'admin', req.admin.id, {});
    ok(res, { changed: true });
  }));

  adminApi.get('/stats/overview', (req, res) => {
    const todayStart = startOfDay().toISOString();
    const count = (sql, ...params) => db.prepare(sql).get(...params).count;
    let onlineConnections = 0;
    for (const sockets of clients.values()) onlineConnections += sockets.size;
    ok(res, {
      users: count('SELECT COUNT(*) AS count FROM users'),
      today_users: count('SELECT COUNT(*) AS count FROM users WHERE created_at >= ?', todayStart),
      groups: count('SELECT COUNT(*) AS count FROM chats WHERE type IN (2, 3)'),
      messages: count('SELECT COUNT(*) AS count FROM messages'),
      today_messages: count('SELECT COUNT(*) AS count FROM messages WHERE created_at >= ?', todayStart),
      moments: count('SELECT COUNT(*) AS count FROM moments'),
      pending_reports: count("SELECT COUNT(*) AS count FROM reports WHERE status = 'pending'"),
      online_connections: onlineConnections,
      online_users: clients.size,
    });
  });

  adminApi.get('/stats/trend', (req, res) => {
    const requested = Number.parseInt(req.query.days || '7', 10) || 7;
    const days = Math.min(90, Math.max(1, requested));
    const list = [];
    for (let index = days - 1; index >= 0; index -= 1) {
      const dayStart = startOfDay(new Date(Date.now() - index * 86400000));
      const nextStart = new Date(dayStart.getTime() + 86400000);
      const startIso = dayStart.toISOString();
      const endIso = nextStart.toISOString();
      list.push({
        date: startIso.slice(0, 10),
        new_users: db.prepare('SELECT COUNT(*) AS count FROM users WHERE created_at >= ? AND created_at < ?')
          .get(startIso, endIso).count,
        new_messages: db.prepare('SELECT COUNT(*) AS count FROM messages WHERE created_at >= ? AND created_at < ?')
          .get(startIso, endIso).count,
      });
    }
    ok(res, { days, list, trend: list });
  });

  adminApi.get('/users', (req, res) => {
    const { page, pageSize, offset } = pagination(req.query, 20, 200);
    const keyword = String(req.query.keyword || '').trim();
    const status = String(req.query.status || 'all').toLowerCase();
    const conditions = [];
    const params = [];
    if (keyword) {
      const pattern = likePattern(keyword);
      conditions.push(`(uuid LIKE ? ESCAPE '\\' OR username LIKE ? ESCAPE '\\' OR nickname LIKE ? ESCAPE '\\')`);
      params.push(pattern, pattern, pattern);
    }
    if (status === 'banned') conditions.push('is_banned = 1');
    else if (status === 'active') conditions.push('is_banned = 0');
    const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
    const total = db.prepare(`SELECT COUNT(*) AS count FROM users ${where}`).get(...params).count;
    const rows = db.prepare(`SELECT * FROM users ${where} ORDER BY id DESC LIMIT ? OFFSET ?`)
      .all(...params, pageSize, offset);
    ok(res, { list: rows.map(adminUserView), total, page, page_size: pageSize });
  });

  adminApi.get('/users/:id', (req, res) => {
    const user = findAdminUser(req.params.id);
    ok(res, {
      ...adminUserView(user),
      message_count: db.prepare('SELECT COUNT(*) AS count FROM messages WHERE sender_id = ?').get(user.id).count,
      chat_count: db.prepare('SELECT COUNT(*) AS count FROM chat_members WHERE user_id = ?').get(user.id).count,
      device_count: db.prepare('SELECT COUNT(*) AS count FROM devices WHERE user_id = ? AND revoked_at IS NULL')
        .get(user.id).count,
      moment_count: db.prepare('SELECT COUNT(*) AS count FROM moments WHERE user_id = ?').get(user.id).count,
      contact_count: db.prepare('SELECT COUNT(*) AS count FROM contacts WHERE user_id = ?').get(user.id).count,
    });
  });

  adminApi.post('/users/:id/ban', (req, res) => {
    const user = findAdminUser(req.params.id);
    const reason = String(req.body?.reason || '').trim().slice(0, 200);
    db.prepare('UPDATE users SET is_banned = 1, ban_reason = ?, banned_at = ?, updated_at = ? WHERE id = ?')
      .run(reason, now(), now(), user.id);
    recordAdminLog(req, 'user.ban', 'user', user.uuid, { reason });
    sendToUser(user.id, 'account_banned', { reason });
    ok(res, { ...adminUserView(getUserById(db, user.id)), banned: true });
  });

  adminApi.post('/users/:id/unban', (req, res) => {
    const user = findAdminUser(req.params.id);
    db.prepare(`UPDATE users SET is_banned = 0, ban_reason = '', banned_at = NULL, updated_at = ? WHERE id = ?`)
      .run(now(), user.id);
    recordAdminLog(req, 'user.unban', 'user', user.uuid, {});
    ok(res, { ...adminUserView(getUserById(db, user.id)), banned: false });
  });

  adminApi.get('/groups', (req, res) => {
    const { page, pageSize, offset } = pagination(req.query, 20, 200);
    const keyword = String(req.query.keyword || '').trim();
    const conditions = ['c.type IN (2, 3)'];
    const params = [];
    if (keyword) {
      const pattern = likePattern(keyword);
      conditions.push(`(c.name LIKE ? ESCAPE '\\' OR c.username LIKE ? ESCAPE '\\' OR c.id LIKE ? ESCAPE '\\')`);
      params.push(pattern, pattern, pattern);
    }
    const where = `WHERE ${conditions.join(' AND ')}`;
    const total = db.prepare(`SELECT COUNT(*) AS count FROM chats c ${where}`).get(...params).count;
    const rows = db.prepare(`SELECT c.*, owner.uuid AS owner_uuid, owner.nickname AS owner_name,
        (SELECT COUNT(*) FROM chat_members cm WHERE cm.chat_id = c.id) AS member_count
      FROM chats c LEFT JOIN users owner ON owner.id = c.owner_id
      ${where} ORDER BY c.created_at DESC, c.id DESC LIMIT ? OFFSET ?`)
      .all(...params, pageSize, offset);
    ok(res, {
      list: rows.map((chat) => ({
        id: chat.id,
        chat_id: chat.id,
        type: chat.type,
        name: chat.name,
        username: chat.username,
        description: chat.description,
        avatar: chat.avatar,
        owner_uuid: chat.owner_uuid || '',
        owner_name: chat.owner_name || '',
        member_count: chat.member_count,
        is_public: !!chat.is_public,
        last_msg_seq: chat.last_msg_seq,
        created_at: chat.created_at,
        updated_at: chat.updated_at,
      })),
      total,
      page,
      page_size: pageSize,
    });
  });

  adminApi.get('/groups/:id', (req, res) => {
    const chat = db.prepare('SELECT * FROM chats WHERE id = ?').get(String(req.params.id));
    if (!chat) throw new HttpError(404, '群组不存在');
    const owner = getUserById(db, chat.owner_id);
    const members = db.prepare(`SELECT u.*, cm.role, cm.joined_at FROM chat_members cm
                                JOIN users u ON u.id = cm.user_id
                                WHERE cm.chat_id = ? ORDER BY cm.role DESC, u.id`).all(chat.id);
    ok(res, {
      id: chat.id,
      chat_id: chat.id,
      type: chat.type,
      name: chat.name,
      username: chat.username,
      description: chat.description,
      avatar: chat.avatar,
      owner_uuid: owner?.uuid || '',
      owner_name: owner?.nickname || '',
      is_public: !!chat.is_public,
      member_count: members.length,
      last_msg_seq: chat.last_msg_seq,
      created_at: chat.created_at,
      message_count: db.prepare('SELECT COUNT(*) AS count FROM messages WHERE chat_id = ?').get(chat.id).count,
      members: members.map((member) => ({
        user_id: member.uuid,
        uuid: member.uuid,
        username: member.username,
        nickname: member.nickname,
        avatar: member.avatar,
        role: member.role,
        joined_at: member.joined_at,
      })),
    });
  });

  adminApi.post('/groups/:id/dissolve', (req, res) => {
    const chat = db.prepare('SELECT * FROM chats WHERE id = ?').get(String(req.params.id));
    if (!chat) throw new HttpError(404, '群组不存在');
    if (chat.type === 1) throw new HttpError(400, '单聊不能解散');
    broadcastChat(chat.id, 'chat_deleted', { chat_id: chat.id, operator_id: 'admin' });
    db.prepare('DELETE FROM chats WHERE id = ?').run(chat.id);
    recordAdminLog(req, 'group.dissolve', 'group', chat.id, { name: chat.name });
    ok(res, { deleted: true, chat_id: chat.id });
  });

  adminApi.get('/messages', (req, res) => {
    const { page, pageSize, offset } = pagination(req.query, 20, 200);
    const chatId = String(req.query.chat_id || '').trim();
    const keyword = String(req.query.keyword || '').trim();
    const conditions = [];
    const params = [];
    if (chatId) {
      conditions.push('m.chat_id = ?');
      params.push(chatId);
    }
    if (keyword) {
      conditions.push(`m.content_json LIKE ? ESCAPE '\\'`);
      params.push(likePattern(keyword));
    }
    const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
    const total = db.prepare(`SELECT COUNT(*) AS count FROM messages m ${where}`).get(...params).count;
    const rows = db.prepare(`${MESSAGE_SELECT} ${where} ORDER BY m.id DESC LIMIT ? OFFSET ?`)
      .all(...params, pageSize, offset);
    ok(res, {
      list: rows.map((row) => ({
        id: row.id,
        msg_id: row.msg_id,
        chat_id: row.chat_id,
        seq: row.seq,
        sender_id: row.sender_uuid,
        sender_name: row.sender_name,
        type: row.type,
        content: parseJson(row.content_json, {}),
        text: messagePreview(row.type, parseJson(row.content_json, {}), !!row.revoked_at),
        created_at: row.created_at,
        is_revoked: !!row.revoked_at,
      })),
      total,
      page,
      page_size: pageSize,
    });
  });

  adminApi.post('/messages/:id/revoke', (req, res) => {
    const reference = String(req.params.id);
    const message = /^\d+$/.test(reference)
      ? db.prepare('SELECT * FROM messages WHERE id = ?').get(Number(reference))
      : db.prepare('SELECT * FROM messages WHERE msg_id = ? ORDER BY id DESC LIMIT 1').get(reference);
    if (!message) throw new HttpError(404, '消息不存在');
    if (!message.revoked_at) {
      db.prepare('UPDATE messages SET revoked_at = ?, revoked_by = NULL WHERE id = ?').run(now(), message.id);
      broadcastChat(message.chat_id, 'message_revoked', {
        chat_id: message.chat_id,
        msg_id: message.msg_id,
        revoked_by: 'admin',
        operator_id: 'admin',
      });
    }
    recordAdminLog(req, 'message.revoke', 'message', message.msg_id, { chat_id: message.chat_id });
    ok(res, { revoked: true, chat_id: message.chat_id, msg_id: message.msg_id });
  });

  adminApi.get('/moments', (req, res) => {
    const { page, pageSize, offset } = pagination(req.query, 20, 200);
    const status = String(req.query.status || 'all').toLowerCase();
    const conditions = [];
    const params = [];
    if (status === 'pending') conditions.push('m.status = 0');
    else if (status === 'approved' || status === '1') conditions.push('m.status = 1');
    else if (status === 'rejected' || status === '2') conditions.push('m.status = 2');
    const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
    const total = db.prepare(`SELECT COUNT(*) AS count FROM moments m ${where}`).get(...params).count;
    const rows = db.prepare(`SELECT m.*, u.uuid AS user_uuid, u.nickname AS user_name, u.avatar AS user_avatar,
        (SELECT COUNT(*) FROM moment_likes ml WHERE ml.moment_id = m.id) AS like_count,
        (SELECT COUNT(*) FROM moment_comments mc WHERE mc.moment_id = m.id) AS comment_count
      FROM moments m JOIN users u ON u.id = m.user_id
      ${where} ORDER BY m.id DESC LIMIT ? OFFSET ?`).all(...params, pageSize, offset);
    ok(res, {
      list: rows.map((row) => ({
        id: row.id,
        user_id: row.user_uuid,
        user_name: row.user_name,
        user_avatar: row.user_avatar,
        content: row.content,
        content_type: row.content_type,
        media_urls: parseJson(row.media_urls_json, []),
        topics: parseJson(row.topics_json, []),
        like_count: row.like_count,
        comment_count: row.comment_count,
        status: row.status,
        review_reason: row.review_reason,
        created_at: row.created_at,
      })),
      total,
      page,
      page_size: pageSize,
    });
  });

  adminApi.post('/moments/:id/review', (req, res) => {
    const momentId = Number(req.params.id);
    if (!Number.isInteger(momentId)) throw new HttpError(400, '动态 ID 无效');
    const moment = db.prepare('SELECT * FROM moments WHERE id = ?').get(momentId);
    if (!moment) throw new HttpError(404, '动态不存在');
    const action = String(req.body?.action || '').toLowerCase();
    if (!['approve', 'reject'].includes(action)) throw new HttpError(400, 'action 应为 approve 或 reject');
    const reason = String(req.body?.reason || '').trim().slice(0, 500);
    const statusValue = action === 'approve' ? 1 : 2;
    db.prepare('UPDATE moments SET status = ?, review_reason = ? WHERE id = ?').run(statusValue, reason, moment.id);
    recordAdminLog(req, `moment.${action}`, 'moment', moment.id, { reason });
    ok(res, { id: moment.id, status: statusValue, review_reason: reason });
  });

  adminApi.get('/reports', (req, res) => {
    const { page, pageSize, offset } = pagination(req.query, 20, 200);
    const status = String(req.query.status || 'all').toLowerCase();
    const conditions = [];
    const params = [];
    if (['pending', 'resolved', 'dismissed'].includes(status)) {
      conditions.push('r.status = ?');
      params.push(status);
    }
    const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
    const total = db.prepare(`SELECT COUNT(*) AS count FROM reports r ${where}`).get(...params).count;
    const rows = db.prepare(`SELECT r.*, u.uuid AS reporter_uuid, u.nickname AS reporter_name
      FROM reports r JOIN users u ON u.id = r.reporter_id
      ${where} ORDER BY r.id DESC LIMIT ? OFFSET ?`).all(...params, pageSize, offset);
    ok(res, {
      list: rows.map((row) => ({
        id: row.id,
        reporter: { user_id: row.reporter_uuid, nickname: row.reporter_name },
        reporter_id: row.reporter_uuid,
        reporter_name: row.reporter_name,
        target_type: row.target_type,
        target_id: row.target_id,
        target_summary: reportTargetSummary(row.target_type, row.target_id),
        reason: row.reason,
        description: row.description,
        status: row.status,
        handle_note: row.handle_note,
        handled_by: row.handled_by,
        created_at: row.created_at,
        handled_at: row.handled_at,
      })),
      total,
      page,
      page_size: pageSize,
    });
  });

  adminApi.post('/reports/:id/resolve', (req, res) => {
    const reportId = Number(req.params.id);
    if (!Number.isInteger(reportId)) throw new HttpError(400, '举报 ID 无效');
    const report = db.prepare('SELECT * FROM reports WHERE id = ?').get(reportId);
    if (!report) throw new HttpError(404, '举报不存在');
    const action = String(req.body?.action || 'resolve').toLowerCase();
    if (!['resolve', 'dismiss'].includes(action)) throw new HttpError(400, 'action 应为 resolve 或 dismiss');
    const statusValue = action === 'resolve' ? 'resolved' : 'dismissed';
    const note = String(req.body?.note || '').trim().slice(0, 1000);
    db.prepare(`UPDATE reports SET status = ?, handled_by = ?, handle_note = ?, handled_at = ? WHERE id = ?`)
      .run(statusValue, req.admin.id, note, now(), report.id);
    recordAdminLog(req, `report.${action}`, 'report', report.id, { note });
    ok(res, { id: report.id, status: statusValue, handle_note: note });
  });

  adminApi.get('/sensitive-words', (req, res) => {
    const list = db.prepare('SELECT * FROM sensitive_words ORDER BY id').all()
      .map((row) => ({ id: row.id, word: row.word, created_at: row.created_at }));
    ok(res, { list, total: list.length });
  });

  adminApi.post('/sensitive-words', (req, res) => {
    const input = Array.isArray(req.body?.words)
      ? req.body.words
      : req.body?.word != null ? [req.body.word] : [];
    const words = [...new Set(input.map((word) => String(word ?? '').trim()).filter(Boolean))]
      .slice(0, 500)
      .map((word) => word.slice(0, 100));
    if (!words.length) throw new HttpError(400, '敏感词不能为空');
    const timestamp = now();
    const added = [];
    for (const word of words) {
      const result = db.prepare('INSERT INTO sensitive_words (word, created_at) VALUES (?, ?) ON CONFLICT(word) DO NOTHING')
        .run(word, timestamp);
      if (result.changes) added.push(word);
    }
    recordAdminLog(req, 'sensitive.create', 'sensitive_word', '', { words: added });
    const list = db.prepare('SELECT * FROM sensitive_words ORDER BY id').all()
      .map((row) => ({ id: row.id, word: row.word, created_at: row.created_at }));
    ok(res, { added, list, total: list.length });
  });

  adminApi.delete('/sensitive-words/:id', (req, res) => {
    const wordId = Number(req.params.id);
    if (!Number.isInteger(wordId)) throw new HttpError(400, '敏感词 ID 无效');
    const row = db.prepare('SELECT * FROM sensitive_words WHERE id = ?').get(wordId);
    if (!row) throw new HttpError(404, '敏感词不存在');
    db.prepare('DELETE FROM sensitive_words WHERE id = ?').run(wordId);
    recordAdminLog(req, 'sensitive.delete', 'sensitive_word', row.word, {});
    ok(res, { deleted: true, id: wordId, word: row.word });
  });

  adminApi.get('/settings', (req, res) => {
    ok(res, { sensitive_mode: sensitiveMode() });
  });

  adminApi.put('/settings', (req, res) => {
    const mode = String(req.body?.sensitive_mode || '').toLowerCase();
    if (!['block', 'review'].includes(mode)) throw new HttpError(400, 'sensitive_mode 应为 block 或 review');
    db.prepare(`INSERT INTO admin_settings (key, value) VALUES ('sensitive_mode', ?)
                ON CONFLICT(key) DO UPDATE SET value = excluded.value`).run(mode);
    recordAdminLog(req, 'settings.update', 'settings', 'sensitive_mode', { value: mode });
    ok(res, { sensitive_mode: sensitiveMode() });
  });

  function ensureSystemUser() {
    const existing = db.prepare("SELECT * FROM users WHERE username = 'system' COLLATE NOCASE").get();
    if (existing) {
      if (existing.is_banned) db.prepare("UPDATE users SET is_banned = 0, ban_reason = '', banned_at = NULL WHERE id = ?").run(existing.id);
      return getUserById(db, existing.id);
    }
    const timestamp = now();
    const uuid = crypto.randomUUID();
    const passwordHash = bcrypt.hashSync(crypto.randomBytes(24).toString('hex'), 10);
    const result = db.prepare(`INSERT INTO users
      (uuid, username, password_hash, nickname, created_at, updated_at, is_banned)
      VALUES (?, 'system', ?, '系统通知', ?, ?, 0)`)
      .run(uuid, passwordHash, timestamp, timestamp);
    return getUserById(db, Number(result.lastInsertRowid));
  }

  function sendSystemAnnouncement(systemUser, title, content) {
    const text = `【公告】${title}\n${content}`;
    const recipients = db.prepare('SELECT id FROM users WHERE is_banned = 0 AND id <> ?').all(systemUser.id);
    let sent = 0;
    for (const recipient of recipients) {
      const directKey = [systemUser.id, recipient.id].sort((a, b) => a - b).join(':');
      let chat = db.prepare('SELECT * FROM chats WHERE direct_key = ?').get(directKey);
      const timestamp = now();
      if (!chat) {
        const chatId = crypto.randomUUID();
        db.prepare(`INSERT INTO chats
          (id, type, name, description, avatar, owner_id, direct_key, is_public, join_approval,
           can_send_message, can_send_media, can_send_links, can_add_members, can_pin_messages,
           member_protection, created_at, updated_at)
          VALUES (?, 1, '', '', '', ?, ?, 0, 0, 1, 1, 1, 1, 0, 0, ?, ?)`)
          .run(chatId, systemUser.id, directKey, timestamp, timestamp);
        db.prepare('INSERT INTO chat_members (chat_id, user_id, role, joined_at) VALUES (?, ?, 1, ?)')
          .run(chatId, systemUser.id, timestamp);
        db.prepare('INSERT INTO chat_members (chat_id, user_id, role, joined_at) VALUES (?, ?, 1, ?)')
          .run(chatId, recipient.id, timestamp);
        chat = db.prepare('SELECT * FROM chats WHERE id = ?').get(chatId);
      }
      db.prepare(`INSERT INTO chat_members (chat_id, user_id, role, joined_at) VALUES (?, ?, 1, ?)
                  ON CONFLICT(chat_id, user_id) DO NOTHING`).run(chat.id, systemUser.id, timestamp);
      db.prepare(`INSERT INTO chat_members (chat_id, user_id, role, joined_at) VALUES (?, ?, 1, ?)
                  ON CONFLICT(chat_id, user_id) DO NOTHING`).run(chat.id, recipient.id, timestamp);
      const msgId = crypto.randomUUID();
      const row = transaction(db, () => {
        const updated = db.prepare(`UPDATE chats SET last_msg_seq = last_msg_seq + 1, updated_at = ?
                                    WHERE id = ? RETURNING last_msg_seq`).get(timestamp, chat.id);
        db.prepare(`INSERT INTO messages
          (msg_id, chat_id, seq, sender_id, type, content_json, mentions_json, created_at)
          VALUES (?, ?, ?, ?, 1, ?, '[]', ?)`)
          .run(msgId, chat.id, updated.last_msg_seq, systemUser.id, JSON.stringify({ text }), timestamp);
        db.prepare('UPDATE chat_members SET unread_count = unread_count + 1, is_hidden = 0 WHERE chat_id = ? AND user_id = ?')
          .run(chat.id, recipient.id);
        return db.prepare(`${MESSAGE_SELECT} WHERE m.chat_id = ? AND m.seq = ?`).get(chat.id, updated.last_msg_seq);
      });
      sent += 1;
      broadcastMessage(row);
    }
    return sent;
  }

  adminApi.get('/announcements', (req, res) => {
    const { page, pageSize, offset } = pagination(req.query, 20, 200);
    const total = db.prepare('SELECT COUNT(*) AS count FROM admin_announcements').get().count;
    const rows = db.prepare(`SELECT * FROM admin_announcements ORDER BY id DESC LIMIT ? OFFSET ?`)
      .all(pageSize, offset);
    ok(res, {
      list: rows.map((row) => ({
        id: row.id,
        admin_id: row.admin_id,
        title: row.title,
        content: row.content,
        sent_count: row.sent_count,
        created_at: row.created_at,
      })),
      total,
      page,
      page_size: pageSize,
    });
  });

  adminApi.post('/announcements', (req, res) => {
    const title = requireString(req.body?.title, '公告标题', 100);
    const content = requireString(req.body?.content, '公告内容', 5000);
    const systemUser = ensureSystemUser();
    const timestamp = now();
    const sentCount = sendSystemAnnouncement(systemUser, title, content);
    const result = db.prepare(`INSERT INTO admin_announcements (admin_id, title, content, sent_count, created_at)
      VALUES (?, ?, ?, ?, ?)`).run(req.admin.id, title, content, sentCount, timestamp);
    recordAdminLog(req, 'announcement.send', 'announcement', Number(result.lastInsertRowid), { title, sent_count: sentCount });
    ok(res, {
      id: Number(result.lastInsertRowid),
      title,
      content,
      sent_count: sentCount,
      created_at: timestamp,
    });
  });

  adminApi.get('/logs', (req, res) => {
    const { page, pageSize, offset } = pagination(req.query, 20, 200);
    const total = db.prepare('SELECT COUNT(*) AS count FROM admin_logs').get().count;
    const rows = db.prepare('SELECT * FROM admin_logs ORDER BY id DESC LIMIT ? OFFSET ?').all(pageSize, offset);
    ok(res, {
      list: rows.map((row) => ({
        id: row.id,
        admin_id: row.admin_id,
        admin_name: row.admin_name,
        action: row.action,
        target_type: row.target_type,
        target_id: row.target_id,
        detail: parseJson(row.detail_json, {}),
        ip: row.ip,
        created_at: row.created_at,
      })),
      total,
      page,
      page_size: pageSize,
    });
  });

  adminApi.get('/export/users.csv', (_req, res) => {
    const rows = db.prepare(`SELECT uuid, username, nickname, phone, created_at, is_banned
                             FROM users ORDER BY id`).all();
    sendCsv(res, 'users.csv', ['uuid', 'username', 'nickname', 'phone', 'created_at', 'is_banned'], rows.map((row) => [
      row.uuid, row.username, row.nickname, row.phone, row.created_at, row.is_banned,
    ]));
  });

  adminApi.get('/export/messages.csv', (_req, res) => {
    const rows = db.prepare(`SELECT m.id, m.chat_id, m.seq, u.username AS sender, m.type,
                                    m.content_json, m.created_at, m.revoked_at
                             FROM messages m JOIN users u ON u.id = m.sender_id ORDER BY m.id`).all();
    sendCsv(res, 'messages.csv',
      ['id', 'chat_id', 'seq', 'sender', 'type', 'content', 'created_at', 'is_revoked'],
      rows.map((row) => [row.id, row.chat_id, row.seq, row.sender, row.type,
        messagePreview(row.type, parseJson(row.content_json, {}), !!row.revoked_at), row.created_at, row.revoked_at ? 1 : 0]));
  });

  adminApi.get('/export/reports.csv', (_req, res) => {
    const rows = db.prepare(`SELECT r.id, u.username AS reporter, r.target_type, r.target_id, r.reason,
                                    r.description, r.status, r.created_at
                             FROM reports r JOIN users u ON u.id = r.reporter_id ORDER BY r.id`).all();
    sendCsv(res, 'reports.csv',
      ['id', 'reporter', 'target_type', 'target_id', 'reason', 'description', 'status', 'created_at'],
      rows.map((row) => [row.id, row.reporter, row.target_type, row.target_id, row.reason,
        row.description, row.status, row.created_at]));
  });

  app.use('/api/admin', adminApi);
  app.use('/api/admin', (_req, _res, next) => next(new HttpError(404, '管理接口不存在')));

  app.use('/api/v1', api);
  app.use('/api/v1', (_req, _res, next) => next(new HttpError(404, '接口不存在')));
  app.use((error, _req, res, _next) => {
    if (res.headersSent) return;
    if (error instanceof multer.MulterError) {
      const status = error.code === 'LIMIT_FILE_SIZE' ? 413 : 400;
      return res.status(status).json({ code: status, message: error.code === 'LIMIT_FILE_SIZE' ? '文件超过大小限制' : '上传请求无效' });
    }
    if (error instanceof SyntaxError && error.status === 400 && 'body' in error) {
      return res.status(400).json({ code: 400, message: 'JSON 请求体无效' });
    }
    if (error instanceof HttpError) {
      return res.status(error.status).json({ code: error.code, message: error.message });
    }
    if (options.logger !== false) console.error('请求处理失败:', error);
    res.status(500).json({ code: 500, message: '服务器内部错误' });
  });

  const wss = new WebSocketServer({ noServer: true, maxPayload: 64 * 1024 });
  server.on('upgrade', (req, socket) => {
    let url;
    try {
      url = new URL(req.url, 'http://localhost');
    } catch {
      socket.destroy();
      return;
    }
    if (url.pathname !== '/api/v1/ws') {
      socket.write('HTTP/1.1 404 Not Found\r\n\r\n');
      socket.destroy();
      return;
    }
    let user;
    try {
      user = verifyToken(url.searchParams.get('token') || '').user;
    } catch {
      socket.write('HTTP/1.1 401 Unauthorized\r\n\r\n');
      socket.destroy();
      return;
    }
    wss.handleUpgrade(req, socket, Buffer.alloc(0), (ws) => {
      wss.emit('connection', ws, req, user);
    });
  });

  wss.on('connection', (ws, _req, user) => {
    ws.userId = user.id;
    ws.subscriptions = new Set();
    ws.isAlive = true;
    addClient(user.id, ws);
    ws.on('pong', () => { ws.isAlive = true; });
    ws.on('close', () => removeClient(user.id, ws));
    ws.on('error', () => removeClient(user.id, ws));
    sendToSocket(ws, 'connected', { user_id: user.uuid });

    ws.on('message', (raw) => {
      let message;
      try {
        message = JSON.parse(raw.toString());
      } catch {
        sendToSocket(ws, 'error', { message: 'WebSocket 消息必须是 JSON' });
        return;
      }
      const type = String(message?.type || '');
      const data = message?.data && typeof message.data === 'object' ? message.data : {};
      try {
        if (type === 'ping') {
          if (ws.readyState === WebSocket.OPEN) ws.send(JSON.stringify({ type: 'pong', ...(message.seq != null ? { seq: message.seq } : {}) }));
          return;
        }
        if (type === 'subscribe' || type === 'unsubscribe') {
          const ids = Array.isArray(data.chat_ids) ? [...new Set(data.chat_ids.map(String))].slice(0, 500) : [];
          const accepted = [];
          for (const chatId of ids) {
            if (!membership(chatId, user.id)) continue;
            if (type === 'subscribe') ws.subscriptions.add(chatId);
            else ws.subscriptions.delete(chatId);
            accepted.push(chatId);
          }
          sendToSocket(ws, type === 'subscribe' ? 'subscribed' : 'unsubscribed', { chat_ids: accepted });
          return;
        }
        if (type === 'typing') {
          const chatId = String(data.chat_id || '');
          requireMembership(chatId, user.id);
          const action = data.action === 'stop' ? 'stop' : 'start';
          broadcastChat(chatId, 'typing', {
            chat_id: chatId,
            user_id: user.uuid,
            user_name: user.nickname,
            action,
          }, user.id);
          return;
        }
        if (type === 'online') {
          const references = Array.isArray(data.user_ids) ? [...new Set(data.user_ids.map(String))].slice(0, 200) : [];
          const users = references.map(getUserByRef.bind(null, db)).filter(Boolean).map((item) => ({
            id: item.uuid,
            user_id: item.uuid,
            uuid: item.uuid,
            numeric_id: item.id,
            is_online: clients.has(item.id),
            status: clients.has(item.id) ? 'online' : 'offline',
          }));
          sendToSocket(ws, 'online_status', { users });
          return;
        }
        if (type === 'read') {
          markRead(user, String(data.chat_id || ''), data.msg_seq);
          return;
        }
        sendToSocket(ws, 'error', { message: '不支持的 WebSocket 消息类型' });
      } catch (error) {
        sendToSocket(ws, 'error', { message: error instanceof HttpError ? error.message : 'WebSocket 请求失败' });
      }
    });
  });

  const heartbeat = setInterval(() => {
    for (const ws of wss.clients) {
      if (!ws.isAlive) {
        ws.terminate();
        continue;
      }
      ws.isAlive = false;
      ws.ping();
    }
  }, 30000);
  heartbeat.unref();

  async function close() {
    clearInterval(heartbeat);
    for (const ws of wss.clients) ws.terminate();
    await new Promise((resolve) => wss.close(resolve));
    if (server.listening) await new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
    db.close();
  }

  return { app, server, wss, db, dataDir, close };
}

module.exports = { createService, HttpError, SYSTEM_SETTINGS };
