/**
 * 网站核心内容数据 (Single Source of Content Truth)
 * 包含专题推荐、排行榜数据依据、30篇深度客户端教程、100篇博客选型文章与术语词汇表
 */

const guides = require('./guides_data');
const blogs = require('./blogs_data');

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
      { slug: "yinxingren", rank: 1, score: "9.9 分", reason: "隐形人：主打企业级 IEPL 纯专线，晚高峰实测零丢包与超低抖动，标配144GB起步大流量，全节点原生IP解锁，专属优惠码 yxr888。" },
      { slug: "breezenet", rank: 2, score: "9.8 分", reason: "微风网络 Breezenet：¥8/月超低起步价提供 200GB 充沛专线流量，IEPL/IPLC主干线路与VLESS协议，专属优惠码 weifeng90。" },
      { slug: "lingmao", rank: 3, score: "9.8 分", reason: "灵猫：全 IPLC 跨境物理内网专线接入，网络抖动<2ms，外贸出海与跨服竞技联机标杆。" },
      { slug: "wavenet", rank: 4, score: "9.7 分", reason: "浪网 WaveNet：自研客户端底层网络调优，电信/联通/移动多运营商自适应就近高速接入。" },
      { slug: "muguang", rank: 5, score: "9.6 分", reason: "暮光网络：专线节点网络架构，120GB/月充足配额，全天候4K无缝缓冲，晚高峰平稳流畅零丢包。" },
      { slug: "flashleap", rank: 6, score: "9.5 分", reason: "闪跃 FlashLeap：纯专线架构，亚太热门机房路由专门调优，平均延时低至20ms，专属优惠码 shanyue。" },
      { slug: "feimaoyun", rank: 7, score: "9.5 分", reason: "飞猫云：年付折算约¥7/月起即可获得150GB流量，专线与优质中转智能冗余灾备，专属优惠码 flycat888。" },
      { slug: "feiv", rank: 8, score: "9.4 分", reason: "飞V：全网罕见¥4.9起步价与永久不过期不限时套餐，极低试错成本，轻度用户与备用防失联神器。" },
      { slug: "wuyou", rank: 9, score: "9.3 分", reason: "无忧：老牌无忧链接，客户端一键傻瓜导入配置完备，新手零门槛，专属优惠码 wuyou666。" },
      { slug: "firefly", rank: 10, score: "9.2 分", reason: "萤火虫（Firefly）：年付平摊单月仅¥8，轻巧稳定，备用防断联与高校在校生优选，专属优惠码 firefly。" },
      { slug: "kuajiecloud", rank: 11, score: "9.2 分", reason: "跨界：全专线网络架构，多线BGP入口与高速内网隧道，抗封锁性能优异。" },
      { slug: "laddercloud", rank: 12, score: "9.1 分", reason: "梯子云 LadderCloud：优化中转与专线混合调度，深耕跨境加速，多设备连接稳定不掉线。" },
      { slug: "lingdongcloud", rank: 13, score: "9.0 分", reason: "灵动云：多线接入动态均衡，单月20元门槛适中，日常办公社媒省心可靠。" },
      { slug: "quanqiuyun", rank: 14, score: "8.9 分", reason: "全球云：节点网络覆盖全球多大洲核心机房，多地区切换自由，专属优惠码 tt88。" }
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
      { slug: "yinxingren", rank: 1, score: "99.9%可用率", reason: "企业级 IEPL 纯专线，晚高峰实测零丢包，专属优惠码 yxr888。" },
      { slug: "breezenet", rank: 2, score: "99.8%可用率", reason: "IEPL/IPLC高速专线，千兆原生IP，全节点AI/流媒体全解，优惠码 weifeng90。" },
      { slug: "lingmao", rank: 3, score: "99.8%可用率", reason: "全节点IPLC物理专线穿透，网络抖动<2ms，外贸出海与游戏加速标杆。" },
      { slug: "wavenet", rank: 4, score: "99.6%可用率", reason: "自研客户端底层网络调优，多运营商自适应就近接入，稳定性极高。" },
      { slug: "muguang", rank: 5, score: "99.5%可用率", reason: "专线节点网络架构，VLESS轻量低开销协议，大流量全天候平稳无卡顿。" },
      { slug: "flashleap", rank: 6, score: "99.5%可用率", reason: "纯专线架构，亚太热门机房路由针对性调优，专属折扣码 shanyue。" },
      { slug: "kuajiecloud", rank: 7, score: "99.2%可用率", reason: "全专线架构保障，抵抗特殊敏感时期网络波动能力强。" },
      { slug: "laddercloud", rank: 8, score: "98.9%可用率", reason: "中转与专线双重链路保障，很少发生长时间断连。" }
    ]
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
