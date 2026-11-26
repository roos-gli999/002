(function () {
  'use strict';

  var TOKEN_KEY = 'xcp_admin_token';
  var state = {
    token: localStorage.getItem(TOKEN_KEY) || '',
    admin: null,
    view: 'overview',
    params: {
      users: { keyword: '', status: 'all', page: 1 },
      groups: { keyword: '', page: 1 },
      messages: { chat_id: '', keyword: '', page: 1 },
      moments: { status: 'all', page: 1 },
      reports: { status: 'pending', page: 1 },
      logs: { page: 1 },
      announcements: { page: 1 },
    },
  };

  var NAV = [
    { key: 'overview', label: '概览' },
    { key: 'users', label: '用户' },
    { key: 'groups', label: '群组' },
    { key: 'messages', label: '消息' },
    { key: 'moments', label: '动态审核' },
    { key: 'reports', label: '举报' },
    { key: 'sensitive', label: '敏感词' },
    { key: 'announcements', label: '公告' },
    { key: 'logs', label: '操作日志' },
  ];

  function $(selector) { return document.querySelector(selector); }

  function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (character) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[character];
    });
  }

  function show(element) { element.classList.remove('hidden'); }
  function hide(element) { element.classList.add('hidden'); }

  var toastTimer = null;
  function toast(message, isError) {
    var node = $('#toast');
    node.textContent = message;
    node.classList.toggle('error', !!isError);
    show(node);
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { hide(node); }, 2600);
  }

  async function api(path, options) {
    options = options || {};
    var headers = {};
    if (state.token) headers.Authorization = 'Bearer ' + state.token;
    if (options.body !== undefined) headers['Content-Type'] = 'application/json';
    var response = await fetch('/api/admin' + path, {
      method: options.method || 'GET',
      headers: headers,
      body: options.body === undefined ? undefined : JSON.stringify(options.body),
    });
    if (response.status === 401 && path !== '/auth/login') {
      logout();
      throw new Error('登录已过期，请重新登录');
    }
    var payload = null;
    try { payload = await response.json(); } catch (error) { payload = null; }
    if (!payload || payload.code !== 0) {
      throw new Error((payload && payload.message) || ('请求失败 (' + response.status + ')'));
    }
    return payload.data;
  }

  async function downloadCsv(path, filename) {
    var response = await fetch('/api/admin' + path, {
      headers: state.token ? { Authorization: 'Bearer ' + state.token } : {},
    });
    if (response.status === 401) { logout(); throw new Error('登录已过期'); }
    if (!response.ok) throw new Error('导出失败 (' + response.status + ')');
    var blob = await response.blob();
    var url = URL.createObjectURL(blob);
    var link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(function () { URL.revokeObjectURL(url); }, 2000);
  }

  function openModal(title, bodyHtml, options) {
    options = options || {};
    return new Promise(function (resolve) {
      $('#modal-title').textContent = title;
      $('#modal-body').innerHTML = bodyHtml;
      var confirmBtn = $('#modal-confirm');
      var cancelBtn = $('#modal-cancel');
      confirmBtn.textContent = options.confirmText || '确定';
      confirmBtn.className = options.danger ? 'danger' : 'primary';
      cancelBtn.textContent = options.cancelText || '取消';
      cancelBtn.classList.toggle('hidden', options.showCancel === false);
      show($('#modal'));
      function close(value) {
        hide($('#modal'));
        confirmBtn.onclick = null;
        cancelBtn.onclick = null;
        $('#modal-body').innerHTML = '';
        resolve(value);
      }
      confirmBtn.onclick = function () {
        var input = document.querySelector('#modal-body [data-modal-input]');
        close(input ? input.value : true);
      };
      cancelBtn.onclick = function () { close(null); };
    });
  }

  function askConfirm(message, danger) {
    return openModal('请确认', '<p>' + esc(message) + '</p>', {
      confirmText: danger ? '确定' : '确定',
      danger: !!danger,
    });
  }

  function askReason(title, label, placeholder) {
    return openModal(title,
      '<label>' + esc(label) + '<textarea data-modal-input placeholder="' + esc(placeholder || '') + '"></textarea></label>',
      { confirmText: '提交' });
  }

  function pagerHtml(total, page, pageSize) {
    var pages = Math.max(1, Math.ceil((total || 0) / pageSize));
    return '<div class="pager"><span>共 ' + total + ' 条，第 ' + page + ' / ' + pages + ' 页</span>' +
      '<button data-page="' + (page - 1) + '"' + (page <= 1 ? ' disabled' : '') + '>上一页</button>' +
      '<button data-page="' + (page + 1) + '"' + (page >= pages ? ' disabled' : '') + '>下一页</button></div>';
  }

  function bindPager(load) {
    $('#content').querySelectorAll('.pager button[data-page]').forEach(function (button) {
      button.addEventListener('click', function () {
        var page = Number(button.getAttribute('data-page'));
        if (page >= 1) load(page);
      });
    });
  }

  function badge(value, text, kind) {
    return '<span class="badge ' + (kind || 'info') + '">' + esc(text) + '</span>';
  }

  function emptyRow(colspan, text) {
    return '<tr><td colspan="' + colspan + '" class="muted">' + esc(text) + '</td></tr>';
  }

  function pad(value) { return String(value).padStart(2, '0'); }

  function formatTime(value) {
    if (!value) return '';
    var date = new Date(value);
    if (isNaN(date.getTime())) return String(value);
    return date.getFullYear() + '-' + pad(date.getMonth() + 1) + '-' + pad(date.getDate()) +
      ' ' + pad(date.getHours()) + ':' + pad(date.getMinutes()) + ':' + pad(date.getSeconds());
  }

  /* ------------------------------ Auth ------------------------------ */

  function showLogin() {
    hide($('#app-view'));
    hide($('#password-view'));
    show($('#login-view'));
    $('#login-password').value = '';
  }

  function showPasswordView() {
    hide($('#login-view'));
    hide($('#app-view'));
    show($('#password-view'));
    $('#password-old').value = '';
    $('#password-new').value = '';
    $('#password-confirm').value = '';
  }

  function logout() {
    state.token = '';
    state.admin = null;
    localStorage.removeItem(TOKEN_KEY);
    showLogin();
  }

  async function handleLogin(event) {
    event.preventDefault();
    var username = $('#login-username').value.trim();
    var password = $('#login-password').value;
    if (!username || !password) { toast('请输入用户名和密码', true); return; }
    try {
      var data = await api('/auth/login', { method: 'POST', body: { username: username, password: password } });
      state.token = data.token;
      state.admin = data.admin;
      localStorage.setItem(TOKEN_KEY, data.token);
      if (data.admin && data.admin.must_change_password) {
        showPasswordView();
      } else {
        showApp();
      }
    } catch (error) {
      toast(error.message, true);
    }
  }

  async function handlePasswordChange(event) {
    event.preventDefault();
    var oldPassword = $('#password-old').value;
    var newPassword = $('#password-new').value;
    var confirmPassword = $('#password-confirm').value;
    if (newPassword.length < 6) { toast('新密码至少 6 位', true); return; }
    if (newPassword !== confirmPassword) { toast('两次输入的新密码不一致', true); return; }
    try {
      await api('/auth/password', { method: 'POST', body: { old_password: oldPassword, new_password: newPassword } });
      toast('密码修改成功');
      if (state.admin) state.admin.must_change_password = false;
      showApp();
    } catch (error) {
      toast(error.message, true);
    }
  }

  /* ------------------------------ Shell ------------------------------ */

  function renderNav() {
    var nav = $('#nav');
    nav.innerHTML = NAV.map(function (item) {
      return '<a href="#' + item.key + '" data-view="' + item.key + '"' +
        (state.view === item.key ? ' class="active"' : '') + '>' + esc(item.label) + '</a>';
    }).join('');
    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function (event) {
        event.preventDefault();
        setView(link.getAttribute('data-view'));
      });
    });
  }

  function showApp() {
    hide($('#login-view'));
    hide($('#password-view'));
    show($('#app-view'));
    renderNav();
    $('#admin-info').textContent = state.admin
      ? ('管理员：' + state.admin.username)
      : '';
    setView(state.view || 'overview');
  }

  function setView(key) {
    var item = NAV.find(function (entry) { return entry.key === key; });
    if (!item) key = 'overview';
    state.view = key;
    document.querySelectorAll('#nav a').forEach(function (link) {
      link.classList.toggle('active', link.getAttribute('data-view') === key);
    });
    $('#view-title').textContent = (NAV.find(function (entry) { return entry.key === key; }) || NAV[0]).label;
    var content = $('#content');
    content.innerHTML = '<div class="panel muted">加载中…</div>';
    var renderer = {
      overview: viewOverview,
      users: viewUsers,
      groups: viewGroups,
      messages: viewMessages,
      moments: viewMoments,
      reports: viewReports,
      sensitive: viewSensitive,
      announcements: viewAnnouncements,
      logs: viewLogs,
    }[key];
    if (!renderer) return;
    Promise.resolve(renderer()).catch(function (error) {
      content.innerHTML = '<div class="panel">加载失败：' + esc(error.message) + '</div>';
    });
  }

  /* ---------------------------- Overview ---------------------------- */

  function trendSvg(list) {
    var width = 720;
    var height = 240;
    var padL = 42;
    var padR = 16;
    var padT = 16;
    var padB = 30;
    var innerW = width - padL - padR;
    var innerH = height - padT - padB;
    var max = 1;
    list.forEach(function (item) {
      max = Math.max(max, Number(item.new_users) || 0, Number(item.new_messages) || 0);
    });
    function x(index) {
      return list.length <= 1 ? padL + innerW / 2 : padL + (innerW * index) / (list.length - 1);
    }
    function y(value) {
      return padT + innerH - (innerH * (Number(value) || 0)) / max;
    }
    function points(key) {
      return list.map(function (item, index) {
        return x(index).toFixed(1) + ',' + y(item[key]).toFixed(1);
      }).join(' ');
    }
    function dots(key, color) {
      return list.map(function (item, index) {
        return '<circle cx="' + x(index).toFixed(1) + '" cy="' + y(item[key]).toFixed(1) +
          '" r="3" fill="' + color + '"></circle>';
      }).join('');
    }
    var grid = [0, 0.25, 0.5, 0.75, 1].map(function (ratio) {
      var gy = (padT + innerH - innerH * ratio).toFixed(1);
      return '<line x1="' + padL + '" y1="' + gy + '" x2="' + (width - padR) + '" y2="' + gy +
        '" stroke="#e5e7eb"></line><text x="' + (padL - 8) + '" y="' + (Number(gy) + 4) +
        '" text-anchor="end" font-size="10" fill="#9ca3af">' + Math.round(max * ratio) + '</text>';
    }).join('');
    var labels = list.map(function (item, index) {
      return '<text x="' + x(index).toFixed(1) + '" y="' + (height - 10) +
        '" text-anchor="middle" font-size="10" fill="#6b7280">' + esc(String(item.date).slice(5)) + '</text>';
    }).join('');
    return '<svg viewBox="0 0 ' + width + ' ' + height + '" width="100%" height="' + height + '" role="img">' +
      grid +
      '<polyline fill="none" stroke="#2563eb" stroke-width="2" points="' + points('new_users') + '"></polyline>' +
      dots('new_users', '#2563eb') +
      '<polyline fill="none" stroke="#16a34a" stroke-width="2" points="' + points('new_messages') + '"></polyline>' +
      dots('new_messages', '#16a34a') +
      labels + '</svg>' +
      '<div class="muted" style="font-size:12px;margin-top:6px">' +
      '<span style="color:#2563eb">■ 新增用户</span>　<span style="color:#16a34a">■ 消息数</span></div>';
  }

  async function viewOverview() {
    var results = await Promise.all([api('/stats/overview'), api('/stats/trend?days=7')]);
    var stats = results[0];
    var trend = results[1];
    var cards = [
      ['用户总数', stats.users],
      ['今日新增用户', stats.today_users],
      ['群组数', stats.groups],
      ['消息总数', stats.messages],
      ['今日消息数', stats.today_messages],
      ['动态数', stats.moments],
      ['待处理举报', stats.pending_reports],
      ['在线连接数', stats.online_connections],
    ].map(function (item) {
      return '<div class="card"><div class="label">' + esc(item[0]) + '</div><div class="value">' +
        esc(item[1]) + '</div></div>';
    }).join('');
    $('#content').innerHTML = '<div class="cards">' + cards + '</div>' +
      '<div class="panel"><h3>近 7 日趋势</h3>' + trendSvg(trend.list || []) + '</div>';
  }

  /* ------------------------------ Users ------------------------------ */

  async function viewUsers(page) {
    var params = state.params.users;
    if (page) params.page = page;
    var query = new URLSearchParams({
      page: String(params.page), page_size: '20', status: params.status || 'all',
    });
    if (params.keyword) query.set('keyword', params.keyword);
    var data = await api('/users?' + query.toString());
    var options = [['all', '全部状态'], ['active', '正常'], ['banned', '已封禁']].map(function (item) {
      return '<option value="' + item[0] + '"' + (params.status === item[0] ? ' selected' : '') + '>' +
        esc(item[1]) + '</option>';
    }).join('');
    var rows = data.list.map(function (user) {
      return '<tr>' +
        '<td>' + esc(user.id) + '</td>' +
        '<td>' + esc(user.username) + '</td>' +
        '<td>' + esc(user.nickname) + '</td>' +
        '<td class="ellipsis">' + esc(user.uuid) + '</td>' +
        '<td>' + esc(formatTime(user.created_at)) + '</td>' +
        '<td>' + (user.is_banned ? badge('bad', '已封禁') : badge('ok', '正常')) + '</td>' +
        '<td><div class="actions">' +
        '<button class="ghost mini" data-action="user-detail" data-id="' + esc(user.id) + '">详情</button>' +
        (user.is_banned
          ? '<button class="primary mini" data-action="user-unban" data-id="' + esc(user.id) + '">解封</button>'
          : '<button class="danger mini" data-action="user-ban" data-id="' + esc(user.id) + '">封禁</button>') +
        '</div></td></tr>';
    }).join('');
    var content = $('#content');
    content.innerHTML = '<div class="toolbar">' +
      '<input id="user-keyword" placeholder="搜索 UUID / 用户名 / 昵称" value="' + esc(params.keyword) + '">' +
      '<select id="user-status">' + options + '</select>' +
      '<button id="user-search" class="primary">搜索</button>' +
      '<span class="grow"></span>' +
      '<button id="user-export" class="ghost">导出 CSV</button>' +
      '</div>' +
      '<div class="table-wrap"><table><thead><tr><th>ID</th><th>用户名</th><th>昵称</th><th>UUID</th>' +
      '<th>注册时间</th><th>状态</th><th>操作</th></tr></thead><tbody>' +
      (rows || emptyRow(7, '暂无用户')) + '</tbody></table></div>' +
      pagerHtml(data.total, data.page, data.page_size);
    function load(nextPage) {
      params.keyword = $('#user-keyword').value.trim();
      params.status = $('#user-status').value;
      viewUsers(nextPage || 1).catch(function (error) { toast(error.message, true); });
    }
    $('#user-search').addEventListener('click', function () { load(1); });
    $('#user-keyword').addEventListener('keydown', function (event) {
      if (event.key === 'Enter') load(1);
    });
    $('#user-export').addEventListener('click', function () {
      downloadCsv('/export/users.csv', 'users.csv').catch(function (error) { toast(error.message, true); });
    });
    bindPager(function (nextPage) { load(nextPage); });
    content.querySelectorAll('tbody [data-action]').forEach(function (button) {
      button.addEventListener('click', async function () {
        var id = button.getAttribute('data-id');
        var action = button.getAttribute('data-action');
        try {
          if (action === 'user-detail') {
            var detail = await api('/users/' + encodeURIComponent(id));
            await openModal('用户详情',
              '<dl class="kv">' +
              '<dt>ID</dt><dd>' + esc(detail.id) + '</dd>' +
              '<dt>用户名</dt><dd>' + esc(detail.username) + '</dd>' +
              '<dt>昵称</dt><dd>' + esc(detail.nickname) + '</dd>' +
              '<dt>UUID</dt><dd>' + esc(detail.uuid) + '</dd>' +
              '<dt>手机号</dt><dd>' + esc(detail.phone || '-') + '</dd>' +
              '<dt>注册时间</dt><dd>' + esc(formatTime(detail.created_at)) + '</dd>' +
              '<dt>消息数</dt><dd>' + esc(detail.message_count) + '</dd>' +
              '<dt>群组数</dt><dd>' + esc(detail.chat_count) + '</dd>' +
              '<dt>设备数</dt><dd>' + esc(detail.device_count) + '</dd>' +
              '<dt>动态数</dt><dd>' + esc(detail.moment_count) + '</dd>' +
              '<dt>状态</dt><dd>' + (detail.is_banned ? badge('bad', '已封禁') : badge('ok', '正常')) + '</dd>' +
              '<dt>封禁原因</dt><dd>' + esc(detail.ban_reason || '-') + '</dd>' +
              '</dl>', { showCancel: false, confirmText: '关闭' });
          } else if (action === 'user-ban') {
            var reason = await askReason('封禁用户', '封禁原因', '请输入封禁原因');
            if (reason === null) return;
            await api('/users/' + encodeURIComponent(id) + '/ban', { method: 'POST', body: { reason: reason } });
            toast('已封禁');
            viewUsers(params.page);
          } else if (action === 'user-unban') {
            var confirmed = await askConfirm('确定解除该用户的封禁吗？');
            if (!confirmed) return;
            await api('/users/' + encodeURIComponent(id) + '/unban', { method: 'POST', body: {} });
            toast('已解封');
            viewUsers(params.page);
          }
        } catch (error) {
          toast(error.message, true);
        }
      });
    });
  }

  /* ------------------------------ Groups ------------------------------ */

  async function viewGroups(page) {
    var params = state.params.groups;
    if (page) params.page = page;
    var query = new URLSearchParams({ page: String(params.page), page_size: '20' });
    if (params.keyword) query.set('keyword', params.keyword);
    var data = await api('/groups?' + query.toString());
    var rows = data.list.map(function (group) {
      return '<tr>' +
        '<td class="ellipsis">' + esc(group.name || group.id) + '</td>' +
        '<td>' + esc(group.type === 3 ? '频道' : '群聊') + '</td>' +
        '<td>' + esc(group.member_count) + '</td>' +
        '<td>' + esc(group.owner_name || '-') + '</td>' +
        '<td>' + esc(formatTime(group.created_at)) + '</td>' +
        '<td><div class="actions">' +
        '<button class="ghost mini" data-action="group-detail" data-id="' + esc(group.id) + '">详情</button>' +
        '<button class="danger mini" data-action="group-dissolve" data-id="' + esc(group.id) + '">解散</button>' +
        '</div></td></tr>';
    }).join('');
    var content = $('#content');
    content.innerHTML = '<div class="toolbar">' +
      '<input id="group-keyword" placeholder="搜索群名称 / 用户名 / ID" value="' + esc(params.keyword) + '">' +
      '<button id="group-search" class="primary">搜索</button>' +
      '</div>' +
      '<div class="table-wrap"><table><thead><tr><th>群名称</th><th>类型</th><th>成员数</th><th>群主</th>' +
      '<th>创建时间</th><th>操作</th></tr></thead><tbody>' +
      (rows || emptyRow(6, '暂无群组')) + '</tbody></table></div>' +
      pagerHtml(data.total, data.page, data.page_size);
    function load(nextPage) {
      params.keyword = $('#group-keyword').value.trim();
      viewGroups(nextPage || 1).catch(function (error) { toast(error.message, true); });
    }
    $('#group-search').addEventListener('click', function () { load(1); });
    $('#group-keyword').addEventListener('keydown', function (event) {
      if (event.key === 'Enter') load(1);
    });
    bindPager(function (nextPage) { load(nextPage); });
    content.querySelectorAll('tbody [data-action]').forEach(function (button) {
      button.addEventListener('click', async function () {
        var id = button.getAttribute('data-id');
        var action = button.getAttribute('data-action');
        try {
          if (action === 'group-detail') {
            var detail = await api('/groups/' + encodeURIComponent(id));
            var members = detail.members.map(function (member) {
              return '<tr><td>' + esc(member.nickname) + '</td><td>' + esc(member.username) + '</td>' +
                '<td>' + esc(member.role === 3 ? '群主' : member.role === 2 ? '管理员' : '成员') + '</td>' +
                '<td>' + esc(formatTime(member.joined_at)) + '</td></tr>';
            }).join('');
            await openModal('群组详情',
              '<dl class="kv"><dt>群名称</dt><dd>' + esc(detail.name || detail.id) + '</dd>' +
              '<dt>群 ID</dt><dd>' + esc(detail.id) + '</dd>' +
              '<dt>群主</dt><dd>' + esc(detail.owner_name || '-') + '</dd>' +
              '<dt>成员数</dt><dd>' + esc(detail.member_count) + '</dd>' +
              '<dt>消息数</dt><dd>' + esc(detail.message_count) + '</dd>' +
              '<dt>创建时间</dt><dd>' + esc(formatTime(detail.created_at)) + '</dd></dl>' +
              '<div class="table-wrap" style="margin-top:12px"><table><thead><tr><th>昵称</th><th>用户名</th>' +
              '<th>角色</th><th>加入时间</th></tr></thead><tbody>' +
              (members || emptyRow(4, '暂无成员')) + '</tbody></table></div>',
              { showCancel: false, confirmText: '关闭' });
          } else if (action === 'group-dissolve') {
            var confirmed = await askConfirm('解散后该群组及所有消息将不可恢复，确定解散吗？', true);
            if (!confirmed) return;
            await api('/groups/' + encodeURIComponent(id) + '/dissolve', { method: 'POST', body: {} });
            toast('群组已解散');
            viewGroups(params.page);
          }
        } catch (error) {
          toast(error.message, true);
        }
      });
    });
  }

  /* ----------------------------- Messages ----------------------------- */

  async function viewMessages(page) {
    var params = state.params.messages;
    if (page) params.page = page;
    var query = new URLSearchParams({ page: String(params.page), page_size: '20' });
    if (params.chat_id) query.set('chat_id', params.chat_id);
    if (params.keyword) query.set('keyword', params.keyword);
    var data = await api('/messages?' + query.toString());
    var rows = data.list.map(function (message) {
      return '<tr>' +
        '<td>' + esc(message.id) + '</td>' +
        '<td class="ellipsis">' + esc(message.chat_id) + '</td>' +
        '<td>' + esc(message.sender_name || message.sender_id) + '</td>' +
        '<td>' + esc(message.type) + '</td>' +
        '<td class="ellipsis">' + esc(message.text) + '</td>' +
        '<td>' + esc(formatTime(message.created_at)) + '</td>' +
        '<td>' + (message.is_revoked ? badge('warn', '已撤回') : badge('ok', '正常')) + '</td>' +
        '<td><button class="danger mini" data-action="message-revoke" data-id="' + esc(message.id) + '"' +
        (message.is_revoked ? ' disabled' : '') + '>撤回</button></td></tr>';
    }).join('');
    var content = $('#content');
    content.innerHTML = '<div class="toolbar">' +
      '<input id="message-chat" placeholder="按会话 ID 过滤" value="' + esc(params.chat_id) + '">' +
      '<input id="message-keyword" placeholder="搜索消息内容" value="' + esc(params.keyword) + '">' +
      '<button id="message-search" class="primary">搜索</button>' +
      '<span class="grow"></span>' +
      '<button id="message-export" class="ghost">导出 CSV</button>' +
      '</div>' +
      '<div class="table-wrap"><table><thead><tr><th>ID</th><th>会话</th><th>发送者</th><th>类型</th>' +
      '<th>内容</th><th>发送时间</th><th>状态</th><th>操作</th></tr></thead><tbody>' +
      (rows || emptyRow(8, '暂无消息')) + '</tbody></table></div>' +
      pagerHtml(data.total, data.page, data.page_size);
    function load(nextPage) {
      params.chat_id = $('#message-chat').value.trim();
      params.keyword = $('#message-keyword').value.trim();
      viewMessages(nextPage || 1).catch(function (error) { toast(error.message, true); });
    }
    $('#message-search').addEventListener('click', function () { load(1); });
    $('#message-chat').addEventListener('keydown', function (event) { if (event.key === 'Enter') load(1); });
    $('#message-keyword').addEventListener('keydown', function (event) { if (event.key === 'Enter') load(1); });
    $('#message-export').addEventListener('click', function () {
      downloadCsv('/export/messages.csv', 'messages.csv').catch(function (error) { toast(error.message, true); });
    });
    bindPager(function (nextPage) { load(nextPage); });
    content.querySelectorAll('[data-action="message-revoke"]').forEach(function (button) {
      button.addEventListener('click', async function () {
        var id = button.getAttribute('data-id');
        var confirmed = await askConfirm('确定强制撤回这条消息吗？');
        if (!confirmed) return;
        try {
          await api('/messages/' + encodeURIComponent(id) + '/revoke', { method: 'POST', body: {} });
          toast('已撤回');
          viewMessages(params.page);
        } catch (error) {
          toast(error.message, true);
        }
      });
    });
  }

  /* ------------------------------ Moments ------------------------------ */

  async function viewMoments(page) {
    var params = state.params.moments;
    if (page) params.page = page;
    var query = new URLSearchParams({ page: String(params.page), page_size: '20', status: params.status });
    var data = await api('/moments?' + query.toString());
    var tabs = [['all', '全部'], ['1', '已通过'], ['2', '已驳回'], ['pending', '待审核']].map(function (item) {
      return '<button data-status="' + item[0] + '"' + (params.status === item[0] ? ' class="active"' : '') + '>' +
        esc(item[1]) + '</button>';
    }).join('');
    var cards = data.list.map(function (moment) {
      var statusBadge = moment.status === 1 ? badge('ok', '已通过')
        : moment.status === 2 ? badge('bad', '已驳回') : badge('warn', '待审核');
      return '<div class="moment">' +
        '<div class="moment-head"><span>' + esc(moment.user_name) + '（' + esc(moment.user_id) + '） · ' +
        esc(formatTime(moment.created_at)) + '</span><span>' + statusBadge + '</span></div>' +
        '<div class="moment-body">' + esc(moment.content || '（无文字内容）') + '</div>' +
        (moment.review_reason ? '<div class="moment-media">驳回原因：' + esc(moment.review_reason) + '</div>' : '') +
        '<div class="moment-media">点赞 ' + esc(moment.like_count) + ' · 评论 ' + esc(moment.comment_count) +
        (moment.media_urls.length ? ' · 媒体 ' + esc(moment.media_urls.length) + ' 个' : '') + '</div>' +
        '<div class="actions">' +
        '<button class="primary mini" data-action="moment-approve" data-id="' + esc(moment.id) + '"' +
        (moment.status === 1 ? ' disabled' : '') + '>通过</button>' +
        '<button class="danger mini" data-action="moment-reject" data-id="' + esc(moment.id) + '"' +
        (moment.status === 2 ? ' disabled' : '') + '>驳回</button>' +
        '</div></div>';
    }).join('');
    var content = $('#content');
    content.innerHTML = '<div class="tabs">' + tabs + '</div>' +
      (cards || '<div class="panel muted">暂无动态</div>') +
      pagerHtml(data.total, data.page, data.page_size);
    content.querySelectorAll('.tabs button[data-status]').forEach(function (button) {
      button.addEventListener('click', function () {
        params.status = button.getAttribute('data-status');
        viewMoments(1).catch(function (error) { toast(error.message, true); });
      });
    });
    bindPager(function (nextPage) { viewMoments(nextPage); });
    content.querySelectorAll('[data-action^="moment-"]').forEach(function (button) {
      button.addEventListener('click', async function () {
        var id = button.getAttribute('data-id');
        var action = button.getAttribute('data-action');
        try {
          if (action === 'moment-approve') {
            await api('/moments/' + encodeURIComponent(id) + '/review', {
              method: 'POST', body: { action: 'approve', reason: '' },
            });
            toast('已通过');
          } else {
            var reason = await askReason('驳回动态', '驳回原因', '请输入驳回原因');
            if (reason === null) return;
            await api('/moments/' + encodeURIComponent(id) + '/review', {
              method: 'POST', body: { action: 'reject', reason: reason },
            });
            toast('已驳回');
          }
          viewMoments(params.page);
        } catch (error) {
          toast(error.message, true);
        }
      });
    });
  }

  /* ------------------------------ Reports ------------------------------ */

  async function viewReports(page) {
    var params = state.params.reports;
    if (page) params.page = page;
    var query = new URLSearchParams({ page: String(params.page), page_size: '20', status: params.status });
    var data = await api('/reports?' + query.toString());
    var tabs = [['pending', '待处理'], ['resolved', '已解决'], ['dismissed', '已驳回'], ['all', '全部']].map(function (item) {
      return '<button data-status="' + item[0] + '"' + (params.status === item[0] ? ' class="active"' : '') + '>' +
        esc(item[1]) + '</button>';
    }).join('');
    var rows = data.list.map(function (report) {
      var statusBadge = report.status === 'pending' ? badge('warn', '待处理')
        : report.status === 'resolved' ? badge('ok', '已解决') : badge('bad', '已驳回');
      return '<tr>' +
        '<td>' + esc(report.id) + '</td>' +
        '<td>' + esc(report.reporter_name) + '</td>' +
        '<td>' + esc(report.target_type) + '</td>' +
        '<td class="ellipsis">' + esc(report.target_summary) + '</td>' +
        '<td class="ellipsis">' + esc(report.reason) + '</td>' +
        '<td class="ellipsis">' + esc(report.description || '-') + '</td>' +
        '<td>' + statusBadge + '</td>' +
        '<td>' + esc(formatTime(report.created_at)) + '</td>' +
        '<td><div class="actions">' +
        (report.status === 'pending'
          ? '<button class="primary mini" data-action="report-resolve" data-id="' + esc(report.id) + '">处理</button>' +
            '<button class="ghost mini" data-action="report-dismiss" data-id="' + esc(report.id) + '">驳回</button>'
          : '<span class="muted">' + esc(report.handle_note || '-') + '</span>') +
        '</div></td></tr>';
    }).join('');
    var content = $('#content');
    content.innerHTML = '<div class="tabs">' + tabs + '</div>' +
      '<div class="table-wrap"><table><thead><tr><th>ID</th><th>举报人</th><th>对象类型</th><th>对象</th>' +
      '<th>原因</th><th>描述</th><th>状态</th><th>举报时间</th><th>操作</th></tr></thead><tbody>' +
      (rows || emptyRow(9, '暂无举报')) + '</tbody></table></div>' +
      pagerHtml(data.total, data.page, data.page_size);
    content.querySelectorAll('.tabs button[data-status]').forEach(function (button) {
      button.addEventListener('click', function () {
        params.status = button.getAttribute('data-status');
        viewReports(1).catch(function (error) { toast(error.message, true); });
      });
    });
    bindPager(function (nextPage) { viewReports(nextPage); });
    content.querySelectorAll('[data-action^="report-"]').forEach(function (button) {
      button.addEventListener('click', async function () {
        var id = button.getAttribute('data-id');
        var action = button.getAttribute('data-action') === 'report-resolve' ? 'resolve' : 'dismiss';
        try {
          var note = await askReason(action === 'resolve' ? '处理举报' : '驳回举报', '处理备注', '可填写处理说明');
          if (note === null) return;
          await api('/reports/' + encodeURIComponent(id) + '/resolve', {
            method: 'POST', body: { action: action, note: note },
          });
          toast('已处理');
          viewReports(params.page);
        } catch (error) {
          toast(error.message, true);
        }
      });
    });
  }

  /* --------------------------- Sensitive Words --------------------------- */

  async function viewSensitive() {
    var results = await Promise.all([api('/sensitive-words'), api('/settings')]);
    var words = results[0];
    var settings = results[1];
    var rows = words.list.map(function (word) {
      return '<tr><td>' + esc(word.id) + '</td><td>' + esc(word.word) + '</td>' +
        '<td>' + esc(formatTime(word.created_at)) + '</td>' +
        '<td><button class="danger mini" data-word-id="' + esc(word.id) + '">删除</button></td></tr>';
    }).join('');
    var content = $('#content');
    content.innerHTML = '<div class="panel"><h3>敏感词模式</h3>' +
      '<div class="toolbar"><select id="sensitive-mode" style="max-width:220px">' +
      '<option value="block"' + (settings.sensitive_mode === 'block' ? ' selected' : '') + '>拦截（block）</option>' +
      '<option value="review"' + (settings.sensitive_mode === 'review' ? ' selected' : '') + '>打码复核（review）</option>' +
      '</select><button id="sensitive-save" class="primary">保存</button></div>' +
      '<p class="muted" style="font-size:12px">拦截模式下命中敏感词将直接拒绝发送；打码模式下命中词会被替换为 ***。</p></div>' +
      '<div class="panel"><h3>新增敏感词</h3>' +
      '<textarea id="sensitive-input" placeholder="多个敏感词请用换行或逗号分隔"></textarea>' +
      '<div style="margin-top:10px"><button id="sensitive-add" class="primary">添加</button></div></div>' +
      '<div class="table-wrap"><table><thead><tr><th>ID</th><th>敏感词</th><th>创建时间</th><th>操作</th></tr></thead>' +
      '<tbody>' + (rows || emptyRow(4, '暂无敏感词')) + '</tbody></table></div>';
    $('#sensitive-save').addEventListener('click', async function () {
      try {
        await api('/settings', { method: 'PUT', body: { sensitive_mode: $('#sensitive-mode').value } });
        toast('设置已保存');
      } catch (error) { toast(error.message, true); }
    });
    $('#sensitive-add').addEventListener('click', async function () {
      var raw = $('#sensitive-input').value;
      var list = raw.split(/[\n,，]+/).map(function (item) { return item.trim(); }).filter(Boolean);
      if (!list.length) { toast('请输入敏感词', true); return; }
      try {
        await api('/sensitive-words', { method: 'POST', body: { words: list } });
        toast('已添加');
        viewSensitive();
      } catch (error) { toast(error.message, true); }
    });
    content.querySelectorAll('[data-word-id]').forEach(function (button) {
      button.addEventListener('click', async function () {
        var id = button.getAttribute('data-word-id');
        var confirmed = await askConfirm('确定删除该敏感词吗？', true);
        if (!confirmed) return;
        try {
          await api('/sensitive-words/' + encodeURIComponent(id), { method: 'DELETE' });
          toast('已删除');
          viewSensitive();
        } catch (error) { toast(error.message, true); }
      });
    });
  }

  /* --------------------------- Announcements --------------------------- */

  async function viewAnnouncements(page) {
    var params = state.params.announcements;
    if (page) params.page = page;
    var data = await api('/announcements?page=' + params.page + '&page_size=20');
    var rows = data.list.map(function (item) {
      return '<tr><td>' + esc(item.id) + '</td><td>' + esc(item.title) + '</td>' +
        '<td class="ellipsis">' + esc(item.content) + '</td>' +
        '<td>' + esc(item.sent_count) + '</td>' +
        '<td>' + esc(formatTime(item.created_at)) + '</td></tr>';
    }).join('');
    $('#content').innerHTML = '<div class="panel"><h3>发送全局公告</h3>' +
      '<label>标题<input id="announce-title" maxlength="100" placeholder="公告标题"></label>' +
      '<label style="display:block;margin-top:10px">正文<textarea id="announce-content" maxlength="5000" placeholder="公告正文"></textarea></label>' +
      '<div style="margin-top:10px"><button id="announce-send" class="primary">发送给全部用户</button></div></div>' +
      '<div class="table-wrap"><table><thead><tr><th>ID</th><th>标题</th><th>内容</th><th>送达人数</th>' +
      '<th>发送时间</th></tr></thead><tbody>' + (rows || emptyRow(5, '暂无公告')) + '</tbody></table></div>' +
      pagerHtml(data.total, data.page, data.page_size);
    $('#announce-send').addEventListener('click', async function () {
      var title = $('#announce-title').value.trim();
      var content = $('#announce-content').value.trim();
      if (!title || !content) { toast('请填写标题和正文', true); return; }
      var confirmed = await askConfirm('确定向所有未封禁用户发送该公告吗？');
      if (!confirmed) return;
      try {
        var result = await api('/announcements', { method: 'POST', body: { title: title, content: content } });
        toast('已发送给 ' + result.sent_count + ' 位用户');
        viewAnnouncements(1);
      } catch (error) { toast(error.message, true); }
    });
    bindPager(function (nextPage) { viewAnnouncements(nextPage); });
  }

  /* ------------------------------- Logs ------------------------------- */

  async function viewLogs(page) {
    var params = state.params.logs;
    if (page) params.page = page;
    var data = await api('/logs?page=' + params.page + '&page_size=20');
    var rows = data.list.map(function (log) {
      return '<tr><td>' + esc(log.id) + '</td><td>' + esc(log.admin_name) + '</td>' +
        '<td>' + esc(log.action) + '</td>' +
        '<td>' + esc(log.target_type) + '</td>' +
        '<td class="ellipsis">' + esc(log.target_id) + '</td>' +
        '<td class="ellipsis">' + esc(JSON.stringify(log.detail)) + '</td>' +
        '<td>' + esc(log.ip || '-') + '</td>' +
        '<td>' + esc(formatTime(log.created_at)) + '</td></tr>';
    }).join('');
    $('#content').innerHTML = '<div class="table-wrap"><table><thead><tr><th>ID</th><th>管理员</th><th>动作</th>' +
      '<th>对象类型</th><th>对象</th><th>详情</th><th>IP</th><th>时间</th></tr></thead><tbody>' +
      (rows || emptyRow(8, '暂无日志')) + '</tbody></table></div>' +
      pagerHtml(data.total, data.page, data.page_size);
    bindPager(function (nextPage) { viewLogs(nextPage); });
  }

  /* ------------------------------- Boot ------------------------------- */

  async function boot() {
    $('#login-form').addEventListener('submit', handleLogin);
    $('#password-form').addEventListener('submit', handlePasswordChange);
    $('#password-logout').addEventListener('click', logout);
    $('#logout-btn').addEventListener('click', async function () {
      var confirmed = await askConfirm('确定退出登录吗？');
      if (confirmed) logout();
    });
    if (!state.token) { showLogin(); return; }
    try {
      state.admin = await api('/auth/me');
      if (state.admin && state.admin.must_change_password) showPasswordView();
      else showApp();
    } catch (error) {
      showLogin();
    }
  }

  boot();
})();
