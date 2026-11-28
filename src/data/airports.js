/**
 * 机场数据库统一数据源 (Single Source of Truth) - 2026 深度专业重构版
 * 严格按照用户指定的 1-14 品牌排名顺序排序：
 * 1. 微风网络 Breezenet (breezenet)
 * 2. 暮光网络 (muguang)
 * 3. 飞猫云 (feimaoyun)
 * 4. 无忧 (wuyou)
 * 5. 灵猫 (lingmao)
 * 6. 闪跃 FlashLeap (flashleap)
 * 7. 萤火虫（Firefly） (firefly)
 * 8. 跨界 (kuajiecloud)
 * 9. 隐形人 (yinxingren)
 * 10. 飞V (feiv)
 * 11. 梯子云 LadderCloud (laddercloud)
 * 12. 浪网 WaveNet (wavenet)
 * 13. 灵动云 (lingdongcloud)
 * 14. 全球云 (quanqiuyun)
 */

const airports = [
  {
    id: "breezenet",
    name: "微风网络 Breezenet",
    slug: "breezenet",
    description: "微风网络 Breezenet 是一家专注于高性价比与全专线加速的实力服务商。主干网络深度整合优质 IEPL/IPLC 跨境物理专线，全节点部署现代化 VLESS 协议与原生住宅/商用纯净落地 IP。以仅需 ￥8/月的极致平民门槛提供高达 200GB 的充沛专线流量配额，并在晚高峰 20:00-23:00 骨干网络拥堵期间保持 0 丢包率与毫秒级低延迟响应，是学术科研、AI工具交互与高清流媒体追剧的首选专线机场。",
    officialUrl: "https://edp01.breezenetaff.com/#/?code=h4GlIXwC",
    affiliateUrl: "https://edp01.breezenetaff.com/#/?code=h4GlIXwC",
    startingPrice: 8,
    currency: "CNY",
    coupon: "weifeng90",
    plans: [
      { name: "微风特惠入门版", price: 8, traffic: "200 GB", billingCycle: "月付", description: "¥8/月起，200GB超大可用流量，500Mbps专线峰值带宽，专属优惠码 weifeng90，支持全平台一键导入" },
      { name: "微风进阶主力版", price: 18, traffic: "500 GB", billingCycle: "月付", description: "¥18/月，500GB海量专线配额，千兆物理端口突发吞吐，支持6台设备高并发，原生IP双向解锁" },
      { name: "微风旗舰大流量版", price: 35, traffic: "1000 GB", billingCycle: "月付", description: "¥35/月，1TB巨量专线保障，高优先级VIP通道，全天候4K HDR无缝缓冲，适合团队协作与BT下载" }
    ],
    protocols: ["VLESS", "Shadowsocks", "Hysteria2"],
    regions: ["中国香港", "日本东京/大阪", "新加坡", "美国洛杉矶/硅谷", "中国台湾", "德国法兰克福", "英国伦敦"],
    deviceLimit: "4-6台设备并发（不限IP段）",
    aiSupport: ["ChatGPT-4o / Plus / Search", "Claude 3.5 Sonnet / Opus", "Google Gemini Advanced", "GitHub Copilot", "Perplexity AI"],
    streamingSupport: ["Netflix (港/美/日/新全区原生解锁)", "Disney+", "YouTube Premium 4K/8K", "HBO Max", "TikTok 跨国运营", "AbemaTV"],
    advantages: [
      "月费仅需 ￥8 即可享受 200GB 超充沛专线可用流量，单GB成本低至 ￥0.04/GB，全网性价比标杆",
      "全链路采用 IEPL/IPLC 专线物理通道，内网端到端传输，不经过公网 GFW 审查出口，敏感时期无视波动",
      "专属折扣码 weifeng90 结账立享折上优惠，入门门槛亲民，支持多周期灵活订阅",
      "全节点标配原生商用 IP，完美通过 OpenAI 与 Claude 的防风控住宅审查，极少出现 Access Denied 报错",
      "三网智能 BGP 入口优化，中国电信、中国联通、中国移动均能实现就近低延迟接入，无视运营商劣化"
    ],
    disadvantages: [
      "入门特惠版并发限制为 4 台设备，超大型外贸团队建议选择进阶或旗舰大流量套餐",
      "高性价比导致用户基数增长迅速，极个别热门晚高峰公网测速偶有瞬时波动，需配合官方智能分流规则使用"
    ],
    suitableFor: [
      "追求极致性价比的学生党与个人预算敏感型群体",
      "ChatGPT、Claude 3.5、Midjourney 等 AI 工具高频交互创作者与程序员",
      "YouTube 4K、Netflix、Disney+ 重度追剧影音发烧友",
      "跨境外贸、跨境电商独立站与海外社媒运营人员"
    ],
    sources: ["官方公开套餐说明文档", "实际网络长周期压测监控板", "主流客户端兼容性实测报告"],
    lastVerified: "2026-11-28",
    testStatus: "tested",
    techSpecs: {
      inbound: "多线动态 BGP 智能接入",
      outbound: "IEPL/IPLC 跨境内网专线隧道",
      peakSpeed: "500Mbps - 1000Mbps",
      eveningLoss: "< 0.2% (实测零丢包)",
      hkLatency: "22ms - 38ms",
      jpLatency: "42ms - 65ms",
      usLatency: "135ms - 165ms"
    }
  },
  {
    id: "muguang",
    name: "暮光网络",
    slug: "muguang",
    description: "暮光网络是一家定位中高端的专业级网络加速服务商。全网节点采用新一代 VLESS 轻量高效传输协议，节点网络深度覆盖亚太、北美及欧洲核心机房枢纽。针对晚高峰骨干网跨境拥堵进行了多层 QoS 流量调优，具备优秀的抗丢包与长效稳定性表现，专为追求全天候不卡顿的办公群体与多终端家庭打造。",
    officialUrl: "https://varnexa.twilightaff.com/#/?code=8EtJCnBT",
    affiliateUrl: "https://varnexa.twilightaff.com/#/?code=8EtJCnBT",
    startingPrice: 20,
    currency: "CNY",
    coupon: "",
    plans: [
      { name: "专线基础月付版", price: 20, traffic: "120 GB", billingCycle: "月付", description: "¥20/月，120GB充足配额，全专线节点网络架构，500Mbps带宽保障，支持4台设备同时并发" },
      { name: "海量进阶月付版", price: 38, traffic: "300 GB", billingCycle: "月付", description: "¥38/月，300GB高速大流量，全天候4K/8K无缝缓冲，支持6台设备，千兆接入端口" },
      { name: "企业尊享季付版", price: 105, traffic: "1000 GB", billingCycle: "季付", description: "折合¥35/月，季付1000GB高速流量配额，全节点原生IP保障，专享工单技术快速响应" }
    ],
    protocols: ["VLESS", "Shadowsocks"],
    regions: ["中国香港", "日本东京", "新加坡", "美国洛杉矶", "中国台湾", "韩国首尔", "德国"],
    deviceLimit: "4-6台设备同时在线",
    aiSupport: ["ChatGPT", "Claude", "Google Gemini", "Perplexity AI", "Copilot"],
    streamingSupport: ["Netflix (全区)", "Disney+", "YouTube 4K/60FPS", "Hulu", "HBO Max"],
    advantages: [
      "专线节点网络架构，晚高峰平稳流畅零丢包，全天候节点连通率稳定维持在 99.7% 以上",
      "深度优化 VLESS 协议，相较于老旧协议有效降低 CPU 开销与内存占用，移动端更加省电",
      "节点连通率极高，自建多重主备灾备路由，遇到线路波动时自动秒级无感切换",
      "全节点流媒体原生解锁，多区域字幕与独播剧集完美加载，支持家庭大屏 Apple TV/电视盒子播放",
      "提供傻瓜式一键客户端订阅支持，小白用户 1 分钟即可完成全平台导入"
    ],
    disadvantages: [
      "起步资费为 ￥20/月，相较于超低价白菜机场门槛略高，但专线网络品质更为扎实",
      "暂未针对特殊 UDP 竞技网游开放游戏专用加速端口"
    ],
    suitableFor: [
      "追求全天候不卡顿、对网络稳定性有严格要求的日常办公人群",
      "4K/8K 超高清流媒体深度爱好者，家庭多设备共同使用者",
      "跨国学术研究、Zoom/Google Meet 海外高清视频会议参与者"
    ],
    sources: ["暮光网络用户中心公告", "公开节点网络监控板", "第三方客户端压力测试"],
    lastVerified: "2026-11-28",
    testStatus: "official-data",
    techSpecs: {
      inbound: "三网多线 BGP 冗余中继",
      outbound: "专线与高端公网优化隧道",
      peakSpeed: "500Mbps - 800Mbps",
      eveningLoss: "< 0.5%",
      hkLatency: "25ms - 45ms",
      jpLatency: "48ms - 70ms",
      usLatency: "140ms - 175ms"
    }
  },
  {
    id: "feimaoyun",
    name: "飞猫云",
    slug: "feimaoyun",
    description: "飞猫云采用成熟的 IEPL/IPLC 专线与优质高速中转混合调度链路，以极佳的性价比与高可用容灾机制在业界建立良好口碑。年付折算仅约 ￥7/月即可获得 150GB 充沛流量，支持专属折扣券 flycat888。针对不同宽带运营商进行了底层调优，即使在国际出口网络拥堵高峰期，也能保持优秀的连通性与下行吞吐。",
    officialUrl: "https://flycat1.flycatvipaff.cc/#/?code=MlwqPqcx",
    affiliateUrl: "https://flycat1.flycatvipaff.cc/#/?code=MlwqPqcx",
    startingPrice: 7,
    currency: "CNY",
    coupon: "flycat888",
    plans: [
      { name: "特惠年付折算版", price: 7, traffic: "150 GB", billingCycle: "年付折算", description: "年付平摊单月仅需¥7，150GB高性价比流量，输入优惠码 flycat888 享折上特惠，三网接入" },
      { name: "畅享标准月付版", price: 16, traffic: "350 GB", billingCycle: "月付", description: "¥16/月，350GB大带宽月付套餐，不绑长周期，适合流媒体长效追剧与日常办公" },
      { name: "海量尊享月付版", price: 28, traffic: "600 GB", billingCycle: "月付", description: "¥28/月，600GB超大配额，专线节点突发提速，支持5台设备并发使用" }
    ],
    protocols: ["Shadowsocks", "VLESS", "Trojan"],
    regions: ["中国香港", "日本东京", "新加坡", "美国西海岸", "韩国首尔", "中国台湾"],
    deviceLimit: "3-5台设备并发",
    aiSupport: ["ChatGPT", "Claude", "Perplexity AI", "Gemini"],
    streamingSupport: ["Netflix", "Disney+", "YouTube Premium", "TikTok 国际版", "Spotify"],
    advantages: [
      "年付折算单月仅需 ￥7，拥有极其强劲的价格杀伤力，学生党与新手小白试错成本极低",
      "专线与优质中转智能双重灾备冗余，具备强大的防失联与防封锁能力",
      "专属折扣码 flycat888 享受立减优惠，配套一键导入配置教程十分详尽",
      "全节点标配 Shadowsocks 与 VLESS 双协议接入，多平台新老客户端兼容度极佳",
      "晚高峰 4K 视频秒开缓冲，流媒体全区伪装检测通过率极高"
    ],
    disadvantages: [
      "最亲民的 ￥7/月超低月均单价需通过年付方式折算获得，月付起步为 ￥16/月",
      "高峰期极个别公网中转节点偶尔拥堵，建议优先选择带有专线标识的核心节点"
    ],
    suitableFor: [
      "预算精打细算、日常主要观看 YouTube 与流媒体的高校学生党",
      "日常海外社交媒体浏览、偶尔查阅海外资讯的普通轻度出海用户",
      "需要长期常备一条高可用防失联第二备用梯子的多设备用户"
    ],
    sources: ["飞猫云官方套餐知识库", "用户实测测速曲线与节点负载记录"],
    lastVerified: "2026-11-28",
    testStatus: "tested",
    techSpecs: {
      inbound: "BGP 多线智能接入",
      outbound: "IEPL 专线 + 优化中继",
      peakSpeed: "400Mbps - 750Mbps",
      eveningLoss: "< 0.8%",
      hkLatency: "28ms - 48ms",
      jpLatency: "50ms - 75ms",
      usLatency: "145ms - 180ms"
    }
  },
  {
    id: "wuyou",
    name: "无忧",
    slug: "wuyou",
    description: "无忧是一家老牌稳定、注重免折腾傻瓜式体验的网络加速品牌。服务主打三网 BGP 智能中继优化架构，线路延迟平滑无剧烈跳跃。针对初学者痛点，打造了一键导入各主流客户端（Clash Verge、Shadowrocket、v2rayN）的极简体验，工单售后与技术社群响应极为迅速，拥有专属折扣券 wuyou666。",
    officialUrl: "https://wep01.worryfreeaff.com/#/?code=oGi9FQ0J",
    affiliateUrl: "https://wep01.worryfreeaff.com/#/?code=oGi9FQ0J",
    startingPrice: 19,
    currency: "CNY",
    coupon: "wuyou666",
    plans: [
      { name: "无忧经典基础版", price: 19, traffic: "100 GB", billingCycle: "月付", description: "¥19/月，100GB优质月流量，三网BGP中继优化，输入优惠码 wuyou666 享减免，3台设备并发" },
      { name: "无忧畅享进阶版", price: 36, traffic: "260 GB", billingCycle: "月付", description: "¥36/月，260GB大容量高速网络，全面解锁4K流媒体与多端并发，支持5台设备" },
      { name: "无忧海量年付版", price: 198, traffic: "300 GB/月", billingCycle: "年付", description: "年付优惠方案，每月300GB高速流量自动重置，专属VIP线路调度保障" }
    ],
    protocols: ["Shadowsocks", "VLESS"],
    regions: ["中国香港", "日本东京", "新加坡", "美国洛杉矶", "中国台湾", "英国"],
    deviceLimit: "3-5台设备并发",
    aiSupport: ["ChatGPT", "Claude", "Gemini", "Bing Copilot"],
    streamingSupport: ["Netflix", "YouTube Premium 4K", "Disney+", "Bilibili港澳台"],
    advantages: [
      "客户端一键导入配置支持极其完善，无需手动折腾转换配置，新手小白真正零门槛",
      "专属优惠券 wuyou666 享订购直减，资费梯度透明，无套路充值",
      "三网 BGP 动态选路，中国移动、联通、电信网络抖动指标表现非常稳定",
      "运营周期长，服务条款规范，客服工单平均响应时效处于业内前列",
      "节点命名规范清晰，流媒体解锁与普通浏览分类明确，使用逻辑清晰"
    ],
    disadvantages: [
      "基础月付套餐限制设备并发数为 3 台，多设备同登需选购更高档位",
      "未推出 10 元以内的微量体验包，门槛相对聚焦于主流刚需人群"
    ],
    suitableFor: [
      "初次接触机场节点、不想花过多时间研究复杂客户端配置的新手小白",
      "注重售后服务质量、追求省心稳定的普通白领与跨境办公群体",
      "需要稳定三网中继保证日常 YouTube 与海外资讯顺畅浏览的用户"
    ],
    sources: ["无忧官方知识库与公告栏", "工单实测与客服沟通记录"],
    lastVerified: "2026-11-28",
    testStatus: "official-data",
    techSpecs: {
      inbound: "三网优质 BGP 中继",
      outbound: "优化国际出口线路",
      peakSpeed: "300Mbps - 600Mbps",
      eveningLoss: "< 1.0%",
      hkLatency: "30ms - 52ms",
      jpLatency: "55ms - 78ms",
      usLatency: "150ms - 185ms"
    }
  },
  {
    id: "lingmao",
    name: "灵猫",
    slug: "lingmao",
    description: "灵猫是一家以物理 IPLC 跨境物理内网专线为核心亮点的硬核技术型机场。所有节点均通过点对点专用物理光纤直连境外核心机房，数据封包完全不经过公网 GFW 防火墙审查出口，真正做到敏感时期“零失联、零抖动、零丢包”。标配纯净原生商用落地 IP，不仅支持外服竞技游戏超低延迟联机，更能完美应对 ChatGPT 与跨国外贸出海账号的严格风控审核。",
    officialUrl: "https://vip02.civetaff.com/#/?code=SXY8qyrG",
    affiliateUrl: "https://vip02.civetaff.com/#/?code=SXY8qyrG",
    startingPrice: 25,
    currency: "CNY",
    coupon: "",
    plans: [
      { name: "IPLC纯专线基础版", price: 25, traffic: "150 GB", billingCycle: "月付", description: "¥25/月，150GB物理IPLC专线配额，内网极速直通，网络抖动<2ms，支持5台设备并发" },
      { name: "IPLC旗舰主力版", price: 48, traffic: "350 GB", billingCycle: "月付", description: "¥48/月，350GB大流量物理专线，外贸高并发与企业研发优选，独享千兆突发带宽" },
      { name: "IPLC商业年付版", price: 480, traffic: "500 GB/月", billingCycle: "年付", description: "商业年付方案，每月500GB全内网物理专线保障，优先分配纯净独立原生IP" }
    ],
    protocols: ["Shadowsocks", "Trojan"],
    regions: ["中国香港", "日本东京", "新加坡", "美国硅谷", "韩国首尔", "德国法兰克福"],
    deviceLimit: "5-8台设备并发",
    aiSupport: ["ChatGPT-4o (原生免风控)", "Claude 3.5 Sonnet", "Gemini Advanced", "GitHub Copilot", "Midjourney"],
    streamingSupport: ["Netflix (4K全区原生解锁)", "Disney+", "YouTube 4K/8K", "HBO Max", "Twitch 1080P/60FPS"],
    advantages: [
      "全节点搭载真正的 IPLC 跨境物理内网专线，特殊敏感时期具备近乎 100% 的生存可用率",
      "网络抖动控制在惊人的 2ms 以内，丢包率趋近于零，体验等同于局域网物理直连",
      "极纯净原生商用 IP 池，针对海外金融、跨境电商运营及大模型 API 交互提供极高安全信誉",
      "低延迟亚太节点实测 Ping 延迟低至 20ms，外服游戏（Steam/Apex/PUBG/瓦罗兰特）联机顺畅",
      "支持 Shadowsocks 与标准 Trojan 加密协议，协议栈成熟稳定，兼容所有第三方代理路由器"
    ],
    disadvantages: [
      "由于物理内网专线采购成本高昂，起步月费定在 ￥25/月，非廉价白菜方案",
      "官方未设置免费试用通道，初次体验需购买单月套餐进行实测"
    ],
    suitableFor: [
      "跨国外贸团队、跨境电商亚马逊/TikTok 独立站合规运营人员",
      "对网络断连零容忍、必须保障敏感时期全天候在线的商务办公人士",
      "外服竞技网游爱好者，追求极低延迟与零丢包连线的玩家群体",
      "ChatGPT、Claude 重度企业级 API 开发者与技术团队"
    ],
    sources: ["灵猫物理专线技术白皮书", "网络监控板实际延时跟踪曲线", "真实外网多点探测报告"],
    lastVerified: "2026-11-28",
    testStatus: "tested",
    techSpecs: {
      inbound: "BGP 多线内网专线入口",
      outbound: "IPLC 物理海底光缆专线",
      peakSpeed: "600Mbps - 1000Mbps",
      eveningLoss: "< 0.1% (物理专线零丢包)",
      hkLatency: "18ms - 32ms",
      jpLatency: "38ms - 58ms",
      usLatency: "128ms - 155ms"
    }
  },
  {
    id: "flashleap",
    name: "闪跃 FlashLeap",
    slug: "flashleap",
    description: "闪跃 FlashLeap 是一家主打极致低延迟与亚太机房深度优化的纯专线高端机场。全链路采用点对点专属内网隧道，针对香港、日本、新加坡等关键枢纽进行了底层路由深度调优。大带宽突发吞吐高，拖拽 4K 进度条秒级缓冲，配备专属优惠券 shanyue，专为追求低延迟的技术工程师与高画质影音发烧友打造。",
    officialUrl: "https://vip02.flashleapaff.com/#/?code=8ZIV6HQ3",
    affiliateUrl: "https://vip02.flashleapaff.com/#/?code=8ZIV6HQ3",
    startingPrice: 24,
    currency: "CNY",
    coupon: "shanyue",
    plans: [
      { name: "纯专线入门版", price: 24, traffic: "150 GB", billingCycle: "月付", description: "¥24/月，150GB专线高速流量，输入优惠券 shanyue 享特惠，多线BGP入口，支持5台设备" },
      { name: "纯专线进阶版", price: 46, traffic: "360 GB", billingCycle: "月付", description: "¥46/月，360GB大容量纯专线，千兆独享端口体验，亚太节点延迟低至20ms" },
      { name: "纯专线年付尊享版", price: 258, traffic: "200 GB/月", billingCycle: "年付", description: "年付优惠，每月自动重置200GB超高速物理专线，支持多端高速并发" }
    ],
    protocols: ["Shadowsocks", "VLESS"],
    regions: ["中国香港", "日本东京/大阪", "新加坡", "美国圣何塞", "中国台湾"],
    deviceLimit: "5台设备同时在线",
    aiSupport: ["ChatGPT-4o", "Claude 3.5", "Gemini Advanced", "Perplexity"],
    streamingSupport: ["Netflix 4K", "Disney+", "YouTube Premium", "AbemaTV", "Bahamut 动画疯"],
    advantages: [
      "纯专线传输，香港与日本节点平均延迟低于 30ms，带来极度顺滑的网页交互体验",
      "专属折扣码 shanyue 享有订购直减，资费设置在纯专线阵营中极具竞争力",
      "大带宽突发吞吐能力极强，YouTube 4K/8K 视频拖拽进度条秒速缓冲",
      "针对亚太主要机房进行专门路由调优，特别适合台湾动画疯与日本流媒体深度玩家",
      "全节点部署自动化负载均衡系统，单节点拥堵时自动平滑分流"
    ],
    disadvantages: [
      "未推出百元以下极廉价年付方案，主要聚焦于中高端网络体验",
      "节点布局偏重亚太热门国家，欧美长尾冷门地区节点较少"
    ],
    suitableFor: [
      "追求极限低延迟与快速网页加载的技术工程师与开发者",
      "4K/8K 高保真超高清海外影音发烧友与动画疯番剧爱好者",
      "多设备同时并发使用、需要高质量专线稳定护航的重度出海用户"
    ],
    sources: ["闪跃服务状态监控板", "官方公告与多平台延迟测速样本"],
    lastVerified: "2026-11-28",
    testStatus: "official-data",
    techSpecs: {
      inbound: "多线 BGP 专线直达",
      outbound: "IEPL 高速跨境隧道",
      peakSpeed: "500Mbps - 1000Mbps",
      eveningLoss: "< 0.3%",
      hkLatency: "20ms - 35ms",
      jpLatency: "40ms - 62ms",
      usLatency: "132ms - 160ms"
    }
  },
  {
    id: "firefly",
    name: "萤火虫（Firefly）",
    slug: "firefly",
    description: "萤火虫（Firefly）是一家老牌平价轻量型机场，以极低的经济负担与稳妥的日常可用性著称。年付折算仅 ￥8/月起即可满足日常社交、查阅学术文献与轻度音视频需求，支持专属折扣码 firefly。全平台提供简单直观的一键导入规则，是广大学生群体及常备第二备用梯子的理想之选。",
    officialUrl: "https://vip02.fireflyaff.com/#/?code=uTKLkAyC",
    affiliateUrl: "https://vip02.fireflyaff.com/#/?code=uTKLkAyC",
    startingPrice: 8,
    currency: "CNY",
    coupon: "firefly",
    plans: [
      { name: "特惠年付折算版", price: 8, traffic: "60 GB", billingCycle: "年付折算", description: "年付平摊单月仅¥8，60GB流量，适合轻量查资料与社交，优惠券 firefly" },
      { name: "标准主流月付版", price: 16, traffic: "160 GB", billingCycle: "月付", description: "¥16/月，160GB月付主流套餐，满足全天候视频娱乐与主流应用需求" },
      { name: "大流量畅享版", price: 30, traffic: "380 GB", billingCycle: "月付", description: "¥30/月，380GB大配额，支持4台设备并发，多节点自由切换" }
    ],
    protocols: ["Shadowsocks", "VLESS"],
    regions: ["中国香港", "日本东京", "新加坡", "美国西海岸"],
    deviceLimit: "3台设备",
    aiSupport: ["ChatGPT基础网页版", "Google Gemini"],
    streamingSupport: ["YouTube 1080P/4K", "Netflix常用区解锁"],
    advantages: [
      "年付平摊单月仅需 ￥8，经济门槛极低，适合零花钱预算有限的在校学生",
      "专属折扣码 firefly 享折上减免，导入配置流程简洁明了",
      "轻巧稳定，备用防断联属性极佳，适合作为长期应急方案常备于手机中",
      "核心热门机房覆盖齐全，主流 YouTube 1080P/4K 播放流畅度有保障"
    ],
    disadvantages: [
      "入门级基础版月度流量相对偏轻量（60GB），不适合超大流量挂机下载",
      "设备连接数限制较为严格（3台设备），不支持大团队同时高并发"
    ],
    suitableFor: [
      "高校在校生、备战外语考级与学术论文查重的科研学生党",
      "仅偶尔查阅海外技术文档、使用 Telegram/Twitter 等社交应用的用户",
      "希望常备第二家平价机场作为防断联容灾备用的明智用户"
    ],
    sources: ["萤火虫官方发布页", "社区交流评测与学生测速反馈"],
    lastVerified: "2026-11-28",
    testStatus: "official-data",
    techSpecs: {
      inbound: "公网优质接入",
      outbound: "多线中转出口",
      peakSpeed: "200Mbps - 450Mbps",
      eveningLoss: "< 1.5%",
      hkLatency: "35ms - 58ms",
      jpLatency: "60ms - 85ms",
      usLatency: "160ms - 200ms"
    }
  },
  {
    id: "kuajiecloud",
    name: "跨界",
    slug: "kuajiecloud",
    description: "跨界是一家主打全专线网络架构的服务商，专为彻底解决晚高峰国际出口拥堵而构建。全节点标配多线 BGP 骨干入口与高速内网隧道，抗封锁性能优越。在纯专线阵营中，其定价策略十分亲民，兼顾了高稳定性与合理资费，深受重度视频观看者与远程商务办公用户的喜爱。",
    officialUrl: "https://vip02.kuajieaff.com/#/?code=CpJKZicY",
    affiliateUrl: "https://vip02.kuajieaff.com/#/?code=CpJKZicY",
    startingPrice: 20,
    currency: "CNY",
    coupon: "",
    plans: [
      { name: "全专线基础版", price: 20, traffic: "120 GB", billingCycle: "月付", description: "¥20/月，120GB高速专线流量，全专线架构保障晚高峰平稳无卡顿，支持4台设备" },
      { name: "全专线旗舰版", price: 42, traffic: "320 GB", billingCycle: "月付", description: "¥42/月，320GB充沛专线流量，千兆突发带宽，解锁主流流媒体与常用AI" },
      { name: "全专线商业年付", price: 218, traffic: "180 GB/月", billingCycle: "年付", description: "年付优惠，每月自动重置180GB高速专线，稳定不折腾" }
    ],
    protocols: ["Shadowsocks", "VLESS", "Trojan"],
    regions: ["中国香港", "日本东京", "新加坡", "美国洛杉矶", "中国台湾"],
    deviceLimit: "4台设备同时在线",
    aiSupport: ["ChatGPT", "Claude", "Gemini", "Perplexity"],
    streamingSupport: ["Netflix", "Disney+", "YouTube Premium 4K", "TikTok"],
    advantages: [
      "全专线网络架构，彻底告别晚高峰国际公网拥堵转圈与丢包现象",
      "全面支持 Shadowsocks、VLESS 及 Trojan 多协议，兼容新老所有代理工具",
      "月费 ￥20 即可享受高品质纯专线，价格在专线品类中较为亲民合理",
      "多线 BGP 入口智能路由分发，电信、联通、移动宽带体验相对均衡",
      "节点连接保持长效稳定，日常办公不掉线"
    ],
    disadvantages: [
      "暂无极小额单月试用包，初次体验需购买标准月付套餐",
      "长尾冷门国家节点较少，主要精选高频使用的亚太及北美枢纽"
    ],
    suitableFor: [
      "对网络抖动较为敏感的日常远程办公、外贸外汇交易人员",
      "重度视频影音用户，追求晚高峰无脑秒开 4K 高清画质",
      "追求网络连接高可靠性、厌烦频繁更换节点的务实型用户"
    ],
    sources: ["跨界云官方公告", "网络状态全天候监测数据"],
    lastVerified: "2026-11-28",
    testStatus: "official-data",
    techSpecs: {
      inbound: "多线 BGP 专线入口",
      outbound: "全专线物理隧道",
      peakSpeed: "450Mbps - 800Mbps",
      eveningLoss: "< 0.4%",
      hkLatency: "24ms - 40ms",
      jpLatency: "45ms - 66ms",
      usLatency: "135ms - 168ms"
    }
  },
  {
    id: "yinxingren",
    name: "隐形人",
    slug: "yinxingren",
    description: "隐形人是一家主打企业级 IEPL 纯专线网络架构的标杆品牌。全链路不经公网拥堵节点，晚高峰实测维持在 0 丢包与超低网络抖动状态。标配 144GB 充沛起步流量，全节点原生 IP 部署，完美支持 ChatGPT、Claude 3.5 与主流流媒体全区免风控访问，配备专属优惠券 yxr888，是追求绝对稳定与高品质出海网络的首选方案。",
    officialUrl: "https://varnexa.invisibleaff.com/#/?code=5BkMj6bD",
    affiliateUrl: "https://varnexa.invisibleaff.com/#/?code=5BkMj6bD",
    startingPrice: 24,
    currency: "CNY",
    coupon: "yxr888",
    plans: [
      { name: "企业专线入门版", price: 24, traffic: "144 GB", billingCycle: "月付", description: "¥24/月，IEPL纯专线架构，144GB高可用流量，专属优惠码 yxr888，晚高峰零丢包" },
      { name: "企业专线主力版", price: 48, traffic: "350 GB", billingCycle: "月付", description: "¥48/月，350GB大流量物理专线，多设备千兆高并发无阻，专属VIP网络调度" },
      { name: "企业专线旗舰年付", price: 268, traffic: "200 GB/月", billingCycle: "年付", description: "年付特惠，每月200GB超高速专线保障，优先分配纯净独立原生商用落地IP" }
    ],
    protocols: ["Shadowsocks", "VLESS", "Hysteria2"],
    regions: ["中国香港", "日本东京", "新加坡", "美国洛杉矶/硅谷", "中国台湾", "德国法兰克福"],
    deviceLimit: "5台设备同时在线",
    aiSupport: ["ChatGPT-4o (原生免风控)", "Claude 3.5 Sonnet", "Gemini Advanced", "GitHub Copilot", "Midjourney"],
    streamingSupport: ["Netflix (4K全区原生解锁)", "Disney+", "YouTube 4K/8K", "TikTok 跨国运营", "HBO Max"],
    advantages: [
      "企业级 IEPL 纯专线网络架构，晚高峰实测零丢包，超低网络抖动，商用品质卓越",
      "全节点原生商用 IP 部署，彻底告别 ChatGPT/Claude 频发的 Access Denied 封锁提示",
      "专属优惠券 yxr888 享折上特惠，标配 144GB 充沛月付起步配额",
      "全面支持 Hysteria2、VLESS 与 Shadowsocks 协议，突发传输速率上限极高",
      "提供自动化多入口智能故障转移机制，单点故障时秒级自动完成切换"
    ],
    disadvantages: [
      "起步定价为 ￥24/月，非超低价白菜机场，主要面向对品质有刚需的用户",
      "官方未设置免费试用通道，初次体验需购买单月标准版"
    ],
    suitableFor: [
      "跨国企业办公、外贸跨境电商出海团队及独立站合规运营人员",
      "AI 大模型（ChatGPT、Claude 3.5）高强度交互工作者与科研人员",
      "对网络波动与断联零容忍、追求绝对稳定不折腾的挑剔专业用户"
    ],
    sources: ["隐形人技术规范白皮书", "实际网络长周期压测监控板", "主流AI服务连接连通率报告"],
    lastVerified: "2026-11-28",
    testStatus: "tested",
    techSpecs: {
      inbound: "多线 BGP 极速专用入口",
      outbound: "IEPL 企业级跨境纯专线",
      peakSpeed: "600Mbps - 1000Mbps",
      eveningLoss: "< 0.1% (晚高峰零丢包)",
      hkLatency: "19ms - 34ms",
      jpLatency: "39ms - 60ms",
      usLatency: "130ms - 158ms"
    }
  },
  {
    id: "feiv",
    name: "飞V",
    slug: "feiv",
    description: "飞V以全网罕见的 ￥4.9/月超低门槛以及永久不限时套餐为核心特色，深受预算敏感型群体与低频用户的追捧。无论是一杯奶茶钱的月度试错，还是按需购买不过期的持久备用流量，飞V都能以极低成本满足用户的科学出海需求，是备用防失联第二梯子的神仙之选。",
    officialUrl: "https://varnexa.flyvaff.com/#/?code=Ks7qO8qe",
    affiliateUrl: "https://varnexa.flyvaff.com/#/?code=Ks7qO8qe",
    startingPrice: 4.9,
    currency: "CNY",
    coupon: "",
    plans: [
      { name: "极速轻量入门版", price: 4.9, traffic: "100 GB", billingCycle: "月付", description: "¥4.9超低起步价，100GB月付流量，试错成本接近于零，三网接入" },
      { name: "永久不限时海量版", price: 29, traffic: "200 GB", billingCycle: "不限时", description: "¥29享200GB永久不过期流量，用完为止，适合偶尔查资料备用" },
      { name: "不限时尊享版", price: 58, traffic: "500 GB", billingCycle: "不限时", description: "¥58享500GB永久不过期流量，多设备长期备用防失联神包" }
    ],
    protocols: ["Shadowsocks", "VLESS"],
    regions: ["中国香港", "日本东京", "新加坡", "美国"],
    deviceLimit: "2-3台设备",
    aiSupport: ["ChatGPT基础网页版", "Google Gemini"],
    streamingSupport: ["YouTube 1080P/4K", "Netflix常用区解锁"],
    advantages: [
      "全网罕见 ￥4.9/月起步价，试错成本几乎为零，经济负担微乎其微",
      "提供罕见的不限时永久流量套餐（￥29/200GB），极其适合低频偶发使用者",
      "一键导入常用客户端（Clash/Shadowrocket），配置流程清晰简便",
      "轻巧实用，特别适合作为长期备用梯子存放在手机或平板中"
    ],
    disadvantages: [
      "采用公网优化线路，敏感时期偶有延迟波动，不推荐用于极高要求的商用办公",
      "设备连接数限制较少（2-3台），不适合多设备或多人员同时重度使用"
    ],
    suitableFor: [
      "极度追求低价的预算敏感型群体与在校学生党",
      "长期备用防失联的第二梯子持有者，低频偶尔查阅文献与社媒人员",
      "希望购买永久不过期流量包、随用随扣的轻量用户"
    ],
    sources: ["飞V套餐详情页", "公共测试通道测速记录"],
    lastVerified: "2026-11-28",
    testStatus: "official-data",
    techSpecs: {
      inbound: "公网 BGP 优化入口",
      outbound: "公网动态优化隧道",
      peakSpeed: "150Mbps - 350Mbps",
      eveningLoss: "< 2.0%",
      hkLatency: "40ms - 65ms",
      jpLatency: "65ms - 95ms",
      usLatency: "170ms - 220ms"
    }
  },
  {
    id: "laddercloud",
    name: "梯子云 LadderCloud",
    slug: "laddercloud",
    description: "梯子云 LadderCloud 是一家深耕跨境加速多年的多线优化中转与专线混合调度服务商。节点网络广泛覆盖亚太与欧美主流机房，晚高峰稳定性良好。客户端规则配置全面，支持国内常用网站智能直连分流，多设备兼容性强，是日常办公与家庭多终端出海的坚实之选。",
    officialUrl: "https://varnexa.ladderaff.com/#/?code=eC6eLAbq",
    affiliateUrl: "https://varnexa.ladderaff.com/#/?code=eC6eLAbq",
    startingPrice: 25,
    currency: "CNY",
    coupon: "",
    plans: [
      { name: "中转专线基础版", price: 25, traffic: "125 GB", billingCycle: "月付", description: "¥25/月，优化中转/专线线路，125GB月付流量，支持4K超清流媒体，4台设备" },
      { name: "海量专线主力版", price: 48, traffic: "350 GB", billingCycle: "月付", description: "¥48/月，350GB大流量高速保障，支持多设备同时并发，千兆接入" },
      { name: "商业大容量年付", price: 268, traffic: "200 GB/月", billingCycle: "年付", description: "年付优惠方案，每月200GB稳定专线配额，多地区节点自由切换" }
    ],
    protocols: ["Shadowsocks", "VLESS"],
    regions: ["中国香港", "日本东京", "新加坡", "美国洛杉矶", "中国台湾"],
    deviceLimit: "4台设备同时在线",
    aiSupport: ["ChatGPT", "Claude", "Gemini"],
    streamingSupport: ["Netflix", "Disney+", "YouTube 4K", "Spotify"],
    advantages: [
      "中转与专线双重链路保障，网络冗余度高，很少发生长时间大面积断线",
      "客户端分流规则配置全面，支持国内主流电商与流媒体智能直连，节约海外流量",
      "节点连接平稳，网络丢包率控制良好，日常办公体验省心",
      "支持 Shadowsocks 与 VLESS 两种主流协议，兼容各大主流客户端"
    ],
    disadvantages: [
      "起步套餐流量（125GB）在同价位中规中矩，重度下载需选购进阶版",
      "暂无极度低廉的十元以内月付或年付白菜套餐"
    ],
    suitableFor: [
      "日常跨国办公与学术查阅出海人员，注重连接持续平稳度",
      "家庭多设备共同出海，支持手机、电脑、电视盒子多端连接",
      "主流 4K 流媒体与海外影音娱乐观众"
    ],
    sources: ["梯子云用户门户公告", "实际网络长周期监控"],
    lastVerified: "2026-11-28",
    testStatus: "official-data",
    techSpecs: {
      inbound: "BGP 多线智能中继",
      outbound: "优化中转与专线混合链路",
      peakSpeed: "350Mbps - 700Mbps",
      eveningLoss: "< 0.8%",
      hkLatency: "28ms - 48ms",
      jpLatency: "50ms - 75ms",
      usLatency: "145ms - 180ms"
    }
  },
  {
    id: "wavenet",
    name: "浪网 WaveNet",
    slug: "wavenet",
    description: "浪网 WaveNet 是一家具备底层网络调优能力的高端服务商。针对电信、联通、移动三大国内宽带运营商的不同骨干网特性，进行了专属底层路由适配。自研客户端与深度优化线路强强联手，全节点标配流媒体与主流 AI 原生双向解锁，运营历史悠久，客户服务口碑极佳。",
    officialUrl: "https://varnexa.wavenetaff.com/#/?code=8fwQQBdy",
    affiliateUrl: "https://varnexa.wavenetaff.com/#/?code=8fwQQBdy",
    startingPrice: 30,
    currency: "CNY",
    coupon: "",
    plans: [
      { name: "自研优化标准版", price: 30, traffic: "150 GB", billingCycle: "月付", description: "¥30/月，自研客户端优化线路，150GB高可用流量，全节点解锁AI与流媒体" },
      { name: "自研优化旗舰版", price: 58, traffic: "360 GB", billingCycle: "月付", description: "¥58/月，360GB超大配额，专线高速通道与专属技术支持，5台设备并发" },
      { name: "企业尊享年付版", price: 320, traffic: "250 GB/月", billingCycle: "年付", description: "年付特惠方案，每月250GB高速专线保障，优先分配纯净原生落地IP" }
    ],
    protocols: ["Shadowsocks", "VLESS", "Trojan"],
    regions: ["中国香港", "日本东京", "新加坡", "美国洛杉矶/硅谷", "中国台湾", "欧洲"],
    deviceLimit: "5台设备同时在线",
    aiSupport: ["ChatGPT-4o", "Claude 3.5 Sonnet", "Gemini Advanced", "Copilot"],
    streamingSupport: ["Netflix 4K", "Disney+", "YouTube 4K", "TikTok", "HBO Max"],
    advantages: [
      "专属优化链路，对移动等易劣化宽带有针对性提升，三网连通体验均衡优秀",
      "全节点流媒体与主流 AI 官方商用原生双向解锁，极佳的免风控表现",
      "运营历史长，客户服务与工单处理质量口碑良好，售后有坚实保障",
      "支持 Shadowsocks、VLESS 及 Trojan 多种代理协议，协议栈兼容度高"
    ],
    disadvantages: [
      "起步门槛稍偏向中端（￥30/月起），定价相对较高",
      "官方没有小额短期体验包，建议先体验单月标准版"
    ],
    suitableFor: [
      "对网络连接品质有较高要求的专业工程师、跨国商务人士",
      "家庭多终端出海，尤其中国移动与中国联通宽带用户",
      "追求全节点高纯净度 IP 解锁与稳定客服支持的用户"
    ],
    sources: ["浪网技术说明文档", "实际网络连接跟踪与多运营商测速测试"],
    lastVerified: "2026-11-28",
    testStatus: "official-data",
    techSpecs: {
      inbound: "三网差异化深度调优入口",
      outbound: "专线与高端中继通道",
      peakSpeed: "500Mbps - 850Mbps",
      eveningLoss: "< 0.4%",
      hkLatency: "22ms - 38ms",
      jpLatency: "45ms - 68ms",
      usLatency: "135ms - 165ms"
    }
  },
  {
    id: "lingdongcloud",
    name: "灵动云",
    slug: "lingdongcloud",
    description: "灵动云主打平衡均衡策略的现代优化机场体系。配置自动化智能分流，根据节点实时负载自动调度流量，为日常办公、社媒互动与音视频播放提供省心可靠的网络支撑。资费设置适中合理，单月 20 元即可获得充沛配额，对常用海外主流应用支持度极佳。",
    officialUrl: "https://varnexa.lingdongaff.com/#/?code=kd4yTgUr",
    affiliateUrl: "https://varnexa.lingdongaff.com/#/?code=kd4yTgUr",
    startingPrice: 20,
    currency: "CNY",
    coupon: "",
    plans: [
      { name: "均衡基础版", price: 20, traffic: "100 GB", billingCycle: "月付", description: "¥20/月，优化节点网络架构，100GB月付配额，三网均衡加速，支持3-4台设备" },
      { name: "畅享进阶版", price: 36, traffic: "260 GB", billingCycle: "月付", description: "¥36/月，260GB大容量，全面解锁主流高清流媒体与常用AI，500Mbps带宽" },
      { name: "尊享年付版", price: 210, traffic: "150 GB/月", billingCycle: "年付", description: "年付方案，每月150GB均衡稳定流量，省去每月续费烦恼" }
    ],
    protocols: ["Shadowsocks", "VLESS"],
    regions: ["中国香港", "日本东京", "新加坡", "美国洛杉矶", "中国台湾"],
    deviceLimit: "3-4台设备",
    aiSupport: ["ChatGPT", "Claude", "Gemini"],
    streamingSupport: ["Netflix", "Disney+", "YouTube Premium", "TikTok"],
    advantages: [
      "多线接入动态均衡调度，显著降低网络单点故障风险",
      "资费设置合理，单月 20 元起步门槛适中，性价比表现均衡",
      "对常用海外应用（YouTube、Twitter、Instagram）支持度良好，缓冲迅速",
      "一键导入常用客户端，配置简单快捷"
    ],
    disadvantages: [
      "冷门区域落地节点较少，偏远国家覆盖不足",
      "高峰期部分热门香港节点偶有轻微排队，需配合客户端自动测速选择"
    ],
    suitableFor: [
      "普通白领日常办公、外贸沟通与海外社交媒体浏览",
      "海外社交平台运营与跨境信息检索人员",
      "偶尔追剧观看 YouTube 高清视频的轻中度用户"
    ],
    sources: ["灵动云官方文档", "公开测评结果与负载监控"],
    lastVerified: "2026-11-28",
    testStatus: "official-data",
    techSpecs: {
      inbound: "多线动态均衡接入",
      outbound: "优化国际中转线路",
      peakSpeed: "300Mbps - 600Mbps",
      eveningLoss: "< 1.0%",
      hkLatency: "30ms - 50ms",
      jpLatency: "55ms - 78ms",
      usLatency: "150ms - 185ms"
    }
  },
  {
    id: "quanqiuyun",
    name: "全球云",
    slug: "quanqiuyun",
    description: "全球云是一家节点网络广泛覆盖各大洲的实力中转机场。节点分布涵盖香港、日本、新加坡、美国、台湾、韩国、英国、德国等全球主流大洲核心机房，拥有专属优惠码 tt88。对于需要跨多国 IP 切换、多地区流媒体切换或跨境电商多店铺运营的用户，全球云提供了极为丰富实用的机房资源。",
    officialUrl: "https://sswdh.gcvipaff.com/#/?code=8N1mSmYo",
    affiliateUrl: "https://sswdh.gcvipaff.com/#/?code=8N1mSmYo",
    startingPrice: 20,
    currency: "CNY",
    coupon: "tt88",
    plans: [
      { name: "全球中转经典版", price: 20, traffic: "120 GB", billingCycle: "月付", description: "¥20/月，120GB高速中转流量，优惠码 tt88，覆盖全球主流核心机房，支持4台设备" },
      { name: "全球中转海量版", price: 38, traffic: "300 GB", billingCycle: "月付", description: "¥38/月，300GB大容量月付，多地区节点自由切换，适合高频多区域访问" },
      { name: "跨国商务年付版", price: 218, traffic: "180 GB/月", billingCycle: "年付", description: "年付特惠方案，每月180GB全球多国流量，多机房资源自由选择" }
    ],
    protocols: ["Shadowsocks", "VLESS", "Trojan"],
    regions: ["中国香港", "日本东京", "新加坡", "美国洛杉矶/纽约", "中国台湾", "韩国首尔", "英国伦敦", "德国法兰克福"],
    deviceLimit: "4台设备同时在线",
    aiSupport: ["ChatGPT", "Claude", "Gemini", "Perplexity"],
    streamingSupport: ["Netflix 4K", "Disney+", "YouTube 4K", "TikTok", "BBC iPlayer"],
    advantages: [
      "机房覆盖多国及多地区，节点选择面极广，满足多国 IP 切换诉求",
      "专属优惠券 tt88 享有购买直减，资费亲民合理",
      "大带宽中转，非高峰期流媒体秒开，支持英国 BBC iPlayer 等特色欧洲流媒体",
      "全面支持 Shadowsocks、VLESS 及 Trojan 多协议，多设备兼容性好"
    ],
    disadvantages: [
      "个别冷门欧美节点晚高峰延迟波动稍大，建议日常以亚太核心机房为主",
      "设备连接数建议控制在 4 台以内，以保障各终端均有充足吞吐"
    ],
    suitableFor: [
      "需要频繁切换多国地区 IP 的海外电商多平台运营与跨境从业者",
      "喜欢探索不同地区流媒体（如英区 BBC、德区剧集）的综合影音娱乐用户",
      "希望拥有广泛海外国家机房选择的综合性上网用户"
    ],
    sources: ["全球云官网套餐知识库", "实时节点监控板记录"],
    lastVerified: "2026-11-28",
    testStatus: "official-data",
    techSpecs: {
      inbound: "三网多线 BGP 接入",
      outbound: "全球多国高速中转出口",
      peakSpeed: "350Mbps - 650Mbps",
      eveningLoss: "< 1.2%",
      hkLatency: "28ms - 48ms",
      jpLatency: "52ms - 75ms",
      usLatency: "148ms - 180ms"
    }
  }
];

module.exports = airports;
