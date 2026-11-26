const fs = require('node:fs');
const path = require('node:path');
const { DatabaseSync } = require('node:sqlite');

function createDatabase(dataDir, dbPath) {
  const filename = dbPath || path.join(dataDir, 'im.sqlite');
  fs.mkdirSync(path.dirname(filename), { recursive: true });
  const db = new DatabaseSync(filename);
  db.exec('PRAGMA foreign_keys = ON;');
  db.exec('PRAGMA journal_mode = WAL;');
  db.exec('PRAGMA busy_timeout = 5000;');
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      uuid TEXT NOT NULL UNIQUE,
      username TEXT NOT NULL COLLATE NOCASE UNIQUE,
      password_hash TEXT NOT NULL,
      nickname TEXT NOT NULL,
      avatar TEXT NOT NULL DEFAULT '',
      bio TEXT NOT NULL DEFAULT '',
      phone TEXT NOT NULL DEFAULT '',
      emoji_avatar TEXT NOT NULL DEFAULT '',
      nickname_color TEXT NOT NULL DEFAULT '',
      preferences_json TEXT NOT NULL DEFAULT '{}',
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS contact_requests (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      requester_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      target_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      remark TEXT NOT NULL DEFAULT '',
      status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'accepted', 'rejected')),
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL,
      UNIQUE (requester_id, target_id)
    );
    CREATE INDEX IF NOT EXISTS idx_contact_requests_target ON contact_requests(target_id, status);

    CREATE TABLE IF NOT EXISTS contacts (
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      contact_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      remark TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL,
      PRIMARY KEY (user_id, contact_id),
      CHECK (user_id <> contact_id)
    );
    CREATE INDEX IF NOT EXISTS idx_contacts_user ON contacts(user_id);

    CREATE TABLE IF NOT EXISTS chats (
      id TEXT PRIMARY KEY,
      type INTEGER NOT NULL CHECK (type IN (1, 2, 3)),
      name TEXT NOT NULL DEFAULT '',
      description TEXT NOT NULL DEFAULT '',
      avatar TEXT NOT NULL DEFAULT '',
      owner_id INTEGER NOT NULL REFERENCES users(id),
      direct_key TEXT,
      username TEXT NOT NULL DEFAULT '',
      is_public INTEGER NOT NULL DEFAULT 0,
      join_approval INTEGER NOT NULL DEFAULT 0,
      can_send_message INTEGER NOT NULL DEFAULT 1,
      can_send_media INTEGER NOT NULL DEFAULT 1,
      can_send_links INTEGER NOT NULL DEFAULT 1,
      can_add_members INTEGER NOT NULL DEFAULT 1,
      can_pin_messages INTEGER NOT NULL DEFAULT 0,
      member_protection INTEGER NOT NULL DEFAULT 0,
      last_msg_seq INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );
    CREATE UNIQUE INDEX IF NOT EXISTS idx_chats_direct_key
      ON chats(direct_key) WHERE direct_key IS NOT NULL;
    CREATE INDEX IF NOT EXISTS idx_chats_updated ON chats(updated_at DESC);

    CREATE TABLE IF NOT EXISTS chat_members (
      chat_id TEXT NOT NULL REFERENCES chats(id) ON DELETE CASCADE,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      role INTEGER NOT NULL DEFAULT 1,
      joined_at TEXT NOT NULL,
      last_read_seq INTEGER NOT NULL DEFAULT 0,
      unread_count INTEGER NOT NULL DEFAULT 0,
      is_pinned INTEGER NOT NULL DEFAULT 0,
      is_muted INTEGER NOT NULL DEFAULT 0,
      is_hidden INTEGER NOT NULL DEFAULT 0,
      cleared_seq INTEGER NOT NULL DEFAULT 0,
      send_muted INTEGER NOT NULL DEFAULT 0,
      mute_end_time TEXT,
      PRIMARY KEY (chat_id, user_id)
    );
    CREATE INDEX IF NOT EXISTS idx_chat_members_user ON chat_members(user_id);

    CREATE TABLE IF NOT EXISTS messages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      msg_id TEXT NOT NULL,
      chat_id TEXT NOT NULL REFERENCES chats(id) ON DELETE CASCADE,
      seq INTEGER NOT NULL,
      sender_id INTEGER NOT NULL REFERENCES users(id),
      type INTEGER NOT NULL,
      content_json TEXT NOT NULL DEFAULT '{}',
      reply_to_json TEXT,
      mentions_json TEXT NOT NULL DEFAULT '[]',
      e2ee_json TEXT,
      created_at TEXT NOT NULL,
      edited_at TEXT,
      edited_by INTEGER REFERENCES users(id),
      revoked_at TEXT,
      revoked_by INTEGER REFERENCES users(id),
      UNIQUE (chat_id, msg_id),
      UNIQUE (chat_id, seq)
    );
    CREATE INDEX IF NOT EXISTS idx_messages_chat_seq ON messages(chat_id, seq);

    CREATE TABLE IF NOT EXISTS e2ee_backups (
      user_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
      backup TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS e2ee_device_keys (
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      device_id TEXT NOT NULL,
      device_type TEXT NOT NULL DEFAULT 'web',
      public_key TEXT NOT NULL,
      algo TEXT NOT NULL,
      updated_at TEXT NOT NULL,
      PRIMARY KEY (user_id, device_id)
    );

    CREATE TABLE IF NOT EXISTS pinned_messages (
      chat_id TEXT PRIMARY KEY REFERENCES chats(id) ON DELETE CASCADE,
      message_id TEXT NOT NULL,
      pinned_by INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS calls (
      id TEXT PRIMARY KEY,
      caller_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      callee_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      call_type TEXT NOT NULL DEFAULT 'voice',
      status TEXT NOT NULL DEFAULT 'pending',
      created_at TEXT NOT NULL,
      ended_at TEXT,
      end_reason TEXT NOT NULL DEFAULT ''
    );
    CREATE INDEX IF NOT EXISTS idx_calls_pending ON calls(callee_id, status, created_at DESC);

    CREATE TABLE IF NOT EXISTS message_reactions (
      message_pk INTEGER NOT NULL REFERENCES messages(id) ON DELETE CASCADE,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      emoji TEXT NOT NULL,
      created_at TEXT NOT NULL,
      PRIMARY KEY (message_pk, user_id, emoji)
    );
    CREATE INDEX IF NOT EXISTS idx_message_reactions_user ON message_reactions(user_id);

    CREATE TABLE IF NOT EXISTS message_deletions (
      message_pk INTEGER NOT NULL REFERENCES messages(id) ON DELETE CASCADE,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      created_at TEXT NOT NULL,
      PRIMARY KEY (message_pk, user_id)
    );
    CREATE INDEX IF NOT EXISTS idx_message_deletions_user ON message_deletions(user_id);

    CREATE TABLE IF NOT EXISTS join_requests (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      chat_id TEXT NOT NULL REFERENCES chats(id) ON DELETE CASCADE,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      message TEXT NOT NULL DEFAULT '',
      status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
      reviewed_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
      created_at TEXT NOT NULL,
      reviewed_at TEXT
    );
    CREATE INDEX IF NOT EXISTS idx_join_requests_chat ON join_requests(chat_id, status, created_at DESC);

    CREATE TABLE IF NOT EXISTS announcements (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      chat_id TEXT NOT NULL REFERENCES chats(id) ON DELETE CASCADE,
      publisher_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      content TEXT NOT NULL,
      created_at TEXT NOT NULL
    );
    CREATE INDEX IF NOT EXISTS idx_announcements_chat ON announcements(chat_id, created_at DESC);

    CREATE TABLE IF NOT EXISTS blocked_users (
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      blocked_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      created_at TEXT NOT NULL,
      PRIMARY KEY (user_id, blocked_id),
      CHECK (user_id <> blocked_id)
    );

    CREATE TABLE IF NOT EXISTS devices (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      device_id TEXT NOT NULL,
      device_type TEXT NOT NULL DEFAULT 'web',
      device_name TEXT NOT NULL DEFAULT '',
      ip TEXT NOT NULL DEFAULT '',
      location TEXT NOT NULL DEFAULT '',
      last_active TEXT NOT NULL,
      created_at TEXT NOT NULL,
      revoked_at TEXT,
      UNIQUE (user_id, device_id)
    );
    CREATE INDEX IF NOT EXISTS idx_devices_user ON devices(user_id, revoked_at);

    CREATE TABLE IF NOT EXISTS push_tokens (
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      device_id TEXT NOT NULL,
      push_token TEXT NOT NULL,
      device_type TEXT NOT NULL DEFAULT 'web',
      push_channel TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL,
      PRIMARY KEY (user_id, device_id)
    );

    CREATE TABLE IF NOT EXISTS scheduled_messages (
      id TEXT PRIMARY KEY,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      chat_id TEXT NOT NULL REFERENCES chats(id) ON DELETE CASCADE,
      recipient_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
      content TEXT NOT NULL,
      repeat_type TEXT NOT NULL DEFAULT 'once' CHECK (repeat_type IN ('once', 'daily', 'weekly')),
      scheduled_date TEXT NOT NULL DEFAULT '',
      time_of_day TEXT NOT NULL,
      weekdays_json TEXT NOT NULL DEFAULT '[]',
      timezone_offset INTEGER NOT NULL DEFAULT 0,
      next_run_at TEXT NOT NULL DEFAULT '',
      last_run_at TEXT NOT NULL DEFAULT '',
      last_error TEXT NOT NULL DEFAULT '',
      enabled INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );
    CREATE INDEX IF NOT EXISTS idx_scheduled_messages_user ON scheduled_messages(user_id, created_at DESC);

    CREATE TABLE IF NOT EXISTS emoji_store (
      user_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
      installed_pack_ids_json TEXT NOT NULL DEFAULT '[]',
      favorite_codes_json TEXT NOT NULL DEFAULT '[]',
      custom_emojis_json TEXT NOT NULL DEFAULT '[]',
      base_updated_at TEXT NOT NULL DEFAULT '',
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS emoji_catalog (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      preview_emoji TEXT NOT NULL DEFAULT '😀',
      preview_file TEXT NOT NULL DEFAULT '',
      sticker_files_json TEXT NOT NULL DEFAULT '[]',
      is_built_in INTEGER NOT NULL DEFAULT 0,
      sort_order INTEGER NOT NULL DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS discovery_entries (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      url TEXT NOT NULL,
      icon_url TEXT NOT NULL DEFAULT '',
      open_mode TEXT NOT NULL DEFAULT 'webview',
      sort_order INTEGER NOT NULL DEFAULT 0,
      enabled INTEGER NOT NULL DEFAULT 1
    );

    CREATE TABLE IF NOT EXISTS moments (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      content TEXT NOT NULL DEFAULT '',
      content_type INTEGER NOT NULL DEFAULT 1,
      media_urls_json TEXT NOT NULL DEFAULT '[]',
      video_thumbnail TEXT NOT NULL DEFAULT '',
      topics_json TEXT NOT NULL DEFAULT '[]',
      share_count INTEGER NOT NULL DEFAULT 0,
      status INTEGER NOT NULL DEFAULT 1,
      review_reason TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL
    );
    CREATE INDEX IF NOT EXISTS idx_moments_created ON moments(created_at DESC, id DESC);

    CREATE TABLE IF NOT EXISTS moment_comments (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      moment_id INTEGER NOT NULL REFERENCES moments(id) ON DELETE CASCADE,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      content TEXT NOT NULL,
      parent_id INTEGER REFERENCES moment_comments(id) ON DELETE SET NULL,
      reply_to_id INTEGER,
      created_at TEXT NOT NULL
    );
    CREATE INDEX IF NOT EXISTS idx_moment_comments_moment ON moment_comments(moment_id, created_at, id);

    CREATE TABLE IF NOT EXISTS moment_likes (
      moment_id INTEGER NOT NULL REFERENCES moments(id) ON DELETE CASCADE,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      created_at TEXT NOT NULL,
      PRIMARY KEY (moment_id, user_id)
    );

    CREATE TABLE IF NOT EXISTS admins (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT NOT NULL COLLATE NOCASE UNIQUE,
      password_hash TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'admin',
      must_change_password INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL,
      last_login_at TEXT
    );

    CREATE TABLE IF NOT EXISTS admin_logs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      admin_id INTEGER,
      admin_name TEXT NOT NULL DEFAULT '',
      action TEXT NOT NULL,
      target_type TEXT NOT NULL DEFAULT '',
      target_id TEXT NOT NULL DEFAULT '',
      detail_json TEXT NOT NULL DEFAULT '{}',
      ip TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL
    );
    CREATE INDEX IF NOT EXISTS idx_admin_logs_created ON admin_logs(created_at DESC, id DESC);

    CREATE TABLE IF NOT EXISTS reports (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      reporter_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      target_type TEXT NOT NULL DEFAULT 'user',
      target_id TEXT NOT NULL DEFAULT '',
      reason TEXT NOT NULL DEFAULT '',
      description TEXT NOT NULL DEFAULT '',
      status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'resolved', 'dismissed')),
      handled_by INTEGER,
      handle_note TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL,
      handled_at TEXT
    );
    CREATE INDEX IF NOT EXISTS idx_reports_status ON reports(status, created_at DESC, id DESC);

    CREATE TABLE IF NOT EXISTS sensitive_words (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      word TEXT NOT NULL UNIQUE,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS admin_settings (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL DEFAULT ''
    );

    CREATE TABLE IF NOT EXISTS admin_announcements (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      admin_id INTEGER,
      title TEXT NOT NULL,
      content TEXT NOT NULL,
      sent_count INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL
    );
  `);

  const addedColumns = {
    chats: {
      username: "TEXT NOT NULL DEFAULT ''",
      join_approval: 'INTEGER NOT NULL DEFAULT 0',
      can_send_message: 'INTEGER NOT NULL DEFAULT 1',
      can_send_media: 'INTEGER NOT NULL DEFAULT 1',
      can_send_links: 'INTEGER NOT NULL DEFAULT 1',
      can_add_members: 'INTEGER NOT NULL DEFAULT 1',
      can_pin_messages: 'INTEGER NOT NULL DEFAULT 0',
      member_protection: 'INTEGER NOT NULL DEFAULT 0',
    },
    chat_members: {
      is_hidden: 'INTEGER NOT NULL DEFAULT 0',
      cleared_seq: 'INTEGER NOT NULL DEFAULT 0',
      send_muted: 'INTEGER NOT NULL DEFAULT 0',
      mute_end_time: 'TEXT',
    },
    messages: {
      edited_at: 'TEXT',
      edited_by: 'INTEGER REFERENCES users(id)',
    },
    users: {
      is_banned: 'INTEGER NOT NULL DEFAULT 0',
      ban_reason: "TEXT NOT NULL DEFAULT ''",
      banned_at: 'TEXT',
    },
    moments: {
      review_reason: "TEXT NOT NULL DEFAULT ''",
    },
  };
  for (const [table, columns] of Object.entries(addedColumns)) {
    const existing = new Set(db.prepare(`PRAGMA table_info(${table})`).all().map((column) => column.name));
    for (const [column, definition] of Object.entries(columns)) {
      if (!existing.has(column)) db.exec(`ALTER TABLE ${table} ADD COLUMN ${column} ${definition};`);
    }
  }
  db.prepare(`INSERT INTO emoji_catalog
    (id, name, preview_emoji, preview_file, sticker_files_json, is_built_in, sort_order)
    SELECT 'default', '默认表情', '😀', '', '[]', 1, 0
    WHERE NOT EXISTS (SELECT 1 FROM emoji_catalog WHERE id = 'default')`).run();
  db.prepare(`INSERT INTO admin_settings (key, value) VALUES ('sensitive_mode', 'block')
              ON CONFLICT(key) DO NOTHING`).run();
  return db;
}

function parseJson(value, fallback) {
  if (value == null || value === '') return fallback;
  try {
    return JSON.parse(value);
  } catch {
    return fallback;
  }
}

function getUserById(db, id) {
  return db.prepare('SELECT * FROM users WHERE id = ?').get(id) || null;
}

function getUserByRef(db, ref) {
  const value = String(ref ?? '').trim();
  if (!value) return null;
  if (/^\d+$/.test(value)) {
    const byId = getUserById(db, Number(value));
    if (byId) return byId;
  }
  return db.prepare(
    'SELECT * FROM users WHERE uuid = ? OR username = ? COLLATE NOCASE',
  ).get(value, value) || null;
}

function serializeUser(row) {
  if (!row) return null;
  const preferences = parseJson(row.preferences_json, {});
  return {
    ...preferences,
    id: row.uuid,
    numeric_id: row.id,
    uuid: row.uuid,
    user_id: row.uuid,
    username: row.username,
    nickname: row.nickname,
    name: row.nickname,
    avatar: row.avatar,
    face_url: row.avatar,
    faceURL: row.avatar,
    bio: row.bio,
    signature: row.bio,
    phone: row.phone,
    phone_number: row.phone,
    emoji_avatar: row.emoji_avatar,
    nickname_color: row.nickname_color,
    preferences,
    created_at: row.created_at,
    updated_at: row.updated_at,
  };
}

function transaction(db, callback) {
  db.exec('BEGIN IMMEDIATE;');
  try {
    const result = callback();
    db.exec('COMMIT;');
    return result;
  } catch (error) {
    db.exec('ROLLBACK;');
    throw error;
  }
}

module.exports = {
  createDatabase,
  getUserById,
  getUserByRef,
  parseJson,
  serializeUser,
  transaction,
};
