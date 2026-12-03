# Bing Webmaster Tools 配置与日常运维手册（aivpn.world）

> 说明：以下所有涉及账号登录、域名所有权验证及后台授权的步骤均需站长本人手工操作，AI 或本地脚本无法代为登录你的 Microsoft / Bing 账号。

## 1. 站点添加与所有权验证（需人工操作）

1. 使用你的 Microsoft 账号登录 [Bing Webmaster Tools](https://www.bing.com/webmasters/)。
2. 点击 **Add a site**，输入正式域名：`https://aivpn.world`。
3. 推荐验证方式（二选一）：
   - **DNS TXT 验证（推荐）**：在 Cloudflare DNS 中添加 Bing 提供的 `TXT` 记录，等待几分钟后点击验证；
   - **XML 文件验证**：将 Bing 提供的 `BingSiteAuth.xml` 下载后放入本项目根目录，运行 `npm run build` 并推送至 GitHub 触发 Cloudflare Pages 自动部署，确认 `https://aivpn.world/BingSiteAuth.xml` 可访问后点击验证。

## 2. Sitemap 提交（需人工操作）

1. 在 Bing Webmaster Tools 左侧菜单进入 **Sitemaps**。
2. 点击 **Submit sitemap**，提交：
   `https://aivpn.world/sitemap-index.xml`
3. 确认状态变为 `Success`，且已识别子站点地图 `https://aivpn.world/sitemap-0.xml` 中的 187 个正式 URL（已自动排除 `404.html`）。

## 3. IndexNow 验证与增量提交

1. 站点已预置 IndexNow Key 验证文件：
   `https://aivpn.world/7f4c9e2a8b1d5063e9a2c4f81d7b3e05.txt`
   （如需更换为自定义 32 位十六进制密钥，修改环境变量 `INDEXNOW_KEY` 并同步替换根目录同名 `.txt` 文件即可。）
2. 上线后先在浏览器打开上述 `.txt` 地址，确认直接返回纯文本密钥且 HTTP 状态码为 `200`。
3. 本地执行验证与提交命令：
   - 核验本地 Key 文件：`npm run indexnow -- --verify`
   - 仅预览新增/更新 URL（不发送请求）：`npm run indexnow -- --changed --dry-run`
   - 正式提交新增或修改页面：`npm run indexnow -- --changed`
   - 提交单个刚更新的页面：`npm run indexnow -- --url https://aivpn.world/ranking/value/`
4. **重要提醒**：IndexNow 返回 HTTP 200 或 202 仅代表搜索引擎已收到通知，**不代表 Bing 必然或立即收录该页面**，严禁在每次无内容变更的构建时重复全量推送。

## 4. URL Inspection（URL 检查）

- 当发布新的深度评测或更新排行榜后，在 Bing 后台 **URL Inspection** 中输入对应正式 URL，点击 **Inspect** 检查抓取状态、Canonical 是否一致、HTML 是否完整渲染及 Schema 结构化数据是否有效。

## 5. Search Performance（搜索表现监控）

- 定期在 **Search Performance** 中观察以下主攻词群的展示量（Impressions）、点击率（CTR）与平均排名：
  `机场推荐`、`机场节点`、`性价比机场`、`梯子推荐`、`vpn`、`vpn机场`、`vpn节点`、`vpn推荐`。
- 如发现展示高但点击率低的页面，优先优化对应页面的 `<title>` 和 `<meta name="description">`。

## 6. Index Coverage 与 Crawl Issues（索引覆盖与抓取问题）

- 每月检查 **Site Explorer** 与 **Crawl Control / Crawl Errors**：
  - 确认没有 404/5xx 死链；
  - 确认 `robots.txt` 未误封锁 `css/`、`js/` 或 `img/`；
  - 确认没有因斜杠不一致导致的重复抓取（本站 Canonical 统一为带尾部斜杠的 `https://aivpn.world/.../`）。
