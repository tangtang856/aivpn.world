# AIVPN.world 最终验收审计报告（Final QA Audit — 14 品牌正式版）

- **审计日期**：2026-12-03
- **正式域名**：`https://aivpn.world/`
- **GitHub 仓库**：`https://github.com/tangtang856/aivpn.world`
- **收录品牌数**：14 家（已彻底移除旧测试品牌，全部挂载指定专属推广链接 `rel="nofollow sponsored noopener noreferrer"`）
- **实测页面总数**：68 个静态 HTML 页面（67 个正式可收录页面 + 1 个 `404.html`）

## 一、自动化验收结果总表

| 验收项目 | 检查脚本 / 方式 | 实测结果明细 | 状态 |
| :--- | :--- | :--- | :--- |
| Production Static Build (`npm run build`) | `scripts/build-dist.mjs` | 成功生成 `sitemap-index.xml`、`sitemap-0.xml`（67 URLs）并输出纯静态包至 `dist/` | **PASS** |
| 缺失 Title / 重复 Title 检查 | `scripts/audit-seo.ts` | 68 / 68 页面均有唯一独立 `<title>` | **PASS** |
| 缺失 Meta Description / 重复检查 | `scripts/audit-seo.ts` | 68 / 68 页面均有唯一独立 `<meta name="description">` | **PASS** |
| 唯一 H1 检查 | `scripts/audit-seo.ts` | 68 / 68 页面严格仅含 1 个 `<h1>` | **PASS** |
| Canonical URL 规范性检查 | `scripts/audit-seo.ts` | 全部指向 `https://aivpn.world/.../`，0 个 `localhost` 或测试域名 | **PASS** |
| Robots Meta 规则检查 | `scripts/audit-seo.ts` | 67 个正式页 `index, follow`，`404.html` 为 `noindex, follow` | **PASS** |
| Open Graph & Twitter Card | `scripts/audit-seo.ts` | 68 / 68 页面完整配置 | **PASS** |
| JSON-LD Schema 语法与完整性 | `scripts/audit-seo.ts` | 187 个 JSON-LD 块全部通过 JSON 解析及 `@context`/`@type` 校验 | **PASS** |
| Sitemap 有效性检查 | `scripts/audit-seo.ts` | `sitemap-index.xml` 与 `sitemap-0.xml` 准确包含 67 个可收录 URL，排除 `404.html` | **PASS** |
| `robots.txt` 检查 | `scripts/audit-seo.ts` | 正确声明 `Sitemap: https://aivpn.world/sitemap-index.xml`，未封锁静态资源 | **PASS** |
| 严格相对路径检查（禁 `/` 开头） | `scripts/check-links.ts` | 扫描 3,997 处内部链接与静态资源引用，0 处 `/` 根绝对路径，完整支持 `file://` 双击 | **PASS** |
| 站内死链与孤岛页检查 | `scripts/check-links.ts` | 3,997 处站内链接 0 死链、0 孤岛页面 | **PASS** |
| 空白页 / 占位符 / 重复正文检查 | `scripts/validate-content.ts` | 68 / 68 页面 0 空白页、0 未替换变量、0 重复正文、0 虚构测速声明 | **PASS** |
| 数据库同步与专属推广链接核验 | `scripts/validate-content.ts` + 专项脚本 | `airports.ts` 与 `site-data.js` 14 家品牌 100% 同步；0 旧品牌残留；14/14 专属 aff 链接全部核验无误 | **PASS** |
| IndexNow 本地密钥验证 | `scripts/indexnow.mjs --verify` | Key 文件 `7f4c9e2a8b1d5063e9a2c4f81d7b3e05.txt` 校验通过 | **PASS** |
| 线上真实 IndexNow 提交 | 需域名上线后执行 | 待 Cloudflare Pages 正式绑定 `aivpn.world` 后执行 | **NOT TESTED** |
| Lighthouse 线上四项得分 | 需线上正式域名部署后实测 | 绝不虚构分数，需上线后用 PageSpeed Insights / Lighthouse 实测 | **NOT TESTED** |
| 14 家品牌独立晚高峰测速与解锁实测 | 需购买订阅三网实测 | 本版严格标注“公开资费整理（未实测）”，绝不复制或虚构第三方测速跑分 | **NOT TESTED** |

## 二、14 家已收录品牌资费核验摘要（提取自参考站 `https://jiediantuijian.shop`）

| 品牌 | 标准月付起步 | 对应月流量 | 其他周期/进阶档位 | 线路架构（参考） | 核验状态 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 微风网络 Breezenet | ¥8 / 月 | 200 GB（¥0.040/GB） | ¥18/月 500GB（¥0.036/GB） | IEPL/IPLC 专线 | 公开资费整理（未实测） |
| 暮光网络 | ¥20 / 月 | 120 GB（¥0.167/GB） | ¥38/月 300GB（¥0.127/GB） | 专线节点 | 公开资费整理（未实测） |
| 飞猫云 | ¥16 / 月 | 350 GB（¥0.046/GB） | 年付折算约 ¥7/月（¥84/年，150GB/月） | IEPL/IPLC + 中转 | 公开资费整理（未实测） |
| 无忧 | ¥19 / 月 | 100 GB（¥0.190/GB） | ¥36/月 260GB（¥0.138/GB） | IPLC 专线 | 公开资费整理（未实测） |
| 灵猫 | ¥25 / 月 | 150 GB（¥0.167/GB） | ¥48/月 350GB（¥0.137/GB） | IPLC 专线 | 公开资费整理（未实测） |
| 闪跃 FlashLeap | ¥24 / 月 | 150 GB（¥0.160/GB） | ¥46/月 360GB（¥0.128/GB） | IPLC 纯专线 | 公开资费整理（未实测） |
| 萤火虫（Firefly） | ¥16 / 月 | 160 GB（¥0.100/GB） | 年付折算约 ¥8/月（¥96/年，60GB/月） | 优质优化线路 | 公开资费整理（未实测） |
| 跨界 | ¥20 / 月 | 120 GB（¥0.167/GB） | ¥42/月 320GB（¥0.131/GB） | 全专线架构 | 公开资费整理（未实测） |
| 隐形人 | ¥24 / 月 | 144 GB（¥0.167/GB） | ¥48/月 350GB（¥0.137/GB） | IEPL 纯专线 | 公开资费整理（未实测） |
| 飞V | ¥4.9 / 月 | 100 GB（¥0.049/GB） | 不限时按量 ¥29 / 200GB（¥0.145/GB） | 优化线路 | 公开资费整理（未实测） |
| 梯子云 LadderCloud | ¥25 / 月 | 125 GB（¥0.200/GB） | ¥48/月 350GB（¥0.137/GB） | 优化中转/专线 | 公开资费整理（未实测） |
| 浪网 WaveNet | ¥30 / 月 | 150 GB（¥0.200/GB） | ¥58/月 360GB（¥0.161/GB） | 自研客户端优化线路 | 公开资费整理（未实测） |
| 灵动云 | ¥20 / 月 | 100 GB（¥0.200/GB） | ¥36/月 260GB（¥0.138/GB） | 优化节点加速 | 公开资费整理（未实测） |
| 全球云 | ¥20 / 月 | 120 GB（¥0.167/GB） | ¥38/月 300GB（¥0.127/GB） | 中转优化架构 | 公开资费整理（未实测） |
