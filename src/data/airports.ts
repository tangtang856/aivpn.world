export interface Plan {
  name: string;
  billingCycle: "monthly" | "quarterly" | "annual" | "pay-as-you-go";
  billingLabel: string;
  price: number;
  currency: string;
  trafficGB: number | null;
  multiplierNote: string;
  isUnlimitedTime: boolean;
  verified: boolean;
  notes?: string;
}

export interface Airport {
  id: string;
  name: string;
  slug: string;
  shortTagline: string;
  description: string;

  officialUrl?: string;
  affiliateUrl?: string;

  startingPrice?: number;
  startingBillingLabel?: string;
  currency?: string;
  lineType: string;

  plans: Plan[];

  protocols: string[];
  regions: string[];

  deviceLimit?: string;

  aiSupport?: string[];
  streamingSupport?: string[];

  advantages: string[];
  disadvantages: string[];

  suitableFor: string[];
  scenarios: Array<"budget" | "premium" | "beginner" | "stable" | "ai" | "streaming">;

  sources: string[];

  lastVerified?: string;

  testStatus: "tested" | "official-data" | "unverified";
  verificationNote: string;
}

export const AIRPORTS: Airport[] = [
  {
    id: "mojie",
    name: "魔戒机场（Mojie）",
    slug: "mojie",
    shortTagline: "纯按量付费 · 流量不限时长",
    description:
      "以不限时长、纯流量包按量计费为特色的老牌代理服务，定位偏向轻度跨境查资料用户及主力机场之外的备用方案。",
    officialUrl: "https://mojie.link（域名可能随网络环境调整，请以官方通知渠道核对）",
    startingPrice: 19.9,
    startingBillingLabel: "不限时流量包",
    currency: "CNY",
    lineType: "直连节点 + 公网隧道中转（公开资料）",
    plans: [
      {
        name: "基础不限时流量包",
        billingCycle: "pay-as-you-go",
        billingLabel: "不限时按量",
        price: 19.9,
        currency: "CNY",
        trafficGB: 130,
        multiplierNote: "按 1x 基础倍率折算；特殊节点倍率以官网面板实时显示为准",
        isUnlimitedTime: true,
        verified: true,
        notes: "流量用完为止，不按月清零；不直接参与月付套餐混合排序"
      },
      {
        name: "进阶不限时流量包",
        billingCycle: "pay-as-you-go",
        billingLabel: "不限时按量",
        price: 29.9,
        currency: "CNY",
        trafficGB: 210,
        multiplierNote: "按 1x 基础倍率折算；实际扣除视节点倍率而定",
        isUnlimitedTime: true,
        verified: true
      },
      {
        name: "大容量不限时流量包",
        billingCycle: "pay-as-you-go",
        billingLabel: "不限时按量",
        price: 52,
        currency: "CNY",
        trafficGB: 420,
        multiplierNote: "按 1x 基础倍率折算；售出后通常不支持退款",
        isUnlimitedTime: true,
        verified: true
      }
    ],
    protocols: ["VMess (V2Ray)", "Trojan", "Hysteria2"],
    regions: ["香港", "日本", "新加坡", "美国", "台湾（实际可用节点以面板为准）"],
    deviceLimit: "尚未核实（以官网实时规则为准）",
    aiSupport: ["官方及公开评测提及部分节点可用，具体 AI 解锁稳定度尚未独立实测"],
    streamingSupport: ["定位偏向基础性价比，流媒体原生解锁表现尚未独立实测"],
    advantages: [
      "按量付费不限时长，不用不扣费，避免月付流量到期浪费",
      "门槛较低，支持小额体验包，适合作为第二条备用梯子",
      "支持 VMess、Trojan、Hysteria2 等主流客户端协议"
    ],
    disadvantages: [
      "线路以公网中转与直连为主，晚高峰稳定性与专线存在架构差异",
      "不限时虚拟流量包通常不支持退款，大额囤流量有周期风险",
      "流媒体与 AI 高纯净度节点覆盖并非核心卖点，尚未完成本站实测"
    ],
    suitableFor: ["每月流量消耗较低的轻度用户", "需要低成本备用机场节点的用户", "仅偶尔查询资料或收发邮件的初学者"],
    scenarios: ["budget", "beginner"],
    sources: [
      "第三方公开评测资料整理（guatizi.com / kerrynotes.com / runtushare.net）",
      "核验状态：仅基于公开资料整理，尚未完成本站独立网络测速"
    ],
    lastVerified: "2026-12-03",
    testStatus: "official-data",
    verificationNote: "公开资料整理（价格与流量档位来源于公开文档参考，本站尚未进行独立实测，实际以官网实时面板为准）"
  },
  {
    id: "flyingbird",
    name: "飞鸟机场（FlyingBird）",
    slug: "flyingbird",
    shortTagline: "IEPL/IPLC 专线 · ¥15/月起步",
    description:
      "采用 IEPL/IPLC 专线架构的商业机场服务，起步月付价格为 ¥15/月（100GB），在公开资料中覆盖常见亚太与欧美节点并支持主流协议。",
    officialUrl: "尚未固定收录（代理域名常调整，建议通过官方发布页核实）",
    startingPrice: 15,
    startingBillingLabel: "月付",
    currency: "CNY",
    lineType: "IEPL / IPLC 国际专线（公开资料）",
    plans: [
      {
        name: "VIP1 / 青铜套餐（月付）",
        billingCycle: "monthly",
        billingLabel: "月付",
        price: 15,
        currency: "CNY",
        trafficGB: 100,
        multiplierNote: "按 1x 基础流量折算，高倍率特殊节点以实时节点列表为准",
        isUnlimitedTime: false,
        verified: true
      },
      {
        name: "VIP2 / 白银套餐（月付）",
        billingCycle: "monthly",
        billingLabel: "月付",
        price: 30,
        currency: "CNY",
        trafficGB: 200,
        multiplierNote: "按 1x 基础流量折算",
        isUnlimitedTime: false,
        verified: true
      },
      {
        name: "VIP3 / 黄金套餐（月付）",
        billingCycle: "monthly",
        billingLabel: "月付",
        price: 60,
        currency: "CNY",
        trafficGB: 400,
        multiplierNote: "按 1x 基础流量折算",
        isUnlimitedTime: false,
        verified: true
      },
      {
        name: "VIP1 / 青铜套餐（年付参考）",
        billingCycle: "annual",
        billingLabel: "年付",
        price: 144,
        currency: "CNY",
        trafficGB: 1200,
        multiplierNote: "按每月 100GB × 12 个月计算（月度重置，非一次性总量）",
        isUnlimitedTime: false,
        verified: true,
        notes: "年付约享 8 折，但新手建议先月付验证本地网络表现"
      }
    ],
    protocols: ["Shadowsocks", "Trojan", "VLESS"],
    regions: ["香港", "台湾", "日本", "新加坡", "美国", "土耳其", "阿根廷"],
    deviceLimit: "尚未核实（以官网套餐说明为准）",
    aiSupport: ["公开资料标注支持 ChatGPT、Claude、Gemini（尚未完成本站实测）"],
    streamingSupport: ["公开资料标注支持 Netflix、Disney+、HBO（尚未完成本站实测）"],
    advantages: [
      "¥15/月起可接入 IEPL/IPLC 专线档位，月付每 GB 标称成本清晰（约 ¥0.15/GB）",
      "支持月付、季付、半年付、年付多种周期，首次试错成本低",
      "协议覆盖 Shadowsocks、Trojan 与 VLESS，主流客户端兼容性广"
    ],
    disadvantages: [
      "各运营商晚高峰实际吞吐与丢包率尚未经过本站独立实测",
      "官方访问域名可能受网络环境影响，需注意辨别仿冒站",
      "精确同时在线设备数与最新节点倍率需购买前在官网确认"
    ],
    suitableFor: ["希望以月付 ¥15–30 预算体验专线架构的个人用户", "需要主流亚太与美区节点的日常学习办公用户", "希望按月灵活续费、降低试错成本的用户"],
    scenarios: ["budget", "beginner", "stable", "ai", "streaming"],
    sources: [
      "公开资料与第三方介绍整理（tuijianvpn.com / jichangce.com / runtushare.net）",
      "核验状态：价格与架构来自公开整理资料，尚未完成本站独立测速"
    ],
    lastVerified: "2026-12-03",
    testStatus: "official-data",
    verificationNote: "公开资料整理（套餐价格、线路类型与协议说明来源于公开参考文档，本站尚未独立测速）"
  },
  {
    id: "totorocloud",
    name: "龙猫云（TotoroCloud）",
    slug: "totorocloud",
    shortTagline: "多入口 IPLC/IEPL · 标称不限设备",
    description:
      "以多国内入口接入 IPLC/IEPL 专线为特点的机场服务，基础月付套餐 ¥15/月起（100GB），公开资料显示其支持多设备使用并覆盖常见流媒体与 AI 地区。",
    officialUrl: "尚未固定收录（请通过官方发布渠道核验最新可用域名）",
    startingPrice: 15,
    startingBillingLabel: "月付",
    currency: "CNY",
    lineType: "多入口 IPLC / IEPL 专线（深港、沪美、沪日等公开资料）",
    plans: [
      {
        name: "VIP1 套餐（月付）",
        billingCycle: "monthly",
        billingLabel: "月付",
        price: 15,
        currency: "CNY",
        trafficGB: 100,
        multiplierNote: "按 1x 基础流量折算，特殊节点倍率以面板实时为准",
        isUnlimitedTime: false,
        verified: true
      },
      {
        name: "VIP2 套餐（月付）",
        billingCycle: "monthly",
        billingLabel: "月付",
        price: 30,
        currency: "CNY",
        trafficGB: 200,
        multiplierNote: "按 1x 基础流量折算",
        isUnlimitedTime: false,
        verified: true
      },
      {
        name: "VIP3 套餐（月付）",
        billingCycle: "monthly",
        billingLabel: "月付",
        price: 60,
        currency: "CNY",
        trafficGB: 400,
        multiplierNote: "按 1x 基础流量折算",
        isUnlimitedTime: false,
        verified: true
      },
      {
        name: "VIP1 套餐（年付参考）",
        billingCycle: "annual",
        billingLabel: "年付",
        price: 144,
        currency: "CNY",
        trafficGB: 1200,
        multiplierNote: "每月 100GB 按月重置，共 12 个周期",
        isUnlimitedTime: false,
        verified: true
      }
    ],
    protocols: ["Shadowsocks", "Trojan"],
    regions: ["香港", "台湾", "日本", "新加坡", "美国（具体节点清单以面板为准）"],
    deviceLimit: "公开资料标注不限设备数（建议仍遵守单人合理使用条款，尚未独立核实）",
    aiSupport: ["公开资料标注支持 ChatGPT、Claude、Copilot、Gemini（尚未独立实测）"],
    streamingSupport: ["公开资料标注支持 Netflix、Disney+、HBO、TikTok（尚未独立实测）"],
    advantages: [
      "公开架构采用多入口 IPLC/IEPL 专线，有助于分散单一入口故障风险",
      "入门月付 ¥15/月 100GB，单价透明，适合按月先测再续",
      "公开资料标注支持多终端同时使用，适合手机、电脑和平板多设备人群"
    ],
    disadvantages: [
      "流媒体与 AI 解锁的实际可用率随上游 IP 变化，尚未经过本站实测验证",
      "优惠码活动存在时效性，实际支付价格以结账页为准",
      "官网入口常变动，存在同名或仿冒搜索结果风险"
    ],
    suitableFor: ["拥有多台设备（电脑+手机+平板）的个人用户", "看重多入口专线架构与月付灵活度的用户", "需要常见美日新港节点配合日常 AI 与办公使用的用户"],
    scenarios: ["budget", "beginner", "stable", "ai", "streaming"],
    sources: [
      "公开资料整理（totorocloud.org / sing-box-node.com / v2rayng.org）",
      "核验状态：基于公开资料梳理，本站尚未执行实测测速"
    ],
    lastVerified: "2026-12-03",
    testStatus: "official-data",
    verificationNote: "公开资料整理（套餐档位与线路特性来自公开资料，尚未完成独立测速与实时解锁核验）"
  },
  {
    id: "flowercloud",
    name: "FlowerCloud（花云）",
    slug: "flowercloud",
    shortTagline: "老牌专线机场 · 订阅开关安全机制",
    description:
      "运营时间较长的老牌专线机场之一，提供年付入门 Air 套餐及多档月付套餐，采用 Shadowsocks 与 Trojan 协议，并在订阅安全上引入过手动开关等防护策略。",
    officialUrl: "尚未固定收录（请通过官方渠道确认最新防失联地址，谨防仿冒站）",
    startingPrice: 39,
    startingBillingLabel: "月付（另有年付 Air ¥128/年）",
    currency: "CNY",
    lineType: "国际专线架构（含部分实验性低倍率节点，公开资料）",
    plans: [
      {
        name: "Global Acceleration Air（仅年付）",
        billingCycle: "annual",
        billingLabel: "年付",
        price: 128,
        currency: "CNY",
        trafficGB: 240,
        multiplierNote: "每月 20GB × 12 个月（月度重置）；仅限个人使用",
        isUnlimitedTime: false,
        verified: true,
        notes: "年付单价约 ¥0.53/GB，定位轻度稳定备用"
      },
      {
        name: "Global Acceleration Lite（月付参考）",
        billingCycle: "monthly",
        billingLabel: "月付",
        price: 39,
        currency: "CNY",
        trafficGB: 150,
        multiplierNote: "公开资料标注 100GB–150GB 区间，此处按 150GB 参考折算，下单前请以官网为准",
        isUnlimitedTime: false,
        verified: false,
        notes: "因不同时期流量配额微调，暂不纳入自动性价比排序，需实时核实"
      },
      {
        name: "Global Acceleration Plus（月付参考）",
        billingCycle: "monthly",
        billingLabel: "月付",
        price: 58,
        currency: "CNY",
        trafficGB: 300,
        multiplierNote: "公开资料标注 300GB–400GB 区间，下单前请以官网实时配额为准",
        isUnlimitedTime: false,
        verified: false
      },
      {
        name: "Global Acceleration Max（月付）",
        billingCycle: "monthly",
        billingLabel: "月付",
        price: 113,
        currency: "CNY",
        trafficGB: 1000,
        multiplierNote: "按 1x 基础流量折算；部分实验性节点存在 0.2x 低倍率",
        isUnlimitedTime: false,
        verified: true
      }
    ],
    protocols: ["Shadowsocks", "Trojan"],
    regions: ["香港", "台湾", "日本", "新加坡", "美国", "欧洲多地区（以实时面板为准）"],
    deviceLimit: "尚未核实（个人套餐严禁多人共享）",
    aiSupport: ["公开资料显示常规支持主流海外 AI 服务，具体节点解锁状态尚未独立实测"],
    streamingSupport: ["公开资料提及流媒体解锁与音乐解锁辅助节点，尚未独立实测"],
    advantages: [
      "老牌运营历史相对透明，在进阶用户群体中辨识度较高",
      "兼容 Clash Verge Rev、Shadowrocket、Surge、Quantumult X、sing-box 等客户端",
      "Max 档位（¥113/月 1000GB）在大流量场景下每 GB 成本低至 ¥0.113/GB"
    ],
    disadvantages: [
      "月付起步价（¥39/月）高于入门型机场，不适合极低预算人群",
      "订阅开关或阅后即焚安全机制会增加新手更新订阅的操作步骤",
      "部分中档套餐流量配额在不同公开来源存在区间差异，需以官网实时数据为准"
    ],
    suitableFor: ["对老牌专线体系有偏好、预算中等偏上的进阶用户", "每月流量消耗高（500GB–1000GB）需要大容量套餐的用户", "熟悉 Clash / Surge / Shadowrocket 客户端操作的成熟用户"],
    scenarios: ["premium", "stable", "streaming"],
    sources: [
      "公开资料整理（guatizi.com / jichangbaike.com / runtushare.net）",
      "核验状态：公开文档整理，Lite/Plus 精确流量档位标记为待实时核实"
    ],
    lastVerified: "2026-12-03",
    testStatus: "official-data",
    verificationNote: "公开资料整理（Air 与 Max 套餐数据较明确；Lite/Plus 流量区间存在版本差异，已标记待核实且不参与自动性价比排序）"
  },
  {
    id: "wgetcloud",
    name: "WgetCloud（全球加速）",
    slug: "wgetcloud",
    shortTagline: "高端 BGP + 专线 · 分组与 IP 轮换",
    description:
      "原名 GaCloud，成立于 2021 年的高端全球加速服务商，公开架构为 BGP 入口配合云厂商专线与用户分组机制，主要采用 Trojan 协议，定位跨国办公与高稳定需求人群。",
    officialUrl: "尚未固定收录（请通过官方渠道获取最新备用入口）",
    startingPrice: 79,
    startingBillingLabel: "月付（基础专线）",
    currency: "CNY",
    lineType: "BGP 入口 + 云厂商全球加速专线（公开资料）",
    plans: [
      {
        name: "基础专线（月付）",
        billingCycle: "monthly",
        billingLabel: "月付",
        price: 79,
        currency: "CNY",
        trafficGB: null,
        multiplierNote: "具体月流量配额随周期及分组策略调整，下单前请核实官网实时配额",
        isUnlimitedTime: false,
        verified: false,
        notes: "因公开资料未统一标注最新精确月流量，暂不纳入每 GB 单价自动排行"
      },
      {
        name: "优质专线（月付）",
        billingCycle: "monthly",
        billingLabel: "月付",
        price: 89,
        currency: "CNY",
        trafficGB: null,
        multiplierNote: "具体月流量以官网实时面板为准",
        isUnlimitedTime: false,
        verified: false
      },
      {
        name: "精品专线（月付）",
        billingCycle: "monthly",
        billingLabel: "月付",
        price: 99,
        currency: "CNY",
        trafficGB: null,
        multiplierNote: "具体月流量以官网实时面板为准；另有年付优惠档位（约 ¥758–¥950/年起）",
        isUnlimitedTime: false,
        verified: false
      }
    ],
    protocols: ["Trojan（主力）"],
    regions: ["香港", "台湾", "日本", "新加坡", "美国", "韩国", "英国", "德国", "澳大利亚", "加拿大", "土耳其", "马来西亚等约 19 个地区"],
    deviceLimit: "个人套餐通常限制 3–5 个同时在线公网 IP（单 IP 下可多设备，公开资料）",
    aiSupport: ["公开资料显示面向跨国办公与 ChatGPT/OpenAI 使用场景，尚未独立实测"],
    streamingSupport: ["公开资料显示覆盖 Netflix、Disney+、YouTube 等地区节点，尚未独立实测"],
    advantages: [
      "公开采用用户分组、动态限速与定期 IP 轮换策略，架构重心偏向稳定性控制",
      "除主流第三方客户端外，还提供官方定制桌面客户端，降低配置门槛",
      "全球覆盖约 19 个国家与地区，兼顾常用亚太与冷门欧美地区需求"
    ],
    disadvantages: [
      "月付起步价 ¥79/月，显著高于大众性价比机场，不适合追求低单价的用户",
      "公开渠道未统一标明最新精确月流量数值，暂无法直接核算每 GB 单价",
      "限制同时在线公网 IP 数量，禁止多人合租共享"
    ],
    suitableFor: ["跨国远程办公、开发者与出海团队等对稳定性预算充足的用户", "希望使用官方桌面客户端减少手动配置成本的用户", "需要欧美及冷门多地区节点覆盖的进阶用户"],
    scenarios: ["premium", "stable", "ai", "streaming"],
    sources: [
      "公开资料整理（tuijianvpn.com / shadowrocket.one / wgetcloud.win / runtushare.net）",
      "核验状态：价格与架构来自公开资料，精确实时流量配额及速度表现尚未独立核实"
    ],
    lastVerified: "2026-12-03",
    testStatus: "official-data",
    verificationNote: "公开资料整理（月付三档起步价有公开参考，但实时精确月流量未统一核实，因此不参与每 GB 单价自动排序）"
  }
];
