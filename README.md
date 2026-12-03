# AIVPN.world — 中文机场推荐与 VPN 节点结构化资讯门户

面向 Bing 自然搜索流量优化的中文机场节点资料库、性价比核算排行榜、独立评测、横向对比工具与全平台客户端教程网站。

- **正式域名**：`https://aivpn.world/`
- **GitHub 仓库**：`https://github.com/tangtang856/aivpn.world`
- **技术架构**：纯静态 HTML + 原生 CSS（`css/style.css`）+ 轻量原生 JS（零外部框架与冗余构建器）
- **路径规范**：站内所有 CSS、JS、SVG 图片及页面跳转链接均严格采用标准相对路径（无 `/` 根绝对路径），支持本地直接双击 `index.html`（`file://` 协议）与线上 Cloudflare Pages 部署无缝运行。

## 目录概览

- `index.html`：主攻核心词的完整资讯门户首页
- `recommend/`：6 大场景推荐专题（低预算、高端专线、新手入门、稳定优先、AI 服务、流媒体）
- `ranking/`：4 套多维度排行榜（综合榜、性价比每 GB 核算榜、低预算榜、稳定架构榜）
- `airport/`：可筛选机场资料库 + 14 个收录品牌资料卡（含专属推广直达入口）
- `review/`：14 篇 17 项标准结构的独立品牌评测（区分公开资费整理与未实测项）
- `compare/`：支持 2–4 家品牌同屏增删比较的横向对比工具
- `guides/`：覆盖 Windows / Android / iOS / macOS / Linux / OpenWrt / 开发者 CLI 与排错的 30 篇使用教程
- `blog/`：覆盖预算场景、品牌辨析、AI 节点、协议科普、流媒体与安全防坑的 100 篇深度选购指南文章
- `glossary/`：5 篇代理网络核心术语知识百科
- `src/data/airports.ts` & `js/site-data.js`：统一结构化机场数据源
- `scripts/`：静态构建打包、Bing SEO 质检、内链与相对路径校验、内容校验及 IndexNow 提交脚本
- `docs/`：关键词地图（`keyword-map.csv`）、Bing 站长操作手册、Cloudflare Pages 部署手册与验收审计报告

## 常用命令

```bash
# 生成 Sitemap 并构建静态发布包到 dist/
npm run build

# 运行全套自动化质检（SEO + 链接与相对路径 + 内容与数据库一致性）
npm run audit

# 验证 IndexNow 密钥文件
npm run indexnow -- --verify

# 仅预览新增/更新 URL 的 IndexNow 提交清单（不实际发出请求）
npm run indexnow -- --changed --dry-run

# 上线后提交新增或修改页面至 IndexNow
npm run indexnow -- --changed
```
