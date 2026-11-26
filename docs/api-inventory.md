# 向晨跑 APK：页面、接口与运行配置清单

> 来源：用户提供的 `app.apk`，仅对解包后的静态资源做离线分析。未请求原应用服务器。
>
> 分析入口：`web/assets/index-0evPGM2y.js` 及各页面 chunk。压缩 JS 的行号基本无意义，主路由位于主包 line 520、字符偏移约 3052308–3062123。

## 1. 结论

- 前端：Capacitor + Vue 3 + Vite，Hash Router，共 70 条路由记录、65 个不同页面 chunk。
- 当前默认模式是“合家言 API 模式”：业务请求走 `<node>/api/v1`，并使用独立业务 WebSocket。
- `openIM.wasm` 虽随包发布，但当前默认模式中的 OpenIM JS 对象是禁用 Proxy，会跳过 WASM 登录。复刻当前可用版本时，应优先实现本文业务 API 和 WebSocket，而不是把 OpenIM Server 作为必要依赖。
- 通话使用腾讯 TRTC，SDKAppID 和 UserSig 由运行时接口返回，APK 内未发现固定 SDKAppID。
- 当前构建功能开关：`discover=false`、`square=false`、`meeting=false`、`rtcCall=false`、`hejiaxinCall=true`、`callRecords=true`。

## 2. 页面与路由

公开页面仅有 Splash、登录、注册、忘记密码和协议页。其余页面通常要求本地同时存在 `IM_TOKEN` 与 `IM_USERID`，否则进入 `/login`。`/bind-phone` 另受手机号绑定状态守卫控制。

| # | 路径 | 名称 | 页面 chunk / 备注 |
|---:|---|---|---|
| 1 | `/` | — | 重定向 `/splash` |
| 2 | `/splash` | Splash | SplashPage；公开 |
| 3 | `/login` | Login | LoginPage；公开 |
| 4 | `/register` | Register | RegisterPage；公开 |
| 5 | `/forgot-password` | ForgotPassword | ForgotPasswordPage；公开 |
| 6 | `/agreement` | Agreement | AgreementPage；公开 |
| 7 | `/tabs` | — | TabsLayout；父路由 |
| 8 | `/tabs` | — | 子路由空路径，重定向 `/tabs/conversation` |
| 9 | `/tabs/conversation` | Conversation | ConversationTab |
| 10 | `/tabs/contacts` | Contacts | ContactsTab |
| 11 | `/tabs/discover` | Discover | DiscoverTab；当前关闭 |
| 12 | `/tabs/portal` | Portal | PortalTab |
| 13 | `/tabs/mine` | Mine | MineTab |
| 14 | `/chat/:conversationID` | Chat | HejiaxinChatPage |
| 15 | `/chat/:conversationID/oa` | OANotification | OANotificationPage |
| 16 | `/chat/:conversationID/setup` | ChatSetup | ChatSetupPage |
| 17 | `/chat/:conversationID/search` | ChatSearch | ChatSearchPage |
| 18 | `/chat/favorite-manage` | FavoriteManage | FavoriteManagePage |
| 19 | `/chat/favorite-messages` | FavoriteMessages | FavoriteMessagesPage |
| 20 | `/mine/scheduled-messages` | ScheduledMessages | ScheduledMessagesPage |
| 21 | `/chat/forward` | ForwardSelect | ForwardSelectPage |
| 22 | `/chat/location-picker` | LocationPicker | LocationPickerPage |
| 23 | `/contacts/friends` | FriendList | FriendListPage |
| 24 | `/contacts/groups` | GroupList | GroupListPage |
| 25 | `/contacts/new-friends` | NewFriends | NewFriendsPage |
| 26 | `/contacts/new-groups` | NewGroups | NewGroupsPage |
| 27 | `/search-users` | SearchUsers | SearchUsersPage |
| 28 | `/contacts/add-friend` | AddFriend | 与 SearchUsers 共用 chunk |
| 29 | `/contacts/create-group` | CreateGroup | CreateGroupPage |
| 30 | `/user/:userID` | UserProfile | UserProfilePage |
| 31 | `/group/:groupID` | GroupProfile | GroupProfilePage |
| 32 | `/group/:groupID/members` | GroupMembers | GroupMemberListPage |
| 33 | `/group/:groupID/mute-member` | MuteMember | MuteMemberPage |
| 34 | `/group/:groupID/invite` | InviteGroupMember | InviteGroupMemberPage |
| 35 | `/group/:groupID/manage` | GroupManage | GroupManagePage |
| 36 | `/channel/:channelID/manage` | ChannelManage | 与 GroupManage 共用 chunk |
| 37 | `/group/:groupID/announcement` | GroupAnnouncement | GroupAnnouncementPage |
| 38 | `/group/:groupID/edit-name` | GroupEditName | GroupEditNamePage |
| 39 | `/group/:groupID/edit` | GroupEdit | GroupEditPage |
| 40 | `/channel/:channelID/edit` | ChannelEdit | 与 GroupEdit 共用 chunk |
| 41 | `/mine/account-setup` | AccountSetup | AccountSetupPage |
| 42 | `/mine/notification` | NotificationSettings | NotificationSettingsPage |
| 43 | `/mine/privacy` | PrivacySettings | PrivacySettingsPage |
| 44 | `/mine/devices` | Devices | DevicesPage |
| 45 | `/mine/device-login/:ticket` | DeviceLoginConfirm | DeviceLoginConfirmPage |
| 46 | `/mine/data-storage` | DataStorage | DataStoragePage |
| 47 | `/discover/square` | Square | SquarePage；当前关闭 |
| 48 | `/discover/square/:momentId` | SquareDetail | SquareDetailPage；当前关闭 |
| 49 | `/mine/chat-settings` | ChatSettings | ChatSettingsPage |
| 50 | `/mine/stickers` | StickersSettings | StickersSettingsPage |
| 51 | `/mine/emoji-store` | EmojiStore | EmojiStorePage |
| 52 | `/mine/change-password` | ChangePassword | ChangePasswordPage |
| 53 | `/mine/blacklist` | Blacklist | BlacklistPage |
| 54 | `/mine/faq` | Faq | FaqPage |
| 55 | `/mine/about` | About | AboutPage |
| 56 | `/mine/my-info` | MyInfo | MyInfoPage |
| 57 | `/mine/personalization` | Personalization | PersonalizationPage |
| 58 | `/mine/qrcode` | MyQrcode | MyQrcodePage |
| 59 | `/contacts/add` | AddMethod | AddMethodPage |
| 60 | `/contacts/scan` | Scan | ScanPage |
| 61 | `/group/:groupID/qrcode` | GroupQrcode | GroupQrcodePage |
| 62 | `/search` | GlobalSearch | GlobalSearchPage |
| 63 | `/search/chat/:conversationID` | ExpandChatHistory | ExpandChatHistoryPage |
| 64 | `/contacts/call-records` | CallRecords | CallRecordsPage；当前开启 |
| 65 | `/meeting` | Meeting | MeetingPage；当前关闭 |
| 66 | `/chat/group-read` | GroupReadList | GroupReadListPage |
| 67 | `/mine/language` | LanguageSetup | LanguageSetupPage |
| 68 | `/mine/unlock` | UnlockSetup | UnlockSetupPage |
| 69 | `/channel/:channelID` | ChannelProfile | ChannelProfilePage |
| 70 | `/bind-phone` | BindPhone | BindPhonePage；需登录 |

## 3. 请求协议与运行配置

### 3.1 业务 API

- 业务根地址：`当前节点 + /api/v1`。
- 原包内置节点：`api.hejiaxin01.com` 至 `api.hejiaxin04.com`。复刻版必须替换为自建地址，不连接原节点。
- 节点健康检查：`GET /api/v1/ping`，接受 `{"status":"pong"}` 或 `{"code":0,"data":{"status":"pong"}}`。
- Axios 超时 25 秒；认证头：`Authorization: Bearer <IM_CHAT_TOKEN>`。
- 普通成功信封：`{"code":0,"data":...}`；辅助函数通常兼容直接返回数据。
- 401 或业务码 1501/1502 会调用刷新 Token 并重试一次；5xx 会重新发现节点并重试一次。
- 403 且错误文本包含“绑定手机号”时跳转 `/bind-phone`。
- 本地存储：`OpenIM-H5-Config`；关键键为 `IM_TOKEN`、`IM_CHAT_TOKEN`、`IM_USERID`、`IM_USERID_SYNC`。

### 3.2 Token 刷新

`POST /api/v1/auth/refresh`，空请求体，旧 Token 置于 Bearer 头。响应读取 `access_token` 或 `token`，兼容根级和 `data` 内字段。

### 3.3 业务 WebSocket

```text
wss|ws://<host>/api/v1/ws?device_type=web&token=<URL编码Token>
```

已确认消息类型：`subscribe`、`unsubscribe`、`typing`、`online`、`read`、`ping`。

### 3.4 OpenIM 与 TRTC

- OpenIM 初始化代码仍保留：默认 `apiAddr=https://api.hejiaxin01.com/api/v1`，`wsAddr=wss://api.hejiaxin01.com/api/v1/ws`。
- `platformID`：Android=2、iOS=1、Web/其他=5；`logLevel=5`。
- 当前“合家言 API 模式”跳过 OpenIM WASM 登录；WASM 中的 `/friend/*`、`/group/*`、`/msg/*` 等路径属于休眠 SDK，不应与当前业务 API 混合实现。
- TRTC Web SDK 初始版本 5.0.0；运行时读取 `sdk_app_id/sdkAppId/SDKAppID`、`userSig`、`rtcUserId`、房间等字段。未确认硬编码 SDKAppID。

## 4. 业务 HTTP API

下表路径均省略 `/api/v1` 前缀。请求字段和响应字段仅表示前端已确认会发送或读取的内容。

### 4.1 认证、设置

| 方法 | 路径 | 请求字段 / 说明 |
|---|---|---|
| POST | `/auth/login` | `username,password,device_id,device_type=web,device_name`；读取 `token,user` |
| POST | `/auth/register` | `username,password,nickname,invite_code?` 及设备字段 |
| POST | `/auth/refresh` | 空请求体，Bearer 旧 Token |
| POST | `/auth/password/send-reset-code` | `phone` |
| POST | `/auth/password/reset-by-code` | `phone,code,new_password` |
| POST | `/auth/change-password` | `old_password,new_password` |
| GET | `/auth/qr-login/status/{ticket}` | 读取状态和设备信息 |
| POST | `/auth/qr-login/confirm/{ticket}` | 确认扫码登录 |
| GET | `/app/settings` | 失败时回退 `/system/settings`；60 秒缓存 |
| GET | `/system/settings` | 公共系统设置 |
| GET | `/app/discovery` | 发现页条目：`id,title,url,icon_url,open_mode` |
| GET | `/ping` | 节点健康检查 |

`/app/settings` 已确认读取系统名称/版本、官方用户/群组/频道、手机号绑定、消息加密模式、VAPID、自定义门户、阅后即焚、撤回、动态发布和审核等设置。

### 4.2 用户、联系人、隐私、设备

| 方法 | 路径 | 请求字段 / 说明 |
|---|---|---|
| GET | `/user/me` | 当前用户资料 |
| PUT | `/user/me` | 昵称、头像、签名、电话、隐私及消息提醒等资料字段 |
| GET | `/contact/list?page&page_size` | 联系人分页 |
| GET | `/user/search-all?keyword&type` | 搜索用户、群组、频道；`type` 默认 `all` |
| GET | `/user/{id}` | 用户资料 |
| GET | `/user/{id}/common-groups` | 共同群组 |
| POST | `/contact/add` | `user_id,remark?` |
| DELETE | `/contact/{id}` | 删除联系人 |
| PUT | `/contact/{id}/remark` | `remark` |
| POST | `/report` | `target_id,target_type,reason,description` |
| GET | `/contact/requests` | 好友申请，按 `direction` 筛选 |
| POST | `/contact/requests/{requestId}/accept` | 接受申请 |
| POST | `/contact/requests/{requestId}/reject` | 拒绝申请 |
| GET | `/user/blocked` | 黑名单 |
| POST | `/user/blocked` | `user_id` |
| DELETE | `/user/blocked/{id}` | 移出黑名单 |
| GET | `/user/devices` | 登录设备列表 |
| DELETE | `/user/devices/{deviceId}` | 删除设备 |
| POST | `/user/devices/terminate-others` | 终止其他设备 |
| POST | `/user/account/send-delete-code` | 发送注销验证码 |
| DELETE | `/user/account?code=...` | 注销账号 |
| GET | `/user/privacy` | 隐私设置 |
| PUT | `/user/privacy` | 在线状态/电话可见性、群邀请、搜索权限、设备锁等 |
| POST | `/user/two-step` | 开启：`password_hash,hint`；关闭：`enabled=false` |
| POST | `/user/phone/send-bind-code` | `phone` |
| POST | `/user/phone/bind` | `phone,code` |

### 4.3 会话、消息、上传、定时消息

| 方法 | 路径 | 请求字段 / 说明 |
|---|---|---|
| GET | `/chat/list?page&page_size` | 会话分页 |
| GET | `/message/list?chat_id&limit&before_seq?` | 历史消息 |
| POST | `/message/sync` | `chat_id,last_seq` |
| POST | `/message/send` | `chat_id,type,msg_id?,content?,reply_to?,mentions?,e2ee?` |
| POST | `/message/reaction/add` | `chat_id,msg_id,emoji` |
| POST | `/message/reaction/remove` | `chat_id,msg_id,emoji` |
| POST | `/chat/{id}/toggle-unread` | 切换未读状态 |
| POST | `/upload/{kind}` | multipart `file`；语音另有 `duration`；读取 `url/path` |
| POST | `/message/revoke` | `chat_id,msg_id` |
| POST | `/message/forward` | `source_chat_id,source_msg_id,target_chat_id` |
| POST | `/chat/{id}/pin-message` | `message_id` |
| DELETE | `/chat/{id}/pin-message` | 取消置顶消息 |
| GET | `/chat/{id}/pin-message` | 查询置顶消息 |
| POST | `/message/edit` | `chat_id,msg_id,content?` 或 `e2ee` |
| GET | `/chat/{id}/search?keyword` | 聊天内容搜索 |
| POST | `/message/read` | `chat_id,msg_seq?` |
| POST | `/chat/{id}/pin` | 置顶会话 |
| POST | `/chat/{id}/mute-chat` | 会话免打扰 |
| POST | `/chat/{id}/hide` | 隐藏会话 |
| POST | `/chat/{id}/clear` | 清空本端消息 |
| POST | `/chat/{id}/clear-both` | 清空双方消息 |
| POST | `/message/delete` | `chat_id,msg_id` |
| GET | `/message/media/count?chat_id` | 媒体、文件、链接、语音数量 |
| GET | `/message/media?chat_id&type&page&limit` | 媒体分页 |
| GET | `/user/scheduled-messages` | 定时消息列表 |
| POST | `/user/scheduled-messages` | 创建定时消息 |
| PUT | `/user/scheduled-messages/{id}` | 更新定时消息 |
| DELETE | `/user/scheduled-messages/{id}` | 删除定时消息 |

上传 `kind`：`avatar`、`emoji`、`image`、`video`、`voice`、`file`。

定时消息字段：`chat_id,content,repeat_type,scheduled_date,time_of_day,weekdays,timezone_offset,enabled`。

### 4.4 群组与频道

频道资料、订阅、审核、成员和权限管理复用 `/chat/*`，未发现独立 `/channel/*` 业务 API。

| 方法 | 路径 | 请求字段 / 说明 |
|---|---|---|
| POST | `/chat/create` | `type,name?,description?,member_ids,is_public=false,avatar?`；1 单聊、2 群、3 频道 |
| GET | `/chat/{id}` | 群/频道资料与权限 |
| PUT | `/chat/{id}` | 名称、简介、用户名、公开状态、审核、头像和成员权限等 |
| GET | `/chat/{id}/members?page=1&page_size=500` | 成员分页 |
| POST | `/chat/{id}/members` | `member_ids` |
| DELETE | `/chat/{id}/members/{userId}` | 移除成员 |
| PUT | `/chat/{id}/members/{userId}/role` | `role` |
| POST | `/chat/{id}/transfer` | `user_id`；可回退到成员角色更新 |
| POST | `/chat/{id}/leave` | 退出群/频道 |
| POST | `/chat/{id}/join` | 加入；读取是否需审核 |
| DELETE | `/chat/{id}` | 解散/删除 |
| GET | `/chat/{id}/mute-status?user_id` | 禁言状态 |
| GET | `/chat/{id}/join-requests` | 入群申请 |
| POST | `/chat/{id}/join-requests/{requestId}/review` | `approve` |
| POST | `/chat/{id}/mute` | `user_id,duration`，页面中 duration 单位为分钟 |
| POST | `/chat/{id}/unmute` | `user_id` |
| GET | `/chat/{id}/announcements?page&page_size` | 公告分页 |
| POST | `/chat/{id}/announcements` | `content` |

### 4.5 广场/动态（当前构建关闭）

| 方法 | 路径 | 请求字段 / 说明 |
|---|---|---|
| GET | `/moment/list?page&page_size&topic?` | 动态分页 |
| GET | `/moment/{id}` | 动态详情 |
| GET | `/moment/{id}/comments?page&page_size` | 评论分页 |
| POST | `/moment/{id}/like` | 点赞 |
| POST | `/moment/{id}/unlike` | 取消点赞 |
| POST | `/moment/{id}/comment` | `content,parent_id?,reply_to_id?` |

未发现动态发布、编辑或删除端点；收藏消息和通话记录使用本地存储。

### 4.6 推送、表情、通话、E2EE

| 方法 | 路径 | 请求字段 / 说明 |
|---|---|---|
| POST | `/user/push-token` | `push_token,device_type,push_channel` |
| DELETE | `/user/push-token` | 删除推送 Token |
| PUT | `/user/push-settings` | `show_preview?` |
| GET | `/user/emoji-store` | 已安装包、收藏和自定义表情 |
| PUT | `/user/emoji-store` | `installed_pack_ids,favorite_codes,custom_emojis,base_updated_at?` |
| GET | `/user/emoji-store/catalog` | 表情商店目录 |
| POST | `/call/create` | `target_user_id,call_type=voice/video,preferred_provider` |
| POST | `/call/accept` | `call_id,preferred_provider` |
| POST | `/call/reject` | `call_id,reason` |
| POST | `/call/end` | `call_id,reason` |
| GET | `/call/pending` | 当前待接听通话 |
| POST | `/call/{callId}/heartbeat` | 空对象 |
| GET | `/call/{callId}/state` | 读取 `status,end_reason` |
| GET | `/user/e2ee/key-backup` | 读取密钥备份 |
| PUT | `/user/e2ee/key-backup` | `backup` |
| PUT | `/user/e2ee/device-key` | `public_key,algo=rsa-jwk-oaep-2048` |
| GET | `/message/e2ee/device-keys?chat_id` | 会话成员设备公钥 |

## 5. 第三方资源

| 能力 | 地址 / 配置 |
|---|---|
| 地理编码搜索 | `https://nominatim.openstreetmap.org/search` |
| 静态位置图 | `https://staticmap.openstreetmap.de/staticmap.php` |
| 地图外链 | `https://www.openstreetmap.org/` |
| TRTC 服务 | 腾讯 SDK 内置地址；不是应用业务 API |
| Portal | 运行时 `customPortalUrl`，APK 内未确认固定域名 |
| 推送 | APNs/FCM、Web Push；VAPID 公钥由运行时设置返回 |
| 热更新 | CapacitorUpdater；Web JS 中未确认固定更新 URL |

## 6. 复刻实现顺序

1. 自建 `/api/v1`：健康检查、登录注册、Token、用户资料、联系人、会话、消息、群组和上传。
2. 实现业务 WebSocket 与消息同步，跑通双账号聊天。
3. 实现设置、隐私、设备、表情、定时消息等外围接口。
4. 需要通话时接入自己的 TRTC 应用与签发服务；不要复用原应用凭据。
5. 最后再启用广场、会议、OpenIM 兼容模式等非默认能力。

## 7. 已发现的前端异常

`ChangePasswordPage-D-efUG05.js` 调用修改密码封装时传入 `currentPassword/newPassword`，而封装读取 `oldPassword/newPassword` 并发送 `old_password/new_password`。按静态调用链，两个发送值会变成 `undefined`；复刻源码时应修正并做运行时验证。
