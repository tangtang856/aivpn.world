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
  affiliateUrl: string;

  startingPrice: number;
  startingBillingLabel: string;
  currency: string;
  lineType: string;

  plans: Plan[];

  protocols: string[];
  regions: string[];

  deviceLimit: string;

  aiSupport: string[];
  streamingSupport: string[];

  advantages: string[];
  disadvantages: string[];

  suitableFor: string[];
  scenarios: Array<"budget" | "premium" | "beginner" | "stable" | "ai" | "streaming">;

  sources: string[];

  lastVerified: string;

  testStatus: "tested" | "official-data" | "unverified";
  verificationNote: string;
}

export const AIRPORTS: Airport[] = [
  {
    id: "breezenet",
    name: "微风网络 Breezenet",
    slug: "breezenet",
    shortTagline: "IEPL/IPLC 专线 · ¥8/月起 200GB",
    description:
      "主打 IEPL/IPLC 专线架构与 VLESS/SS/Trojan 多协议支持的高性价比机场，入门月付仅 ¥8/月起即提供 200GB 流量，兼顾低门槛与大流量日常使用。",
    affiliateUrl: "https://edp01.breezenetaff.com/#/?code=h4GlIXwC",
    startingPrice: 8,
    startingBillingLabel: "月付",
    currency: "CNY",
    lineType: "IEPL / IPLC 专线网络（参考资料）",
    plans: [
      {
        name: "微风入门版（月付）",
        billingCycle: "monthly",
        billingLabel: "月付",
        price: 8,
        currency: "CNY",
        trafficGB: 200,
        multiplierNote: "按 1x 基础倍率折算（折合 ¥0.040/GB）；参考端口带宽 500 Mbps、4 台设备",
        isUnlimitedTime: false,
        verified: true
      },
      {
        name: "微风进阶版（月付）",
        billingCycle: "monthly",
        billingLabel: "月付",
        price: 18,
        currency: "CNY",
        trafficGB: 500,
        multiplierNote: "按 1x 基础倍率折算（折合 ¥0.036/GB）；参考端口带宽 1000 Mbps、6 台设备",
        isUnlimitedTime: false,
        verified: true
      }
    ],
    protocols: ["VLESS", "Shadowsocks", "Trojan"],
    regions: ["香港", "台湾", "日本", "新加坡", "美国", "英国"],
    deviceLimit: "4–6 台设备并发（按套餐档位区分）",
    aiSupport: ["参考资料标注支持 ChatGPT Plus、Claude、Perplexity、Midjourney（尚未独立实测）"],
    streamingSupport: ["参考资料标注支持 Netflix、Disney+、YouTube 4K、TikTok（尚未独立实测）"],
    advantages: [
      "¥8/月起即享 200GB 月度流量，标称每 GB 成本低至 ¥0.040",
      "采用 IEPL/IPLC 专线架构并支持 VLESS、Shadowsocks 与 Trojan 三种主流协议",
      "月付试错成本极低，进阶版 ¥18/月 500GB 适合中重度流量用户"
    ],
    disadvantages: [
      "特大促销高峰期入门档位可能出现负载波动",
      "晚高峰实际吞吐与解锁表现尚未经过本站独立测速，建议先月付验证"
    ],
    suitableFor: ["预算敏感的新手入门用户", "需要 200GB–500GB 大流量的学生与个人用户", "偏好低价月付试错的实用派"],
    scenarios: ["budget", "beginner", "stable", "ai", "streaming"],
    sources: [
      "资费与流量提取自参考站 https://jiediantuijian.shop/airport/breezenet/（2026-12-03）",
      "核验状态：参考公开资费整理，尚未完成本站独立晚高峰实测"
    ],
    lastVerified: "2026-12-03",
    testStatus: "official-data",
    verificationNote: "价格、流量与协议来源于公开资费整理，本站尚未执行独立实测，实际以官网实时结账页为准。"
  },
  {
    id: "muguang",
    name: "暮光网络",
    slug: "muguang",
    shortTagline: "专线节点 · ¥20/月起 120GB · VLESS",
    description:
      "部署覆盖亚太及欧洲的专线节点网络，支持 VLESS 与 Shadowsocks 协议，基础月付 ¥20/月起含 120GB 流量，定位均衡稳定的日常主力方案。",
    affiliateUrl: "https://varnexa.twilightaff.com/#/?code=8EtJCnBT",
    startingPrice: 20,
    startingBillingLabel: "月付",
    currency: "CNY",
    lineType: "专线节点架构（参考资料）",
    plans: [
      {
        name: "专线基础月付",
        billingCycle: "monthly",
        billingLabel: "月付",
        price: 20,
        currency: "CNY",
        trafficGB: 120,
        multiplierNote: "按 1x 基础倍率折算（折合 ¥0.167/GB）；参考端口 500 Mbps、4 台设备",
        isUnlimitedTime: false,
        verified: true
      },
      {
        name: "海量进阶月付",
        billingCycle: "monthly",
        billingLabel: "月付",
        price: 38,
        currency: "CNY",
        trafficGB: 300,
        multiplierNote: "按 1x 基础倍率折算（折合 ¥0.127/GB）；参考端口 800 Mbps、6 台设备",
        isUnlimitedTime: false,
        verified: true
      }
    ],
    protocols: ["VLESS", "Shadowsocks"],
    regions: ["香港", "台湾", "日本", "新加坡", "美国", "德国"],
    deviceLimit: "4–6 台设备并发",
    aiSupport: ["参考资料标注支持 ChatGPT、Claude、Gemini（尚未独立实测）"],
    streamingSupport: ["参考资料标注支持 Netflix、Disney+、YouTube Premium（尚未独立实测）"],
    advantages: [
      "专线节点覆盖香港、日本、新加坡、美国与德国等主流办公与 AI 地区",
      "支持 VLESS 与 Shadowsocks 协议，主流客户端兼容度高",
      "120GB 与 300GB 两档月付结构清晰，适合多设备个人主力"
    ],
    disadvantages: [
      "暂未提供免费试用通道，需按月付费体验",
      "并发设备限制为 4–6 台，不适合团队多人共用"
    ],
    suitableFor: ["追求专线稳定与清晰月付档位的个人用户", "日常办公、AI 对话与高清视频观看人群"],
    scenarios: ["stable", "ai", "streaming"],
    sources: [
      "资费与流量提取自参考站 https://jiediantuijian.shop/airport/muguang/（2026-12-03）",
      "核验状态：参考公开资费整理，尚未完成本站独立实测"
    ],
    lastVerified: "2026-12-03",
    testStatus: "official-data",
    verificationNote: "价格、流量与协议来源于公开资费整理，尚未完成本站独立网络测速，请以官网最新面板为准。"
  },
  {
    id: "feimaoyun",
    name: "飞猫云",
    slug: "feimaoyun",
    shortTagline: "IEPL/IPLC 混合中转 · 年付折算 ¥7/月起",
    description:
      "采用 IEPL/IPLC 专线与优质中转混合调度架构，提供年付折算约 ¥7/月（150GB/月）与标准月付 ¥16/月（350GB）双路径方案，兼顾低价入门与高流量需求。",
    affiliateUrl: "https://flycat1.flycatvipaff.cc/#/?code=MlwqPqcx",
    startingPrice: 16,
    startingBillingLabel: "月付（年付折算约 ¥7/月）",
    currency: "CNY",
    lineType: "IEPL/IPLC 专线 + 优质中转混合链路（参考资料）",
    plans: [
      {
        name: "畅享月付版",
        billingCycle: "monthly",
        billingLabel: "月付",
        price: 16,
        currency: "CNY",
        trafficGB: 350,
        multiplierNote: "按 1x 基础倍率折算（折合 ¥0.046/GB）；参考端口 800 Mbps、6 台设备",
        isUnlimitedTime: false,
        verified: true
      },
      {
        name: "特惠年付档（按年折算约 ¥7/月）",
        billingCycle: "annual",
        billingLabel: "年付",
        price: 84,
        currency: "CNY",
        trafficGB: 1800,
        multiplierNote: "按每月 150GB × 12 个月折算（月度重置，折合 ¥0.047/GB）；4 台设备",
        isUnlimitedTime: false,
        verified: true,
        notes: "参考价约 ¥7/月起系年付折算口径，新手建议先选 ¥16 月付版验证"
      }
    ],
    protocols: ["Shadowsocks", "V2Ray", "Trojan"],
    regions: ["香港", "台湾", "日本", "新加坡", "美国", "韩国"],
    deviceLimit: "4–6 台设备并发",
    aiSupport: ["参考资料标注支持 ChatGPT、Claude、Copilot（尚未独立实测）"],
    streamingSupport: ["参考资料标注支持 Netflix、Disney+、YouTube Premium（尚未独立实测）"],
    advantages: [
      "标准月付 ¥16/月即含 350GB 大流量，每 GB 标称成本仅 ¥0.046",
      "兼顾韩国与港台日新美主流亚太欧美节点，协议覆盖 SS/V2Ray/Trojan",
      "提供年付低价折算选项，长期使用成本可控"
    ],
    disadvantages: [
      "约 ¥7/月起的宣传价需按年付周期折算，首次购买建议先选 ¥16 月付验证",
      "欧洲及冷门小众地区节点覆盖相对精简"
    ],
    suitableFor: ["预算有限且流量需求偏大的学生与新手", "需要韩国及主流亚太节点的影音与日常用户"],
    scenarios: ["budget", "beginner", "ai", "streaming"],
    sources: [
      "资费与流量提取自参考站 https://jiediantuijian.shop/airport/feimaoyun/（2026-12-03）",
      "核验状态：参考公开资费整理，尚未完成本站独立实测"
    ],
    lastVerified: "2026-12-03",
    testStatus: "official-data",
    verificationNote: "已将年付折算档（约 ¥7/月）与标准月付档（¥16/月）明确拆分展示，实际价格以官网为准。"
  },
  {
    id: "wuyou",
    name: "无忧",
    slug: "wuyou",
    shortTagline: "IPLC 专线 · ¥19/月起 100GB",
    description:
      "主打 IPLC 国际专线架构的均衡型机场服务，基础月付 ¥19/月含 100GB 流量，进阶月付 ¥36/月含 260GB，协议简洁稳定，适合追求实用门槛的专线用户。",
    affiliateUrl: "https://wep01.worryfreeaff.com/#/?code=oGi9FQ0J",
    startingPrice: 19,
    startingBillingLabel: "月付",
    currency: "CNY",
    lineType: "IPLC 国际专线（参考资料）",
    plans: [
      {
        name: "无忧基础版（月付）",
        billingCycle: "monthly",
        billingLabel: "月付",
        price: 19,
        currency: "CNY",
        trafficGB: 100,
        multiplierNote: "按 1x 基础倍率折算（折合 ¥0.190/GB）；参考端口 400 Mbps、4 台设备",
        isUnlimitedTime: false,
        verified: true
      },
      {
        name: "无忧进阶版（月付）",
        billingCycle: "monthly",
        billingLabel: "月付",
        price: 36,
        currency: "CNY",
        trafficGB: 260,
        multiplierNote: "按 1x 基础倍率折算（折合 ¥0.138/GB）；参考端口 800 Mbps、6 台设备",
        isUnlimitedTime: false,
        verified: true
      }
    ],
    protocols: ["Shadowsocks", "V2Ray"],
    regions: ["香港", "台湾", "日本", "新加坡", "美国"],
    deviceLimit: "4–6 台设备并发",
    aiSupport: ["参考资料标注支持 ChatGPT、Claude（尚未独立实测）"],
    streamingSupport: ["参考资料标注支持 Netflix、Disney+、YouTube HD（尚未独立实测）"],
    advantages: [
      "¥19/月亲民档位切入 IPLC 专线架构，起步预算适中",
      "100GB 与 260GB 梯度合理，进阶版单价降至 ¥0.138/GB",
      "采用通用 Shadowsocks 与 V2Ray 协议，主流客户端开箱即用"
    ],
    disadvantages: [
      "基础版参考端口带宽上限相对中等（400 Mbps）",
      "节点地区集中在核心 5 地，欧洲冷门地区覆盖较少"
    ],
    suitableFor: ["希望控制在 ¥20 以内体验 IPLC 专线的日常办公用户", "以港台日新美常用地区为主的个人用户"],
    scenarios: ["budget", "stable", "beginner"],
    sources: [
      "资费与流量提取自参考站 https://jiediantuijian.shop/airport/wuyou/（2026-12-03）",
      "核验状态：参考公开资费整理，尚未完成本站独立实测"
    ],
    lastVerified: "2026-12-03",
    testStatus: "official-data",
    verificationNote: "套餐定价、流量与线路类型基于公开资费整理，尚未执行本站实测。"
  },
  {
    id: "lingmao",
    name: "灵猫",
    slug: "lingmao",
    shortTagline: "IPLC 专线 · ¥25/月起 150GB",
    description:
      "面向稳定主力定位的 IPLC 专线机场，基础月付 ¥25/月含 150GB 流量，旗舰大流量版 ¥48/月含 350GB，覆盖港台日新美英六大热门地区。",
    affiliateUrl: "https://vip02.civetaff.com/#/?code=SXY8qyrG",
    startingPrice: 25,
    startingBillingLabel: "月付",
    currency: "CNY",
    lineType: "IPLC 专线网络（参考资料）",
    plans: [
      {
        name: "IPLC 专线版（月付）",
        billingCycle: "monthly",
        billingLabel: "月付",
        price: 25,
        currency: "CNY",
        trafficGB: 150,
        multiplierNote: "按 1x 基础倍率折算（折合 ¥0.167/GB）；参考端口 500 Mbps、4 台设备",
        isUnlimitedTime: false,
        verified: true
      },
      {
        name: "旗舰大流量版（月付）",
        billingCycle: "monthly",
        billingLabel: "月付",
        price: 48,
        currency: "CNY",
        trafficGB: 350,
        multiplierNote: "按 1x 基础倍率折算（折合 ¥0.137/GB）；参考端口 1000 Mbps、6 台设备",
        isUnlimitedTime: false,
        verified: true
      }
    ],
    protocols: ["V2Ray", "Shadowsocks"],
    regions: ["香港", "台湾", "日本", "新加坡", "美国", "英国"],
    deviceLimit: "4–6 台设备并发",
    aiSupport: ["参考资料标注支持 ChatGPT、Claude、Gemini（尚未独立实测）"],
    streamingSupport: ["参考资料标注支持 Netflix、Disney+、YouTube 4K（尚未独立实测）"],
    advantages: [
      "标准 IPLC 专线架构，起步即给 150GB 月度可用流量",
      "覆盖英国节点，兼顾欧美学习研究与常见亚太地区",
      "旗舰档 ¥48/月 350GB 提供更高并发与端口规格"
    ],
    disadvantages: [
      "¥25/月起步价属于标准专线区间，高于低预算入门机场",
      "协议仅涵盖 V2Ray 与 Shadowsocks，未主打 Hysteria2"
    ],
    suitableFor: ["注重专线稳定性、月预算 ¥25–50 的日常主力用户", "需要英美日新港多地节点的 AI 与流媒体用户"],
    scenarios: ["premium", "stable", "ai", "streaming"],
    sources: [
      "资费与流量提取自参考站 https://jiediantuijian.shop/airport/lingmao/（2026-12-03）",
      "核验状态：参考公开资费整理，尚未完成本站独立实测"
    ],
    lastVerified: "2026-12-03",
    testStatus: "official-data",
    verificationNote: "价格、流量与节点地区来源于公开资费整理，实际晚高峰表现与解锁情况以个人月付实测为准。"
  },
  {
    id: "flashleap",
    name: "闪跃 FlashLeap",
    slug: "flashleap",
    shortTagline: "IPLC 纯专线 · ¥24/月起 150GB",
    description:
      "采用 IPLC 纯专线骨干架构，主打低延迟与晚高峰稳定性，月付 ¥24/月起提供 150GB 流量，进阶版 ¥46/月含 360GB，支持 SS/Trojan/V2Ray 三协议。",
    affiliateUrl: "https://vip02.flashleapaff.com/#/?code=8ZIV6HQ3",
    startingPrice: 24,
    startingBillingLabel: "月付",
    currency: "CNY",
    lineType: "IPLC 纯专线骨干（参考资料）",
    plans: [
      {
        name: "纯专线入门版（月付）",
        billingCycle: "monthly",
        billingLabel: "月付",
        price: 24,
        currency: "CNY",
        trafficGB: 150,
        multiplierNote: "按 1x 基础倍率折算（折合 ¥0.160/GB）；参考端口 500 Mbps、4 台设备",
        isUnlimitedTime: false,
        verified: true
      },
      {
        name: "纯专线进阶版（月付）",
        billingCycle: "monthly",
        billingLabel: "月付",
        price: 46,
        currency: "CNY",
        trafficGB: 360,
        multiplierNote: "按 1x 基础倍率折算（折合 ¥0.128/GB）；参考端口 1000 Mbps、6 台设备",
        isUnlimitedTime: false,
        verified: true
      }
    ],
    protocols: ["Shadowsocks", "Trojan", "V2Ray"],
    regions: ["香港", "台湾", "日本", "新加坡", "美国"],
    deviceLimit: "4–6 台设备并发",
    aiSupport: ["参考资料标注支持 ChatGPT、Claude、Midjourney（尚未独立实测）"],
    streamingSupport: ["参考资料标注支持 Netflix 4K、Disney+、YouTube 4K（尚未独立实测）"],
    advantages: [
      "IPLC 纯专线定位清晰，150GB 起步每 GB 标称 ¥0.160，进阶版降至 ¥0.128/GB",
      "同时支持 Shadowsocks、Trojan 与 V2Ray，跨平台客户端兼容全面",
      "面向高稳定与高清影音场景配置了 360GB 大流量档位"
    ],
    disadvantages: [
      "大促或热门时段部分套餐可能存在库存紧张情况",
      "节点地区聚焦五大核心区域，欧洲节点选择相对有限"
    ],
    suitableFor: ["看重 IPLC 纯专线架构与低延迟交互体验的进阶用户", "有高清视频观看与 AI 工具高频使用需求的用户"],
    scenarios: ["premium", "stable", "ai", "streaming"],
    sources: [
      "资费与流量提取自参考站 https://jiediantuijian.shop/airport/flashleap/（2026-12-03）",
      "核验状态：参考公开资费整理，尚未完成本站独立实测"
    ],
    lastVerified: "2026-12-03",
    testStatus: "official-data",
    verificationNote: "资费与协议信息来源于公开参考整理，本站尚未进行独立延迟及吞吐测速。"
  },
  {
    id: "firefly",
    name: "萤火虫（Firefly）",
    slug: "firefly",
    shortTagline: "优质线路 · VLESS/Trojan · 年付折算 ¥8/月起",
    description:
      "轻量平价定位的优质优化线路机场，支持 VLESS 与 Trojan 协议；提供标准月付 ¥16/月（160GB）以及面向轻度用户的年付折算约 ¥8/月（60GB/月）档位。",
    affiliateUrl: "https://vip02.fireflyaff.com/#/?code=uTKLkAyC",
    startingPrice: 16,
    startingBillingLabel: "月付（年付折算约 ¥8/月）",
    currency: "CNY",
    lineType: "优质优化线路（参考资料）",
    plans: [
      {
        name: "标准月付版",
        billingCycle: "monthly",
        billingLabel: "月付",
        price: 16,
        currency: "CNY",
        trafficGB: 160,
        multiplierNote: "按 1x 基础倍率折算（折合 ¥0.100/GB）；参考端口 600 Mbps、5 台设备",
        isUnlimitedTime: false,
        verified: true
      },
      {
        name: "特惠年付档（按年折算约 ¥8/月）",
        billingCycle: "annual",
        billingLabel: "年付",
        price: 96,
        currency: "CNY",
        trafficGB: 720,
        multiplierNote: "按每月 60GB × 12 个月折算（月度重置，折合 ¥0.133/GB）；3 台设备",
        isUnlimitedTime: false,
        verified: true,
        notes: "参考价约 ¥8/月起系年付折算，单月 60GB 偏轻度；高频用户建议看 ¥16 月付版"
      }
    ],
    protocols: ["VLESS", "Trojan"],
    regions: ["香港", "台湾", "日本", "新加坡", "美国"],
    deviceLimit: "3–5 台设备并发",
    aiSupport: ["参考资料标注支持 ChatGPT、Claude（尚未独立实测）"],
    streamingSupport: ["参考资料标注支持 Netflix、YouTube Premium（尚未独立实测）"],
    advantages: [
      "标准月付 ¥16/月 160GB 折合 ¥0.100/GB，性价比均衡",
      "支持 VLESS 与 Trojan 现代加密协议，客户端部署简洁",
      "年付轻度档月均约 ¥8，适合流量消耗不高的个人用户"
    ],
    disadvantages: [
      "特惠年付档每月仅 60GB 且限 3 台设备，不适合重度高清视频",
      "非全纯内网专线定位，晚高峰表现建议月付先自测"
    ],
    suitableFor: ["每月流量 60GB–160GB 的轻中度用户", "偏好 VLESS/Trojan 协议与低成本入门的新手"],
    scenarios: ["budget", "beginner", "ai"],
    sources: [
      "资费与流量提取自参考站 https://jiediantuijian.shop/airport/firefly/（2026-12-03）",
      "核验状态：参考公开资费整理，尚未完成本站独立实测"
    ],
    lastVerified: "2026-12-03",
    testStatus: "official-data",
    verificationNote: "已明确区分标准月付（¥16/160GB）与年付折算轻度档（约 ¥8/月 60GB），不含虚构测速。"
  },
  {
    id: "kuajie",
    name: "跨界",
    slug: "kuajie",
    shortTagline: "全专线架构 · ¥20/月起 120GB",
    description:
      "采用全专线架构并主打 Shadowsocks 与 Trojan 轻量协议的机场服务，基础月付 ¥20/月含 120GB 流量，旗舰档 ¥42/月含 320GB，覆盖港台日新美英六地。",
    affiliateUrl: "https://vip02.kuajieaff.com/#/?code=CpJKZicY",
    startingPrice: 20,
    startingBillingLabel: "月付",
    currency: "CNY",
    lineType: "全专线网络架构（参考资料）",
    plans: [
      {
        name: "全专线基础版（月付）",
        billingCycle: "monthly",
        billingLabel: "月付",
        price: 20,
        currency: "CNY",
        trafficGB: 120,
        multiplierNote: "按 1x 基础倍率折算（折合 ¥0.167/GB）；参考端口 500 Mbps、4 台设备",
        isUnlimitedTime: false,
        verified: true
      },
      {
        name: "全专线旗舰版（月付）",
        billingCycle: "monthly",
        billingLabel: "月付",
        price: 42,
        currency: "CNY",
        trafficGB: 320,
        multiplierNote: "按 1x 基础倍率折算（折合 ¥0.131/GB）；参考端口 1000 Mbps、6 台设备",
        isUnlimitedTime: false,
        verified: true
      }
    ],
    protocols: ["Shadowsocks", "Trojan"],
    regions: ["香港", "台湾", "日本", "新加坡", "美国", "英国"],
    deviceLimit: "4–6 台设备并发",
    aiSupport: ["参考资料标注支持 ChatGPT、Claude、Perplexity（尚未独立实测）"],
    streamingSupport: ["参考资料标注支持 Netflix、Disney+、YouTube 4K（尚未独立实测）"],
    advantages: [
      "全专线架构设计，月付 ¥20/120GB 门槛适中",
      "Shadowsocks + Trojan 轻量协议对手机端与路由器端均友好、功耗低",
      "旗舰档 ¥42/月 320GB 单价降至 ¥0.131/GB"
    ],
    disadvantages: [
      "月付热门档位偶尔可能出现阶段性售罄需等待补货",
      "未提供不限时按量流量包"
    ],
    suitableFor: ["看重全专线稳定与轻量低功耗协议的移动端/桌面端用户", "日常办公与 AI 检索主力用户"],
    scenarios: ["stable", "premium", "ai", "streaming"],
    sources: [
      "资费与流量提取自参考站 https://jiediantuijian.shop/airport/kuajiecloud/（2026-12-03）",
      "核验状态：参考公开资费整理，尚未完成本站独立实测"
    ],
    lastVerified: "2026-12-03",
    testStatus: "official-data",
    verificationNote: "价格、流量与协议参数来源于公开资费整理，尚未完成本站独立实测。"
  },
  {
    id: "yinxingren",
    name: "隐形人",
    slug: "yinxingren",
    shortTagline: "IEPL 纯专线 · ¥24/月起 144GB · 5–8 设备",
    description:
      "定位中高端稳定主力的 IEPL 纯专线机场，基础月付 ¥24/月含 144GB 流量且支持 5 台设备，主力版 ¥48/月含 350GB 并支持 8 台设备，协议涵盖 SS/Trojan/Hysteria2。",
    affiliateUrl: "https://varnexa.invisibleaff.com/#/?code=5BkMj6bD",
    startingPrice: 24,
    startingBillingLabel: "月付",
    currency: "CNY",
    lineType: "IEPL 纯专线架构（参考资料）",
    plans: [
      {
        name: "纯专线入门版（月付）",
        billingCycle: "monthly",
        billingLabel: "月付",
        price: 24,
        currency: "CNY",
        trafficGB: 144,
        multiplierNote: "按 1x 基础倍率折算（折合 ¥0.167/GB）；参考端口 500 Mbps、5 台设备",
        isUnlimitedTime: false,
        verified: true
      },
      {
        name: "纯专线主力版（月付）",
        billingCycle: "monthly",
        billingLabel: "月付",
        price: 48,
        currency: "CNY",
        trafficGB: 350,
        multiplierNote: "按 1x 基础倍率折算（折合 ¥0.137/GB）；参考端口 1000 Mbps、8 台设备",
        isUnlimitedTime: false,
        verified: true
      }
    ],
    protocols: ["Shadowsocks", "Trojan", "Hysteria2"],
    regions: ["香港", "台湾", "日本", "新加坡", "美国", "英国", "韩国"],
    deviceLimit: "5–8 台设备并发",
    aiSupport: ["参考资料标注支持 ChatGPT、Claude、Midjourney、Gemini、Copilot（尚未独立实测）"],
    streamingSupport: ["参考资料标注支持 Netflix 4K、Disney+、YouTube Premium、HBO Max（尚未独立实测）"],
    advantages: [
      "IEPL 纯专线架构并支持 Hysteria2 弱网提速协议，兼顾专线与协议多样性",
      "并发设备配额较宽裕（5–8 台），适合多设备个人与小家庭使用",
      "节点覆盖 7 大热门地区（含英、韩），AI 与流媒体场景覆盖面广"
    ],
    disadvantages: [
      "起步月付 ¥24 高于普通中转平价机场",
      "不支持免费试用，建议首月购入门版实测本地晚高峰表现"
    ],
    suitableFor: ["跨境办公、多设备个人与重度 AI 工具使用者", "愿为 IEPL 纯专线与高并发设备支付合理预算的用户"],
    scenarios: ["premium", "stable", "ai", "streaming"],
    sources: [
      "资费与流量提取自参考站 https://jiediantuijian.shop/airport/yinxingren/（2026-12-03）",
      "核验状态：参考公开资费整理，尚未完成本站独立实测"
    ],
    lastVerified: "2026-12-03",
    testStatus: "official-data",
    verificationNote: "资费、流量与多协议规格来自公开资料整理，本站不虚构晚高峰测速数值。"
  },
  {
    id: "feiv",
    name: "飞V",
    slug: "feiv",
    shortTagline: "¥4.9/月超低门槛 + ¥29/200GB 不限时",
    description:
      "以极低试错门槛和罕见不限时流量包为核心特色的优化线路机场：月付仅 ¥4.9/月起含 100GB 流量，同时提供 ¥29/200GB 不限时流量包，非常适合新手入门与备用容灾。",
    affiliateUrl: "https://varnexa.flyvaff.com/#/?code=Ks7qO8qe",
    startingPrice: 4.9,
    startingBillingLabel: "月付（另有不限时 ¥29/200GB）",
    currency: "CNY",
    lineType: "优化线路（参考资料）",
    plans: [
      {
        name: "轻量入门版（月付）",
        billingCycle: "monthly",
        billingLabel: "月付",
        price: 4.9,
        currency: "CNY",
        trafficGB: 100,
        multiplierNote: "按 1x 基础倍率折算（折合 ¥0.049/GB）；参考端口 300 Mbps、3 台设备",
        isUnlimitedTime: false,
        verified: true
      },
      {
        name: "不限时海量版（按量不限时长）",
        billingCycle: "pay-as-you-go",
        billingLabel: "不限时按量",
        price: 29,
        currency: "CNY",
        trafficGB: 200,
        multiplierNote: "按 1x 基础倍率折算（折合 ¥0.145/GB）；5 台设备，流量不按月清零",
        isUnlimitedTime: true,
        verified: true,
        notes: "不限时流量包单独核算，不与月付套餐混合排序"
      }
    ],
    protocols: ["Trojan", "V2Ray"],
    regions: ["香港", "台湾", "日本", "新加坡", "美国"],
    deviceLimit: "3–5 台设备并发",
    aiSupport: ["参考资料标注支持 ChatGPT、Claude（尚未独立实测）"],
    streamingSupport: ["参考资料标注支持 YouTube HD、Bilibili 港澳台（尚未独立实测）"],
    advantages: [
      "¥4.9/月 100GB 属于极低入门门槛，新手试错成本极小",
      "同时提供 ¥29/200GB 不限时流量包，非常适合作为第二条应急备用梯子",
      "支持主流 Trojan 与 V2Ray 协议，主流客户端配置顺畅"
    ],
    disadvantages: [
      "非纯内网专线定位，晚高峰带宽与极限速率相对有限",
      "节点总数与冷门地区覆盖相比中高端专线更精简"
    ],
    suitableFor: ["极低预算的学生党与零基础新手", "需要低成本不限时备用线路防止主力断连的用户"],
    scenarios: ["budget", "beginner"],
    sources: [
      "资费与流量提取自参考站 https://jiediantuijian.shop/airport/feiv/（2026-12-03）",
      "核验状态：参考公开资费整理，尚未完成本站独立实测"
    ],
    lastVerified: "2026-12-03",
    testStatus: "official-data",
    verificationNote: "已严格区分 ¥4.9 月付版与 ¥29/200GB 不限时流量包，不含虚构网速评分。"
  },
  {
    id: "laddercloud",
    name: "梯子云 LadderCloud",
    slug: "laddercloud",
    shortTagline: "优化中转/专线 · ¥25/月起 125GB",
    description:
      "采用优化中转与专线结合架构的弹性大流量机场，月付 ¥25/月起含 125GB 流量，海量专线版 ¥48/月含 350GB（公开说明高阶方案可达 500GB），协议覆盖 SS/Trojan/V2Ray。",
    affiliateUrl: "https://varnexa.ladderaff.com/#/?code=eC6eLAbq",
    startingPrice: 25,
    startingBillingLabel: "月付",
    currency: "CNY",
    lineType: "优化中转 / 专线结合架构（参考资料）",
    plans: [
      {
        name: "中转基础版（月付）",
        billingCycle: "monthly",
        billingLabel: "月付",
        price: 25,
        currency: "CNY",
        trafficGB: 125,
        multiplierNote: "按 1x 基础倍率折算（折合 ¥0.200/GB）；参考端口 500 Mbps、4 台设备",
        isUnlimitedTime: false,
        verified: true
      },
      {
        name: "海量专线版（月付）",
        billingCycle: "monthly",
        billingLabel: "月付",
        price: 48,
        currency: "CNY",
        trafficGB: 350,
        multiplierNote: "按 1x 基础倍率折算（折合 ¥0.137/GB）；参考端口 1000 Mbps、6 台设备",
        isUnlimitedTime: false,
        verified: true
      }
    ],
    protocols: ["Shadowsocks", "Trojan", "V2Ray"],
    regions: ["香港", "台湾", "日本", "新加坡", "美国", "英国"],
    deviceLimit: "4–6 台设备并发",
    aiSupport: ["参考资料标注支持 ChatGPT、Claude、Gemini（尚未独立实测）"],
    streamingSupport: ["参考资料标注支持 Netflix、Disney+、YouTube Premium（尚未独立实测）"],
    advantages: [
      "中转与专线结合并兼顾大流量升级空间，高阶方案带宽上限高",
      "支持 Shadowsocks、Trojan、V2Ray 三种协议，客户端适配广泛",
      "覆盖香港、台湾、日本、新加坡、美国与英国六大主流区域"
    ],
    disadvantages: [
      "入门基础版折合 ¥0.200/GB，单价优势集中在高阶大流量档位",
      "不含超低价体验月付或按量不限时包"
    ],
    suitableFor: ["每月流量需求在 125GB–350GB+ 的中重度下载与办公用户", "希望多协议兼容并保留高流量升级空间的进阶用户"],
    scenarios: ["stable", "streaming", "ai"],
    sources: [
      "资费与流量提取自参考站 https://jiediantuijian.shop/airport/laddercloud/（2026-12-03）",
      "核验状态：参考公开资费整理，尚未完成本站独立实测"
    ],
    lastVerified: "2026-12-03",
    testStatus: "official-data",
    verificationNote: "套餐价格与流量依据公开参考资料提取，本站尚未进行实机晚高峰测试。"
  },
  {
    id: "wavenet",
    name: "浪网 WaveNet",
    slug: "wavenet",
    shortTagline: "自研优化线路 · ¥30/月起 150GB · 5–8 设备",
    description:
      "定位进阶与多设备人群的自研客户端优化线路服务，采用 VLESS 与 Trojan 先进协议，入门月付 ¥30/月含 150GB、旗舰版 ¥58/月含 360GB，覆盖港台日新美英德七大地区。",
    affiliateUrl: "https://varnexa.wavenetaff.com/#/?code=8fwQQBdy",
    startingPrice: 30,
    startingBillingLabel: "月付",
    currency: "CNY",
    lineType: "自研客户端优化线路（参考资料）",
    plans: [
      {
        name: "自研优化版（月付）",
        billingCycle: "monthly",
        billingLabel: "月付",
        price: 30,
        currency: "CNY",
        trafficGB: 150,
        multiplierNote: "按 1x 基础倍率折算（折合 ¥0.200/GB）；参考端口 600 Mbps、5 台设备",
        isUnlimitedTime: false,
        verified: true
      },
      {
        name: "自研旗舰版（月付）",
        billingCycle: "monthly",
        billingLabel: "月付",
        price: 58,
        currency: "CNY",
        trafficGB: 360,
        multiplierNote: "按 1x 基础倍率折算（折合 ¥0.161/GB）；参考端口 1000 Mbps、8 台设备",
        isUnlimitedTime: false,
        verified: true
      }
    ],
    protocols: ["VLESS", "Trojan"],
    regions: ["香港", "台湾", "日本", "新加坡", "美国", "英国", "德国"],
    deviceLimit: "5–8 台设备并发",
    aiSupport: ["参考资料标注支持 ChatGPT Plus、Claude、Perplexity（尚未独立实测）"],
    streamingSupport: ["参考资料标注支持 Netflix 4K、Disney+、YouTube 4K（尚未独立实测）"],
    advantages: [
      "同时覆盖英国与德国等欧洲热门区域，适合跨境学术研究与欧区业务",
      "支持 5–8 台设备并发，起步即配 150GB 流量与 600 Mbps 参考端口",
      "兼顾自研客户端易用性与 VLESS/Trojan 现代协议"
    ],
    disadvantages: [
      "¥30/月起步价高于多数入门机场，定位偏向进阶与办公人群",
      "每 GB 标称单价（¥0.161–¥0.200）并非低价冲量路线"
    ],
    suitableFor: ["需要欧洲（英/德）与亚太美多区覆盖的办公及科研用户", "设备数较多（5–8 台）且看重体验预算充足的进阶用户"],
    scenarios: ["premium", "stable", "ai", "streaming"],
    sources: [
      "资费与流量提取自参考站 https://jiediantuijian.shop/airport/wavenet/（2026-12-03）",
      "核验状态：参考公开资费整理，尚未完成本站独立实测"
    ],
    lastVerified: "2026-12-03",
    testStatus: "official-data",
    verificationNote: "资费、流量与多地区参数来源于公开资料整理，尚未执行本站独立测速。"
  },
  {
    id: "lingdongcloud",
    name: "灵动云",
    slug: "lingdongcloud",
    shortTagline: "优化节点加速 · ¥20/月起 100GB · Trojan",
    description:
      "主打均衡实用与清晰档位结构的优化节点机场，提供 ¥20/月（100GB）与 ¥36/月（260GB）两档月付方案，采用 Trojan 与 Shadowsocks 协议，适合稳妥的常规代理使用。",
    affiliateUrl: "https://varnexa.lingdongaff.com/#/?code=kd4yTgUr",
    startingPrice: 20,
    startingBillingLabel: "月付",
    currency: "CNY",
    lineType: "优化节点加速架构（参考资料）",
    plans: [
      {
        name: "均衡基础版（月付）",
        billingCycle: "monthly",
        billingLabel: "月付",
        price: 20,
        currency: "CNY",
        trafficGB: 100,
        multiplierNote: "按 1x 基础倍率折算（折合 ¥0.200/GB）；参考端口 400 Mbps、4 台设备",
        isUnlimitedTime: false,
        verified: true
      },
      {
        name: "畅享月付版（月付）",
        billingCycle: "monthly",
        billingLabel: "月付",
        price: 36,
        currency: "CNY",
        trafficGB: 260,
        multiplierNote: "按 1x 基础倍率折算（折合 ¥0.138/GB）；参考端口 800 Mbps、6 台设备",
        isUnlimitedTime: false,
        verified: true
      }
    ],
    protocols: ["Trojan", "Shadowsocks"],
    regions: ["香港", "台湾", "日本", "新加坡", "美国"],
    deviceLimit: "4–6 台设备并发",
    aiSupport: ["参考资料标注支持 ChatGPT、Claude（尚未独立实测）"],
    streamingSupport: ["参考资料标注支持 Netflix、YouTube 4K、Disney+（尚未独立实测）"],
    advantages: [
      "采用 Trojan 与 Shadowsocks 成熟协议组合，全平台客户端兼容性极佳",
      "100GB 与 260GB 档位透明清晰，进阶版单价 ¥0.138/GB",
      "无复杂隐藏规则，适合偏好简洁实用配置的日常用户"
    ],
    disadvantages: [
      "日常促销折扣活动相对较少",
      "节点地区集中在核心 5 地，欧洲小众地区较少"
    ],
    suitableFor: ["偏好 Trojan/SS 通用协议与清晰月付档位的日常用户", "以学习查资料、AI 对话和常规流媒体为主的个人用户"],
    scenarios: ["beginner", "ai", "streaming"],
    sources: [
      "资费与流量提取自参考站 https://jiediantuijian.shop/airport/lingdongcloud/（2026-12-03）",
      "核验状态：参考公开资费整理，尚未完成本站独立实测"
    ],
    lastVerified: "2026-12-03",
    testStatus: "official-data",
    verificationNote: "资费与协议参数来源于公开参考整理，不含虚构测速评分。"
  },
  {
    id: "quanqiuyun",
    name: "全球云",
    slug: "quanqiuyun",
    shortTagline: "中转优化架构 · ¥20/月起 120GB · VLESS/Trojan",
    description:
      "采用深度中转优化架构与 VLESS/Trojan 双协议的均衡型机场，经典月付 ¥20/月含 120GB 流量，海量版 ¥38/月含 300GB，适合追求稳定中转与合理容量的个人用户。",
    affiliateUrl: "https://sswdh.gcvipaff.com/#/?code=8N1mSmYo",
    startingPrice: 20,
    startingBillingLabel: "月付",
    currency: "CNY",
    lineType: "中转优化架构（参考资料）",
    plans: [
      {
        name: "中转经典版（月付）",
        billingCycle: "monthly",
        billingLabel: "月付",
        price: 20,
        currency: "CNY",
        trafficGB: 120,
        multiplierNote: "按 1x 基础倍率折算（折合 ¥0.167/GB）；参考端口 500 Mbps、4 台设备",
        isUnlimitedTime: false,
        verified: true
      },
      {
        name: "中转海量版（月付）",
        billingCycle: "monthly",
        billingLabel: "月付",
        price: 38,
        currency: "CNY",
        trafficGB: 300,
        multiplierNote: "按 1x 基础倍率折算（折合 ¥0.127/GB）；参考端口 800 Mbps、6 台设备",
        isUnlimitedTime: false,
        verified: true
      }
    ],
    protocols: ["VLESS", "Trojan"],
    regions: ["香港", "台湾", "日本", "新加坡", "美国"],
    deviceLimit: "4–6 台设备并发",
    aiSupport: ["参考资料标注支持 ChatGPT、Claude（尚未独立实测）"],
    streamingSupport: ["参考资料标注支持 Netflix、Disney+、YouTube 4K（尚未独立实测）"],
    advantages: [
      "120GB 起步配额均衡实用，海量版 ¥38/月 300GB 折合 ¥0.127/GB",
      "支持 VLESS 与 Trojan 双现代加密协议，连接灵活",
      "深度优化中转架构在常见亚太与美区节点下保持良好可用度"
    ],
    disadvantages: [
      "相比纯内网专线架构，极端晚高峰延迟可能略高",
      "未提供不限时按量流量包，建议按月按需订阅"
    ],
    suitableFor: ["预算在 ¥20–40 区间、看重 120GB–300GB 实用流量的个人用户", "习惯使用 VLESS / Trojan 协议客户端的日常用户"],
    scenarios: ["beginner", "ai", "streaming"],
    sources: [
      "资费与流量提取自参考站 https://jiediantuijian.shop/airport/quanqiuyun/（2026-12-03）",
      "核验状态：参考公开资费整理，尚未完成本站独立实测"
    ],
    lastVerified: "2026-12-03",
    testStatus: "official-data",
    verificationNote: "价格、流量与协议参数来源于公开参考整理，实际速度以个人本地网络月付验证为准。"
  }
];
