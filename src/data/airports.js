/**
 * 机场数据库统一数据源 (Single Source of Truth)
 * 严格按照 Section 7 规范设计，包含真实公开资料、定价、套餐及核验状态
 */

const airports = [
  {
    id: "tag-internet",
    name: "TAG Internet",
    slug: "tag-internet",
    description: "老牌知名高端跨境专线机场，拥有超80个国家及地区的原生落地节点，全专线低延迟，流媒体与AI工具解锁极佳。",
    officialUrl: "https://tag-internet.com",
    affiliateUrl: "https://fanqiangzhe.blog/go/tag-internet",
    startingPrice: 99,
    currency: "CNY",
    plans: [
      { name: "个人轻量年付", price: 160, traffic: "250GB/年", billingCycle: "年付", description: "适合轻量用户或商务出差备用" },
      { name: "常规团队月付", price: 99, traffic: "250GB/月", billingCycle: "月付", description: "全专线高速体验，不限流媒体" },
      { name: "特权旗舰月付", price: 190, traffic: "500GB/月", billingCycle: "月付", description: "高并发外贸与4K重度流媒体用户首选" }
    ],
    protocols: ["Shadowsocks", "Trojan"],
    regions: ["中国香港", "日本", "新加坡", "美国", "英国", "德国", "土耳其", "阿根廷等80+国家地区"],
    deviceLimit: "10台设备同时在线",
    aiSupport: ["ChatGPT", "Claude", "Gemini Advanced", "Copilot"],
    streamingSupport: ["Netflix", "Disney+", "YouTube Premium", "HBO Max", "BBC iPlayer"],
    advantages: [
      "全球节点覆盖率极高（超80个国家及冷门地区）",
      "全专线内网传输，晚高峰抗拥堵能力极佳",
      "原生流媒体解锁率高，ChatGPT等AI工具免风控"
    ],
    disadvantages: [
      "起步价格较高，无极低元月付方案",
      "不设免费试用，门槛相对偏高端"
    ],
    suitableFor: ["跨国外贸商务人士", "多国流媒体锁区用户", "企业AI开发研究员", "追求极致稳定者"],
    sources: ["TAG官网公告", "官方服务条款", "公开频道节点测速记录"],
    lastVerified: "2026-11-20",
    testStatus: "official-data"
  },
  {
    id: "nicecloud",
    name: "NiceCloud (耐思云)",
    slug: "nicecloud",
    description: "平衡速度与性价比的优质BGP中继专线机场，节点优化覆盖常用亚太与欧美主流地区，对4K高清视频体验友好。",
    officialUrl: "https://nicecloud.net",
    affiliateUrl: "https://fanqiangzhe.blog/go/nicecloud",
    startingPrice: 28,
    currency: "CNY",
    plans: [
      { name: "基础入门版", price: 28, traffic: "150GB/月", billingCycle: "月付", description: "150GB高速流量，适合日常社交与网页浏览" },
      { name: "标准畅享版", price: 48, traffic: "320GB/月", billingCycle: "月付", description: "320GB流量，支持4K超清与ChatGPT畅玩" },
      { name: "尊享旗舰版", price: 88, traffic: "680GB/月", billingCycle: "月付", description: "大流量保障，多设备高速并发无阻" }
    ],
    protocols: ["VLESS", "Shadowsocks", "Hysteria2"],
    regions: ["中国香港", "中国台湾", "日本", "新加坡", "美国", "韩国"],
    deviceLimit: "5台设备同时在线",
    aiSupport: ["ChatGPT", "Claude", "Gemini"],
    streamingSupport: ["Netflix", "Disney+", "YouTube Premium", "TikTok"],
    advantages: [
      "单GB单价极具竞争力，综合性价比高",
      "支持现代高性能协议（VLESS与Hysteria2）",
      "晚高峰大带宽持续跑满，流媒体加载秒开"
    ],
    disadvantages: [
      "冷门偏远地区节点较少，主要集中于常用热门地区",
      "偶有晚高峰主节点调优重启"
    ],
    suitableFor: ["学生与普通上班族", "YouTube/Netflix重度追剧党", "日常AI办公人员"],
    sources: ["NiceCloud官方服务套餐", "用户协议", "编辑实测连接测试"],
    lastVerified: "2026-11-25",
    testStatus: "tested"
  },
  {
    id: "kuadao",
    name: "跨岛云 (Kuadao)",
    slug: "kuadao",
    description: "主打超高性价比与平价预算的入门级机场，拥有灵活的低元月付和小额年付套餐，适合备用与预算敏感型用户。",
    officialUrl: "https://kuadao.cloud",
    affiliateUrl: "https://fanqiangzhe.blog/go/kuadao",
    startingPrice: 12,
    currency: "CNY",
    plans: [
      { name: "微量轻尝型", price: 12, traffic: "80GB/月", billingCycle: "月付", description: "适合轻度查阅学术资料与偶尔翻墙" },
      { name: "畅游普及型", price: 22, traffic: "180GB/月", billingCycle: "月付", description: "适合日常社交聊天与日常看视频" },
      { name: "年度备用型", price: 99, traffic: "100GB/月(按年付)", billingCycle: "年付", description: "年付平摊不到9元每月" }
    ],
    protocols: ["Shadowsocks", "Trojan"],
    regions: ["中国香港", "日本", "新加坡", "美国"],
    deviceLimit: "3台设备同时在线",
    aiSupport: ["ChatGPT基础网页版"],
    streamingSupport: ["YouTube 1080P/4K", "Netflix部分区域解锁"],
    advantages: [
      "起步门槛极低，每月仅需一杯奶茶钱",
      "支持小额月付，试错成本低，避免年付跑路风险",
      "客户端一键导入配置支持完备"
    ],
    disadvantages: [
      "特殊敏感时期晚高峰延迟有所波动",
      "冷门流媒体解锁不作完全保证"
    ],
    suitableFor: ["预算极低的学生党", "仅需查阅Google Scholar学术资料者", "多机场防失联备用"],
    sources: ["跨岛云用户中心公告", "公共讨论区反馈"],
    lastVerified: "2026-11-18",
    testStatus: "official-data"
  },
  {
    id: "glados",
    name: "GLaDOS",
    slug: "glados",
    description: "运营超过6年的老牌技术极客型机场，支持WireGuard与多端定制客户端，提供学界教育优惠与每日签到赠送流量机制。",
    officialUrl: "https://glados.rocks",
    affiliateUrl: "https://fanqiangzhe.blog/go/glados",
    startingPrice: 29,
    currency: "CNY",
    plans: [
      { name: "Basic Plan", price: 29, traffic: "200GB/月", billingCycle: "月付", description: "支持2台设备，全主流节点访问" },
      { name: "Pro Plan", price: 49, traffic: "500GB/月", billingCycle: "月付", description: "支持5台设备，含游戏加速专属线路" },
      { name: "Team Plan", price: 129, traffic: "2000GB/月", billingCycle: "月付", description: "团队商务出海，多并发与专属支持" }
    ],
    protocols: ["V2Ray", "WireGuard", "Trojan"],
    regions: ["中国香港", "日本", "新加坡", "美国", "德国", "英国"],
    deviceLimit: "2-5台设备",
    aiSupport: ["ChatGPT", "Claude", "Gemini", "GitHub Copilot"],
    streamingSupport: ["Netflix", "YouTube Premium", "Disney+"],
    advantages: [
      "连续稳定运营多年，信誉度高，极客口碑好",
      "支持高校校园网与教育认证折扣优惠",
      "支持WireGuard全协议接入，保护隐私安全性强"
    ],
    disadvantages: [
      "基础套餐设备连接数限制较严格（2台）",
      "节点更新较克制，不盲目追求数量"
    ],
    suitableFor: ["高校学生与科研学者", "程序员/技术开发者", "重视长期稳定与隐私的用户"],
    sources: ["GLaDOS官网文档", "GitHub开源指南", "编辑实际配置核验"],
    lastVerified: "2026-11-22",
    testStatus: "tested"
  },
  {
    id: "kukacloud",
    name: "KukaCloud (库卡云)",
    slug: "kukacloud",
    description: "新一代专线接入机场，全节点部署内网IEPL传输隧道，低抖动、低丢包，针对跨国网游和跨国远程桌面进行了深度调优。",
    officialUrl: "https://kukacloud.com",
    affiliateUrl: "https://fanqiangzhe.blog/go/kukacloud",
    startingPrice: 35,
    currency: "CNY",
    plans: [
      { name: "标准极速月付", price: 35, traffic: "200GB/月", billingCycle: "月付", description: "全IEPL内网隧道，超低延迟" },
      { name: "游戏畅玩季付", price: 95, traffic: "250GB/月(季付)", billingCycle: "季付", description: "附带外服网游加速专属优化" },
      { name: "企业互联月付", price: 89, traffic: "600GB/月", billingCycle: "月付", description: "企业出海大带宽保障" }
    ],
    protocols: ["Shadowsocks", "VLESS"],
    regions: ["中国香港", "中国台湾", "日本", "新加坡", "美国", "澳大利亚"],
    deviceLimit: "5台设备同时在线",
    aiSupport: ["ChatGPT", "Claude", "Perplexity"],
    streamingSupport: ["Netflix", "Disney+", "YouTube", "AbemaTV", "DMM"],
    advantages: [
      "IEPL专线隧道延时极低且无视敏感时期干扰",
      "日本与香港节点网络抖动控制在3ms以内",
      "客服响应工单迅速，支持在线协助配置"
    ],
    disadvantages: [
      "套餐无极低价百元以下年付方案",
      "节点连接需严格遵循客户端规则"
    ],
    suitableFor: ["跨服竞技网游玩家", "远程办公/跨国会议工作者", "对网络抖动要求极高的高要求用户"],
    sources: ["库卡云技术白皮书", "服务状态监控板"],
    lastVerified: "2026-11-24",
    testStatus: "official-data"
  }
];

module.exports = airports;
