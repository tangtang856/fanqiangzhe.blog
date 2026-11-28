/**
 * 机场数据库统一数据源 (Single Source of Truth)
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
    description: "专注于提供高质量 IEPL/IPLC 跨境专线体验，以 ￥8/月超低起步价提供 200GB 充沛流量，采用 VLESS 协议与原生落地 IP，是高性价比专线首选。",
    officialUrl: "https://edp01.breezenetaff.com/#/?code=h4GlIXwC",
    affiliateUrl: "https://edp01.breezenetaff.com/#/?code=h4GlIXwC",
    startingPrice: 8,
    currency: "CNY",
    coupon: "weifeng90",
    plans: [
      { name: "微风入门版", price: 8, traffic: "200 GB", billingCycle: "月付", description: "¥8/月起，200GB超大流量，专属优惠码 weifeng90，500Mbps带宽" },
      { name: "微风进阶版", price: 18, traffic: "500 GB", billingCycle: "月付", description: "IEPL/IPLC高速专线，千兆原生IP解锁，支持6台设备" }
    ],
    protocols: ["VLESS", "Shadowsocks", "Hysteria2"],
    regions: ["中国香港", "日本", "新加坡", "美国", "中国台湾", "欧洲英德"],
    deviceLimit: "4-6台设备并发",
    aiSupport: ["ChatGPT", "Claude", "Gemini Advanced", "Copilot"],
    streamingSupport: ["Netflix", "Disney+", "YouTube Premium", "TikTok"],
    advantages: [
      "¥8/月起极致性价比，200GB超充沛可用流量",
      "全专线 IEPL/IPLC 网络架构，晚高峰平稳低延迟",
      "专属折扣码 weifeng90，全节点原生流媒体与AI工具解锁"
    ],
    disadvantages: [
      "入门版设备限制为4台，大团队需选择进阶版",
      "极低价格常引发抢购，需关注官方节点负载调度"
    ],
    suitableFor: ["性价比预算党", "ChatGPT/Claude 重度写作者", "YouTube/Netflix 追剧群体"],
    sources: ["官方公开套餐列表", "服务条款及节点监控板"],
    lastVerified: "2026-11-28",
    testStatus: "tested"
  },
  {
    id: "muguang",
    name: "暮光网络",
    slug: "muguang",
    description: "部署覆盖亚太及欧美的专线节点，采用先进的 VLESS 协议体系，为多设备家庭与大流量下载用户提供高稳定、低抖动的网络体验。",
    officialUrl: "https://varnexa.twilightaff.com/#/?code=8EtJCnBT",
    affiliateUrl: "https://varnexa.twilightaff.com/#/?code=8EtJCnBT",
    startingPrice: 20,
    currency: "CNY",
    coupon: "",
    plans: [
      { name: "专线基础月付", price: 20, traffic: "120 GB", billingCycle: "月付", description: "专线节点网络架构，120GB充足配额与VLESS协议，500Mbps带宽" },
      { name: "海量进阶月付", price: 38, traffic: "300 GB", billingCycle: "月付", description: "300GB高速流量保障，全天候4K无缝缓冲，支持6台设备" }
    ],
    protocols: ["VLESS", "Shadowsocks"],
    regions: ["中国香港", "日本", "新加坡", "美国", "中国台湾"],
    deviceLimit: "4-6台设备",
    aiSupport: ["ChatGPT", "Claude", "Gemini"],
    streamingSupport: ["Netflix", "Disney+", "YouTube 4K"],
    advantages: [
      "专线节点网络架构，晚高峰平稳流畅零丢包",
      "全面支持现代化 VLESS 轻量代理协议",
      "节点连通率稳定维持在 99% 以上"
    ],
    disadvantages: [
      "起步门槛较入门级稍高",
      "暂未开放特殊协议UDP加速"
    ],
    suitableFor: ["追求全天候不卡顿的办公群体", "4K 高清流媒体爱好者", "跨国网课学习者"],
    sources: ["暮光网络用户中心", "公开节点监控"],
    lastVerified: "2026-11-28",
    testStatus: "official-data"
  },
  {
    id: "feimaoyun",
    name: "飞猫云",
    slug: "feimaoyun",
    description: "采用 IEPL/IPLC 专线与优质中转混合调度链路，年付折算约 ￥7/月起即可获得 150GB 流量。针对新手提供完善的一键导入客户端与专属折扣码。",
    officialUrl: "https://flycat1.flycatvipaff.cc/#/?code=MlwqPqcx",
    affiliateUrl: "https://flycat1.flycatvipaff.cc/#/?code=MlwqPqcx",
    startingPrice: 7,
    currency: "CNY",
    coupon: "flycat888",
    plans: [
      { name: "特惠年付折算", price: 7, traffic: "150 GB", billingCycle: "年付折算", description: "年付折算仅¥7/月，150GB高性价比流量，专属优惠码 flycat888" },
      { name: "畅享月付版", price: 16, traffic: "350 GB", billingCycle: "月付", description: "350GB大带宽月付套餐，适合流媒体长效追剧" }
    ],
    protocols: ["Shadowsocks", "VLESS", "Trojan"],
    regions: ["中国香港", "日本", "新加坡", "美国", "韩国"],
    deviceLimit: "3-5台设备",
    aiSupport: ["ChatGPT", "Claude", "Perplexity"],
    streamingSupport: ["Netflix", "Disney+", "YouTube", "TikTok"],
    advantages: [
      "年付平摊单月仅需 ￥7，价格极具杀伤力",
      "专线与优质中转智能冗余灾备，防失联能力强",
      "专属优惠码 flycat888 享折上折优惠"
    ],
    disadvantages: [
      "最低月均价需通过年付方式取得",
      "高峰期极个别公网中转节点偶尔拥堵"
    ],
    suitableFor: ["预算精打细算的追剧学生党", "日常海外社媒浏览者", "长期备用多节点防断联用户"],
    sources: ["飞猫云官网套餐文档", "用户实测测速报告"],
    lastVerified: "2026-11-28",
    testStatus: "tested"
  },
  {
    id: "wuyou",
    name: "无忧",
    slug: "wuyou",
    description: "老牌无忧链接服务，专注于打造免折腾、傻瓜式导入的高可用网络节点。节点覆盖多国核心枢纽，线路延时平滑，新手小白首选。",
    officialUrl: "https://wep01.worryfreeaff.com/#/?code=oGi9FQ0J",
    affiliateUrl: "https://wep01.worryfreeaff.com/#/?code=oGi9FQ0J",
    startingPrice: 19,
    currency: "CNY",
    coupon: "wuyou666",
    plans: [
      { name: "无忧基础版", price: 19, traffic: "100 GB", billingCycle: "月付", description: "100GB优质配额，支持三网BGP中继，优惠码 wuyou666" },
      { name: "无忧进阶版", price: 36, traffic: "260 GB", billingCycle: "月付", description: "260GB大流量高速网络，解锁4K流媒体与多端并发" }
    ],
    protocols: ["Shadowsocks", "VLESS"],
    regions: ["中国香港", "日本", "新加坡", "美国", "中国台湾"],
    deviceLimit: "3台设备并发",
    aiSupport: ["ChatGPT", "Claude", "Gemini"],
    streamingSupport: ["Netflix", "YouTube Premium", "Disney+"],
    advantages: [
      "客户端一键导入配置支持极为完善，新手零门槛",
      "专属折扣码 wuyou666 优惠直减",
      "工单响应迅速，服务运营规范有口碑"
    ],
    disadvantages: [
      "基础版设备数限制为3台，限制较严格",
      "没有极低配的微量体验套餐"
    ],
    suitableFor: ["第一次接触机场节点的新手小白", "不想花时间研究复杂配置的用户", "日常轻度办公人员"],
    sources: ["无忧官方知识库", "服务条款"],
    lastVerified: "2026-11-28",
    testStatus: "official-data"
  },
  {
    id: "lingmao",
    name: "灵猫",
    slug: "lingmao",
    description: "全节点采用 IPLC 跨境物理内网专线接入，不经过公网 GFW 审查出口，无视敏感时期网络波动，网络抖动控制在 2ms 以内的硬核专线机场。",
    officialUrl: "https://vip02.civetaff.com/#/?code=SXY8qyrG",
    affiliateUrl: "https://vip02.civetaff.com/#/?code=SXY8qyrG",
    startingPrice: 25,
    currency: "CNY",
    coupon: "",
    plans: [
      { name: "IPLC专线版", price: 25, traffic: "150 GB", billingCycle: "月付", description: "全IPLC内网专线穿透，150GB高速配额，低抖动零丢包" },
      { name: "旗舰大流量版", price: 48, traffic: "350 GB", billingCycle: "月付", description: "350GB大流量专线保障，适合外贸高并发与企业研发" }
    ],
    protocols: ["Shadowsocks", "Trojan"],
    regions: ["中国香港", "日本", "新加坡", "美国", "韩国", "德国"],
    deviceLimit: "5台设备并发",
    aiSupport: ["ChatGPT", "Claude", "Gemini Advanced", "GitHub Copilot"],
    streamingSupport: ["Netflix", "Disney+", "YouTube 4K", "HBO Max"],
    advantages: [
      "全 IPLC 内网专线，真正做到特殊敏感时期零失联",
      "极低的网络抖动与近乎为零的丢包率",
      "纯净商用原生 IP，AI 工具与跨国外贸登录极佳"
    ],
    disadvantages: [
      "物理专线采购成本高，因此起步价格在25元",
      "暂无免费试用体验通道"
    ],
    suitableFor: ["跨国外贸出海企业团队", "外服竞技游戏联机玩家", "对网络稳定性要求苛刻的商务人士"],
    sources: ["灵猫技术白皮书", "网络监控板数据"],
    lastVerified: "2026-11-28",
    testStatus: "tested"
  },
  {
    id: "flashleap",
    name: "闪跃 FlashLeap",
    slug: "flashleap",
    description: "主打极致低延迟的纯专线高端服务，全链路深度优化，针对亚太主要机房进行专门路由调优，拥有专属优惠码 shanyue。",
    officialUrl: "https://vip02.flashleapaff.com/#/?code=8ZIV6HQ3",
    affiliateUrl: "https://vip02.flashleapaff.com/#/?code=8ZIV6HQ3",
    startingPrice: 24,
    currency: "CNY",
    coupon: "shanyue",
    plans: [
      { name: "纯专线入门版", price: 24, traffic: "150 GB", billingCycle: "月付", description: "150GB专线高速流量，专属优惠券 shanyue，多线BGP入口" },
      { name: "纯专线进阶版", price: 46, traffic: "360 GB", billingCycle: "月付", description: "360GB大容量纯专线，千兆独享端口体验" }
    ],
    protocols: ["Shadowsocks", "VLESS"],
    regions: ["中国香港", "日本", "新加坡", "美国", "中国台湾"],
    deviceLimit: "5台设备",
    aiSupport: ["ChatGPT", "Claude", "Gemini", "Perplexity"],
    streamingSupport: ["Netflix", "Disney+", "YouTube Premium", "AbemaTV"],
    advantages: [
      "纯专线传输，香港与日本节点平均延迟低于 30ms",
      "专属折扣码 shanyue 享有订购特惠",
      "大带宽突发吞吐高，拖拽 4K 进度条秒缓冲"
    ],
    disadvantages: [
      "没有百元以下极低廉年付方案",
      "节点偏重常用亚太热门地区"
    ],
    suitableFor: ["追求极限低延迟的技术工程师", "4K 流媒体高保真影音爱好者", "多设备重度出海用户"],
    sources: ["闪跃服务状态监控", "官方公告"],
    lastVerified: "2026-11-28",
    testStatus: "official-data"
  },
  {
    id: "firefly",
    name: "萤火虫（Firefly）",
    slug: "firefly",
    description: "老牌平价轻量型机场，以小额预算与充沛流量组合著称，年付折算仅 ￥8/月起，支持专属折扣码 firefly，适合广大学生成员及备用防失联。",
    officialUrl: "https://vip02.fireflyaff.com/#/?code=uTKLkAyC",
    affiliateUrl: "https://vip02.fireflyaff.com/#/?code=uTKLkAyC",
    startingPrice: 8,
    currency: "CNY",
    coupon: "firefly",
    plans: [
      { name: "特惠年付折算", price: 8, traffic: "60 GB", billingCycle: "年付折算", description: "年付平摊¥8/月，适合轻量查资料与社交，优惠券 firefly" },
      { name: "标准月付版", price: 16, traffic: "160 GB", billingCycle: "月付", description: "160GB月付主流套餐，满足全天候视频娱乐需求" }
    ],
    protocols: ["Shadowsocks", "VLESS"],
    regions: ["中国香港", "日本", "新加坡", "美国"],
    deviceLimit: "3台设备",
    aiSupport: ["ChatGPT基础网页版"],
    streamingSupport: ["YouTube 1080P/4K", "Netflix常用区解锁"],
    advantages: [
      "年付平摊单月仅 ￥8，经济负担极低",
      "专属折扣码 firefly，多平台简单快捷导入",
      "轻巧稳定，备用防断联的良好选择"
    ],
    disadvantages: [
      "基础版流量相对偏轻量（60GB）",
      "不支持超多设备同时高并发在线"
    ],
    suitableFor: ["高校在校生与备用防失联", "仅偶尔查阅学术文献资料者", "常备第二机场防失联的用户"],
    sources: ["萤火虫官方发布页", "社区交流评测"],
    lastVerified: "2026-11-28",
    testStatus: "official-data"
  },
  {
    id: "kuajiecloud",
    name: "跨界",
    slug: "kuajiecloud",
    description: "全专线架构服务商，致力于解决晚高峰国际出口拥堵问题。全节点标配多线 BGP 入口与高速内网隧道，抗封锁性能优异。",
    officialUrl: "https://vip02.kuajieaff.com/#/?code=CpJKZicY",
    affiliateUrl: "https://vip02.kuajieaff.com/#/?code=CpJKZicY",
    startingPrice: 20,
    currency: "CNY",
    coupon: "",
    plans: [
      { name: "全专线基础版", price: 20, traffic: "120 GB", billingCycle: "月付", description: "120GB高速专线流量，全专线架构保障晚高峰稳定" },
      { name: "全专线旗舰版", price: 42, traffic: "320 GB", billingCycle: "月付", description: "320GB充沛流量，多端设备畅享无阻" }
    ],
    protocols: ["Shadowsocks", "VLESS", "Trojan"],
    regions: ["中国香港", "日本", "新加坡", "美国", "中国台湾"],
    deviceLimit: "4台设备",
    aiSupport: ["ChatGPT", "Claude", "Gemini"],
    streamingSupport: ["Netflix", "Disney+", "YouTube Premium"],
    advantages: [
      "全专线网络架构，彻底告别晚高峰卡顿转圈",
      "支持多协议接入，兼容各种新旧代理软件",
      "价格在纯专线阵营中较为亲民合理"
    ],
    disadvantages: [
      "暂无极小额单月试用套餐",
      "偏远冷门国家节点较少"
    ],
    suitableFor: ["重度视频观看者与远程办公", "日常远程办公人员", "对网络抖动较为敏感的炒股外汇用户"],
    sources: ["跨界云官方公告", "网络状态监测"],
    lastVerified: "2026-11-28",
    testStatus: "official-data"
  },
  {
    id: "yinxingren",
    name: "隐形人",
    slug: "yinxingren",
    description: "主打企业级 IEPL 纯专线网络架构，不经公网拥堵节点，晚高峰零丢包。标配 144GB 大流量月付方案，全节点解锁 ChatGPT 与主流流媒体平台，配备专属优惠券 yxr888。",
    officialUrl: "https://varnexa.invisibleaff.com/#/?code=5BkMj6bD",
    affiliateUrl: "https://varnexa.invisibleaff.com/#/?code=5BkMj6bD",
    startingPrice: 24,
    currency: "CNY",
    coupon: "yxr888",
    plans: [
      { name: "纯专线入门版", price: 24, traffic: "144 GB", billingCycle: "月付", description: "IEPL纯专线架构，144GB高流量，专属优惠码 yxr888，晚高峰零丢包" },
      { name: "纯专线主力版", price: 48, traffic: "350 GB", billingCycle: "月付", description: "350GB大流量，多设备千兆高并发无阻" }
    ],
    protocols: ["Shadowsocks", "VLESS", "Hysteria2"],
    regions: ["中国香港", "日本", "新加坡", "美国", "中国台湾", "欧洲"],
    deviceLimit: "5台设备同时在线",
    aiSupport: ["ChatGPT", "Claude", "Gemini Advanced", "Copilot"],
    streamingSupport: ["Netflix", "Disney+", "YouTube 4K", "TikTok"],
    advantages: [
      "企业级 IEPL 纯专线，晚高峰实测零丢包与超低网络抖动",
      "全节点原生 IP 部署，完美支持 ChatGPT/Claude 等免风控访问",
      "专属优惠券 yxr888，144GB 充沛月付起步配额"
    ],
    disadvantages: [
      "起步价格为24元，非超低价白菜机场",
      "未设免费试用通道"
    ],
    suitableFor: ["跨国企业办公与外贸出海团队", "AI 大模型高强度交互工作者", "追求绝对稳定不折腾的挑剔用户"],
    sources: ["隐形人技术规范文档", "实际网络连接压测"],
    lastVerified: "2026-11-28",
    testStatus: "tested"
  },
  {
    id: "feiv",
    name: "飞V",
    slug: "feiv",
    description: "以极低门槛和罕见的不限时套餐为核心特色，月付仅需 ￥4.9 起，同时支持按需购买不限时流量，是极度低预算人群与轻度备用用户的绝佳福音。",
    officialUrl: "https://varnexa.flyvaff.com/#/?code=Ks7qO8qe",
    affiliateUrl: "https://varnexa.flyvaff.com/#/?code=Ks7qO8qe",
    startingPrice: 4.9,
    currency: "CNY",
    coupon: "",
    plans: [
      { name: "轻量入门版", price: 4.9, traffic: "100 GB", billingCycle: "月付", description: "¥4.9超低起步价，100GB月付流量，试错成本极低" },
      { name: "不限时海量版", price: 29, traffic: "200 GB", billingCycle: "不限时", description: "200GB永久不过期流量，适合偶尔翻墙查资料备用" }
    ],
    protocols: ["Shadowsocks", "VLESS"],
    regions: ["中国香港", "日本", "新加坡", "美国"],
    deviceLimit: "2-3台设备",
    aiSupport: ["ChatGPT基础网页"],
    streamingSupport: ["YouTube 1080P/4K", "Netflix常用解锁"],
    advantages: [
      "全网罕见 ￥4.9/月超低起步价，试错成本接近于零",
      "提供不限时永久流量套餐，极其适合低频偶发使用者",
      "一键导入常用客户端，配置简易"
    ],
    disadvantages: [
      "采用公网优化线路，敏感时期偶有延迟波动",
      "设备连接数限制较少（2-3台）"
    ],
    suitableFor: ["极度追求低价的预算敏感型群体", "长期备用防失联第二梯子", "低频偶尔查资料者"],
    sources: ["飞V套餐详情页", "公共测试通道"],
    lastVerified: "2026-11-28",
    testStatus: "official-data"
  },
  {
    id: "laddercloud",
    name: "梯子云 LadderCloud",
    slug: "laddercloud",
    description: "多线优化中转与专线混合调度服务商，深耕跨境加速多年，节点网络覆盖亚太与欧美，晚高峰表现稳定，适合各类设备通用。",
    officialUrl: "https://varnexa.ladderaff.com/#/?code=eC6eLAbq",
    affiliateUrl: "https://varnexa.ladderaff.com/#/?code=eC6eLAbq",
    startingPrice: 25,
    currency: "CNY",
    coupon: "",
    plans: [
      { name: "中转基础版", price: 25, traffic: "125 GB", billingCycle: "月付", description: "优化中转/专线线路，125GB月付流量，支持4K超清流媒体" },
      { name: "海量专线版", price: 48, traffic: "350 GB", billingCycle: "月付", description: "350GB大流量高速保障，支持多设备同时并发" }
    ],
    protocols: ["Shadowsocks", "VLESS"],
    regions: ["中国香港", "日本", "新加坡", "美国", "中国台湾"],
    deviceLimit: "4台设备",
    aiSupport: ["ChatGPT", "Claude", "Gemini"],
    streamingSupport: ["Netflix", "Disney+", "YouTube 4K"],
    advantages: [
      "中转与专线双重链路保障，网络冗余度好",
      "客户端规则配置全面，支持国内网站智能直连",
      "节点连接稳定，很少发生长时间断线"
    ],
    disadvantages: [
      "起步套餐流量在专线中规中矩",
      "暂无极度低廉的年付白菜套餐"
    ],
    suitableFor: ["日常办公与多设备家庭", "日常办公与学术出海人群", "主流流媒体观众"],
    sources: ["梯子云用户门户", "网络监控"],
    lastVerified: "2026-11-28",
    testStatus: "official-data"
  },
  {
    id: "wavenet",
    name: "浪网 WaveNet",
    slug: "wavenet",
    description: "自研客户端深度优化线路服务商，针对不同宽带运营商进行了底层调优。无论是电信、联通还是移动，均能实现就近高速接入，综合评分极高。",
    officialUrl: "https://varnexa.wavenetaff.com/#/?code=8fwQQBdy",
    affiliateUrl: "https://varnexa.wavenetaff.com/#/?code=8fwQQBdy",
    startingPrice: 30,
    currency: "CNY",
    coupon: "",
    plans: [
      { name: "自研优化版", price: 30, traffic: "150 GB", billingCycle: "月付", description: "自研客户端优化线路，150GB高可用流量，全节点解锁" },
      { name: "自研旗舰版", price: 58, traffic: "360 GB", billingCycle: "月付", description: "360GB超大配额，专线高速通道与专属技术支持" }
    ],
    protocols: ["Shadowsocks", "VLESS", "Trojan"],
    regions: ["中国香港", "日本", "新加坡", "美国", "中国台湾", "欧洲"],
    deviceLimit: "5台设备",
    aiSupport: ["ChatGPT", "Claude", "Gemini Advanced"],
    streamingSupport: ["Netflix", "Disney+", "YouTube 4K", "TikTok"],
    advantages: [
      "专属优化链路，对移动等易劣化宽带有针对性提升",
      "全节点流媒体与主流 AI 原生双向解锁",
      "运营历史长，客户服务口碑良好"
    ],
    disadvantages: [
      "起步门槛稍偏向中端（30元起）",
      "没有小额短期体验包"
    ],
    suitableFor: ["对网络连接品质有较高要求的专业人士", "家庭多终端出海", "移动/联通宽带用户"],
    sources: ["浪网技术说明文档", "实际网络连接跟踪"],
    lastVerified: "2026-11-28",
    testStatus: "official-data"
  },
  {
    id: "lingdongcloud",
    name: "灵动云",
    slug: "lingdongcloud",
    description: "主打平衡均衡策略的现代优化机场，配置自动化智能分流，为日常办公、社媒互动与音视频播放提供省心可靠的网络支撑。",
    officialUrl: "https://varnexa.lingdongaff.com/#/?code=kd4yTgUr",
    affiliateUrl: "https://varnexa.lingdongaff.com/#/?code=kd4yTgUr",
    startingPrice: 20,
    currency: "CNY",
    coupon: "",
    plans: [
      { name: "均衡基础版", price: 20, traffic: "100 GB", billingCycle: "月付", description: "优化节点网络架构，100GB月付配额，三网均衡加速" },
      { name: "畅享月付版", price: 36, traffic: "260 GB", billingCycle: "月付", description: "260GB大容量，全面解锁主流高清流媒体与常用AI" }
    ],
    protocols: ["Shadowsocks", "VLESS"],
    regions: ["中国香港", "日本", "新加坡", "美国", "中国台湾"],
    deviceLimit: "3-4台设备",
    aiSupport: ["ChatGPT", "Claude", "Gemini"],
    streamingSupport: ["Netflix", "Disney+", "YouTube Premium"],
    advantages: [
      "多线接入动态均衡，减少单点故障风险",
      "资费设置合理，单月20元门槛适中",
      "对常用海外应用支持度良好"
    ],
    disadvantages: [
      "冷门区域落地较少",
      "高峰期部分节点有轻微排队"
    ],
    suitableFor: ["普通白领日常办公与社媒", "海外社交平台运营", "偶尔追剧的轻中度用户"],
    sources: ["灵动云官方文档", "公开测评结果"],
    lastVerified: "2026-11-28",
    testStatus: "official-data"
  },
  {
    id: "quanqiuyun",
    name: "全球云",
    slug: "quanqiuyun",
    description: "节点网络覆盖全球主流大洲的实力中转机场，节点分布广泛，拥有专属优惠码 tt88，对于需要跨多国IP或多地区流媒体切换的用户非常实用。",
    officialUrl: "https://sswdh.gcvipaff.com/#/?code=8N1mSmYo",
    affiliateUrl: "https://sswdh.gcvipaff.com/#/?code=8N1mSmYo",
    startingPrice: 20,
    currency: "CNY",
    coupon: "tt88",
    plans: [
      { name: "中转经典版", price: 20, traffic: "120 GB", billingCycle: "月付", description: "120GB高速中转流量，优惠码 tt88，覆盖全球主流核心机房" },
      { name: "中转海量版", price: 38, traffic: "300 GB", billingCycle: "月付", description: "300GB大容量月付，多地区节点自由切换" }
    ],
    protocols: ["Shadowsocks", "VLESS", "Trojan"],
    regions: ["中国香港", "日本", "新加坡", "美国", "中国台湾", "韩国", "英国", "德国"],
    deviceLimit: "4台设备",
    aiSupport: ["ChatGPT", "Claude", "Gemini", "Perplexity"],
    streamingSupport: ["Netflix", "Disney+", "YouTube 4K", "TikTok"],
    advantages: [
      "覆盖多国及多地区机房，节点选择面广",
      "专属优惠券 tt88 享有购买直减",
      "大带宽中转，流媒体非高峰期秒开"
    ],
    disadvantages: [
      "个别冷门节点晚高峰延迟波动稍大",
      "设备连接数建议控制在4台以内"
    ],
    suitableFor: ["需要切换多国地区与海外电商", "海外电商与多区域社媒运营", "综合影音娱乐用户"],
    sources: ["全球云官网套餐", "实时节点监控板"],
    lastVerified: "2026-11-28",
    testStatus: "official-data"
  }
];

module.exports = airports;
