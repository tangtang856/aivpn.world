# GitHub 与 Cloudflare Pages 部署指南（aivpn.world）

## 一、架构与本地预览说明

本项目采用**纯静态 HTML + 原生 CSS + 轻量原生 JS** 架构，零前端框架依赖、零构建器冗余代码：

- **本地双击直接预览**：直接在文件管理器中双击根目录的 `index.html`（`file://` 协议），即可完整浏览全站 188 个页面（含 100 篇文章与 30 篇教程）、使用站内搜索弹窗、资料库筛选与 14 家机场横向对比工具。
- **生产构建**：`npm run build` 会自动重新扫描全部公开 HTML 页面生成最新 `sitemap-index.xml` / `sitemap-0.xml`，并将纯净的静态发布文件输出到 `dist/` 目录。

## 二、Cloudflare Pages 部署步骤（需人工登录 Cloudflare 后台）

1. 登录 [Cloudflare Dashboard](https://dash.cloudflare.com/)，进入 **Workers & Pages** → **Create** → **Pages** → **Connect to Git**。
2. 授权并选择 GitHub 仓库：`tangtang856/aivpn.world`。
3. 在构建设置（Build settings）中填写：
   - **Production branch**：`main`
   - **Framework preset**：`None`
   - **Build command**：`npm run build`
   - **Build output directory**：`dist`
   - **Node version**（环境变量，可选）：`NODE_VERSION = 20`
4. 点击 **Save and Deploy**，等待约 15–30 秒即可完成构建与全球 CDN 分发。

## 三、绑定正式域名 `aivpn.world`

1. 部署成功后进入该 Pages 项目的 **Custom domains** → **Set up a custom domain**。
2. 输入 `aivpn.world`（如域名 DNS 已托管在 Cloudflare，系统会自动添加 `CNAME` 记录并签发免费 HTTPS 证书）。
3. 建议在 Cloudflare 规则中将 `www.aivpn.world` 301 重定向至 `https://aivpn.world`，避免产生双域名重复收录。
4. 在 **SSL/TLS** 中开启 **Always Use HTTPS**（强制 HTTPS）。

## 四、上线后验收清单

- 访问 `https://aivpn.world/` 确认首页加载正常且控制台无报错；
- 访问 `https://aivpn.world/robots.txt` 与 `https://aivpn.world/sitemap-index.xml` 确认返回 HTTP 200；
- 访问 `https://aivpn.world/7f4c9e2a8b1d5063e9a2c4f81d7b3e05.txt` 确认 IndexNow Key 可公开读取；
- 访问任意不存在的路径（如 `https://aivpn.world/test-not-found`）确认返回自定义 `404.html`；
- 按 `docs/bing-webmaster-guide.md` 完成 Bing Webmaster Tools 验证与 Sitemap 提交；
- 使用 PageSpeed Insights / Chrome Lighthouse 在正式线上域名实测 Performance、SEO、Accessibility 与 Best Practices 得分。
