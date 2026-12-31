# Lumina 官网（lumina-browser.top）

纯静态双语多页官网：中文根目录 + 英文 `en/` 目录，无构建依赖、无后端。首页 CSS / JS 内联；子页共用 `assets/subpage.css` 与 `assets/lang.js`。

## 站点结构

| 路径 | 说明 |
| --- | --- |
| `index.html` / `en/index.html` | 中英文首页（落地页） |
| `about.html` / `en/about.html` | 关于 Lumina 与开发者 |
| `privacy.html` / `en/privacy.html` | 隐私政策（含第三方请求、Cookie、广告同意说明） |
| `docs.html` / `en/docs.html` | 使用文档（系统要求、下载校验、CLI / MCP、任务脚本、排障、隐私） |
| `assets/subpage.css` | 子页共享样式（深色内容页 + 响应式） |
| `assets/lang.js` | 子页语言路由（`<html data-zh data-en>`） |
| `assets/og-cover-zh.png` / `assets/og-cover-en.png` | 1200×630 双语分享图 |
| `assets/favicon.ico` | 站点图标 |
| `robots.txt`、`sitemap.xml` | 爬虫规则与 8 个页面（4 组双语 + hreflang）的 sitemap |
| `llms.txt` | 面向 AI / LLM 的站点简介清单 |
| `574cf83d99830c500ff668f426733cb8.txt` | IndexNow 密钥文件（根目录，勿改名） |
| `scripts/indexnow.ps1` | 上线后向 IndexNow 批量提交 sitemap 内 URL（不随站点必需的静态文件，可不上传） |
| `CNAME` | GitHub Pages 自定义域名 `lumina-browser.top` |

## 发布前配置（`index.html` 与 `en/index.html` 各改一次，保持一致）

打开两份首页末尾的 `<script>`，修改 `SITE`：

```js
const SITE = {
  version: "1.0.0",
  domain: "lumina-browser.top",
  email: "",          // 公开反馈邮箱
  github: "https://github.com/jianghg01/lumina-browser-app", // 公开源码与 Releases 仓库
  download: "https://github.com/jianghg01/lumina-browser-app/releases/download/v1.0.0/lumina-browser-v1.0.0-windows-amd64.zip", // 当前 1.0.0 完整包直链
  adsense: { client: "", inline: "" } // 发布后接入 AdSense 时填，见下文
};
```

- `github` 填仓库地址后，全站「GitHub」按钮立即生效；`download` 留空自动使用 `github + "/releases/latest"`，也可填附件直链。
- `email` 填后「发邮件反馈 / 邮件联系」变为 `mailto:`；留空时弹出「反馈邮箱配置中」提示，不会跳死链。
- 子页的 GitHub / 下载 / 邮件链接指向对应首页锚点或页脚，随 `SITE` 生效；`privacy.html` 的邮件 / GitHub Issues 条款为通用说明，不写具体地址。
- 域名或品牌名变更：全局替换 `lumina-browser.top` 与 `Lumina`（8 个 HTML、`CNAME`、`robots.txt`、`sitemap.xml`、`llms.txt`、canonical、hreflang、`og:url` 均需同步），并重新生成分享图。

## 双语与自动语言切换

- 首页中英文：`/index.html` 与 `/en/index.html`；子页：`/docs.html` ↔ `/en/docs.html`、`/about.html` ↔ `/en/about.html`、`/privacy.html` ↔ `/en/privacy.html`。页头与页脚均有手动切换（`EN` / `中文`）。
- 手动选择写入 `localStorage.lumina_lang`（`zh` / `en`），始终优先；语言切换链接自带 `?lang=zh|en`，新标签页打开也生效。
- 自动检测：仅在 `http(s)` 且无手动偏好时请求 `https://api.country.is/`（2.5 秒超时）；国家代码不是 `CN` 跳英文页，失败或超时回退浏览器语言。`?lang=` 强制语言并忽略自动检测；本地 `file:` 打开不跳转。
- 子页由 `assets/lang.js` 按 `<html data-zh="…" data-en="…">` 路由，`?from=geo` 读取后清理地址栏。首页逻辑仍内联在 `<head>` 顶部，避免英文页闪中文。
- 修改文案、样式、脚本时中英文对应页面同步改；英文页少量栏距、导航字号用 `html[lang="en"]` 覆盖。

## 已部署位置：GitHub Pages

- 官网仓库：`https://github.com/jianghg01/lumina-browser`（公开，仅存放官网静态文件与 README）。
- 源码与 Releases：`https://github.com/jianghg01/lumina-browser-app`。
- Pages 源：`main` 分支根目录；根目录 `.nojekyll` 关闭 Jekyll；最近一次 Pages 构建已成功。
- 自定义域名：`lumina-browser.top`（仓库 `CNAME` 文件 + Pages 设置）；HTTPS 证书在 DNS 解析生效后由 GitHub 自动签发，签发后开启 Enforce HTTPS。
- 仓库 Pages 地址会 301 跳转到自定义域名，因此必须完成下面的 DNS 配置才能访问。

### 必须配置的 DNS 记录（当前域名尚未解析）

在域名注册商 / DNS 服务商处添加：

| 主机记录 | 类型 | 记录值 |
| --- | --- | --- |
| `@` | A | `185.199.108.153`、`185.199.109.153`、`185.199.110.153`、`185.199.111.153`（四条） |
| `@` | AAAA | `2606:50c0:8000::153`、`2606:50c0:8001::153`、`2606:50c0:8002::153`、`2606:50c0:8003::153`（四条，可选） |
| `www` | CNAME | `jianghg01.github.io` |

- 删除 `@` 或 `www` 上冲突的 A / AAAA / CNAME / 显性 URL 转发记录。
- 解析生效后用 `curl -I https://lumina-browser.top/` 检查 200；GitHub 证书签发通常需要数分钟到数小时，签发后在仓库 Settings → Pages 勾选 Enforce HTTPS（或在 API 设 `https_enforced=true`）。
- 后续更新站点：本地改完后同步到仓库 `main`（或重新运行部署脚本），Pages 会自动重新构建；改版后运行 `scripts/indexnow.ps1`。

### 发布前剩余项

1. 反馈邮箱已配置为 `jianghg01@gmail.com`。
2. `SITE.github`、`SITE.download` 已指向源码与 Releases 仓库 `https://github.com/jianghg01/lumina-browser-app` 及 `v1.0.0` 完整 zip 直链；网站仓库只存静态页面，不重复托管源码或安装包。
3. `lumina-browser.top` 的 DNS 记录尚未配置，当前站点构建成功但自定义域名无法访问。

## 发布后：搜索与广告接入规划

### 1. 搜索引擎与 AI 索引（上线当天）

| 顺序 | 平台 | 操作 |
| --- | --- | --- |
| 1 | Google Search Console | 添加“网域”资源（DNS TXT 验证，或 HTML 文件/`<meta>` 验证）；提交 `https://lumina-browser.top/sitemap.xml`；检查“网页索引”与“国际定位/hreflang”无错误 |
| 2 | Bing Webmaster Tools | 从 GSC 导入或添加站点；提交同一 sitemap；Bing 同时为 Copilot / 部分 AI 搜索供数据 |
| 3 | IndexNow | 部署后在本地运行 `pwsh scripts/indexnow.ps1`（读取 sitemap 内全部 URL 提交，密钥文件已在根目录）；以后每次发版/改文案后重跑 |
| 4 | 百度搜索资源平台 | 有 ICP 备案的国内托管优先；验证站点、提交 sitemap、提交部分链接；未备案可只做普通收录，速度较慢 |
| 5 | 360 站长平台 / 神马站长平台 | 按各自支持方式验证并提交 sitemap（神马面向移动搜索，UC/夸克系） |
| 6 | Yandex / Naver 等 | 有对应地区推广需求时再开；无则跳过 |
| 7 | 监控 | 在 GSC / Bing 观察抓取、索引覆盖率；`llms.txt` 与结构化数据已就绪，后续内容更新保持同步 |

- 校验方式优先 DNS TXT（不污染站点文件）；若用 HTML 文件校验，验证通过后可保留。
- 上线后先确认 `robots.txt`、`/sitemap.xml`、`/llms.txt` 三个地址 HTTP 200 且为 `https://lumina-browser.top/...` 绝对地址。
- 新页面或新语言版本上线后更新 `sitemap.xml` 的 `<lastmod>`，并重跑 IndexNow。

### 2. 广告与赞助（有稳定访问量后再开）

**首选 Google AdSense（发布后申请）**

申请前置：站点已公开、`privacy.html` / `about.html` / `docs.html` 可访问且内容为原创、有可用联系方式（`SITE.email` 或 GitHub Issues）、已提交 sitemap 并被收录若干页面。

1. 在 AdSense 注册站点 `lumina-browser.top`，按提示放验证代码（或验证 meta / ads.txt）。
2. 审核通过后创建广告单元，取得发布商 ID（`ca-pub-…`）与展示广告单元 ID（纯数字）。
3. 修改两份首页 `SITE.adsense`：

```js
adsense: { client: "ca-pub-XXXXXXXXXXXXXXXX", inline: "1234567890" }
```

4. 在站点根目录新增 `ads.txt`（一行，发布商 ID 换成自己的）：

```text
google.com, pub-XXXXXXXXXXXXXXXX, DIRECT, f08c47fec0942fa0
```

5. 提交并重新验证；广告位在英文首页同样生效，无需重复配置。

**站内同意流程（已实现）**

- 未配置 `SITE.adsense` 时：不加载 AdSense 脚本、不显示广告位与同意栏，零影响。
- 已配置时：首次访问显示 Cookie 同意栏；点「接受」写 `localStorage.lumina_consent=accepted`，注入 AdSense 脚本并展示 `#adInline` 广告位（位于对比表与定价之间）；点「仅必要」写 `rejected`，不加载任何广告脚本。刷新后沿用选择，不再弹窗。
- 已用桩配置（测试 pub ID）在无头浏览器验证：未选择不显示广告 → 接受后注入脚本与 `<ins>` → 刷新保持 → 拒绝后不注入、刷新不弹窗，5/5 通过、0 JS 错误。
- **合规边界**：站内同意栏是基础自选同意，不是 Google 认证的 CMP。面向 EEA / 英国 / 瑞士流量投放个性化广告时，需在 AdSense「隐私权和消息」中启用 Google 认证的 GDPR 消息（并按其要求配置 CMP），确认后再公开放量；面向中国大陆流量时同时注意《个人信息保护法》与广告标识要求。当前隐私政策已如实写明“同意前不加载广告脚本”。

**备选与补充收入**

- EthicalAds / Carbon Ads：面向开发者受众、隐私友好、无需 Cookie 同意弹窗，适合工具类站点早期；需流量达到其门槛后申请。
- 爱发电 / 微信赞赏：首页 `#sponsor` 区块提供爱发电主页（`https://afdian.com/a/jianghg01`）与微信赞赏码弹窗（`assets/wechat-reward.png`），各子页页脚有赞助入口；赞助完全自愿，不影响任何功能，不占用广告位。
- 国内广告联盟（百度联盟、360 联盟等）：通常要求 ICP 备案与一定流量，且国内对弹窗/诱导点击管控严，建议有备案与规模后再评估，不与 AdSense 同页混放。

### 3. 广告位与内容边界

- 目前仅设 1 个首页信息流广告位 `#adInline`（中文、英文首页各一份），不遮挡首屏下载按钮，不在文档/隐私/关于页放广告。
- 不写“点击广告支持作者”等诱导文案；未填充时实际高度由 AdSense 控制，如出现空框可在 AdSense 后台关闭自动广告，或按 `ins[data-ad-status="unfilled"]` 自行隐藏。
- 若后续增加广告位，保持每页不超过 1–2 个，且不放在首屏主 CTA 与主要复制按钮旁。

## 已包含的首页区块

- 首屏：定位、主按钮「复制 AI 安装提示词」、手动下载按钮，右侧直接展示可复制的 AI 一键安装提示词（核心入口）；版本徽章 `v1.0.0 · Windows x64 正式版 · macOS 版准备中`
- AI 版说明：AI 版 = CLI + MCP + 任务脚本，同一套安装两种用法；明确不限具体 AI（Claude Code、Codex、Cursor、Gemini CLI、Windsurf、Cline、OpenClaw、自研 Agent 均可）
- 信任条：真实内核 / 登录态 / 真实输入 / 零调试端口 / 60 个 MCP 工具
- 功能：8 项核心能力
- 三步接入 + 任务脚本 / CLI / MCP 示例（带复制按钮、标签切换）
- 方案对比表 + 诚实边界说明
- 定价：单卡片「Lumina 1.0.0 · Windows 正式版」，完全免费，个人开发者独立设计、开发与维护，不设付费版本
- 常见问题（9 条折叠手风琴，与 FAQPage JSON-LD 一致）
- 留言与反馈：GitHub Issues（公开留言）+ 邮件联系（私密反馈），附带反馈信息建议
- 赞助支持：爱发电（`https://afdian.com/a/jianghg01`）+ 微信赞赏码弹窗；完全自愿，不影响任何功能
- 更新日志时间线（v0.0.4 2026-01-12 → v1.0.0 2026-12-31，macOS 版准备中）
- 底部 CTA 与页脚（含个人开发者身份说明，及使用文档 / 关于 / 隐私政策链接）

## 维护提醒

- 发新版本时同步改 `SITE.version`、首屏徽章 `v1.0.0` 与更新日志；当前口径为 Windows x64 1.0.0 正式版，macOS 版准备中。
- 身份与收费口径：全站统一为“个人开发者独立设计、开发与维护”“核心功能完全免费，不设付费版本”，不出现多档付费或商业授权等表述。
- 时间节点口径：更新日志自 2026-01 起排至 2026-12，v0.0.4（2026-01-12）、v0.0.8（2026-03-15）、v0.0.12（2026-11-20）、v0.0.13（2026-12-05）、v0.0.14（2026-12-18）、v1.0.0（2026-12-31）。
- 兼容性文案统一口径：不绑定模型与客户端，只要客户端能执行终端命令或接入标准 MCP 即可；国内客户端写 Trae（TRAE CN）、通义灵码、Qwen Code、文心快码 Comate、CodeBuddy、CodeGeeX、Qoder、iFlow CLI，国产模型写豆包、DeepSeek、通义千问、Kimi、智谱 GLM、文心一言、腾讯元宝、讯飞星火、MiniMax，并保留“取决于客户端版本是否支持 MCP / CLI”的限定。
- SEO：8 个页面均有独立 `title` / `description` / `keywords` / `canonical` / `hreflang` / Open Graph / Twitter Card / JSON-LD；首页 FAQPage 结构化数据须与页面可见的 9 条 FAQ 同步，新增或删改 FAQ 时同步改 JSON-LD。
- 子页内容由生成脚本一次性产出，日常直接改 HTML 即可；若改隐私政策或文档内容，中英文与日期同步更新，并更新 `sitemap.xml` 的 `<lastmod>`。
- 字体走 `miaoda.feishu.cn` 镜像（Noto Sans SC / Space Grotesk / JetBrains Mono），并带系统字体回退；如部署到海外或断网环境，字体加载失败不影响版式。
- 桌面 / 平板 / 手机三档响应式，移动端隐藏浏览器模型侧栏与浮动卡片。
- 本地校验：此前用临时脚本检查 8 页重复 ID、锚点、内部链接、meta/OG、H1、JSON-LD（0 失败），首页 E2E 20/20、子页 E2E 13/13、广告同意流程 5/5 通过。
