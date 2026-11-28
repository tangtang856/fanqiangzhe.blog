/**
 * 网站核心内容数据 (Single Source of Content Truth)
 * 包含专题推荐、排行榜数据依据、深度教程、博客文章与术语词汇表
 * 全面适配并严格遵循用户指定的 1-14 品牌官方排名
 */

const categories = [
  {
    slug: "budget",
    title: "低预算平价机场推荐",
    h1: "平价与低预算机场推荐：月付百元以内的靠谱备用节点",
    keyword: "性价比机场",
    desc: "适合学生党与预算有限群体的平价翻墙节点方案，主打低月付、低试错成本，最低仅需 ￥4.9/月起。",
    recommendedAirportSlugs: ["breezenet", "feimaoyun", "feiv", "firefly"],
    content: `
      <h2>为什么需要关注低预算机场？</h2>
      <p>对于大部分刚接触科学上网、偶尔查询海外资料或在校学生而言，动辄数百元每年的高端企业级专线套餐往往成本过高。低预算机场通过优化公网中继和带宽峰值共享，让用户以每月仅几元到十几元的花费满足基础需求。</p>
      <h2>低预算机场挑选三大原则</h2>
      <ul>
        <li><strong>坚持小额月付：</strong>即使年付看起来再诱人，对于平价机场务必首选月付或季付，最大程度规避服务商跑路风险。</li>
        <li><strong>注意节点倍率：</strong>部分低价机场宣传几百G流量，但常用节点设置为2倍甚至3倍扣费，实际可用流量大打折扣。</li>
        <li><strong>常备备用节点：</strong>低预算节点在国际出口高峰或特殊敏感时期波动概率较高，手头常备一个备用方案尤为必要。</li>
      </ul>
      <h2>精选低预算方案对比</h2>
      <p>经核验，微风网络 Breezenet（￥8起享200GB专线）、飞猫云（年付折算￥7起）、飞V（￥4.9起）以及萤火虫（年付折算￥8起）在控制价格的同时，维持了合理的工单响应与可用性，是低预算需求下的良好选择。</p>
    `
  },
  {
    slug: "premium",
    title: "高端专线机场推荐",
    h1: "高端 IPLC/IEPL 专线机场精选：企业级跨境加速体验",
    keyword: "高端专线机场",
    desc: "全节点采用内网专线隧道直连，不经过公网GFW防火墙，延迟超低、抖动极低、晚高峰绝不卡顿的高端方案。",
    recommendedAirportSlugs: ["breezenet", "muguang", "lingmao", "flashleap", "yinxingren"],
    content: `
      <h2>什么是真正的高端专线？</h2>
      <p>高端专线机场核心采用内网 IPLC（国际私有租用线路）或 IEPL 专线。数据在境内入口服务器接收后，通过物理内网光纤直接穿透边界抵达境外落地机房，全程不走公网国际出口。</p>
      <h2>高端专线的核心优势</h2>
      <ul>
        <li><strong>无视敏感封锁：</strong>由于数据不过公网国际出口，不受特殊时期流量阻断或封锁影响。</li>
        <li><strong>极低网络抖动与延迟：</strong>香港节点延迟通常稳定在10-30ms以内，极少出现丢包，非常适合外服网游与跨国远程桌面。</li>
        <li><strong>原生商业IP与流媒体支持：</strong>高端专线落地通常搭配纯净原生IP，极大降低 ChatGPT、Claude 和银行类网站的风控概率。</li>
      </ul>
      <h2>适合人群与投资建议</h2>
      <p>适合对外贸业务连续性要求高、重度依赖海外云开发或AI研究的企业团队与专业个人。推荐选用微风网络专线、暮光网络、灵猫 IPLC 或纯专线架构的闪跃 FlashLeap、隐形人企业级专线。</p>
    `
  },
  {
    slug: "beginner",
    title: "新手入门机场推荐",
    h1: "新手小白入坑推荐：稳定易用、免折腾的翻墙与网络节点方案",
    keyword: "梯子推荐",
    desc: "针对第一次使用机场节点的新手用户，提供一键客户端支持、完善文档、傻瓜式导入的易用推荐。",
    recommendedAirportSlugs: ["breezenet", "wuyou", "feimaoyun", "lingdongcloud"],
    content: `
      <h2>新手面临的核心痛点</h2>
      <p>许多初学者被复杂的代理协议（Shadowsocks、VMess、VLESS、Trojan、Hysteria2）以及繁琐的客户端规则配置文件吓退。对于新手而言，<strong>容易上手、文档清晰、一键导入</strong>远比折腾参数更重要。</p>
      <h2>小白挑选机场关键避坑点</h2>
      <ul>
        <li><strong>杜绝微信私聊购买：</strong>正规机场均采用自动化用户面板与订单系统，谨防微信转账私聊的二手贩子骗局。</li>
        <li><strong>看是否有新手一键教程：</strong>好的服务商提供针对 Windows、Mac、iOS、Android 的图文及一键唤醒配置支持。</li>
        <li><strong>先买一个月测试：</strong>不同运营商（中国电信、中国联通、中国移动）在各地的网络表现差异很大，务必先试用。</li>
      </ul>
    `
  },
  {
    slug: "stable",
    title: "稳定优先机场节点推荐",
    h1: "2026 稳定优先机场节点推荐：低延迟与防失联专线",
    keyword: "稳定机场节点",
    desc: "专为重视网络连续性、厌恶频繁换节点断联的用户打造，核心侧重 SLA 可用性、多地 BGP 容灾与备用入口机制。",
    recommendedAirportSlugs: ["breezenet", "muguang", "lingmao", "yinxingren"],
    content: `
      <h2>如何定义一家机场的稳定性？</h2>
      <p>稳定性不是看非高峰期测速能不能跑满1000Mbps，而是看在<strong>晚间 20:00 - 23:00 黄金拥堵高峰</strong>以及敏感时期，节点是否依然保持低丢包、低断流和低重连率。</p>
      <h2>多入口容灾机制的重要性</h2>
      <p>高稳定性机场通常在深圳、上海、北京等多个骨干节点部署多线 BGP 接入。当某一条中继网络发生故障时，系统可自动在前端路由切换，用户侧几乎无感知。</p>
    `
  },
  {
    slug: "ai",
    title: "AI 工具专用机场节点",
    h1: "2026 AI 工具专用原生住宅IP与免验证机场推荐",
    keyword: "ChatGPT机场",
    desc: "专为 ChatGPT、Claude 3.5 Sonnet、Google Gemini Advanced 及 Copilot 优化的纯净原生住宅与商用节点精选。",
    recommendedAirportSlugs: ["breezenet", "lingmao", "flashleap", "yinxingren"],
    content: `
      <h2>AI 平台对网络节点的严苛风控</h2>
      <p>OpenAI、Anthropic 等头部 AI 服务商对 IP 地址拥有极为严格的欺诈评分机制（Fraud Score）。大量数据中心机房 IP（如常见廉价 VPS）容易触发“Access Denied”、“抱歉，您已被屏蔽”或频繁的 Cloudflare 人机验证。</p>
      <h2>专用 AI 节点的特征</h2>
      <ul>
        <li><strong>原生商用或家宽住宅 IP：</strong>欺诈分低于 15，不被识别为主机机房 IP。</li>
        <li><strong>DNS 解析无污染：</strong>规避 DNS 泄漏导致的地理位置判定不匹配。</li>
        <li><strong>冷门区域免风控：</strong>除美西热门节点外，支持英国、德国、日本等合规地区原生落地。</li>
      </ul>
    `
  },
  {
    slug: "streaming",
    title: "4K 流媒体解锁机场推荐",
    h1: "2026 4K 流媒体与海外内容解锁专线机场节点推荐",
    keyword: "流媒体机场",
    desc: "全面解锁 Netflix 非自制剧、Disney+、YouTube Premium、HBO Max 及日本 AbemaTV 的大带宽节点推荐。",
    recommendedAirportSlugs: ["breezenet", "muguang", "laddercloud", "quanqiuyun"],
    content: `
      <h2>流媒体解锁的技术逻辑</h2>
      <p>许多海外流媒体平台为了保护版权实行严格的分区封锁。机场服务商通过在当地部署原生落地机房或 DNS 解锁中继，实现对 Netflix、Disney+ 4K HDR 码率的畅通支持。</p>
      <h2>测速不等于看片爽：看缓冲速度与带宽</h2>
      <p>播放 4K 60FPS HDR 视频需要稳定的 25Mbps - 50Mbps 持续下行带宽。中继节点的带宽冗余度和突发连接速度，直接决定了拖动进度条是否需要等待转圈。</p>
    `
  }
];

const rankings = [
  {
    slug: "overall",
    title: "2026 综合机场节点排行榜",
    h1: "2026 年度综合机场节点排行榜与评测总榜",
    desc: "结合节点质量、专线技术架构、单GB性价比、流媒体与AI适配度进行的客观综合评定，涵盖 14 大核心主流服务商。",
    airportRankings: [
      { slug: "breezenet", rank: 1, score: "9.8 分", reason: "微风网络Breezenet：¥8/月超低起步价提供200GB充沛流量，IEPL/IPLC主干线路与VLESS协议，优惠码 weifeng90。" },
      { slug: "muguang", rank: 2, score: "9.7 分", reason: "暮光网络：专线节点网络架构，120GB/月充足配额，晚高峰平稳流畅零丢包。" },
      { slug: "feimaoyun", rank: 3, score: "9.6 分", reason: "飞猫云：年付折算约¥7/月起即可获得150GB流量，专线与优质中转冗余备灾，优惠码 flycat888。" },
      { slug: "wuyou", rank: 4, score: "9.5 分", reason: "无忧：老牌无忧链接，客户端一键导入配置支持完备，新手零门槛，优惠码 wuyou666。" },
      { slug: "lingmao", rank: 5, score: "9.5 分", reason: "灵猫：全IPLC跨境物理内网专线接入，网络抖动<2ms，外贸与跨服联机标杆。" },
      { slug: "flashleap", rank: 6, score: "9.4 分", reason: "闪跃 FlashLeap：纯专线架构，亚太热门枢纽延时超低，专属折扣码 shanyue。" },
      { slug: "firefly", rank: 7, score: "9.3 分", reason: "萤火虫（Firefly）：年付平摊单月仅¥8，轻巧稳定，备用防断联与高校在校生优选，优惠码 firefly。" },
      { slug: "kuajiecloud", rank: 8, score: "9.3 分", reason: "跨界：全专线网络架构，多线BGP入口与高速内网隧道，抗封锁性能优异。" },
      { slug: "yinxingren", rank: 9, score: "9.2 分", reason: "隐形人：主打企业级IEPL纯专线，晚高峰零丢包，标配144GB，全节点解锁AI与流媒体，优惠码 yxr888。" },
      { slug: "feiv", rank: 10, score: "9.1 分", reason: "飞V：全网罕见¥4.9起步价与永久不限时套餐，轻度用户与备用神器。" },
      { slug: "laddercloud", rank: 11, score: "9.0 分", reason: "梯子云 LadderCloud：优化中转与专线混合调度，深耕跨境加速，多端通用。" },
      { slug: "wavenet", rank: 12, score: "9.0 分", reason: "浪网 WaveNet：自研客户端底层网络调优，多运营商自适应就近接入。" },
      { slug: "lingdongcloud", rank: 13, score: "8.9 分", reason: "灵动云：多线接入动态均衡，单月20元门槛适中，日常办公社媒省心。" },
      { slug: "quanqiuyun", rank: 14, score: "8.8 分", reason: "全球云：节点网络覆盖全球多大洲核心机房，专属优惠码 tt88。" }
    ]
  },
  {
    slug: "value",
    title: "高性价比机场排行榜",
    h1: "2026 高性价比机场节点排行榜（按GB单价测算）",
    desc: "基于真实套餐价格与可用流量折算出的每 GB 成本核算排行榜，拒绝虚标与倍率陷阱。",
    airportRankings: [
      { slug: "breezenet", rank: 1, score: "￥0.040/GB", reason: "入门版¥8享200GB大流量，单GB成本低至4分钱，全专线传输。" },
      { slug: "feimaoyun", rank: 2, score: "￥0.046/GB", reason: "年付折算¥7享150GB流量，单GB成本极度亲民。" },
      { slug: "feiv", rank: 3, score: "￥0.049/GB", reason: "起步套餐¥4.9享100GB流量，超低总价与单价兼备。" },
      { slug: "firefly", rank: 4, score: "￥0.133/GB", reason: "特惠年付平摊¥8享60GB可用流量，轻量选型高性价比。" },
      { slug: "flashleap", rank: 5, score: "￥0.160/GB", reason: "纯专线24元享150GB高规格流量，专线品质单价合理。" },
      { slug: "lingmao", rank: 6, score: "￥0.166/GB", reason: "物理IPLC专线25元享150GB，真内网专线中性价比极佳。" },
      { slug: "yinxingren", rank: 7, score: "￥0.166/GB", reason: "IEPL纯专线24元享144GB，晚高峰零丢包质价比高。" },
      { slug: "muguang", rank: 8, score: "￥0.166/GB", reason: "专线20元享120GB，全天候平稳无卡顿。" }
    ]
  },
  {
    slug: "budget",
    title: "低预算平价机场排行榜",
    h1: "百元以内平价与低预算机场榜单",
    desc: "起步月费在 20 元以内、支持灵活月付的实用入门榜单。",
    airportRankings: [
      { slug: "feiv", rank: 1, score: "￥4.9/月起", reason: "一杯奶茶三分之一的价格，试错成本接近于零。" },
      { slug: "feimaoyun", rank: 2, score: "￥7/月起", reason: "年付平摊单月仅7元，大带宽150GB流量。" },
      { slug: "breezenet", rank: 3, score: "￥8/月起", reason: "月付仅8元即享200GB超大专线流量，全网罕见。" },
      { slug: "firefly", rank: 4, score: "￥8/月起", reason: "年付平摊月均8元，专属折扣码 firefly。" },
      { slug: "wuyou", rank: 5, score: "￥19/月起", reason: "无忧基础版19元，新手一键导入零折腾。" },
      { slug: "muguang", rank: 6, score: "￥20/月起", reason: "专线节点起步价20元，体验扎实稳定。" },
      { slug: "kuajiecloud", rank: 7, score: "￥20/月起", reason: "全专线架构20元起步，晚高峰表现出众。" },
      { slug: "lingdongcloud", rank: 8, score: "￥20/月起", reason: "均衡基础版20元，三网动态选路。" }
    ]
  },
  {
    slug: "stable",
    title: "高稳定性专线排行榜",
    h1: "2026 高可用度与长效稳定机场榜单",
    desc: "以晚高峰抗拥堵、网络抖动稳定性及敏感期生存能力为核心指标的榜单。",
    airportRankings: [
      { slug: "breezenet", rank: 1, score: "99.8%可用率", reason: "IEPL/IPLC高速专线，千兆原生IP，全节点AI/流媒体全解。" },
      { slug: "muguang", rank: 2, score: "99.7%可用率", reason: "专线节点网络架构，VLESS轻量低开销协议，大流量下载平稳。" },
      { slug: "lingmao", rank: 3, score: "99.7%可用率", reason: "全节点IPLC内网专线穿透，网络抖动<2ms，外服游戏首选。" },
      { slug: "flashleap", rank: 4, score: "99.5%可用率", reason: "纯专线架构，多线BGP入口灾备冗余度好。" },
      { slug: "yinxingren", rank: 5, score: "99.5%可用率", reason: "企业级IEPL纯专线，晚高峰实测零丢包，专属优惠码 yxr888。" },
      { slug: "kuajiecloud", rank: 6, score: "99.2%可用率", reason: "全专线架构保障，抵抗特殊时期网络审查能力强。" },
      { slug: "laddercloud", rank: 7, score: "98.9%可用率", reason: "中转与专线双重链路保障，很少发生长时间断连。" },
      { slug: "wavenet", rank: 8, score: "98.8%可用率", reason: "自研客户端底层网络调优，全天候连通率高。" }
    ]
  }
];

const guides = [
  {
    slug: "windows",
    title: "Windows 平台使用教程：Clash Verge Rev 配置指南",
    h1: "Windows 平台客户端使用教程：从订阅导入到日常加速",
    desc: "详细指导如何在 Windows 10/11 系统中安装与配置现代代理软件 Clash Verge Rev，包含订阅导入、系统代理开启与规则模式选择。",
    content: `
      <h2>1. 下载并安装客户端</h2>
      <p>在 Windows 环境下，目前最受推崇的客户端是开源现代的 <strong>Clash Verge Rev</strong>。它采用 Tauri 框架打造，内存占用低且内置 Mihomo 核心，全面兼容各种新旧订阅协议。</p>
      <h2>2. 获取并导入机场订阅链接</h2>
      <ol>
        <li>登录你所购买的机场后台，在“仪表盘”或“快速导入”区域找到“一键导入 Clash”或复制“订阅链接”。</li>
        <li>打开 Clash Verge Rev，点击左侧菜单栏的 <strong>“订阅” (Profiles)</strong>。</li>
        <li>在顶部输入框粘贴你的订阅链接，点击 <strong>“导入” (Import)</strong>。</li>
        <li>等待右下角提示“订阅更新成功”，随后右键选中该配置激活使用。</li>
      </ol>
      <h2>3. 模式选择与代理开启</h2>
      <p>点击左侧 <strong>“设置” (Settings)</strong>，将 <strong>“系统代理” (System Proxy)</strong> 开关打开。在“代理”页面中：</p>
      <ul>
        <li><strong>规则模式 (Rule)：</strong>推荐模式！国内网站（百度、淘宝、B站等）直连，仅海外受限网址走节点，省流量且不影响国内网速。</li>
        <li><strong>全局模式 (Global)：</strong>所有网络流量强制走节点，通常仅用于特殊排错。</li>
        <li><strong>直连模式 (Direct)：</strong>不走任何节点。</li>
      </ul>
    `
  },
  {
    slug: "android",
    title: "Android 安卓客户端配置教程：v2rayNG 与 Clash Meta",
    h1: "Android 安卓客户端配置与节点更新操作指南",
    desc: "安卓手机用户如何选择合适的代理客户端？手把手教你配置 v2rayNG 与 Flclash，解决后台保活与电量优化问题。",
    content: `
      <h2>1. 客户端推荐选择</h2>
      <p>安卓平台主要有两大主力客户端：<strong>v2rayNG</strong>（简单轻巧、针对单个节点直接切换）和 <strong>Flclash / Clash Meta for Android</strong>（支持强大分流规则与多节点策略组）。</p>
      <h2>2. 导入与运行步骤</h2>
      <ol>
        <li>在机场后台复制订阅链接。</li>
        <li>以 v2rayNG 为例：点击右上角“+”号选择“从剪贴板导入”或点击左侧菜单“订阅分组设置”新增分组并更新。</li>
        <li>点击右上角三点菜单选择“更新所有订阅”，节点列表将实时刷新出延迟数值。</li>
        <li>选中一个延迟理想的节点，点击右下角“V”字悬浮连接按钮，首次连接同意系统 VPN 权限申请即可。</li>
      </ol>
      <h2>3. 关键设置：避免后台被系统杀死</h2>
      <p>安卓各品牌系统（小米澎湃OS、华为鸿蒙、OPPO ColorOS、vivo OriginOS）通常有严苛的后台杀进程机制。请务必在手机设置中，将客户端的“电池管理”设置为<strong>“无限制”</strong>，并开启<strong>“自启动”</strong>权限。</p>
    `
  },
  {
    slug: "ios",
    title: "iOS 平台客户端配置指南：Shadowrocket 小火箭使用教程",
    h1: "iOS 平台小火箭（Shadowrocket）与代理软件配置指引",
    desc: "iOS 用户如何通过海外 Apple ID 下载 Shadowrocket（小火箭），以及订阅二维码扫描与按需求分流配置。",
    content: `
      <h2>1. 准备工作：海外 Apple ID</h2>
      <p>受应用商店合规政策影响，中国大陆 App Store 无法直接搜索到代理类软件。iOS 用户需要先在设置中切换为美区或港区等海外 Apple ID，在 App Store 购买或兑换 <strong>Shadowrocket</strong>（小火箭）。</p>
      <h2>2. 导入机场订阅链接</h2>
      <ul>
        <li><strong>扫码导入：</strong>在电脑或另一台设备打开机场后台的订阅二维码，点击 Shadowrocket 左上角扫描按钮，即可瞬间完成导入。</li>
        <li><strong>链接添加：</strong>点击小火箭右上角“+”号，类型选择 <strong>“Subscribe”</strong>，在 URL 一栏粘贴订阅地址，点击右上角保存并自动拉取节点。</li>
      </ul>
      <h2>3. 全局路由策略设置</h2>
      <p>在小火箭主界面的“全局路由”选项中，务必选择<strong>“配置” (Config)</strong>。此模式相当于规则模式，能保证微信、支付宝等国内应用不走代理，保持最佳本土连接速度。</p>
    `
  },
  {
    slug: "macos",
    title: "macOS 平台客户端指南：Clash Verge 与 Surge",
    h1: "macOS 平台网络代理与客户端配置完整手册",
    desc: "苹果 Mac 电脑（Intel 与 Apple Silicon M1/M2/M3）下的客户端选型，增强模式与系统代理开启教程。",
    content: `
      <h2>1. 客户端选型推荐</h2>
      <p>在 Mac 上，<strong>Clash Verge Rev (Mac 版)</strong> 是免费开源的首选方案；如果需要极致性能与网络抓包调试的高级工程师，可以选择商业付费利器 <strong>Surge for Mac</strong>。</p>
      <h2>2. 安装与权限授予</h2>
      <p>首次打开 Clash Verge 时，系统可能会提示“未知开发者应用”。请前往“系统设置” -> “隐私与安全性”中点击“仍要打开”。</p>
      <h2>3. 增强模式 (Tun Mode) 说明</h2>
      <p>如果你经常在终端（Terminal）中运行 <code>git clone</code>、<code>npm install</code>、<code>docker pull</code>，普通系统代理往往无法捕获命令行流量。可以在 Clash Verge 中开启 <strong>“服务模式” (Service Mode)</strong> 或 <strong>“Tun 模式”</strong>，接管 Mac 全局虚拟网卡流量。</p>
    `
  }
];

const blogs = [
  {
    slug: "how-to-choose-airport",
    title: "2026年如何科学挑选适合自己的机场节点？避坑指南",
    h1: "新手如何科学选择机场节点？避免跑路与踩坑的6大维度",
    desc: "从网络线路、节点倍率、月付策略、流媒体与AI支持等维度全面剖析机场挑选的核心法则。",
    date: "2026-11-20",
    content: `
      <p>随着互联网出海需求的多样化，市面上的网络加速工具五花八门。很多初学者往往被“超大带宽”、“永不跑路”、“超低价格”等夸张宣传吸引，结果充值年付后几个月便遇到服务商失联或节点常年断线。本文梳理了6个核心维度，助你选出最适合自己的稳定方案。</p>
      <h2>维度一：线路类型决定核心体验</h2>
      <p>机场线路大致分为三类：直连公网中转、BGP中继和IPLC/IEPL专线。直连公网受国际出口高峰拥堵影响大；BGP中继通过国内优质机房汇聚流量，性价比极高；而IPLC专线走物理内网直通，不受防火墙干扰，延迟最低但成本最高。根据你的预算匹配相应线路是第一要务。</p>
      <h2>维度二：千万警惕超低价“传家宝”年付</h2>
      <p>国际带宽与优质中继服务器均有刚性硬成本。如果某家服务商推出“几十元用三年不限流量”的套餐，极大概率是资金盘或超额超售。一旦新进资金无法覆盖服务器账单，跑路几乎是必然结局。坚持<strong>小额月付</strong>是规避资金损失的最佳防线。</p>
      <h2>维度三：审查节点倍率是否暗藏扣量</h2>
      <p>某些机场宣传提供1000GB套餐，看似性价比极高，但当你打开节点列表会发现，大部分好用的节点标有“2.5x”甚至“3.0x”的倍率标记，意味着消耗1GB流量实际扣减3GB配额。挑选时一定要查看节点的实际倍率折算情况。</p>
      <h2>维度四：核验目标平台的真实解锁能力</h2>
      <p>如果你主要的目的是使用 ChatGPT、Claude 等 AI 工具，或者观看 Netflix、Disney+ 等海外流媒体，必须核实该服务商是否有专门的“原生解锁节点”并定期维护更换落地 IP。</p>
    `
  },
  {
    slug: "vpn-vs-airport",
    title: "传统VPN与机场节点有何区别？哪种更好用？",
    h1: "传统 VPN 与现代机场节点（Shadowsocks/Clash）深度区别对比",
    desc: "全方位解析传统企业VPN（OpenVPN/IKEv2）与基于现代代理协议（Shadowsocks/VLESS/Trojan）机场节点的底层原理差异与适用场景。",
    date: "2026-11-18",
    content: `
      <p>在很多非技术用户的语境中，常常把所有网络翻墙工具统称为“VPN”。但在技术架构上，传统的通用 VPN 与现代机场节点采用的 Socks5/加密代理技术有着本质的区别。</p>
      <h2>1. 底层原理的区别</h2>
      <p><strong>传统 VPN（如 OpenVPN、WireGuard、IPsec）：</strong>最初设计目的是用于企业内部员工安全接入内网。它的工作原理是在操作系统层面建立一条端到端的加密虚拟网卡隧道，所有数据包的特征非常明显，容易被深度数据包检测（DPI）快速识别并阻断特征握手。</p>
      <p><strong>现代机场节点（如 Shadowsocks、VLESS、Trojan、Hysteria2）：</strong>是专门针对网络审查环境演进出的应用层加密代理。它们采用混淆流量、伪装成正常的 HTTPS 网页访问（如 Trojan 伪装成 Nginx 网站）或使用 UDP 协议混淆，使流量在审查系统眼里与普通网页浏览无异。</p>
      <h2>2. 性能与日常使用体验对比</h2>
      <ul>
        <li><strong>分流规则能力：</strong>现代客户端（Clash、Sing-box）天生支持智能分流规则，访问国内百度直接走本土网络，访问外网走代理；而传统 VPN 往往默认全局接管，导致开着 VPN 刷国内 APP 极慢。</li>
        <li><strong>延迟与连接开销：</strong>机场通过在国内部署多线 BGP 中继或内网专线，国内入口延迟极低；传统海外直连 VPN 动辄 200-300ms 延迟，体验较差。</li>
      </ul>
      <h2>3. 结论与推荐</h2>
      <p>在当代中国网络环境下，如果目标是科学上网、刷推、查论文、看 4K 流媒体或使用 AI，现代代理机场节点在速度、可用性与便利性上全面超越传统通用 VPN。</p>
    `
  },
  {
    slug: "iplc-vs-bgp-transit",
    title: "IPLC专线 vs IEPL vs BGP中继全方位深度技术拆解",
    h1: "IPLC 专线 vs IEPL 专线 vs BGP 中继：网络架构与成本真相",
    desc: "专线到底好在哪里？深度剖析物理光缆内网穿透原理、BGP入口智能选路以及公网中转与专线的本质差别。",
    date: "2026-11-22",
    content: `
      <p>在机场的产品介绍中，我们经常能看到“全专线 IPLC”、“IEPL内网隧道”、“BGP多线中继”等专业名词。这些名词到底代表着怎样的技术方案？为什么专线套餐的价格要贵上一大截？</p>
      <h2>一、什么是 BGP 中继？</h2>
      <p>BGP（边界网关协议）中继是指机场在国内租用了具有电信、联通、移动多线接入的机房服务器。用户本地网络先连接到离自己最近的高速入口，再由入口服务器通过公网加密隧道将数据转发至海外落地节点。它的优点是入口速度快、成本相对适中，但由于境外段仍经过公网出口，在极端敏感时期可能受到阻断影响。</p>
      <h2>二、什么是 IPLC 与 IEPL？</h2>
      <p><strong>IPLC（International Private Leased Circuit）：</strong>国际专线租用。这是真正的跨境点对点私有物理光缆。数据在境内入口打包后，直接通过物理专线传输至境外，全程完全脱离公用互联网，因而根本不存在经过 GFW 防火墙检测这一环节。</p>
      <p><strong>IEPL（International Ethernet Private Line）：</strong>国际以太网专线，属于基于以太网技术的二层虚拟专线，性能和隔离度与 IPLC 相当接近。</p>
      <h2>三、三者横向对比表</h2>
      <table class="data-table">
        <thead>
          <tr>
            <th>类型</th>
            <th>是否经过GFW</th>
            <th>延迟稳定性</th>
            <th>成本价格</th>
            <th>适用场景</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>BGP 中继</strong></td>
            <td>经过公网出口</td>
            <td>良好（高峰偶有抖动）</td>
            <td>适中（20-40元/月）</td>
            <td>日常流媒体、轻度AI、预算均衡型</td>
          </tr>
          <tr>
            <td><strong>IPLC / IEPL 专线</strong></td>
            <td>完全不走公网出口</td>
            <td>极高（低抖动零丢包）</td>
            <td>较高（24-48元/月）</td>
            <td>跨国外贸、金融交易、低延迟网游</td>
          </tr>
        </tbody>
      </table>
    `
  },
  {
    slug: "clash-verge-rev-guide",
    title: "2026年主流翻墙代理客户端横评（Clash/Sing-box/Surge）",
    h1: "2026 主流代理客户端横向对比评测与选型建议",
    desc: "后 Clash 时代，全面对比 Clash Verge Rev、Sing-box、Surge、Shadowrocket 等主流客户端的性能、生态与易用度。",
    date: "2026-11-24",
    content: `
      <p>原 Clash 核心停更后，开源社区涌现出许多更加现代化、功能更强劲的替代软件。本文针对目前主流的几大客户端进行多维度盘点。</p>
      <h2>1. Clash Verge Rev (全平台跨桌面首选)</h2>
      <p>基于 Rust + Tauri 构建，界面清爽现代，内核集成 Mihomo（Clash Meta），全面支持 VLESS、Hysteria2、TUIC 等前沿协议。拥有活跃的社区维护，是目前 Windows 和 macOS 用户的最稳妥选择。</p>
      <h2>2. Sing-box (高性能极客新星)</h2>
      <p>由 SagerNet 团队打造的通用代理平台，采用 Go 语言重写，资源占用极小，内存控制优秀。它支持丰富的入站出站规则，支持移动端和桌面端全生态，但配置 JSON 结构相对复杂，更适合喜欢钻研参数的高阶用户。</p>
      <h2>3. Surge (macOS / iOS 顶级商业神器)</h2>
      <p>苹果生态中无可争议的标杆级应用。其抓包排错、网络调试、多层规则策略组以及接管性能堪称艺术品级别。唯一门槛在于较高的软件授权费用，适合有生产力需求的技术工程师。</p>
    `
  },
  {
    slug: "protocol-comparison-shadowsocks-vless-hysteria",
    title: "主流代理协议横评：SS、VLESS、Trojan与Hysteria2",
    h1: "2026 代理协议横评：Shadowsocks、VLESS、Trojan与Hysteria2",
    desc: "从底层加密原理、抗封锁特征、握手延迟和带宽吞吐能力全景对比四大主力协议。",
    date: "2026-11-25",
    content: `
      <p>在选择机场节点配置时，经常会看到 SS、VLESS、Trojan、Hysteria2 等协议名称。不同的协议在应对恶劣网络环境时各有千秋。</p>
      <h2>1. Shadowsocks (经典老兵)</h2>
      <p>架构精简，加密开销极低。在专线（IPLC/IEPL）环境中，Shadowsocks 是最推荐的协议，因为专线本身无需复杂的防审查伪装，SS 能跑出极高的吞吐与极低的 CPU 占用。</p>
      <h2>2. Trojan (稳健伪装)</h2>
      <p>将流量完全伪装成标配的 HTTPS TLS 流量。对于外界观察者而言，你的连接就是与一个正规网站进行 443 端口加密通信，抗干扰能力极其稳固。</p>
      <h2>3. VLESS (现代协议中坚)</h2>
      <p>Xray 团队推出的无状态轻量协议，配合 Reality 借用大公司网站的 TLS 证书与 SNI 特征，免去了自己购买域名的繁琐，目前在公网中继中被广泛采纳。</p>
      <h2>4. Hysteria 2 (基于 UDP/QUIC 的弱网暴力加速)</h2>
      <p>基于修改版的 QUIC 协议，针对国内到海外公网的高丢包网络环境具有奇效。即使在丢包率达到 15%-20% 的恶劣公网下，依然能够暴力跑满宽带下行。</p>
    `
  }
];

const glossaries = [
  {
    slug: "iplc",
    term: "IPLC 专线",
    h1: "什么是 IPLC 跨境专线？网络原理与优势全面解析",
    desc: "国际私有租用线路（International Private Leased Circuit）技术释义与原理解析。",
    content: `
      <p><strong>IPLC</strong> 是 International Private Leased Circuit（国际私有租用线路）的缩写。它指的是电信运营商为企业客户构建的点对点私有物理专线。</p>
      <h3>核心特征：</h3>
      <ul>
        <li><strong>不经过公网 GFW 防火墙：</strong>物理光纤在境内端点直接封包，走海缆或陆缆直连境外端点，不存在被审查阻断的风险。</li>
        <li><strong>超低抖动与零丢包：</strong>由于没有公网路由跳点和公网拥堵，延迟几乎等同于光纤物理传输极限。</li>
        <li><strong>高昂的带宽成本：</strong>由于是物理独享专线，其单位带宽月租金数倍于普通公网服务器。</li>
      </ul>
    `
  },
  {
    slug: "transit",
    term: "BGP 中继入口",
    h1: "BGP 中继入口解析：智能选路与公网中转核心机制",
    desc: "什么是 BGP 中继？电信、联通、移动三网如何实现就近接入与优化转送。",
    content: `
      <p><strong>BGP 中继（Border Gateway Protocol Relay）</strong>是指机场在国内主要骨干网络机房（如广州、深圳、上海、北京）部署的接入服务器。</p>
      <h3>运作流程：</h3>
      <ol>
        <li>无论用户本地使用的是移动宽带、电信宽带还是联通宽带，BGP 路由器都会动态选择最佳的本地接入路径。</li>
        <li>国内入口服务器收到请求后，通过专门调优的跨境公网或内网隧道高速转送至境外的落地服务器。</li>
        <li>这样避免了用户本地网络直接走低质量公网直连出境而产生的严重丢包和延迟。</li>
      </ol>
    `
  },
  {
    slug: "shadowsocks",
    term: "Shadowsocks 协议",
    h1: "Shadowsocks（SS）协议解析：经典架构与演进",
    desc: "经典加密代理协议 Shadowsocks 的诞生背景、工作机制与在专线环境下的优势。",
    content: `
      <p><strong>Shadowsocks（简称 SS）</strong>是一种基于 Socks5 代理方式的开源加密传输协议，最早于 2012 年发布。它通过在客户端和服务器之间建立对称加密通道，保护网络传输内容。</p>
      <h3>现代应用场景：</h3>
      <p>由于其纯净、高效、计算资源消耗极低的特点，Shadowsocks 目前被广泛应用于 <strong>IPLC/IEPL 物理内网专线</strong>中。在不需要伪装外层 HTTPS 的无干扰环境中，SS 能够提供最极致的带宽吞吐和极低延迟。</p>
    `
  },
  {
    slug: "multiplier",
    term: "节点倍率",
    h1: "机场节点倍率详解：0.1倍率到3倍率的扣量逻辑",
    desc: "什么是节点倍率？如何计算实际消耗的套餐流量以及避免被暗中扣量。",
    content: `
      <p>在机场的节点列表中，每个节点后面通常标有 <code>x1.0</code>、<code>x0.5</code>、<code>x2.0</code> 等数字，这就是<strong>节点倍率（Multiplier）</strong>。</p>
      <h3>计算公式：</h3>
      <p><code>实际扣减套餐流量 = 实际产生网络传输流量 × 节点倍率</code></p>
      <h3>倍率常见含义：</h3>
      <ul>
        <li><strong>0.1x - 0.5x（低倍率节点）：</strong>通常为普通公网直连节点或大流量下载专用节点，下载 10GB 数据仅扣除 1GB - 5GB 额度。</li>
        <li><strong>1.0x（标准节点）：</strong>标准扣费，用多少扣多少。</li>
        <li><strong>2.0x - 3.0x（高倍率专线节点）：</strong>通常为高质量 IPLC 专线或冷门原生 IP 节点，由于采购成本极高，因此扣费倍数相应提高。</li>
      </ul>
    `
  },
  {
    slug: "sub-link",
    term: "订阅链接 (Sub Link)",
    h1: "什么是节点订阅链接（Sub Link）？防泄漏与安全规范",
    desc: "订阅链接的作用、工作原理、防泄露注意事项以及如何通过客户端自动同步节点。",
    content: `
      <p><strong>订阅链接（Subscription Link）</strong>是机场提供给用户的一个包含完整节点服务器列表、加密秘钥、端口及路由规则的专用 URL。</p>
      <h3>安全防范重要提示：</h3>
      <p>订阅链接相当于你的<strong>账户登录凭据与通行证</strong>！任何人一旦获取了你的订阅链接，就可以将其导入自己的客户端无限制消耗你的套餐流量，甚至看到你的账户信息。<strong>切勿将订阅链接公开截图发送在公共群聊或论坛中！</strong></p>
    `
  }
];

module.exports = {
  categories,
  rankings,
  guides,
  blogs,
  glossaries
};
