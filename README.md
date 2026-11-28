# 翻墙者博客 (fanqiangzhe.blog)
## 2026 中文机场博客 · Bing SEO 专业建站系统

本项目为一套专为 Bing 自然搜索流量优化的高性能中文机场资讯与科学上网评测门户系统。全站采用纯静态 HTML 与原生 CSS 打造，坚决摒弃重型 JS 框架，达到秒开级别的加载体验与本地双击（`file://` 协议）免伺服器直接浏览体验。

---

## 核心技术与设计特点

1. **秒开级纯原生架构**：
   - 纯 HTML5 + 原生 CSS3 + Vanilla JS，页面体积极小，加载无白屏。
   - 严格标准相对路径跳转（如 `css/style.css`、`../../index.html`），完全无以 `/` 开头的绝对路径。
   - 完美兼容本地文件双击浏览（`file://` 协议）与线上 CDN / Cloudflare Pages 静态托管。
2. **Bing Technical SEO 全面武装**：
   - 每个页面独立 Title、Meta Description、唯一 H1 与独立标准 Canonical。
   - 完整声明 `Robots.txt` 并指向自动生成的 `sitemap.xml`（收录全站 48 个有效正式 URL）。
   - 首页配置 `WebSite` 与 `SearchAction` 结构化数据，评测页面配置 `Review` 结构化数据。
3. **IndexNow 极速索引引擎**：
   - 内置 `scripts/indexnow.js`，运行 `npm run indexnow` 即可将全站 48 个 URL 一键向 `api.indexnow.org` / Bing 推送索引调度。
   - 根目录下已部署 IndexNow 验证密钥文件 `fa4917a2b0c3d4e5f6a7b8c9d0e1f2a3.txt`。
4. **单数据源透明数据库系统**：
   - 统一数据源维护于 `src/data/airports.js`，包括 5 家代表性服务商的真实公开套餐、线路协议、节点覆盖、单 GB 成本折算与实测标签。
   - 明确区分“已实际核验”、“官方公开资料”与“尚未核实”，杜绝虚假跑分。
5. **横向参数比较工具**：
   - `/compare/` 支持用户自由勾选 2 到 4 家机场进行并排对比，纯前端极速动态渲染。
6. **全平台客户端配置指南中心**：
   - 覆盖 Windows (Clash Verge Rev)、Android (v2rayNG/Clash)、iOS (Shadowrocket 小火箭) 与 macOS (Surge/Clash)。

---

## 项目主要文件与目录结构

```text
/
├── index.html                   # 网站首页 (P0 核心落地页)
├── 404.html                     # 404 错误页
├── sitemap.xml                  # 自动生成的全站 Sitemap 地图
├── robots.txt                   # 爬虫规则与 Sitemap 引导
├── indexnow.json                # IndexNow 配置文件与 URL 清单
├── fa4917a2b0c3d4e5f6a7b8c9d0e1f2a3.txt # IndexNow 密钥验证文件
├── generator.js                 # 核心静态构建生成器
├── package.json                 # 运行与自动化脚本配置
│
├── css/
│   └── style.css                # 全站核心原生样式表 (现代科技门户视觉)
├── js/
│   └── main.js                  # 核心交互脚本 (移动端菜单、横向对比引擎、筛选器)
│
├── src/data/
│   ├── airports.js              # 统一机场数据库 (Single Source of Truth)
│   └── content.js               # 专题分类、排行榜、教程、博客与百科数据源
│
├── recommend/                   # 6大按需求场景推荐专题 (低预算、高端专线、新手、稳定、AI、流媒体)
├── ranking/                     # 4大多维度排行榜 (综合榜、性价比单GB榜、平价榜、稳定性榜)
├── airport/                     # 收录机场资料档案库
├── review/                      # 独立机场深度评测报告
├── compare/                     # 机场横向参数对比工具
├── guides/                      # 全平台客户端配置使用教程
├── blog/                        # 深度选型与技术解析专栏
├── glossary/                    # 科学上网核心术语百科
│
├── about/                       # 关于我们
├── contact/                     # 联系方式与勘误通道
├── editorial-policy/            # 编辑政策与评测机制
├── privacy-policy/              # 隐私权保护政策
├── disclaimer/                  # 免责声明与合规指引
│
├── docs/
│   ├── keyword-map.csv          # Bing 主攻关键词与页面映射表
│   └── final-audit.md           # 自动化 SEO 与功能验收报告
│
└── scripts/
    ├── validate-content.js      # 内容真实性与数据完整性校验
    ├── check-links.js           # 相对路径与 404 内链专项检测
    ├── audit-seo.js             # SEO 标签、H1、Canonical 与 Sitemap 自动审查
    └── indexnow.js              # IndexNow API 批量推送工具
```

---

## 本地开发与维护命令

```bash
# 执行完整静态构建 (生成所有 HTML、Sitemap、Robots 与 IndexNow 清单)
npm run build

# 执行自动化完整质检 (数据校验 + 相对内链扫描 + SEO 规范审查)
npm test

# 一键推送最新网址至 IndexNow (Bing / Yandex 极速收录调度)
npm run indexnow
```

---

## 部署至 Cloudflare Pages 指南

1. 登录 [Cloudflare Dashboard](https://dash.cloudflare.com/)，进入 **Workers & Pages** -> **Create application** -> **Pages**。
2. 选择 **Connect to Git**，绑定 GitHub 仓库：`https://github.com/tangtang856/fanqiangzhe.blog`。
3. 构建与部署配置：
   - **Framework preset**：`None`
   - **Build command**：`npm run build`
   - **Build output directory**：`/` (根目录) 或构建生成的纯静态目录
4. 点击 **Save and Deploy**，等待 Cloudflare 部署完成并绑定正式域名 `fanqiangzhe.blog`。

---

## 上线后站长手动操作清单

1. **Bing Webmaster Tools 验证**：
   - 登录 [Bing Webmaster Tools](https://www.bing.com/webmasters)，添加站点 `https://fanqiangzhe.blog`。
   - 通过 DNS 记录解析或 HTML 标签验证站长所有权。
2. **提交网站地图**：
   - 在 Bing Webmaster 后台“Sitemaps”板块提交 `https://fanqiangzhe.blog/sitemap.xml`。
3. **URL 检查与首批抓取**：
   - 使用“URL Inspection”功能测试首页 `https://fanqiangzhe.blog/` 抓取状态并请求编制索引。
