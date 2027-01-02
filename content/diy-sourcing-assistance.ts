import type { LocalizedText } from "@/content/types";

export const FOSHAN_WHATSAPP_NUMBER = "8613392247649";
export const FOSHAN_WHATSAPP_DISPLAY = "+86 133 9224 7649";
export const FOSHAN_WHATSAPP_LINK = (text: string) =>
  `https://api.whatsapp.com/send?phone=${FOSHAN_WHATSAPP_NUMBER}&text=${encodeURIComponent(text)}`;

export type PitfallContrast = {
  id: string;
  numeral: string;
  shortTab: LocalizedText;
  title: LocalizedText;
  subtitle: LocalizedText;
  badImage: string;
  badAlt: LocalizedText;
  badLabel: LocalizedText;
  badDetail: LocalizedText;
  metricBefore: LocalizedText;
  goodImage: string;
  goodAlt: LocalizedText;
  goodLabel: LocalizedText;
  goodDetail: LocalizedText;
  metricAfter: LocalizedText;
  proTip: LocalizedText;
};

export type ModuleCode = "M1" | "M2" | "M3" | "M4" | "M5" | "M6";

export type ServiceModule = {
  code: ModuleCode;
  phase: LocalizedText;
  title: LocalizedText;
  shortTitle: LocalizedText;
  summary: LocalizedText;
  deliverables: { en: string[]; zh: string[] };
  proInsight: LocalizedText;
  image: string;
  imageAlt: LocalizedText;
  imageCaption: LocalizedText;
};

export type ScopePresetId = "trip" | "remote" | "export";

export type ScopePreset = {
  id: ScopePresetId;
  badge: LocalizedText;
  title: LocalizedText;
  forWhom: LocalizedText;
  duration: LocalizedText;
  modules: ModuleCode[];
  summary: LocalizedText;
};

export type WorkflowStep = {
  number: string;
  timing: LocalizedText;
  title: LocalizedText;
  body: LocalizedText;
};

export type WalkAwayIconKey =
  | "factory"
  | "pricing"
  | "compare"
  | "samples"
  | "milestone"
  | "roadmap";

export type WalkAwayDeliverable = {
  numeral: string;
  icon: WalkAwayIconKey;
  title: LocalizedText;
  tagline: LocalizedText;
  body: LocalizedText;
};

export type RouteScoreKey =
  | "cost"
  | "cohesion"
  | "compliance"
  | "timeSaved"
  | "qcShield";

export type RouteComparisonColumn = {
  id: "local" | "unassisted" | "agent";
  badge: LocalizedText;
  title: LocalizedText;
  highlight?: boolean;
  bestFor: LocalizedText;
  tradeoff: LocalizedText;
  timeDemand: LocalizedText;
  scores: Record<RouteScoreKey, number>;
  points: { en: string[]; zh: string[] };
};

export type ItineraryDay = {
  day: string;
  dayIndex: number;
  hub: LocalizedText;
  hubShort: LocalizedText;
  driveTime: LocalizedText;
  coords: { x: number; y: number };
  title: LocalizedText;
  focusTags: { en: string[]; zh: string[] };
  morningLabel: LocalizedText;
  morning: LocalizedText;
  afternoonLabel: LocalizedText;
  afternoon: LocalizedText;
  outcome: LocalizedText;
};

export type ContainerZoneId = "base" | "mid" | "upper" | "front";

export type ConsolidationCategory = {
  id: string;
  zone: ContainerZoneId;
  icon:
    | "layers"
    | "cabinet"
    | "door"
    | "sofa"
    | "lamp"
    | "bath"
    | "curtain"
    | "sun";
  name: LocalizedText;
  packingSpec: LocalizedText;
  engineeringNote: LocalizedText;
};

export type ContainerZone = {
  id: ContainerZoneId;
  code: string;
  label: LocalizedText;
  position: LocalizedText;
  rule: LocalizedText;
};

export type FaqCategory = "pricing" | "trip" | "shipping";

export type DiyFaqItem = {
  category: FaqCategory;
  question: LocalizedText;
  answer: LocalizedText;
};

export type RelatedNavCard = {
  href: string;
  tag: LocalizedText;
  label: LocalizedText;
  description: LocalizedText;
};

export const diySourcingContent = {
  meta: {
    title: {
      en: "China Sourcing Agent & Guided Foshan Buying Trip",
      zh: "中国建材家具采购代理与佛山专车陪同看厂服务 — 选厂、合同护航、验货与拼柜出口"
    },
    description: {
      en: "Source directly from verified Foshan manufacturers with an experienced local buying partner. Decoropic offers guided 5-day factory sourcing trips, transparent factory-level pricing, milestone contract protection, pre-shipment QC, and container consolidation.",
      zh: "携手佛山本地资深采购伙伴，直达珠三角认证源头工厂。Decoropic 提供 5 天高效专车看厂行程、透明工厂级报价、合同与节点风控、驻厂验货及多厂集货拼柜出口服务。"
    }
  },
  hero: {
    eyebrow: {
      en: "Foshan Buying Partner · Since 1999 · 1,000+ Vetted Factories",
      zh: "佛山本地采购代理伙伴 · 1999 年入行 · 1,000+ 严选源头工厂"
    },
    h1: {
      en: "Source Direct at Factory Level—Guided by Your Foshan Partner.",
      zh: "直达佛山制造源头，由资深本地伙伴全程护航。"
    },
    subtitle: {
      en: "Fly in for a structured 5-day Greater Bay Area buying trip, or let our Shunde headquarters manage remote sample-box sourcing, pre-shipment QC, and full-cube 40HQ export.",
      zh: "无论是亲飞佛山开启 5 天结构化看厂行程，还是委托顺德总部远程寄样代采、驻厂验货与 40HQ 满柜集运，我们将复杂跨品类采购化繁为简。"
    },
    heroImage: "/images/diy-sourcing/hero-villa-salon.jpg",
    heroImageAlt: {
      en: "Cohesive architectural villa living room finished with coordinated stone, walnut millwork, lighting and custom furniture sourced from Foshan, China",
      zh: "采用佛山一站式协调采购的石材、胡桃木定制木作、灯光与家具落地的现代别墅客厅实景"
    },
    heroCaption: {
      en: "One cohesive architectural vision—from Foshan factory floor to your overseas site.",
      zh: "从佛山制造源头到海外项目现场，让整屋风格、尺寸与品质严丝合缝。"
    },
    primaryCta: {
      en: "Free Pre-Trip Review",
      zh: "免费行前图纸评估"
    },
    whatsappCta: {
      en: "WhatsApp Foshan HQ",
      zh: "WhatsApp 直连总部"
    },
    whatsappMessage: {
      en: "Hi Decoropic Foshan team, I'm planning China building materials / furniture sourcing and would like a free pre-trip floor plan review.",
      zh: "您好 Decoropic 佛山团队，我正在规划中国建材家具采购 / 佛山看厂行程，想发平面图免费评估。"
    },
    kpis: [
      {
        value: 26,
        suffix: "+",
        label: { en: "Years in Materials & Trade", zh: "年建材与国贸双经验" }
      },
      {
        value: 1000,
        suffix: "+",
        label: { en: "Vetted Guangdong Factories", zh: "家珠三角严选合作工厂" }
      },
      {
        value: 5,
        suffix: " Days",
        label: { en: "Focused Foshan Buying Loop", zh: "天结构化看厂封样闭环" }
      },
      {
        value: 100,
        suffix: "%",
        label: { en: "Pre-Balance Factory QC", zh: "尾款前驻厂实拍质检" }
      }
    ]
  },
  pitfalls: {
    eyebrow: {
      en: "01 · Interactive Before / After Evidence Lab",
      zh: "01 · 实地对比实验室：拖动画布直击四大采购真相"
    },
    title: {
      en: "Drag to Compare: Blind Self-Sourcing vs. Structured Foshan Execution",
      zh: "左右滑动对比：孤军盲逛 vs. 佛山体系化护航"
    },
    intro: {
      en: "Over 26 years we have seen capable owners fly to China with clear taste—only to lose weeks and tens of thousands of dollars to four preventable engineering gaps. Slide each case below to inspect the exact difference.",
      zh: "逾 26 年间，我们见过无数极具品味的海外业主亲飞中国选材，却在以下四个高频工程环节付出高昂隐性代价。切换标签并拖动对比条，直观查看差异。"
    },
    items: [
      {
        id: "design-fit",
        numeral: "01",
        shortTab: { en: "Style & Millimeter Fit", zh: "风格与毫米级尺寸" },
        title: {
          en: "Style Clashes & Millimeter Sizing Errors",
          zh: "风格割裂与定制尺寸失准"
        },
        subtitle: {
          en: "Room-by-room showroom hopping creates clashing wood tones, incompatible voltage/plumbing specs, and unfixable wall gaps.",
          zh: "跨店零散下单极易造成色温纹理冲突、水电接口不兼容与靠墙缝隙。"
        },
        badImage: "/images/diy-sourcing/pitfall-wall-gap.jpg",
        badAlt: {
          en: "Unplanned DIY cabinet installation showing mismatched tile and wood finishes and a 7cm gap against the wall",
          zh: "缺乏统一深化设计导致的瓷砖与木饰面色差冲突及定制柜靠墙明显空隙反面实景"
        },
        badLabel: { en: "Without Coordination", zh: "零散自采风险" },
        badDetail: {
          en: "Clashing warm/cool tones and a 7 cm cabinet-to-wall gap that local crews cannot patch cleanly.",
          zh: "材质色温打架、收口粗糙，靠墙留出约 7cm 空隙，海外现场难以补救。"
        },
        metricBefore: { en: "7 cm unfixable wall gap", zh: "7 cm 靠墙失误缝隙" },
        goodImage: "/images/diy-sourcing/solution-flush-fit.jpg",
        goodAlt: {
          en: "Cohesive walnut cabinetry and coordinated warm stone flooring installed flush against the wall with zero gap",
          zh: "经深化审核后整体色系和谐、胡桃木定制柜紧贴墙面严丝合缝的正面落地效果"
        },
        goodLabel: { en: "Decoropic Detailing", zh: "Decoropic 深化统筹" },
        goodDetail: {
          en: "Unified finish board plus verified CAD elevations ensure cabinetry lands wall-to-wall flush.",
          zh: "同桌主材色板定调 + CAD 施工尺寸复核，确保木作落地严丝合缝。"
        },
        metricAfter: { en: "±2 mm flush CAD tolerance", zh: "±2 mm 毫米级精准收口" },
        proTip: {
          en: "Engineering Rule: Never place custom cabinetry orders from raw architectural floor plans—always verify finished plaster thickness, skirting height, and 110V/220V outlet cutouts first.",
          zh: "工程避坑要点：切勿直接按原始建筑毛坯图下定制柜单——必须先核定粉刷找平厚度、踢脚线高度及目的国水电点位。"
        }
      },
      {
        id: "factory-matching",
        numeral: "02",
        shortTab: { en: "Factory Tier & MOQ", zh: "厂级匹配与小单门槛" },
        title: {
          en: "Walk-In MOQ Rejections & Tier Mismatch",
          zh: "零散小单拒接与厂家定位错配"
        },
        subtitle: {
          en: "Foshan has tens of thousands of showrooms. Single-villa buyers struggle to separate real export plants from trading stalls—or hit MOQ walls.",
          zh: "佛山展厅数以万计，单套别墅买手既难辨真假源头厂，又常因起订量门槛吃闭门羹。"
        },
        badImage: "/images/diy-sourcing/pitfall-factory-mismatch.jpg",
        badAlt: {
          en: "Cluttered table of mismatched low-grade and overpriced samples representing unvetted factory sourcing",
          zh: "工艺标准、材质等级与项目预算严重错配的杂乱样品桌面反面展示"
        },
        badLabel: { en: "Blind Walk-Ins", zh: "盲逛市场错配" },
        badDetail: {
          en: "Days lost visiting showrooms whose quality grade, export readiness, or lead time never fits your project.",
          zh: "耗时数日奔波，却屡屡碰到工艺等级、出口能力或交期完全不匹配的展厅。"
        },
        metricBefore: { en: "2–3 weeks lost in malls", zh: "白耗 2–3 周逛批发城" },
        goodImage: "/images/diy-sourcing/solution-factory-match.jpg",
        goodAlt: {
          en: "Standardized four-slot architectural material tray aligned to target quality grade and budget",
          zh: "依据项目质量标准与期望成本精准筛选的四槽标准化主材对标样板盒正面展示"
        },
        goodLabel: { en: "Vetted Shortlist", zh: "精准源头厂对标" },
        goodDetail: {
          en: "Compare 2–3 pre-qualified export factories per category—matched to your exact spec tier and villa/hotel volume.",
          zh: "每品类直推 2–3 家实地核验、愿配合单套别墅或酒店工程量的源头厂横向比样。"
        },
        metricAfter: { en: "2–3 matched plants / category", zh: "每品类 2–3 家精准对口" },
        proTip: {
          en: "Insider Insight: The best Foshan production factories rarely rent prime mall storefronts—they sit in Nanzhuang, Shunde, and industrial parks and cooperate readily through trusted long-term partners.",
          zh: "行内真相：真正高质价比的佛山源头制造厂极少在大卖场租临街铺位，而是扎根南庄与顺德工业园，更信赖有长期出口履约记录的本地合作方。"
        }
      },
      {
        id: "container-loading",
        numeral: "03",
        shortTab: { en: "40HQ Cube & Breakage", zh: "满柜配载与防破损" },
        title: {
          en: "Wasted Container Air & Sea-Transit Breakage",
          zh: "装柜空间浪费与海运货损"
        },
        subtitle: {
          en: "Uncoordinated suppliers book separate LCL shipments or stack heavy stone over fragile glass, wasting freight and shattering finishes mid-voyage.",
          zh: "十余家厂交期不一、非专业散装，轻则多交数千美元海运费，重则岩板玻璃途中碎裂。"
        },
        badImage: "/images/diy-sourcing/pitfall-container-damage.jpg",
        badAlt: {
          en: "Poorly packed shipping container with wasted overhead air space and cracked marble slabs and glass",
          zh: "装柜计算失准导致顶部大量空置、岩板玻璃在海运中倾倒破损的反面实景"
        },
        badLabel: { en: "Uncoordinated Load", zh: "非专业散装风险" },
        badDetail: {
          en: "Paying ocean freight for empty upper cube while heavy porcelain crushes fragile cabinetry and glass.",
          zh: "顶部大量空间闲置白付运费，重轻混放颠簸导致石材玻璃破损且跨国索赔无门。"
        },
        metricBefore: { en: "20–30% wasted cube + cracks", zh: "20–30% 容积浪费与破损" },
        goodImage: "/images/diy-sourcing/solution-container-full.jpg",
        goodAlt: {
          en: "Professionally loaded 40HQ shipping container with fumigated wooden crates, A-frames and ratchet straps maximizing cube",
          zh: "精细核算配柜并采用熏蒸木箱、重轻分层及拉紧绑带满柜出运的正面实景"
        },
        goodLabel: { en: "Foshan Hub Full-Cube", zh: "佛山总仓精算满柜" },
        goodDetail: {
          en: "Single-hub consolidation with A-frame stone bracing, IPPC fumigated crates, heavy-bottom/light-top stacking, and full-cube efficiency.",
          zh: "佛山总仓统一集货验放，结合 A 字铁架、IPPC 熏蒸木箱与重下轻上精算配载，降本防损。"
        },
        metricAfter: { en: "92%+ cube utilization · braced", zh: "92%+ 满载率 · 全程加固" },
        proTip: {
          en: "Export Math: A 40HQ holds ~68 CBM and ~26.5 metric tons max. Blending heavy tiles (low volume, high weight) with bulky furniture (high volume, low weight) maximizes every freight dollar.",
          zh: "海运配载干货：标准 40HQ 容积约 68 立方、限重约 26.5 吨；将高重低体的瓷砖石材与轻泡家具精准混装，可显著摊薄单件综合海运成本。"
        }
      },
      {
        id: "site-install",
        numeral: "04",
        shortTab: { en: "Overseas Install", zh: "海外现场落地" },
        title: {
          en: "Arrival Confusion & Stalled Site Installation",
          zh: "到货混杂难辨与现场安装卡壳"
        },
        subtitle: {
          en: "Unlabeled flat-pack crates and Chinese-only manuals leave overseas crews guessing—delaying project handover by weeks.",
          zh: "满地中文贴纸、缺少房间编号与英文施工图，导致当地施工队无从下手、工期拖延。"
        },
        badImage: "/images/diy-sourcing/pitfall-install-stalled.jpg",
        badAlt: {
          en: "Stalled overseas renovation site with unlabeled cabinet panels and missing hardware scattered on the floor",
          zh: "缺乏房间编码与英文安装图纸导致满地无标签板件、海外工地被迫停工的反面实景"
        },
        badLabel: { en: "Unlabeled Crates", zh: "到货无指引卡壳" },
        badDetail: {
          en: "Local installers cannot map panels to rooms or resolve hardware questions across time zones.",
          zh: "当地工人分不清板件归属与安装顺序，跨时区沟通售后极度困难。"
        },
        metricBefore: { en: "Weeks of site rework", zh: "数周窝工与返工延误" },
        goodImage: "/images/diy-sourcing/solution-install-cad.jpg",
        goodAlt: {
          en: "Organized villa site workbench displaying numbered English CAD shop drawings alongside room-coded export crates",
          zh: "现场工位整齐摊开英文编号 CAD 安装图纸与按房间编码分装木箱的正面落地场景"
        },
        goodLabel: { en: "Room-Coded + Live Video", zh: "分房编号 + 远程指导" },
        goodDetail: {
          en: "Every crate carries English room codes paired with itemized CAD install sheets and live Foshan engineer video support.",
          zh: "逐房逐件英文编码贴唛，配套英文安装节点图与佛山工程师实时视频答疑。"
        },
        metricAfter: { en: "Room-by-room plug-and-install", zh: "按房号拆箱顺畅安装" },
        proTip: {
          en: "Site Readiness: Packing hardware bags separately inside labeled Room-ID master boxes (e.g., RM-201-MASTER) prevents small hinges and screws from disappearing during site unpacking.",
          zh: "工地防丢秘诀：将每间房的铰链、拉手与螺丝单独封装于带房号标识的五金总箱（如 RM-201），彻底杜绝拆箱丢件。"
        }
      }
    ] satisfies PitfallContrast[]
  },
  decisionMatrix: {
    eyebrow: {
      en: "02 · Sourcing Route Comparison & Core Deliverables",
      zh: "02 · 采购模式量化对比与六大确定性交付"
    },
    title: {
      en: "Compare All Three Routes—and See Exactly What You Walk Away With",
      zh: "三种采购路径一图看懂，外加六大可落地交付成果"
    },
    subtitle: {
      en: "Select a dimension or hover any deliverable card below to inspect how factory-direct sourcing with a Foshan partner compares against local retail or going solo.",
      zh: "横向查看三种渠道在五大核心指标上的真实表现；悬停或点击下方六大交付卡片，翻转查看落地标准。"
    },
    scoreLabels: {
      cost: { en: "Factory-Direct Value", zh: "源头采购性价比" },
      cohesion: { en: "Whole-House Design Cohesion", zh: "全屋风格与配色统一" },
      compliance: { en: "Voltage / MEP Spec Accuracy", zh: "水电电压标准精准度" },
      timeSaved: { en: "Buyer Time Efficiency", zh: "业主时间精力节省" },
      qcShield: { en: "Pre-Shipment QC & Packing", zh: "驻厂验货与防损保障" }
    } satisfies Record<RouteScoreKey, LocalizedText>,
    columns: [
      {
        id: "local",
        badge: { en: "Small / Urgent Needs", zh: "适合小体量或现货急单" },
        title: { en: "Local Retail & Stockists", zh: "目的国本地展厅现货" },
        bestFor: {
          en: "Single-room updates or urgent same-week replacements.",
          zh: "单间局部翻新或一周内急需提货的零星补货。"
        },
        tradeoff: {
          en: "Retail overhead, overseas warehousing markups & limited bespoke finishes.",
          zh: "含本地门店与仓储溢价，且全屋深度定制与跨品类搭配选择有限。"
        },
        timeDemand: { en: "1–3 Days Local", zh: "本地 1–3 天提货" },
        scores: { cost: 2, cohesion: 3, compliance: 4, timeSaved: 4, qcShield: 3 },
        points: {
          en: [
            "Immediate local viewing and pickup",
            "Retail pricing absorbs overseas showroom & stock overhead",
            "Standard stock limits bespoke whole-project styling"
          ],
          zh: [
            "即看即提，适合工期极紧的现货采购",
            "终端售价包含海外仓储、周转与展厅运营成本",
            "以常规现货为主，全屋深度定制空间有限"
          ]
        }
      },
      {
        id: "unassisted",
        badge: { en: "High Self-Management Load", zh: "高精力自管 · 适合资深买手" },
        title: { en: "Solo China Trip / Online DIY", zh: "独立赴华或自主线上寻源" },
        bestFor: {
          en: "Experienced trade buyers with 2–3+ free weeks and fluent factory contacts.",
          zh: "熟悉珠三角产区、拥有 2–3 周充裕时间与稳定工厂资源的资深买手。"
        },
        tradeoff: {
          en: "High MOQ friction, unverified specs & coordinating 10+ factories alone.",
          zh: "小单易遭拒、需自行核对出口水电参数并跨十余家厂跟单验货拼柜。"
        },
        timeDemand: { en: "14–25+ Days Effort", zh: "耗费 14–25+ 天精力" },
        scores: { cost: 3, cohesion: 2, compliance: 2, timeSaved: 1, qcShield: 2 },
        points: {
          en: [
            "Full autonomy across thousands of showrooms",
            "Self-verifying voltage, plumbing & export compliance",
            "You chase 10+ factories, QC & container consolidation solo"
          ],
          zh: [
            "自主自由度高，适合长期深耕产地的买手",
            "需自行把关目的国电压水电规范与深化尺寸",
            "多厂催期、验货与拼柜全由个人独立承担"
          ]
        }
      },
      {
        id: "agent",
        badge: { en: "Factory-Direct + Local Execution", zh: "推荐 · 源头直连 + 全程护航" },
        title: { en: "Decoropic Foshan Partner", zh: "携手 Decoropic 佛山伙伴" },
        highlight: true,
        bestFor: {
          en: "Whole villas, boutique hotels & developments seeking factory-level value without chaos.",
          zh: "整套别墅、精品酒店及开发项目：直享源头工厂价，免去跨国失控风险。"
        },
        tradeoff: {
          en: "Modest, transparent scope-based service fee agreed in writing upfront.",
          zh: "仅收取按所选模块书面确认的小额合理专业服务费，无隐性绑定。"
        },
        timeDemand: { en: "5 Focused Days (or Remote)", zh: "5 天高效行程（或远程）" },
        scores: { cost: 5, cohesion: 5, compliance: 5, timeSaved: 5, qcShield: 5 },
        points: {
          en: [
            "Direct access to 1,000+ vetted Foshan, Lecong & Zhongshan plants",
            "Signed master samples + balance released only after on-site QC",
            "Single-hub 40HQ consolidation, fumigated crating & English CAD docs"
          ],
          zh: [
            "直连 1,000+ 家佛山/乐从/中山严选源头工厂与工厂级透明报价",
            "总部签字封样 + 驻厂实拍验货合格后方可放行尾款",
            "佛山总仓满载配柜加固 + 英文分房贴唛与安装图纸"
          ]
        }
      }
    ] satisfies RouteComparisonColumn[],
    deliverablesHeading: {
      en: "Six Tangible Deliverables You Walk Away With (Hover or Tap to Flip)",
      zh: "无论来华看厂或远程代采，您将带走六大硬核成果（悬停或点击翻转查看详情）"
    },
    deliverables: [
      {
        numeral: "01",
        icon: "factory",
        title: { en: "Verified Factory Direct", zh: "直连源头实力工厂" },
        tagline: { en: "Foshan · Lecong · Zhongshan", zh: "佛山 · 乐从 · 中山直访" },
        body: {
          en: "Walk directly into vetted production plants matched to your exact quality tier, customization depth, and single-villa or hotel volume.",
          zh: "直接走进经我们实地核验、且愿深度配合单套别墅与工程单量的源头制造车间，精准匹配工艺档位。"
        }
      },
      {
        numeral: "02",
        icon: "pricing",
        title: { en: "Transparent Factory Quotes", zh: "清晰透明工厂级报价" },
        tagline: { en: "Ex-Factory + Separate Fee", zh: "原厂明细 + 独立服务费" },
        body: {
          en: "Review clear ex-factory project quotations tied to real material specs, with our agreed service fee documented separately in writing.",
          zh: "基于明确材质与工艺参数获取源头工厂级报价；专业服务费单独书面列明，账目清晰便于核算。"
        }
      },
      {
        numeral: "03",
        icon: "compare",
        title: { en: "Side-by-Side Benchmarking", zh: "同品类多厂实物比选" },
        tagline: { en: "2–3 Plants per Category", zh: "每品类 2–3 家横向对标" },
        body: {
          en: "Test cabinet core boards, aluminum wall thickness, glazes, and hardware firsthand across 2–3 shortlisted plants before committing.",
          zh: "亲手核验板材基材、铝材壁厚、釉面质感与阻尼五金，用实物对标而非画册宣传拍板。"
        }
      },
      {
        numeral: "04",
        icon: "samples",
        title: { en: "Archived Master Samples", zh: "总部签字实体封样" },
        tagline: { en: "Binding QC Benchmark", zh: "大货质检铁律依据" },
        body: {
          en: "Every confirmed tile, veneer, stone, and fabric sample is tagged, photographed, and co-signed at our Foshan HQ as the strict QC standard.",
          zh: "所有选定主材在佛山总部编号拍照、双方签字留存实体大样，作为出货前验货的硬性基准。"
        }
      },
      {
        numeral: "05",
        icon: "milestone",
        title: { en: "Milestone Payment Shield", zh: "分阶段付款与合同风控" },
        tagline: { en: "Pay Balance Only After QC", zh: "验货合格再付尾款" },
        body: {
          en: "Orders run on structured bilingual specs and payment gates—final balances are released only after goods pass our on-site factory QC.",
          zh: "中英文技术规格书锁单，严格执行“定金排产 + 驻厂实拍验货合格后放行尾款”，守住主动权。"
        }
      },
      {
        numeral: "06",
        icon: "roadmap",
        title: { en: "Full-Cube Export Roadmap", zh: "精算拼柜与全球出口图" },
        tagline: { en: "20GP / 40HQ Room-Coded", zh: "全套单证 + 分房拆箱图" },
        body: {
          en: "Leave with a synchronized production calendar, Foshan hub consolidation plan, braced container load map, compliant export docs, and room index.",
          zh: "带走各厂交期表、佛山总仓集货计划、20GP/40HQ 加固配柜方案、全套出口单证及按房号拆箱索引。"
        }
      }
    ] satisfies WalkAwayDeliverable[]
  },
  modules: {
    eyebrow: {
      en: "03 · Interactive Modular Scope Workbench (M1 – M6)",
      zh: "03 · 模块化服务自由组合台（M1 – M6 按需选配）"
    },
    title: {
      en: "Pick a Preset Track—or Toggle Only the Modules You Need",
      zh: "一键套用经典模式，或自由勾选您需要的服务模块"
    },
    intro: {
      en: "Zero rigid all-or-nothing packages. Select a preset below or toggle individual modules M1–M6 to preview deliverables and build your tailored scope brief.",
      zh: "拒绝捆绑消费。点击下方三大高频场景预设，或自由勾选 M1–M6 单项模块，实时预览交付内容并生成您的专属沟通清单。"
    },
    feeNote: {
      en: "Modest, scope-based service fee confirmed clearly in writing after we review your floor plans—no hidden obligations.",
      zh: "按您选定的具体模块与工作量，评估平面图后书面确认透明、合理的小额专业服务费，无任何隐性绑定。"
    },
    presets: [
      {
        id: "trip",
        badge: { en: "Most Popular", zh: "来华自采首选" },
        title: { en: "In-Person 5-Day Guided Trip", zh: "亲临佛山 · 5 天专车陪同" },
        forWhom: {
          en: "Villa owners, hoteliers & developers flying to Guangdong for 4–10 days.",
          zh: "计划亲飞广东停留 4–10 天亲自看样拍板的别墅业主、酒店主理人与开发商。"
        },
        duration: { en: "4–7 Days in Foshan", zh: "佛山停留 4–7 天" },
        modules: ["M1", "M2", "M3", "M4", "M5", "M6"],
        summary: {
          en: "Pre-trip CAD & factory shortlist, airport pickup, executive MPV tours, sealed samples, then post-trip QC & export.",
          zh: "行前深化选厂 + 接机与 7 座专车看厂封样 + 您回国后我们留守验货、集货装柜与出口。"
        }
      },
      {
        id: "remote",
        badge: { en: "Zero Travel", zh: "无需飞来中国" },
        title: { en: "Remote Sample-Box Sourcing", zh: "远程寄样 · 视频选厂代采" },
        forWhom: {
          en: "Busy owners & designers who want Foshan factory access from home.",
          zh: "行程紧凑或不便跨国出行、希望居家即可直享佛山源头供应链的业主与设计师。"
        },
        duration: { en: "100% Remote Execution", zh: "全程远程高效协同" },
        modules: ["M1", "M2", "M5", "M6"],
        summary: {
          en: "Cohesive finish scheme, international couriered physical sample boxes, live factory video walkthroughs, QC & export.",
          zh: "图纸深化配色 + 实体主材样板盒国际直寄 + 工厂实时视频验货 + 佛山集货满柜出口。"
        }
      },
      {
        id: "export",
        badge: { en: "Have Suppliers?", zh: "已有供应商？" },
        title: { en: "QC, Consolidation & Export Only", zh: "独立驻厂验货与拼柜出口" },
        forWhom: {
          en: "Experienced buyers who already chose suppliers and need China-side execution.",
          zh: "已自行谈妥部分或全部工厂、需要可靠中国团队负责验货收口与合规装柜的买手。"
        },
        duration: { en: "Production → Port", zh: "生产验货 → 装柜出运" },
        modules: ["M5", "M6"],
        summary: {
          en: "Hand us your supplier list & PIs—we run factory QC, consolidate at our Foshan hub, brace your container & issue docs.",
          zh: "交给我们供应商清单与形式发票——逐厂实拍验货、佛山仓统一集货加固装柜并办妥全套出口单证。"
        }
      }
    ] satisfies ScopePreset[],
    items: [
      {
        code: "M1",
        phase: { en: "Pre-Trip · Engineering", zh: "行前 · 设计深化" },
        title: { en: "Design & Technical Detailing", zh: "整体空间设计与工程深化" },
        shortTitle: { en: "Design & CAD", zh: "设计与深化" },
        summary: {
          en: "Lock style coherence, verified room dimensions, and local voltage/plumbing specs before paying a single deposit.",
          zh: "下单前锁定全屋美学基调、精准施工尺寸及目的国水电电压标准，源头杜绝错买漏买。"
        },
        deliverables: {
          en: [
            "Space planning, 3D concept direction & unified finish palette",
            "Verified CAD elevations, cabinetry/door schedules & BOM takeoff",
            "Destination voltage (110V/220V, 50/60Hz) & plumbing rough-in check"
          ],
          zh: [
            "空间布局梳理、整体风格基调与全屋主材色板统一",
            "核心立面 CAD 深化、定制木作/门窗尺寸清单与工程量核算",
            "目的国电压频率（110V/220V）及水电接口标准前置校核"
          ]
        },
        proInsight: {
          en: "Prevents the #1 overseas mistake: buying fixtures that don't match local voltage or cabinetry that misses wall tolerances.",
          zh: "提前规避海外采购头号雷区：水电电压制式不兼容与现场墙体尺寸偏差。"
        },
        image: "/images/diy-sourcing/foshan-material-salon.jpg",
        imageAlt: {
          en: "Quiet architectural material consultation table with stone, walnut, brass hardware and floor plan blueprints at Decoropic Foshan",
          zh: "Decoropic 佛山总部主材选样室内的石材、木饰面、五金小样与平面深化图纸"
        },
        imageCaption: {
          en: "Foshan material salon — aligning stone, walnut, brass & blueprints on one table before factory orders.",
          zh: "佛山总部主材对标室——石材、木作、五金与蓝图下单前同桌比色定标。"
        }
      },
      {
        code: "M2",
        phase: { en: "Pre-Trip · Sourcing", zh: "行前 · 寻源匹配" },
        title: { en: "Market Research & Vetted Factory Shortlist", zh: "行前深度寻源与精准选厂" },
        shortTitle: { en: "Factory Shortlist", zh: "精准选厂" },
        summary: {
          en: "Arrive in Foshan with matched factory appointments locked in—never wandering wholesale malls guessing who truly manufactures.",
          zh: "抵华前锁定对口实力工厂预约单，告别盲逛卖场与小单吃闭门羹的无效消耗。"
        },
        deliverables: {
          en: [
            "2–3 vetted, export-ready factories per category matched to your tier",
            "Project-volume MOQ coordination via 26+ years of plant relationships",
            "Pre-visit profile/material benchmarks & structured routing calendar"
          ],
          zh: [
            "按品质档位与预算定位，每品类精准筛选并预约 2–3 家源头实力工厂",
            "依托逾 26 年厂区合作关系，破解单套别墅与精品项目的起订量门槛",
            "行前型材与主材初筛对标及高效率看厂动线排期"
          ]
        },
        proInsight: {
          en: "Cuts a typical 3-week exploratory China trip down to 5 high-output decision days.",
          zh: "将原本需要 2–3 周的摸索式采购压缩至 5 天高密度精准拍板。"
        },
        image: "/images/diy-sourcing/foshan-factory-shortlist.jpg",
        imageAlt: {
          en: "Curated Foshan factory benchmark trays displaying marble tiles, thermal-break aluminum window profiles, walnut veneers, brass hardware, calipers, and structured factory itinerary at Decoropic HQ",
          zh: "Decoropic 佛山总部行前选厂对标桌：石材瓷砖样板、断桥铝窗角样、胡桃木饰面、拉丝黄铜五金、游标卡尺与厂区路线排期"
        },
        imageCaption: {
          en: "Pre-trip benchmarking — verifying aluminum wall thickness, veneers & specs before you land.",
          zh: "行前对口厂初筛——抵华前即为您比对铝材壁厚、饰面工艺与考察日程。"
        }
      },
      {
        code: "M3",
        phase: { en: "On-Site · Foshan", zh: "在华 · 专车陪同" },
        title: { en: "Guided Factory Visits & Executive MPV", zh: "佛山选材陪同 + 7 座商务专车" },
        shortTitle: { en: "Guided MPV Tour", zh: "专车看厂" },
        summary: {
          en: "Move smoothly across Foshan, Lecong, and Zhongshan hubs with a bilingual material specialist and dedicated 7-seater MPV.",
          zh: "资深建材双语顾问与舒适 7 座商务专车随行，高效穿梭佛山、乐从与中山各大产业带。"
        },
        deliverables: {
          en: [
            "Dedicated 7-seater executive MPV with driver across Guangdong hubs",
            "Bilingual technical translation on joinery, glazing, hardware & lead times",
            "Structured spec sheet, quote & physical sample logging at every stop"
          ],
          zh: [
            "专属 7 座商务专车接送，高效覆盖佛山陶瓷城、顺德、乐从及中山古镇",
            "专业双语工艺翻译，精准沟通板材、玻璃、五金配置与交期条款",
            "逐站记录明细报价、型号规格与封样编码，避免多厂信息混淆"
          ]
        },
        proInsight: {
          en: "Real technical translation matters: general interpreters rarely know thermal-break PA66 strips, ENF plywood cores, or CRI 90+ drivers.",
          zh: "专业工艺翻译至关重要：普通翻译很难准确传达断桥隔热条、ENF 环保防潮基材或高显指电源等专业技术要求。"
        },
        image: "/images/diy-sourcing/foshan-mpv-showroom.jpg",
        imageAlt: {
          en: "Black seven-seater executive business MPV parked outside a modern stone and glass Foshan architectural building materials showroom",
          zh: "停靠在佛山现代建材展厅门前的黑色 7 座商务接待专车"
        },
        imageCaption: {
          en: "Dedicated 7-seater executive MPV — point-to-point factory routing without transit friction.",
          zh: "专属 7 座商务接待专车——点对点高效穿行各大产区，专注核心选品决策。"
        }
      },
      {
        code: "M4",
        phase: { en: "On-Site · Hospitality", zh: "在华 · 商旅接待" },
        title: { en: "Airport Transfers & Trip Logistics", zh: "机场专车接送与商旅协助" },
        shortTitle: { en: "Airport & Logistics", zh: "接机与商旅" },
        summary: {
          en: "Seamless pickup from Guangzhou Baiyun Airport (CAN) or rail hubs, business hotel curation near Shunde HQ, and local setup.",
          zh: "广州白云机场、高铁枢纽专车迎候，佛山总部周边品质酒店推荐及本地商旅便利指引。"
        },
        deliverables: {
          en: [
            "Private airport / rail pickup & drop-off (Guangzhou CAN & Foshan West)",
            "Curated business hotel options minutes from our Shunde / Lecong HQ",
            "Local SIM, digital payment & daily dining/logistics guidance"
          ],
          zh: [
            "广州白云机场（CAN）及周边高铁枢纽专车接送机服务",
            "佛山顺德/乐从总部周边高品质商旅酒店精选与动线衔接",
            "本地通讯卡、移动支付及日常商旅便利贴心指引"
          ]
        },
        proInsight: {
          en: "Staying near Shunde/Lecong puts you within 20–45 minutes of 90% of Guangdong's architectural material hubs.",
          zh: "下榻顺德乐从核心区，20–45 分钟车程即可辐射 90% 的珠三角核心建材家具基地。"
        },
        image: "/images/diy-sourcing/foshan-airport-welcome.jpg",
        imageAlt: {
          en: "Decoropic bilingual coordinator welcoming an arriving international project client inside a sunlit arrival hall with a private black executive MPV waiting outside",
          zh: "Decoropic 双语礼宾顾问在明亮的抵达大厅热情迎候远道而来的海外项目客户，门外专属黑色商务专车已就位"
        },
        imageCaption: {
          en: "Warm airport concierge greeting — step off your flight directly into your private MPV.",
          zh: "机场专人迎候接驳——落地即享专属商务车与全程无忧行程衔接。"
        }
      },
      {
        code: "M5",
        phase: { en: "Post-Trip · QC & Export", zh: "产后 · 验货出口" },
        title: { en: "Factory QC, Consolidation & Export", zh: "驻厂验货、集货拼柜与报关" },
        shortTitle: { en: "QC & Export", zh: "验货与拼柜" },
        summary: {
          en: "After you fly home, we inspect every batch against sealed samples, consolidate at our Foshan hub, brace your 40HQ, and clear China export.",
          zh: "您放心回国推进工程，我们留守源头逐厂实拍验货、佛山仓统一集货加固装柜并办妥全套合规出口单证。"
        },
        deliverables: {
          en: [
            "On-site factory pre-shipment QC with HD photo & video reports vs. sealed samples",
            "Foshan hub consolidation across 10+ suppliers (incl. optional solar/energy gear)",
            "Volume/weight optimization, IPPC fumigated crating & heavy-bottom/light-top loading",
            "Full export customs clearance, B/L, Packing List, Commercial Invoice & CO"
          ],
          zh: [
            "对照总部封样逐厂驻厂验货，出具高清实拍图文及视频报告，合格放行尾款",
            "佛山总仓多品类统一收货验放（支持协同集货光伏板、逆变器及储能设备）",
            "精细体积重量配载、IPPC 熏蒸木箱加固与重下轻上专业装柜",
            "一站式办妥中国出口报关、海运提单、箱单、商业发票及原产地证"
          ]
        },
        proInsight: {
          en: "Catching a wrong hinge finish or chipped slab in Foshan costs $0 to fix; catching it overseas costs weeks.",
          zh: "在佛山工厂当场拦截色差或磕碰几乎零成本；等到货物运抵海外才发现则代价高昂。"
        },
        image: "/images/diy-sourcing/foshan-qc-real.jpg",
        imageAlt: {
          en: "Decoropic quality control specialist inspecting building materials and finishes on site inside a Foshan partner factory",
          zh: "Decoropic 资深中国质检人员在佛山合作工厂一线核验建材成品与细节品质的真实工作场景"
        },
        imageCaption: {
          en: "Real on-site Foshan factory QC — intercepting finish or sizing defects before crating.",
          zh: "Decoropic 佛山驻厂实拍验货——把尺寸、色差与工艺隐患拦截在离厂装柜之前。"
        }
      },
      {
        code: "M6",
        phase: { en: "Arrival · Site Handover", zh: "抵港 · 落地护航" },
        title: { en: "Room-Coded Packing & Remote Tech Support", zh: "分房编码包装与远程安装支持" },
        shortTitle: { en: "Install Support", zh: "安装与售后" },
        summary: {
          en: "Cargo lands ready for local crews—with English room-ID labels, clear CAD installation sheets, live video guidance, and factory warranty liaison.",
          zh: "漂洋过海开箱即装——配套英文分房编码贴唛、安装节点图、实时视频技术答疑与原厂售后协调。"
        },
        deliverables: {
          en: [
            "Room-by-room English crate labeling & itemized master unpacking index",
            "Clear English CAD installation drawings & labeled hardware kits",
            "Live remote video engineering support & China factory warranty liaison",
            "Optional on-site Chinese technical supervisor dispatch by arrangement"
          ],
          zh: [
            "逐房逐件英文编码贴标与总装箱索引清单，现场拆箱对号入座",
            "配套清晰英文 CAD 安装节点图与分房分类五金配件包",
            "安装期佛山工程师实时视频指导，统筹协调中国原厂质保与补件",
            "大型或复杂工程可按需商定选派资深中国技术督导赴海外现场支持"
          ]
        },
        proInsight: {
          en: "Room-coded English labels eliminate 80% of on-site contractor confusion during container unloading.",
          zh: "按房号英文贴唛与总装箱索引，可消除海外施工队拆箱找货 80% 以上的沟通内耗。"
        },
        image: "/images/diy-sourcing/overseas-install-support.jpg",
        imageAlt: {
          en: "Room-coded fumigated export crates labeled Room 201 Master Suite beside English CAD wardrobe elevation drawings, sorted brass hardware, and a live video call with a Decoropic engineer in Foshan",
          zh: "海外别墅施工现场按房间编号的熏蒸出口木箱、英文 CAD 衣柜立面安装图、分类黄铜五金及与佛山工程师实时视频连线指导"
        },
        imageCaption: {
          en: "Room-coded crates, English CAD installation sheets & live Foshan video support on site.",
          zh: "分房编号熏蒸木箱、英文 CAD 安装图与佛山工程师实时视频远程护航。"
        }
      }
    ] satisfies ServiceModule[]
  },
  itinerary: {
    eyebrow: {
      en: "04 · Interactive 5-Day Greater Bay Area Sourcing Map",
      zh: "04 · 交互式 5 天珠三角产业带看厂路线图"
    },
    title: {
      en: "Explore the Five-Day Foshan–Lecong–Zhongshan Loop",
      zh: "点击地图节点，预览五天高效看厂封样实战动线"
    },
    intro: {
      en: "Click any industrial hub on the map or day tab below to see how pre-vetted routing turns five focused days into a locked whole-project supply chain (scales 4–10 days for hotels & multi-unit builds).",
      zh: "点击地图产业带坐标或下方日程标签，查看提前初筛排期如何让 5 个工作日跑完佛山、乐从与中山核心制造圈（大型酒店与开发项目可灵活定制 4–10 天）。"
    },
    days: [
      {
        day: "Day 01",
        dayIndex: 0,
        hub: {
          en: "Guangzhou Airport (CAN) → Shunde, Foshan HQ",
          zh: "广州白云机场 (CAN) → 佛山顺德总部"
        },
        hubShort: { en: "CAN Airport → HQ", zh: "白云机场 → 顺德总部" },
        driveTime: { en: "~65 min · Private MPV", zh: "约 65 分钟 · 专车迎候" },
        coords: { x: 430, y: 78 },
        title: {
          en: "Arrival, Scope Briefing & Master Finish Alignment",
          zh: "专车抵华接驳、平面图复核与主材定调"
        },
        focusTags: {
          en: ["Airport Concierge", "CAD & BOQ Review", "Palette Lock"],
          zh: ["机场迎候", "图纸与工程量复核", "全屋色板定调"]
        },
        morningLabel: { en: "Arrival & Check-In", zh: "接机与下榻" },
        morning: {
          en: "Private executive MPV pickup at Guangzhou Baiyun (CAN) or rail hub and smooth hotel check-in near our Shunde/Lecong HQ.",
          zh: "7 座商务专车于广州白云机场或高铁站迎候，顺畅入住佛山顺德总部周边品质酒店。"
        },
        afternoonLabel: { en: "Foshan HQ Material Salon", zh: "总部主材对标室" },
        afternoon: {
          en: "Review architectural plans over tea—confirm room quantities, 110V/220V & plumbing specs, budget tiers, and factory appointments.",
          zh: "在总部选样室逐房梳理图纸、目的国水电规范、分项预算优先级与后四天精准预约表。"
        },
        outcome: {
          en: "Locked BOQ priorities, unified finish palette & confirmed factory appointments.",
          zh: "锁定全屋风格色板、分项预算优先级与源头工厂预约单。"
        }
      },
      {
        day: "Day 02",
        dayIndex: 1,
        hub: {
          en: "Nanzhuang Ceramic, Stone & Aluminum Systems Belt",
          zh: "佛山南庄陶瓷岩板基地 & 狮山系统门窗产区"
        },
        hubShort: { en: "Nanzhuang Surfaces", zh: "南庄陶瓷与门窗带" },
        driveTime: { en: "~35 min from HQ", zh: "距总部约 35 分钟" },
        coords: { x: 132, y: 162 },
        title: {
          en: "Tiles, Sintered Stone, Wall Panels & Doors / Windows",
          zh: "瓷砖岩板、护墙饰面与系统铝合金门窗"
        },
        focusTags: {
          en: ["Porcelain Slabs", "Wall Cladding", "Thermal-Break Glazing"],
          zh: ["大规格岩板", "护墙木饰面", "断桥/抗风压门窗"]
        },
        morningLabel: { en: "Morning · Surfaces & Cladding", zh: "上午 · 砖石与墙面" },
        morning: {
          en: "Inspect large-format porcelain slabs, floor/wall tiles, natural marble, and acoustic/wood wall panels at vetted Foshan plants.",
          zh: "实地比选大规格岩板、全屋地砖墙砖、天然石材及格栅木饰面护墙板。"
        },
        afternoonLabel: { en: "Afternoon · Architectural Envelope", zh: "下午 · 门窗与入户门" },
        afternoon: {
          en: "Compare heavy-duty aluminum windows, hurricane/thermal double-glazing, panoramic sliders, pivot entry doors & interior doors.",
          zh: "核验重型断桥/抗风压铝合金窗型材壁厚、中空玻璃、极简推拉门与入户装甲门。"
        },
        outcome: {
          en: "Surface finishes & window/door profiles matched to opening schedules and local climate.",
          zh: "敲定全屋砖石花色与门窗壁厚、玻璃及五金配置标准。"
        }
      },
      {
        day: "Day 03",
        dayIndex: 2,
        hub: {
          en: "Shunde Custom Millwork & Foshan Sanitaryware Belt",
          zh: "顺德全屋高定木作工厂 & 佛山卫浴洁具产区"
        },
        hubShort: { en: "Shunde Millwork", zh: "顺德定制木作与卫浴" },
        driveTime: { en: "~25 min from HQ", zh: "距总部约 25 分钟" },
        coords: { x: 215, y: 278 },
        title: {
          en: "Bathrooms, Kitchen Cabinetry, Wardrobes & Vanities",
          zh: "卫浴洁具五金与全屋定制橱衣柜看厂"
        },
        focusTags: {
          en: ["Smart Bath & PVD", "ENF Moisture Cores", "Blum / Hettich"],
          zh: ["智能卫浴与五金", "防潮多层实木基材", "品牌阻尼五金"]
        },
        morningLabel: { en: "Morning · Sanitaryware & Brassware", zh: "上午 · 卫浴洁具" },
        morning: {
          en: "Compare smart toilets, freestanding tubs, basins, concealed showers, and PVD brassware matched to your plumbing rough-ins.",
          zh: "对比智能马桶、独立浴缸、台盆、暗装花洒与 PVD 电镀龙头，同步核对排水距与水压。"
        },
        afternoonLabel: { en: "Afternoon · Custom Millwork Floor", zh: "下午 · 定制柜车间" },
        afternoon: {
          en: "Walk cabinetry production lines—verifying moisture-resistant plywood/ENF cores, lacquer/veneer edgebanding, quartz tops & hardware.",
          zh: "走进定制橱柜与衣帽间生产线，亲验防潮基材、封边烤漆工艺、石材台面与阻尼五金。"
        },
        outcome: {
          en: "Cabinetry & bath suites locked and mapped directly to CAD elevation drawings.",
          zh: "选定卫浴套系与全屋定制板材花色，直接对接 CAD 深化立面图。"
        }
      },
      {
        day: "Day 04",
        dayIndex: 3,
        hub: {
          en: "Lecong Furniture District & Zhongshan Guzhen Lighting Hub",
          zh: "顺德乐从家具产业带 & 中山古镇照明源头基地"
        },
        hubShort: { en: "Lecong & Guzhen", zh: "乐从家具 & 古镇灯饰" },
        driveTime: { en: "~45 min to Guzhen", zh: "前往古镇约 45 分钟" },
        coords: { x: 415, y: 326 },
        title: {
          en: "Loose Furniture, Hospitality FF&E & Architectural Lighting",
          zh: "全屋活动家具、户外软装与全宅灯光选品"
        },
        focusTags: {
          en: ["Sit-Test FF&E", "Outdoor Poolside", "110V/220V CRI 90+"],
          zh: ["实测软体家具", "户外耐候软装", "目的国电压无主灯"]
        },
        morningLabel: { en: "Morning · Indoor & Outdoor Furniture", zh: "上午 · 乐从源头家具" },
        morning: {
          en: "Sit-test sofas, dining tables, beds, mattresses, and weatherproof outdoor/poolside sets at shortlisted Lecong factories.",
          zh: "在严选乐从家具厂实地试坐沙发、餐桌、软包床具及户外庭院家具，确认皮布面料色卡。"
        },
        afternoonLabel: { en: "Afternoon · Zhongshan Lighting Hub", zh: "下午 · 中山古镇照明" },
        afternoon: {
          en: "Select chandeliers, magnetic track systems, CRI 90+ architectural downlights, and exterior lights certified for 110V or 220V.",
          zh: "选配挑空艺术主灯、防眩磁吸无主灯与户外亮化灯具，锁定目的国电压与色温体系。"
        },
        outcome: {
          en: "Complete room-by-room furniture & lighting schedule harmonized in scale and color temperature.",
          zh: "配齐室内外家具与全宅照明清单，尺度、色温与格调高度统一。"
        }
      },
      {
        day: "Day 05",
        dayIndex: 4,
        hub: {
          en: "Decoropic Foshan HQ · Contract & Consolidation Desk",
          zh: "Decoropic 佛山顺德总部 · 核算封样与集运中心"
        },
        hubShort: { en: "Decoropic HQ Desk", zh: "总部核算与封样中心" },
        driveTime: { en: "In-House · Shunde HQ", zh: "顺德总部一站收口" },
        coords: { x: 330, y: 192 },
        title: {
          en: "Quote Audit, Sealed Master Samples & Export Roadmap",
          zh: "多厂报价复盘、签字封样与拼柜发运排期"
        },
        focusTags: {
          en: ["Side-by-Side Audit", "Signed Master Samples", "40HQ Load Plan"],
          zh: ["同桌横向比价", "双方签字封样", "40HQ 装柜排期"]
        },
        morningLabel: { en: "Morning · Side-by-Side Quote Audit", zh: "上午 · 报价复盘与优化" },
        morning: {
          en: "Lay every factory quote and physical sample together on one table—audit total FOB value, optimize specs, and lock final suppliers.",
          zh: "将四天采集的实体小样与各厂明细报价同桌铺开，复核总预算并优化配置，拍板入选工厂。"
        },
        afternoonLabel: { en: "Afternoon · Milestones & Export Plan", zh: "下午 · 封样锁单与发运" },
        afternoon: {
          en: "Co-sign and archive master QC samples, set deposit/QC payment gates, and schedule Foshan hub consolidation & 20GP/40HQ loading.",
          zh: "双方签字封存大货质检样板，确立定金与验货尾款节点，排定佛山仓集货与海运装柜计划。"
        },
        outcome: {
          en: "Fly home with locked contracts, archived QC benchmarks & a clear container schedule.",
          zh: "轻松踏上归程——后续跟单、驻厂质检、满柜加固与报关发运交由我们落地。"
        }
      }
    ] satisfies ItineraryDay[]
  },
  consolidation: {
    eyebrow: {
      en: "05 · Interactive 40HQ Consolidation Anatomy",
      zh: "05 · 交互式 40HQ 一柜配齐与装柜工程图解"
    },
    title: {
      en: "Eight Project Categories Engineered into One Protected Shipment",
      zh: "八大全屋品类一柜统筹：点击品类查看 40HQ 科学装柜区域"
    },
    subtitle: {
      en: "Hover or click any category to inspect where it sits inside a professionally balanced 40HQ container and which export safeguards protect it across sea transit.",
      zh: "悬停或点击下方任意品类，直观查看它在 40HQ 集装箱内的科学配载区域及对应出口防损工艺。"
    },
    zones: [
      {
        id: "base",
        code: "ZONE A",
        label: { en: "Heavy Base Layer", zh: "底层承重区" },
        position: { en: "Floor · Lowest Center of Gravity", zh: "柜底 · 压低重心防倾覆" },
        rule: {
          en: "Porcelain slabs on steel A-frames & palletized tiles distributed evenly across container axle limits.",
          zh: "大板岩板上 A 字钢架、瓷砖木托打底，沿集装箱纵轴均匀配重，严防超偏载。"
        }
      },
      {
        id: "mid",
        code: "ZONE B",
        label: { en: "Protected Mid-Core", zh: "中层防压防护区" },
        position: { en: "Center Bay · Braced Crates", zh: "中段核心 · 熏蒸木箱加固" },
        rule: {
          en: "Flat-pack cabinetry & glazed aluminum windows encased in IPPC fumigated wooden crates with ratchet bracing.",
          zh: "定制橱衣柜与玻璃门窗采用 IPPC 熏蒸木箱与护角封装，配合拉紧绑带刚性固定。"
        }
      },
      {
        id: "upper",
        code: "ZONE C",
        label: { en: "Upper Volume Cube", zh: "上层轻泡满容区" },
        position: { en: "Top Clearance · Zero Air Waste", zh: "顶部空间 · 吃满 68 CBM 容积" },
        rule: {
          en: "Lightweight upholstered furniture, mattresses, curtains & panels fill upper cube safely without crushing cargo below.",
          zh: "轻质软体家具、床垫、窗帘及轻型护墙板填满顶部空间，不压底货且最大化省运费。"
        }
      },
      {
        id: "front",
        code: "ZONE D",
        label: { en: "Precision & Fragile Bay", zh: "近门精密与优先拆箱区" },
        position: { en: "Near Doors · Priority Unload", zh: "近柜门区 · 防震隔离优先查验" },
        rule: {
          en: "Sanitaryware, 110V/220V lighting & optional solar/inverter equipment shock-crated near container doors with room master hardware boxes.",
          zh: "卫浴洁具、目的国电压灯饰及选配光伏储能设备（合规申报）防震封装并置近门，便于查验拆箱。"
        }
      }
    ] satisfies ContainerZone[],
    categories: [
      {
        id: "stone",
        zone: "base",
        icon: "layers",
        name: { en: "Porcelain Slabs, Tiles & Natural Stone", zh: "岩板大板、瓷砖与天然石材" },
        packingSpec: { en: "Steel A-frames + ISPM-15 export pallets", zh: "A 字钢架 + ISPM-15 出口熏蒸托盘" },
        engineeringNote: {
          en: "Same-batch shade & caliber verification at the kiln before crating.",
          zh: "出厂前核验同批次色号与尺码，杜绝大面积铺贴色差。"
        }
      },
      {
        id: "cabinetry",
        zone: "mid",
        icon: "cabinet",
        name: { en: "Custom Kitchens, Wardrobes & Vanities", zh: "全屋定制橱柜、衣柜与浴室柜" },
        packingSpec: { en: "Corner-armored flat packs + Room-ID labels", zh: "护角抗压平包 + 逐房英文编码贴唛" },
        engineeringNote: {
          en: "Pre-assembled trial-fit check at the Foshan millwork plant before disassembly.",
          zh: "佛山定制厂车间预试装核验尺寸与门缝后，再拆包按房号编号装箱。"
        }
      },
      {
        id: "doors",
        zone: "mid",
        icon: "door",
        name: { en: "Aluminum Windows, Pivot & Wood Doors", zh: "系统铝合金门窗、装甲门与木门" },
        packingSpec: { en: "Vertical IPPC wooden glass crates + EPE foam", zh: "立式熏蒸玻璃木箱 + 高密度珍珠棉缓冲" },
        engineeringNote: {
          en: "Checked against structural opening schedules, swing directions & coastal wind loads.",
          zh: "逐樘复核洞口尺寸、开启方向、五金锁具及沿海抗风压隔热配置。"
        }
      },
      {
        id: "furniture",
        zone: "upper",
        icon: "sofa",
        name: { en: "Residential & Hotel Furniture (FF&E)", zh: "全屋精品家具与酒店商用 FF&E" },
        packingSpec: { en: "Multi-layer corrugated wrap + woven outer sack", zh: "多层珍珠棉瓦楞护角 + 耐磨防潮编织袋" },
        engineeringNote: {
          en: "Ideal upper-cube filler that offsets heavy stone tonnage for balanced freight economics.",
          zh: "完美填充集装箱上层轻泡空间，与重货互补显著降低单件海运成本。"
        }
      },
      {
        id: "curtains",
        zone: "upper",
        icon: "curtain",
        name: { en: "Curtains, Soft Furnishings & Wall Panels", zh: "窗帘软装、护墙板与艺术背景墙" },
        packingSpec: { en: "Moisture-sealed rolls + rigid edge tubes", zh: "防潮真空卷装 + 加硬防弯护管" },
        engineeringNote: {
          en: "Fabric, track motor voltage & panel joinery color-matched to lighting temperature.",
          zh: "电动窗帘电机电压与面料纹理提前同灯光色温匹配对色。"
        }
      },
      {
        id: "lighting",
        zone: "front",
        icon: "lamp",
        name: { en: "Architectural & Decorative Lighting", zh: "全屋装饰主灯与工程无主灯照明" },
        packingSpec: { en: "Molded EPS foam boxes + wooden outer cage", zh: "定制泡沫防震内盒 + 外置木架防压" },
        engineeringNote: {
          en: "100% bench burn-in test verified for destination 110V/220V (50/60Hz) drivers.",
          zh: "全检通电点亮测试，严格匹配目的国 110V/220V 电压与 50/60Hz 频率。"
        }
      },
      {
        id: "sanitary",
        zone: "front",
        icon: "bath",
        name: { en: "Sanitaryware, Brassware & Spa Fixtures", zh: "卫浴洁具、龙头五金与浴缸花洒" },
        packingSpec: { en: "Double-wall honeycomb cartons + wood frames", zh: "加厚蜂窝防震箱 + 实木外框架" },
        engineeringNote: {
          en: "Plumbing rough-in centers (S-trap / P-trap) & smart-toilet voltage checked pre-ship.",
          zh: "出货前核验坑距、地排/墙排接口与智能马桶电压，防现场装不上。"
        }
      },
      {
        id: "solar",
        zone: "front",
        icon: "sun",
        name: { en: "Optional Off-Grid & Solar Energy Systems", zh: "可选配太阳能光伏与储能配套" },
        packingSpec: { en: "Reinforced PV pallets + compliant DG documentation", zh: "光伏专用加固托盘 + 危险品合规申报单证" },
        engineeringNote: {
          en: "PV panels, inverters, storage batteries (per carrier DG rules) & solar water heaters consolidated cleanly.",
          zh: "支持协同采购光伏板、逆变器、锂电储能（依航线危品合规安排）及太阳能热水器。"
        }
      }
    ] satisfies ConsolidationCategory[]
  },
  boundary: {
    eyebrow: {
      en: "06 · Clear Responsibility Split & How We Start",
      zh: "06 · 坦诚权责边界与合作启动四步法"
    },
    title: {
      en: "Transparent Accountability—No Grey Zones",
      zh: "权责边界一目了然，合作从一杯茶或一份图纸开始"
    },
    chinaOwnedTitle: {
      en: "100% Owned by Decoropic China HQ (Worldwide)",
      zh: "Decoropic 佛山总部全权负责（面向全球）"
    },
    chinaOwnedItems: {
      en: [
        "CAD detailing, BOM takeoff & 110V/220V MEP verification",
        "Vetted Foshan/Lecong/Zhongshan factory matching & guided MPV visits",
        "Signed master sample archive & pre-balance on-site factory QC",
        "Foshan hub consolidation, IPPC crating & balanced 20GP/40HQ loading",
        "Compliant China export customs, B/L, Packing List, Invoice & CO",
        "Room-coded English packing index, CAD install sheets & live video support"
      ],
      zh: [
        "图纸深化、工程量核算与目的国 110V/220V 水电接口复核",
        "佛山/乐从/中山源头厂精准匹配与 7 座商务专车陪同看厂",
        "总部签字封样留档与尾款前 100% 驻厂实拍验货把关",
        "佛山总仓统一集货、IPPC 熏蒸木箱加固与科学满载配柜",
        "全套合规中国出口报关、提单、箱单、商业发票及原产地证",
        "英文分房贴唛索引、CAD 安装节点图与海外安装期远程视频答疑"
      ]
    },
    overseasOwnedTitle: {
      en: "Owned by You / Local Team Abroad",
      zh: "目的国当地执行（由您或当地团队负责）"
    },
    overseasOwnedItems: {
      en: [
        "Destination port import customs clearance & local duties",
        "Port-to-site inland container haulage & unloading crew",
        "Physical site civil works & local installation labor"
      ],
      zh: [
        "目的国港口进口清关与当地关税缴纳",
        "目的港至项目工地的内陆拖车与现场卸货",
        "海外现场土建改造及物理施工安装作业"
      ]
    },
    ghanaCallout: {
      badge: { en: "Ghana Turnkey Exception · 20-Year Local Team", zh: "加纳专属优势 · 20 年本地落地团队" },
      body: {
        en: "In Ghana, our own 20-year Accra team offers full turnkey local measurement, Tema clearance support, and direct on-site installation. For other countries, Chinese technical supervisor dispatch can be arranged by project.",
        zh: "在加纳，我们在阿克拉拥有 20 年自有实战团队，可直接提供含现场测量、特马港清关衔接与完整施工安装的交钥匙总包；其他国家如需中国技术督导赴现场指导，可按项目单独商定。"
      }
    }
  },
  workflow: {
    steps: [
      {
        number: "01",
        timing: { en: "Within 24 Hours · Free", zh: "24 小时内免费反馈" },
        title: { en: "Share Plans & Travel Window", zh: "发来平面图与预计行程" },
        body: {
          en: "Send architectural plans, style direction, and destination country via WhatsApp or form for a complimentary feasibility check.",
          zh: "通过 WhatsApp 或表单发来建筑平面图、风格参考与目的国，24 小时内免费评估采购可行性。"
        }
      },
      {
        number: "02",
        timing: { en: "Video or Tea at Foshan HQ", zh: "线上视频或佛山总部面谈" },
        title: { en: "Align Modules & Written Fee", zh: "锁定所需模块与书面费用" },
        body: {
          en: "Meet online or over tea at our Shunde showroom—choose only the modules (M1–M6) that add real value with a clear written scope.",
          zh: "视频沟通或先到顺德总部喝茶面谈，只选真正有价值的模块（M1–M6），书面确认透明方案。"
        }
      },
      {
        number: "03",
        timing: { en: "5 Focused Days (or Remote)", zh: "5 天看厂（或远程寄样）" },
        title: { en: "Factory Visits & Master Samples", zh: "源头选厂与签字封样" },
        body: {
          en: "Tour shortlisted plants by MPV (or review couriered sample boxes), compare quotes side by side, and co-sign master QC samples.",
          zh: "专车考察对口工厂（或核验直寄样板盒），同桌比质比价，为每项订单留存双方签字封样。"
        }
      },
      {
        number: "04",
        timing: { en: "Production → Site Handover", zh: "验货 → 满柜出口 → 视频支持" },
        title: { en: "On-Site QC, Export & Install Support", zh: "驻厂质检、拼柜发运与远程护航" },
        body: {
          en: "We verify goods before balance release, load your container in Foshan, ship compliant docs, and guide your local crew on live video.",
          zh: "尾款前驻厂实拍验货、佛山仓加固装柜并出齐出口单证；货物抵港后全程远程视频辅助安装。"
        }
      }
    ] satisfies WorkflowStep[]
  },
  faqs: {
    eyebrow: {
      en: "07 · Essential Q&A",
      zh: "07 · 行前核心答疑"
    },
    title: {
      en: "Straight Answers Before You Appoint a Partner or Book Your Flight",
      zh: "委托采购伙伴或订机票前，最值得先搞清楚的六个问题"
    },
    categories: [
      { id: "all", label: { en: "All Questions", zh: "全部问题" } },
      { id: "pricing", label: { en: "Pricing & Scope", zh: "费用与模块" } },
      { id: "trip", label: { en: "Factories & Trip", zh: "选厂与行程" } },
      { id: "shipping", label: { en: "Shipping & After-Sales", zh: "集运与售后" } }
    ] as const,
    items: [
      {
        category: "pricing",
        question: {
          en: "How are your buying-agent fees structured, and how do you keep pricing transparent?",
          zh: "你们的采购代理服务费如何核算？如何确保报价清晰且立场一致？"
        },
        answer: {
          en: "We operate on an open, consultative model from our Foshan HQ. You review factory-level project quotations tied directly to verified material specifications, while our modest service fee is scaled strictly to the modules you select (M1–M6) and confirmed separately in writing after reviewing your floor plans—keeping our team 100% aligned with your quality and budget targets.",
          zh: "我们在佛山总部采用透明的顾问式合作机制：您审阅的是与明确材质工艺标准对应的工厂级项目报价，而我们的专业服务费严格按您选定的模块（M1–M6）与工作量独立书面核算，免费评估平面图并确认一致后再启动，确保团队与您的品质及预算目标完全同频。"
        }
      },
      {
        category: "pricing",
        question: {
          en: "Do I have to take all six modules, or can I hire Decoropic only for factory visits or consolidation?",
          zh: "必须打包选用全部六个模块吗？可以只委托看厂陪同或只做验货拼柜吗？"
        },
        answer: {
          en: "You choose strictly what you need. Many clients hire us only for pre-trip factory matching and guided Foshan visits (M2–M3), while buyers who already have suppliers engage us exclusively for factory QC, Foshan warehouse consolidation, braced loading, and export documentation (M5–M6).",
          zh: "完全按需选配，不强制打包。许多客户仅委托行前选厂与佛山专车陪同（M2–M3）；也有已敲定工厂的买手仅委托我们负责驻厂验货、佛山仓集货装柜与合规出口单证（M5–M6）。"
        }
      },
      {
        category: "trip",
        question: {
          en: "I am only furnishing one private villa—will verified Foshan factories accept my quantities?",
          zh: "我只是装修一套私人别墅，单品数量不多，佛山源头工厂愿意配合吗？"
        },
        answer: {
          en: "On cold walk-ins, production factories often decline single-residence orders due to MOQs or export paperwork. Because our founder has built relationships across Foshan and Guangdong since 1999, we direct you to vetted, export-capable manufacturers that welcome villa and boutique-hotel orders while keeping factory-level value and strict material specs.",
          zh: "自行上门沟通时，专注批发的源头厂确实常因起订量门槛或不熟悉单票出口而婉拒。凭借创始人自 1999 年积累的逾 26 年厂区合作资源，我们为您精准对接懂出口规范、且愿意深度配合单套别墅与精品酒店订单的实力源头工厂。"
        }
      },
      {
        category: "trip",
        question: {
          en: "How many days should I plan in Foshan, and how do you safeguard quality vs. lowball quotes?",
          zh: "亲飞佛山建议安排几天行程？如何在保持源头性价比的同时守住品质？"
        },
        answer: {
          en: "With pre-trip floor plan review and factory shortlisting completed first (M1–M2), most villa owners complete selections and master sample sign-offs in 5 to 7 focused working days—instead of 2–3 weeks wandering wholesale markets. Rather than chasing unverified lowball quotes, we lock technical specs upfront (aluminum wall thickness, moisture-resistant cores, hardware brands, and 110V/220V certifications) so you capture true factory value without durability compromises.",
          zh: "只要在起飞前完成平面图梳理与对口工厂预约（M1–M2），整套别墅客户通常 5–7 个工作日即可高效完成全屋选品封样（省去盲逛 2–3 周的时间）。我们不追逐脱离标准的表面低价，而是在下单前明确铝材壁厚、防潮基材、五金品牌与目的国电压认证，让源头成本优势与长期耐用性兼得。"
        }
      },
      {
        category: "shipping",
        question: {
          en: "Can you also consolidate specialty systems like solar PV panels, inverters, batteries, or solar water heaters?",
          zh: "除了装修建材和家具，还能协同采购太阳能板、逆变器或储能设备一起发运吗？"
        },
        answer: {
          en: "Yes. Alongside tiles, slabs, cabinetry, doors/windows, lighting, sanitaryware, and furniture, we regularly assist overseas villa and resort owners in sourcing and documenting solar PV panels, inverters, lithium storage batteries (arranged strictly per carrier DG compliance rules), and standalone solar water heaters.",
          zh: "可以。除全屋主材、定制木作、门窗卫浴灯饰与家具外，我们也常为海外别墅及度假项目协同采购光伏板、逆变器、储能电池（严格依船司危险品合规规定安排）及独立太阳能热水器，统筹单证合规出运。"
        }
      },
      {
        category: "shipping",
        question: {
          en: "What happens if local installers have questions or an item needs support once the container arrives?",
          zh: "货物运抵海外现场后，当地工人看不懂安装或出现售后需求怎么办？"
        },
        answer: {
          en: "Prevention starts in Foshan: pre-balance QC against signed master samples, IPPC fumigated crates for fragile stone/glass, English room-by-room crate coding, and clear English CAD installation drawings. On arrival, our Foshan team remains on call for live video engineering guidance with your local crew and handles factory warranty or spare-part liaison directly.",
          zh: "风控始于佛山源头：尾款前对照封样逐厂验货、易碎品打熏蒸木箱加固、逐房英文编码贴唛并配套清晰英文 CAD 安装图。抵港施工期我们提供实时视频安装答疑，并作为您的长期中国联络点，直接协调原厂跟进质保与补件。"
        }
      }
    ] satisfies DiyFaqItem[]
  },
  finalCta: {
    eyebrow: {
      en: "Start Before You Fly",
      zh: "行前免费评估 · 开启稳健来华采购"
    },
    heading: {
      en: "Send Us Your Floor Plans—Get Honest Pre-Trip Guidance Within 24 Hours",
      zh: "发来您的项目平面图，24 小时内获取务实行前采购建议"
    },
    body: {
      en: "Share your destination country, project scale, and rough schedule. We will tell you straight which categories make sense to source in Foshan, how many days you actually need, and how we can protect your shipment.",
      zh: "告诉我们您的项目所在国、物业规模与大致行程。我们将务实告知哪些品类最值得在佛山源头采购、实际需要几天时间，以及如何稳妥统筹验货与拼柜。"
    }
  },
  related: {
    eyebrow: {
      en: "Continue Exploring · Connected Sourcing Tools & Guides",
      zh: "延伸导航 · 联动采购工具与深度指南"
    },
    links: [
      {
        href: "/estimator?utm_source=internal&utm_medium=diy_related&utm_campaign=dual_engine",
        tag: { en: "Interactive Tool", zh: "交互测算工具" },
        label: { en: "60-Second Project Budget Estimator", zh: "60 秒项目预算与柜数测算器" },
        description: {
          en: "Model FOB material budgets and estimated container counts before booking your flight.",
          zh: "出发前 1 分钟快速测算整屋 FOB 货值区间与预估柜量。"
        }
      },
      {
        href: "/tools/container-calculator",
        tag: { en: "Logistics Tool", zh: "装柜计算工具" },
        label: { en: "Global Container & Port Calculator", zh: "全球装柜体积与海运计算器" },
        description: {
          en: "Estimate 20GP / 40HQ utilization and transit windows to major ports worldwide.",
          zh: "估算 20GP / 40HQ 满载利用率及全球主流港口参考海运航程。"
        }
      },
      {
        href: "/source-from-china",
        tag: { en: "Full Overview", zh: "中国采购总览" },
        label: { en: "Source Full Packages from China", zh: "中国整套材料采购与出口总览" },
        description: {
          en: "See how Decoropic orchestrates end-to-end villa and commercial material packages.",
          zh: "全面了解 Decoropic 如何一站式统筹别墅与商业项目整包出口。"
        }
      },
      {
        href: "/source-from-china/hotel-ff-e",
        tag: { en: "Hospitality", zh: "酒店专项" },
        label: { en: "Hotel FF&E Sourcing Program", zh: "酒店 FF&E 专项采购方案" },
        description: {
          en: "Room-coded guestroom casegoods, lobby millwork and lighting for boutique & mid-scale hotels.",
          zh: "面向精品及中高端酒店的客房固装、活动家具与公区灯光一体化采购。"
        }
      },
      {
        href: "/guides/china-export-qc-consolidation-checklist",
        tag: { en: "Field Guide", zh: "实操核对清单" },
        label: { en: "China Export QC & Consolidation Checklist", zh: "中国出口验货与拼柜核对清单" },
        description: {
          en: "Our step-by-step factory inspection, IPPC crating and document checklist before balance payment.",
          zh: "尾款放行前的驻厂质检、熏蒸加固与全套出口单证核对要点。"
        }
      },
      {
        href: "/projects",
        tag: { en: "Delivered Proof", zh: "真实交付案例" },
        label: { en: "See Completed Villas & Hotels", zh: "查看全球真实交付案例" },
        description: {
          en: "Inspect real finished spaces built from our Foshan supply chain across Africa & global markets.",
          zh: "浏览通过佛山供应链成功落地的别墅、公寓与精品酒店实景案例。"
        }
      },
      {
        href: "/partners?utm_source=internal&utm_medium=diy_related&utm_campaign=global_partners_2027",
        tag: { en: "B2B Trade Program", zh: "B2B 合作招募" },
        label: { en: "Global Certified Local Partner Program", zh: "全球本地认证服务商招募计划" },
        description: {
          en: "Contractors, studios & showrooms: win full-package bids with Foshan CAD, sample kits & city referrals.",
          zh: "面向海外装修总包、设计工作室与建材展厅：零加盟费获取谈单设计、实体样板箱与同城派单赋能。"
        }
      }
    ] satisfies RelatedNavCard[]
  }
} as const;
