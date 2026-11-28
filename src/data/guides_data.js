/**
 * 全平台客户端使用与系统配置教程数据库 (30篇完整教程)
 */

const guidesData = [
  {
    slug: "windows",
    title: "Windows 平台使用教程：Clash Verge Rev 配置指南",
    h1: "Windows 平台客户端使用教程：从订阅导入到日常加速",
    desc: "详细指导如何在 Windows 10/11 系统中安装与配置现代代理软件 Clash Verge Rev，包含订阅导入、系统代理开启与规则模式选择。",
    category: "Windows",
    content: `
      <h2>1. 下载并安装客户端</h2>
      <p>在 Windows 10/11 环境下，目前最受推崇的客户端是开源现代的 <strong>Clash Verge Rev</strong>。它采用 Tauri 框架打造，内存占用低且内置活跃维护的 Mihomo 内核，全面兼容 VLESS、Hysteria2 等前沿协议。</p>
      <h2>2. 获取并导入机场订阅链接</h2>
      <ol>
        <li>登录机场后台，在仪表盘区域点击“复制订阅地址”或“一键导入 Clash”。</li>
        <li>打开 Clash Verge Rev，进入左侧 <strong>“订阅” (Profiles)</strong> 界面。</li>
        <li>在顶部输入框粘贴订阅 URL，点击 <strong>“导入” (Import)</strong> 按钮。</li>
        <li>导入成功后，右键该订阅选择“设为激活”，节点列表即可自动加载。</li>
      </ol>
      <h2>3. 模式选择与系统代理开启</h2>
      <p>点击左侧 <strong>“代理” (Proxies)</strong> 选项卡，推荐选择 <strong>“规则” (Rule)</strong> 模式。该模式下国内流量直连，海外流量自动加速。最后在 <strong>“设置”</strong> 中开启 <strong>“系统代理” (System Proxy)</strong> 即可。</p>
    `
  },
  {
    slug: "android",
    title: "Android 安卓客户端配置教程：v2rayNG 与 Clash Meta",
    h1: "Android 安卓客户端配置与节点更新操作指南",
    desc: "安卓手机用户如何选择合适的代理客户端？手把手教你配置 v2rayNG 与 Flclash，解决后台保活与电量优化问题。",
    category: "Android",
    content: `
      <h2>1. 客户端推荐选择</h2>
      <p>安卓生态主流选择为 <strong>v2rayNG</strong>（轻便小巧、单一节点直连首选）或 <strong>Flclash / Clash Meta for Android</strong>（策略组分流强大）。</p>
      <h2>2. 导入与运行步骤</h2>
      <ol>
        <li>在机场后台复制订阅链接。</li>
        <li>以 v2rayNG 为例：点击右上角“+”号选择“从剪贴板导入”或通过“订阅分组设置”添加链接。</li>
        <li>点击三点菜单“更新所有订阅”，节点列表将实时刷新出延迟数据。</li>
        <li>选中理想节点，点击右下角“V”字圆形悬浮按钮完成连接。</li>
      </ol>
      <h2>3. 关键设置：避免后台被杀</h2>
      <p>国内安卓定制系统（MIUI/澎湃OS、ColorOS、OriginOS、鸿蒙系统）通常有严格的耗电管理。请进入系统“应用信息” -> “省电策略”，设置为<strong>“无限制”</strong>，并开启<strong>“允许自启动”</strong>。</p>
    `
  },
  {
    slug: "ios",
    title: "iOS 平台客户端配置指南：Shadowrocket 小火箭使用教程",
    h1: "iOS 平台小火箭（Shadowrocket）与代理软件配置指引",
    desc: "iOS 用户如何通过海外 Apple ID 下载 Shadowrocket（小火箭），以及订阅二维码扫描与按需求分流配置。",
    category: "iOS",
    content: `
      <h2>1. 准备工作：海外 Apple ID</h2>
      <p>受合规要求影响，中国大陆 App Store 无法直接下载代理工具。iOS 用户需在手机“设置” -> “媒体与购买项目”中切换为美区或港区等海外 Apple ID，购买或兑换 <strong>Shadowrocket</strong>（俗称小火箭）。</p>
      <h2>2. 导入机场订阅链接</h2>
      <ul>
        <li><strong>扫码导入：</strong>打开小火箭主界面，点击左上角扫描按钮，扫描电脑端屏幕上的订阅二维码即可瞬时完成添加。</li>
        <li><strong>URL 导入：</strong>点击右上角“+”，类型选择 <strong>“Subscribe”</strong>，在 URL 一栏粘贴订阅链接并点击完成。</li>
      </ul>
      <h2>3. 全局路由策略设置</h2>
      <p>主界面的“全局路由”必须保持为 <strong>“配置” (Config)</strong>，确保微信、美团、网银等国内 App 直连本土宽带，海外请求自动走分流代理。</p>
    `
  },
  {
    slug: "macos",
    title: "macOS 平台客户端指南：Clash Verge 与 Surge",
    h1: "macOS 平台网络代理与客户端配置完整手册",
    desc: "苹果 Mac 电脑（Intel 与 Apple Silicon M 系列）下的客户端选型，增强模式与系统代理开启教程。",
    category: "macOS",
    content: `
      <h2>1. 客户端选型建议</h2>
      <p>macOS 上最推荐免费开源的 <strong>Clash Verge Rev (Mac 版)</strong>；追求极致网络监控与抓包开发的用户可购买商业利器 <strong>Surge for Mac</strong>。</p>
      <h2>2. 系统代理与权限配置</h2>
      <p>打开 Clash Verge Rev，在左侧订阅页面导入机场链接后，在设置中开启“系统代理”。若需要接管终端 Terminal（如 git、brew、npm），可开启 <strong>“Tun 模式”</strong> 或 <strong>“系统服务模式”</strong>。</p>
    `
  },
  {
    slug: "windows-sing-box",
    title: "Windows 平台 Sing-box 客户端安装与图形配置教程",
    h1: "Windows 平台 Sing-box 现代通用代理客户端配置教程",
    desc: "Sing-box 凭借 Go 语言原生高效与超低内存占用成为新一代核心。教你如何在 Windows 上配置 Sing-box 图形端与订阅导入。",
    category: "Windows",
    content: `
      <h2>1. Sing-box 的核心技术优势</h2>
      <p>Sing-box 是目前代码架构最现代化、协议支持最前沿的通用代理平台。它具备极快的启动速度与极低的 CPU 占用率，在处理万兆大流量时表现出色。</p>
      <h2>2. 图形客户端与订阅配置</h2>
      <p>推荐下载带有 GUI 界面的第三方分发版（如 Sing-box Windows GUI 或 GUI.for.SingBox）。将机场提供的标准 Sing-box 订阅链接填入配置源，更新后即可按策略组智能选路。</p>
    `
  },
  {
    slug: "windows-mihomo-party",
    title: "Mihomo Party 客户端新手入门与规则分流配置",
    h1: "Mihomo Party 优雅图形客户端上手指南：规则覆盖与节点管理",
    desc: "Mihomo Party 以精美的设计与强大的功能扩展深受用户喜爱，本文详细讲解其订阅导入与规则覆盖设置。",
    category: "Windows",
    content: `
      <h2>1. 为什么选择 Mihomo Party？</h2>
      <p>Mihomo Party 拥有现代化、卡片式的 UI 视觉，支持快速查看节点延迟、流量消耗走势与实时 DNS 解析情况。</p>
      <h2>2. 配置步骤</h2>
      <ol>
        <li>从官方 GitHub Release 获取最新安装包并完成安装。</li>
        <li>点击左侧导航栏的“订阅管理”，添加并粘贴订阅 URL。</li>
        <li>更新订阅并开启右上角“系统代理”开关即可畅游网络。</li>
      </ol>
    `
  },
  {
    slug: "windows-v2rayn",
    title: "v2rayN 客户端从节点导入到 Xray 核心调优实战",
    h1: "Windows v2rayN 经典客户端进阶指南：多核心切换与路由分流",
    desc: "老牌经典代理客户端 v2rayN 使用指南：支持 VLESS、Trojan、Shadowsocks 等多核心自由切换与路由规则设置。",
    category: "Windows",
    content: `
      <h2>1. 软件安装与核心组件</h2>
      <p>解压 v2rayN-With-Core 压缩包后，软件已自带 Xray 核心与 Sing-box 核心，无需额外下载依赖环境。</p>
      <h2>2. 导入与路由规则</h2>
      <p>点击“订阅分组” -> “订阅分组设置”添加链接。导入后在底部状态栏将“系统代理”切换为“自动配置系统代理”，路由模式选择“绕过大陆”即可。</p>
    `
  },
  {
    slug: "windows-netch",
    title: "Netch 游戏加速模式配置与进程代理教程",
    h1: "Netch 游戏加速客户端配置指南：外服游戏联机低延迟优化",
    desc: "专为外服联机网游（Steam、Apex、COD、GTA5）打造的进程代理加速神器 Netch 配置与节点选择指南。",
    category: "Windows",
    content: `
      <h2>1. Netch 的工作机制</h2>
      <p>与普通网页代理不同，Netch 可以针对指定游戏进程（.exe）进行驱动级流量劫持，直接加速游戏数据包而不影响其他应用。</p>
      <h2>2. 节点选择与测试</h2>
      <p>游戏联机强烈推荐搭配 <strong>IEPL/IPLC 纯专线节点</strong>（如隐形人、微风网络、灵猫），以保证晚高峰网络抖动控制在 2ms 以内，无丢包掉线风险。</p>
    `
  },
  {
    slug: "windows-hiddify",
    title: "Hiddify Next 多协议全能代理客户端 Windows 使用指南",
    h1: "Hiddify Next 跨平台客户端指南：全协议集成与一键智能加速",
    desc: "支持 Shadowsocks、VLESS、Trojan、TUIC、Hysteria2 等前沿协议的开源神器 Hiddify Next 配置全攻略。",
    category: "Windows",
    content: `
      <h2>1. Hiddify Next 简介</h2>
      <p>Hiddify 基于 Flutter 框架打造，界面统一、交互极其顺畅，能够在 Windows、Android、macOS 与 iOS 跨平台获得完全一致的操作体验。</p>
      <h2>2. 一键连接</h2>
      <p>点击右上角“+”号添加 Profile，输入订阅链接保存。点击主界面中央的大圆环按钮即可瞬间建立安全代理连接。</p>
    `
  },
  {
    slug: "android-flclash",
    title: "Flclash 多平台现代代理客户端 Android 体验与配置",
    h1: "Android Flclash 客户端配置手册：清新现代与多端同步",
    desc: "基于 Flutter 构建的全新一代 Clash 客户端 Flclash 在安卓手机上的完整使用流程。",
    category: "Android",
    content: `
      <h2>1. 界面与功能特性</h2>
      <p>Flclash 拥有媲美原生系统动画的 UI 设计，支持自适应平板与折叠屏，同时内置高性能 Mihomo 核心。</p>
      <h2>2. 订阅与策略组配置</h2>
      <p>通过“配置”菜单导入机场订阅后，在“代理”页面可以自由切换自动测速策略组与指定节点，支持一键健康检查。</p>
    `
  },
  {
    slug: "android-nekobox",
    title: "NekoBox for Android 客户端通用配置与 Sing-box 核心",
    h1: "NekoBox 安卓客户端使用指南：极客定制与复杂分流",
    desc: "针对高阶安卓用户的 NekoBox 客户端配置，兼容 Sing-box 与 Xray 核心，支持多种混淆与分流规则。",
    category: "Android",
    content: `
      <h2>1. 核心与协议适配</h2>
      <p>NekoBox 支持自编译核心，对 Hysteria 2、VLESS Reality 等新协议具有原生支持，是安卓极客的首选工具之一。</p>
      <h2>2. 配置操作</h2>
      <p>在分组设置中填入订阅链接，选择“自动更新”。连接后可开启旁路分流与自定义分应用代理（如仅让浏览器和 Telegram 走代理）。</p>
    `
  },
  {
    slug: "android-karing",
    title: "Karing 全平台简明轻量客户端安卓使用全攻略",
    h1: "Karing 安卓客户端快速上手指南：极简设计与强大协议兼容",
    desc: "无广告、无多余复杂开关的轻量化代理工具 Karing 安卓版使用教程，老幼皆宜的上手体验。",
    category: "Android",
    content: `
      <h2>1. Karing 的设计哲学</h2>
      <p>Karing 专为不想花过多时间研究规则的用户设计。其界面简洁明快，仅保留核心开关与测速功能。</p>
      <h2>2. 订阅导入与一键加速</h2>
      <p>在设置中绑定订阅链接后，首页点击开启即可自动选择最佳延迟节点，对各类 Android 手机系统兼容度极佳。</p>
    `
  },
  {
    slug: "android-battery-optimization",
    title: "安卓系统防杀后台、自启动与电池白名单设置指南",
    h1: "安卓手机代理防掉线排错：后台保活、电池优化与自启动全攻略",
    desc: "解决小米澎湃OS、华为鸿蒙、OPPO、vivo 等安卓系统自动杀死代理客户端导致微信推不进或断网的问题。",
    category: "Android",
    content: `
      <h2>1. 为什么安卓容易在锁屏后断开代理？</h2>
      <p>国内主流手机厂商为了提升续航，对后台常驻应用设置了激进的杀后台机制（如清理内存、冻结 CPU、关闭常驻 VPN 隧道）。</p>
      <h2>2. 三步彻底解决后台被杀</h2>
      <ol>
        <li><strong>电池优化白名单：</strong>进入系统设置 -> 应用管理 -> 选中客户端 -> 电池优化设为“允许无限制”。</li>
        <li><strong>应用锁定保护：</strong>在手机多任务切换后台卡片视图中，长按客户端卡片点击“小锁头”图标进行常驻锁定。</li>
        <li><strong>允许自启动与关联启动：</strong>开启应用自启动权限，允许后台唤醒。</li>
      </ol>
    `
  },
  {
    slug: "ios-quantumult-x",
    title: "Quantumult X（圈叉）策略组配置与节点分流进阶",
    h1: "iOS Quantumult X 完整教程：分流规则、节点引用与重写模块",
    desc: "iOS 平台上强大而优雅的网络调试神兵 Quantumult X 的订阅导入与精细化规则分流实操。",
    category: "iOS",
    content: `
      <h2>1. Quantumult X 概览</h2>
      <p>俗称“圈叉”，以精美小巧的底部五维导航与超强规则重写著称。适合有深度定制需求的高阶苹果用户。</p>
      <h2>2. 节点与资源分流配置</h2>
      <p>打开圈叉，在右下角设置页面找到“节点” -> “引用（资源）”，添加机场订阅链接并启用策略组自动筛选优质节点。</p>
    `
  },
  {
    slug: "ios-loon",
    title: "Loon 客户端轻量安装、节点订阅与插件分流实战",
    h1: "iOS Loon 客户端入门配置：轻巧高效与插件化分流体验",
    desc: "以可视化插件生态和极高稳定性闻名的 iOS 代理利器 Loon 的完整配置步骤。",
    category: "iOS",
    content: `
      <h2>1. Loon 的独特魅力</h2>
      <p>Loon 完美平衡了初学者的易用度与资深玩家的可玩性，支持直接一键安装外部插件（如去广告规则、AI专用分流策略）。</p>
      <h2>2. 订阅配置与启动</h2>
      <p>在“配置” -> “节点”中添加订阅，选择“定时自动更新”，回到仪表盘点击开关即可享受极速分流。</p>
    `
  },
  {
    slug: "ios-surge-ios",
    title: "Surge iOS 顶级网络工具配置、规则集与模块管理",
    h1: "Surge iOS 标杆工具全面指引：企业级分流与网络诊断体验",
    desc: "苹果生态下公认的性能标杆 Surge iOS 的配置指南，支持 Ponte 互联与深度请求分析。",
    category: "iOS",
    content: `
      <h2>1. Surge 的定位</h2>
      <p>Surge 是专为网络开发者、高级工程师打造的顶级商业网络诊断与代理工具，具备无与伦比的稳定性和严密的规则集架构。</p>
      <h2>2. 托管配置导入</h2>
      <p>点击主界面当前配置文件 -> “从 URL 下载”，填入机场提供的专用 Surge 托管配置链接，保存后即可开启全局智能网络接管。</p>
    `
  },
  {
    slug: "ios-stash",
    title: "Stash 客户端（iOS 版 Clash）规则分流与导入教程",
    h1: "Stash for iOS 使用手册：完美兼容 Clash 规则的苹果客户端",
    desc: "无需转换配置！Stash 原生兼容所有 Clash 配置文件，带你在 iPhone 和 iPad 上享受经典 Clash 分流体验。",
    category: "iOS",
    content: `
      <h2>1. 什么是 Stash？</h2>
      <p>Stash 是 iOS 上对 Clash 规则集兼容度最高的原生应用，全面支持策略组嵌套、脚本扩展以及按域名与 IP 精准分流。</p>
      <h2>2. 导入与运行</h2>
      <p>在机场后台选择“一键导入 Stash”或直接复制 Clash 订阅链接填入，更新完成后开启主界面顶部连接开关即可。</p>
    `
  },
  {
    slug: "ios-streisand",
    title: "Streisand 免费轻量代理客户端 iOS 快速上手指南",
    h1: "iOS 免费客户端 Streisand 指南：零门槛添加节点与基础翻墙",
    desc: "不想购买付费 App 的用户的实用选择：Streisand 在外区 App Store 支持免费下载并支持多协议导入。",
    category: "iOS",
    content: `
      <h2>1. 免费轻便的实用选择</h2>
      <p>Streisand 在外区 App Store 免费提供，支持 VLESS、Shadowsocks 等主流协议，界面清爽，适合应急或轻度翻墙需求。</p>
      <h2>2. 订阅添加步骤</h2>
      <p>切换至美区 Apple ID 下载后，点击右上方“+”，选择订阅导入，粘贴链接即可一键刷新节点列表。</p>
    `
  },
  {
    slug: "macos-surge-mac",
    title: "Surge for Mac 高级抓包与接管系统网络流量指南",
    h1: "Surge for Mac 深度实战：网关模式、增强模式与终端加速",
    desc: "Mac 生产力开发者的终极利器：Surge for Mac 如何接管命令行流量与实现全网络监听诊断。",
    category: "macOS",
    content: `
      <h2>1. 增强模式 (Enhanced Mode)</h2>
      <p>开启 Surge for Mac 的增强模式后，系统所有应用的流量（包括无法设置系统代理的第三方客户端、Docker 与终端）均可被无缝接管与分流。</p>
      <h2>2. 路由器级网关 (Gateway)</h2>
      <p>Surge Mac 支持开启本地网关模式，局域网内的 Apple TV、Switch、手机等设备将网关指向 Mac IP 即可免客户端透明加速。</p>
    `
  },
  {
    slug: "macos-loon-mac",
    title: "Loon for Mac 现代规则分流与跨平台订阅同步",
    h1: "Loon for Mac 配置指南：与 iOS 无缝同步的现代桌面代理",
    desc: "苹果生态深度互联：Loon for Mac 如何通过 iCloud 同步节点与分流配置，打造清爽纯粹的网络环境。",
    category: "macOS",
    content: `
      <h2>1. 跨端生态优势</h2>
      <p>通过 iCloud 云同步，你在 iPhone 上的节点分组与自定义插件可以实时同步至 Mac 电脑，免去多次重复配置的繁琐。</p>
      <h2>2. 配置体验</h2>
      <p>界面采用原生 macOS 设计规范，状态栏常驻轻量菜单，切换节点和策略仅需单击鼠标。</p>
    `
  },
  {
    slug: "macos-sing-box-mac",
    title: "Sing-box for Mac 极简高效代理核心安装配置",
    h1: "Sing-box Mac 客户端使用手册：原生 ARM 优化与低发热体验",
    desc: "专为 Apple Silicon M1/M2/M3 芯片深度优化的 Sing-box Mac 客户端，超低功耗常驻后台。",
    category: "macOS",
    content: `
      <h2>1. 极低资源消耗</h2>
      <p>Sing-box 针对苹果 ARM 架构进行了专门指令集优化，日常运行内存仅占用数十兆，发热量极低，笔记本移动办公极力推荐。</p>
      <h2>2. 快速使用步骤</h2>
      <p>从官方频道下载 dmg 安装包拖入 Applications，添加订阅后勾选 Tun 模式即可享受全网流量分流。</p>
    `
  },
  {
    slug: "macos-clashx-meta",
    title: "ClashX.Meta 经典苹果电脑客户端配置与 Tun 模式",
    h1: "ClashX.Meta 使用教程：经典 Mac 菜单栏工具的现代化延续",
    desc: "许多老 Mac 用户最习惯的常驻菜单栏小猫咪工具 ClashX.Meta 的安装、配置与增强模式开启指南。",
    category: "macOS",
    content: `
      <h2>1. 经典界面与 Meta 内核结合</h2>
      <p>保留了最符合 Mac 用户直觉的菜单栏小猫咪图标，内核升级为支持 VLESS 和 Hysteria2 的 Meta 内核。</p>
      <h2>2. 开启增强模式</h2>
      <p>点击菜单栏小猫咪图标 -> “配置” -> 导入订阅；点击“设置为系统代理”并授权安装 Helper 工具开启“增强模式”。</p>
    `
  },
  {
    slug: "openwrt-passwall",
    title: "软路由 OpenWrt PassWall 2 插件节点订阅与分流",
    h1: "OpenWrt PassWall 2 详细配置指南：全家设备无感出海方案",
    desc: "家用软路由与旁路由玩家必备：在 OpenWrt 路由器上安装 PassWall 插件并配置自动节点故障转移。",
    category: "路由器/局域网",
    content: `
      <h2>1. 软路由透明代理优势</h2>
      <p>在家中路由器端部署后，所有连入 Wi-Fi 的手机、平板、电脑、智能电视与 Switch 均无需安装任何代理软件，即可全自动出海加速。</p>
      <h2>2. PassWall 核心配置步骤</h2>
      <ol>
        <li>进入 OpenWrt 后台“服务” -> “PassWall 2”。</li>
        <li>在“节点列表”中添加订阅地址，点击保存并更新所有节点。</li>
        <li>在“基本设置”中将 TCP/UDP 节点指定为自动切换或主备专线节点（如微风网络或隐形人）。</li>
        <li>DNS 分流推荐采用 ChinaDNS-NG 防范 DNS 污染。</li>
      </ol>
    `
  },
  {
    slug: "openwrt-openclash",
    title: "OpenWrt OpenClash 旁路由模式搭建与全屋设备透明代理",
    h1: "OpenClash 旁路由搭建教程：双软路由配合与 Fake-IP 模式解析",
    desc: "深度拆解主路由 + OpenClash 旁路由的最佳组网架构，解决全屋智能家居与科学上网互不冲突的痛点。",
    category: "路由器/局域网",
    content: `
      <h2>1. 旁路由网络架构拓扑</h2>
      <p>主路由负责 DHCP 与拨号，旁路由（如 N1、x86 软路由）负责数据清洗与分流。手机将网关和 DNS 指向旁路由 IP 即可按需代理。</p>
      <h2>2. OpenClash 关键设置</h2>
      <p>运行模式强烈推荐选择 <strong>Fake-IP (增强模式)</strong>，可极大降低 DNS 解析延迟，避免国外流媒体域名解析遭遇污染。</p>
    `
  },
  {
    slug: "tv-apple-tv-proxy",
    title: "Apple TV 代理设置教程：tvOS Surge 与 Shadowrocket 节点托管",
    h1: "Apple TV 4K 科学上网终极指南：tvOS 原生客户端配置实测",
    desc: "在客厅大屏享受 Netflix 与 YouTube 4K HDR：详细指导如何在 Apple TV tvOS 17+ 上运行原生代理客户端。",
    category: "大屏电视/影音",
    content: `
      <h2>1. tvOS 17 原生 VPN 支持带来的变革</h2>
      <p>自苹果发布 tvOS 17 以来，Apple TV 终于支持直接在 App Store 安装 Shadowrocket、Surge、Sing-box 等原生应用，彻底告别旁路由复杂配置！</p>
      <h2>2. 电视端配置步骤</h2>
      <ol>
        <li>在 Apple TV 的 App Store 登录外区 Apple ID，下载 Shadowrocket。</li>
        <li>打开手机端 Shadowrocket，在设置中选择“隔空投放配置”或通过局域网扫码将订阅同步至电视。</li>
        <li>在电视上点击“连接”，大屏端 Netflix、YouTube、Disney+ 即可秒开 4K 杜比视界。</li>
      </ol>
    `
  },
  {
    slug: "tv-android-box",
    title: "安卓电视盒子 (Android TV) 安装 Clash 与海外 4K 流媒体播放",
    h1: "Android TV 电视盒子代理配置手册：大屏遥控器适配与分流设置",
    desc: "索尼电视、小米电视盒子、Chromecast with Google TV 上安装与遥控器操控代理工具的实用方案。",
    category: "大屏电视/影音",
    content: `
      <h2>1. 电视端遥控器操控痛点</h2>
      <p>很多手机端代理软件在电视上因缺乏遥控器焦点支持而无法点击。推荐安装专门适配 TV 遥控器的 <strong>Clash for Android TV 版</strong> 或 <strong>v2rayNG TV 版</strong>。</p>
      <h2>2. 订阅导入与开机自启</h2>
      <p>通过 U 盘或局域网快传（如 Send Files to TV）将 APK 安装至电视。使用手机扫码将订阅传入电视端，设置中开启“开机自启动”实现开机即享流畅加速。</p>
    `
  },
  {
    slug: "chatgpt-claude-ai-fix",
    title: "ChatGPT 与 Claude 访问报错 Access Denied 全套排错教程",
    h1: "ChatGPT/Claude 提示 Access Denied 或地区不可用？完整排错与节点选择攻略",
    desc: "深度排查 1020 报错、Cloudflare 人机验证死循环、抱歉您已被屏蔽等常见 AI 访问障碍与专属住宅节点推荐。",
    category: "专题排错",
    content: `
      <h2>1. 常见报错核心诱因分析</h2>
      <p>OpenAI 与 Anthropic 的风控系统主要基于 <strong>IP 欺诈评分 (Fraud Score)</strong>、<strong>机房 ASN 识别</strong> 以及 <strong>DNS 泄漏</strong>。机房公网 IDC 的廉价 IP 很容易被大批量封锁拉黑。</p>
      <h2>2. 五大排错急救方案</h2>
      <ul>
        <li><strong>更换原生商用/住宅节点：</strong>首选具备原生干净 IP 的专线机场（如隐形人、微风网络、灵猫）。</li>
        <li><strong>开启无痕浏览模式：</strong>清除浏览器 Cookie 与 LocalStorage，规避先前风控标记残留。</li>
        <li><strong>检查 DNS 泄漏：</strong>在客户端开启 DNS 严格远程解析，避免本地运营商 DNS 泄露真实物理位置。</li>
        <li><strong>切换冷门合规地区：</strong>尝试日本、英国、德国等非美西节点，风控通常更为宽松。</li>
      </ul>
    `
  },
  {
    slug: "tun-mode-vs-system-proxy",
    title: "TUN 虚拟网卡模式 vs 系统代理全面对比与命令行抓包设置",
    h1: "TUN 虚拟网卡模式 vs 系统代理：底层技术差异与全局接管实操",
    desc: "为什么开着代理终端却依然报错？一文看懂两种代理模式在协议栈、性能损耗与应用接管上的本质区别。",
    category: "技术原理",
    content: `
      <h2>1. 系统代理（System Proxy）的局限</h2>
      <p>系统代理仅向操作系统注册了一个 HTTP/Socks5 端口。只有主动读取系统代理设置的软件（如浏览器）才会走代理，而 <code>git clone</code>、<code>npm install</code>、部分外服游戏客户端均会直接绕过系统代理造成失败。</p>
      <h2>2. TUN 模式的降维打击</h2>
      <p>TUN 模式在操作系统内核中创建了一张虚拟网卡（Virtual NIC），将所有进出电脑的三层 IP 数据包无差别接管，实现真正的 100% 全局智能分流与终端加速。</p>
    `
  },
  {
    slug: "sub-link-security",
    title: "节点订阅链接安全防盗、定期自动更新与防泄露实战",
    h1: "订阅链接防盗指南：防止流量被盗刷、定期更新与转换安全规范",
    desc: "订阅链接相当于你的账户资产通行证！教你如何安全使用、防止公共网络泄露以及设置定时自动静默更新。",
    category: "安全规范",
    content: `
      <h2>1. 订阅链接泄露的危害</h2>
      <p>他人只要获取你的订阅 URL，无需密码即可在任意设备下载你的全部节点并无限消耗你的月度流量，甚至造成你的账户因多地异常并发而被服务商封禁！</p>
      <h2>2. 防范规范</h2>
      <ul>
        <li>严禁在微信群、QQ群、公共论坛中发布包含完整订阅 URL 的截图。</li>
        <li>谨慎使用未经验证的第三方“免费在线订阅转换网站”，防止节点信息被后台数据库收录转卖。</li>
        <li>在客户端中开启<strong>“每日自动更新订阅”</strong>，若怀疑泄露，第一时间在机场用户后台点击“重置订阅密钥”。</li>
      </ul>
    `
  },
  {
    slug: "browser-switchyomega",
    title: "浏览器 ZeroOmega / SwitchyOmega 代理扩展独立分流配置",
    h1: "浏览器独立代理分流指南：ZeroOmega 扩展配置与特定网页走代理",
    desc: "不想开启系统代理？仅需让特定网站在 Chrome 或 Edge 浏览器中走代理？SwitchyOmega 现代继承者 ZeroOmega 实操指引。",
    category: "浏览器技巧",
    content: `
      <h2>1. 适用场景</h2>
      <p>适合多开浏览器、需要单独针对某个窗口走特定节点或不想干扰电脑其他常驻本土应用运行的专业人员。</p>
      <h2>2. 配置步骤</h2>
      <ol>
        <li>在 Chrome 网上应用店安装 <strong>ZeroOmega</strong>（SwitchyOmega 的现代持续维护版本）。</li>
        <li>新建情景模式“本地代理”，协议选择 SOCKS5，服务器填 <code>127.0.0.1</code>，端口填写客户端本地端口（通常为 7890）。</li>
        <li>在“自动切换模式”中配置规则，即可实现访问 Google 自动走代理，访问国内网站全直连。</li>
      </ol>
    `
  }
];

module.exports = guidesData;
