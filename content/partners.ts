import type { LocalizedText } from "@/content/types";
import {
  FOSHAN_WHATSAPP_DISPLAY,
  FOSHAN_WHATSAPP_LINK,
  FOSHAN_WHATSAPP_NUMBER
} from "@/content/diy-sourcing-assistance";

export { FOSHAN_WHATSAPP_DISPLAY, FOSHAN_WHATSAPP_LINK, FOSHAN_WHATSAPP_NUMBER };

export type PartnerPersonaId = "contractor" | "designer" | "showroom";

export type RadarAxisKey =
  | "pitchSpeed"
  | "dealSize"
  | "tradeScope"
  | "designFidelity"
  | "marginSafety";

export type PartnerPersona = {
  id: PartnerPersonaId;
  shortLabel: LocalizedText;
  title: LocalizedText;
  subtitle: LocalizedText;
  streamA: {
    title: LocalizedText;
    points: { en: string[]; zh: string[] };
  };
  streamB: {
    title: LocalizedText;
    points: { en: string[]; zh: string[] };
  };
  radar: Record<RadarAxisKey, { solo: number; backed: number }>;
};

export type EmpowermentPillar = {
  id: string;
  numeral: string;
  phase: LocalizedText;
  title: LocalizedText;
  impactBadge: LocalizedText;
  summary: LocalizedText;
  deliverables: { en: string[]; zh: string[] };
  image: string;
  imageAlt: LocalizedText;
  caption: LocalizedText;
};

export type SopStage = {
  step: string;
  owner: "local" | "hq" | "joint";
  ownerLabel: LocalizedText;
  shortTitle: LocalizedText;
  title: LocalizedText;
  action: LocalizedText;
  proof: LocalizedText;
  safeguard: LocalizedText;
};

export type PriorityRegionId =
  | "middle-east"
  | "australia"
  | "southeast-asia"
  | "pan-africa"
  | "caribbean-latam"
  | "europe-na";

export type PriorityRegion = {
  id: PriorityRegionId;
  name: LocalizedText;
  shortName: LocalizedText;
  cities: { en: string[]; zh: string[] };
  transit: LocalizedText;
  standards: LocalizedText;
  coords: { x: number; y: number };
  projects: LocalizedText;
  roles: LocalizedText;
};

export type PartnerFaqItem = {
  tag: LocalizedText;
  question: LocalizedText;
  answer: LocalizedText;
};

export const partnersContent = {
  meta: {
    title: {
      en: "Global Local Delivery Partner Program — Foshan Design & Supply Engine",
      zh: "全球本地认证服务商招募 — 佛山设计与供应链中台赋能"
    },
    description: {
      en: "Join Decoropic's Global Local Partner Program. We empower contractors, design studios, and showrooms with pre-sales CAD, rapid 3-tier quotes, physical sample kits, 1,000+ Foshan factories, QC, and consolidated shipping.",
      zh: "加入 Decoropic 全球本地认证服务商计划。我方提供谈单设计深化、三档快速报价、实体样板箱、1,000+ 佛山源头厂、质检与海运赋能；当地伙伴负责上门测量、安装与售后。"
    }
  },
  hero: {
    eyebrow: {
      en: "Global Partner Program · Foshan Design & Supply Hub",
      zh: "全球本地认证服务商计划 · 佛山设计与供应链中台"
    },
    h1Lead: {
      en: "Your Local Craft.",
      zh: "您的本地落地实力，"
    },
    h1Accent: {
      en: "Our Foshan Supply Engine.",
      zh: "背靠佛山整案中台。"
    },
    subtitle: {
      en: "We handle pre-sales design, 1,000+ factories, QC & ocean shipping — you lead site measurement, installation & local client care.",
      zh: "我方提供谈单深化设计、千厂全品类直采、驻厂质检与满柜海运；您主导当地测量、安装与售后，轻资产拿下整屋与酒店大单。"
    },
    heroImage: "/images/partners/partners-hero-panoramic.jpg",
    heroImageAlt: {
      en: "Sunlit luxury boutique hotel lobby and architectural courtyard featuring honed Roman travertine panels, fluted walnut millwork, bronze glass pivot doors, alabaster pendants and rolled architectural blueprints",
      zh: "沐浴在自然光中的奢华精品酒店大堂与庭院整装实景，融合洞石墙柱、格栅胡桃木定制木作、古铜全景玻璃枢轴门、云石吊灯与深化设计图纸样板"
    },
    primaryCta: {
      en: "Apply as Partner",
      zh: "申请成为合作伙伴"
    },
    secondaryCta: {
      en: "WhatsApp Foshan HQ",
      zh: "WhatsApp 直连总部"
    },
    whatsappMessage: {
      en: "Hi Decoropic Foshan HQ, I'd like to apply for the Global Local Delivery Partner Program.",
      zh: "您好 Decoropic 佛山总部，我想申请加入全球本地认证服务商计划。"
    },
    kpis: [
      {
        value: 26,
        suffix: " Yrs",
        label: { en: "Materials & Global Trade", zh: "建材与国际贸易双沉淀" }
      },
      {
        value: 1000,
        suffix: "+",
        label: { en: "Vetted Foshan Factories", zh: "佛山严选源头工厂" }
      },
      {
        value: 8,
        suffix: " Trades",
        label: { en: "One Consolidated Container", zh: "八大品类一柜配齐" }
      },
      {
        value: 20,
        suffix: " Yrs",
        label: { en: "Proven Ghana Turnkey Model", zh: "加纳本地落地验证标杆" }
      }
    ]
  },
  empowerment: {
    eyebrow: {
      en: "01 — Partner Deal Empowerment",
      zh: "01 — 接单能力赋能体系"
    },
    title: {
      en: "Six ways we help you win bigger projects.",
      zh: "六项硬核支持，帮您把零散小单做成整案大单。"
    },
    scopeSimulator: {
      soloLabel: { en: "Solo Single-Trade Bid", zh: "单打独斗（仅接单项）" },
      backedLabel: { en: "Foshan-Backed Turnkey Bid", zh: "接入佛山中台（整案竞标）" },
      soloNote: {
        en: "22% client budget captured · 3-week local quote chase",
        zh: "仅吃到约 22% 客户预算 · 苦等本地多头凑价 3 周"
      },
      backedNote: {
        en: "100% whole-project scope · 3-tier proposal in 72–120 hours",
        zh: "覆盖 100% 全屋整装预算 · 3–5 天快出三档方案锁客"
      },
      trades: [
        { label: { en: "Site Measure & Install", zh: "复尺与现场安装" }, solo: true },
        { label: { en: "Single Trade (e.g. Kitchen)", zh: "单一工种（如橱柜）" }, solo: true },
        { label: { en: "Porcelain Slabs & Stone", zh: "全屋岩板与石材" }, solo: false },
        { label: { en: "Wardrobes & Vanities", zh: "衣帽间与浴室柜" }, solo: false },
        { label: { en: "Aluminum Doors & Glazing", zh: "系统门窗与装甲门" }, solo: false },
        { label: { en: "Sanitaryware & PVD", zh: "全卫洁具与五金" }, solo: false },
        { label: { en: "110V/220V Lighting", zh: "全宅无主灯与主灯" }, solo: false },
        { label: { en: "FF&E Furniture & Solar", zh: "全屋家具与光伏配套" }, solo: false }
      ]
    },
    pillars: [
      {
        id: "presales-design",
        numeral: "01",
        phase: { en: "Pitch Support", zh: "谈单赋能" },
        title: { en: "Pre-Sales Finish Boards & CAD Detailing", zh: "谈单期配色方案与 CAD 深化支持" },
        impactBadge: { en: "Flagship Pitch Power", zh: "小团队也能打出旗舰提案" },
        summary: {
          en: "Share your client's floor plan; our Foshan design desk prepares cohesive material boards, verified elevations, and 110V/220V MEP checks so you pitch with authority.",
          zh: "发来客户平面图，佛山设计团队幕后协同输出统一主材色板、核心立面 CAD 复核与目的国电压水电预审，瞬间建立专业信任。"
        },
        deliverables: {
          en: ["Whole-House Palette", "Cabinet & Glazing CAD", "110V/220V MEP Check"],
          zh: ["全屋主材配色板", "橱柜门窗 CAD 立面", "水电电压合规预审"]
        },
        image: "/images/diy-sourcing/foshan-material-salon.jpg",
        imageAlt: {
          en: "Stone, walnut veneer, brass hardware and architectural blueprints on consultation table",
          zh: "石材、胡桃木皮、黄铜五金与建筑图纸同桌对标"
        },
        caption: {
          en: "Foshan material salon — unified finish palettes prepared behind your client pitch.",
          zh: "佛山主材选样室 —— 在客户签约前为您备齐成体系的空间选材方案。"
        }
      },
      {
        id: "rapid-quoting",
        numeral: "02",
        phase: { en: "Speed to Close", zh: "报价提速" },
        title: { en: "Rapid 3-Tier Budget & Value Engineering", zh: "三档弹性预算与快速报价建模" },
        impactBadge: { en: "3–5 Day Turnaround", zh: "3–5 天快速锁客" },
        summary: {
          en: "Present Functional, Mid-Range, and Signature options within days — keeping hero spaces luxurious while holding total project spend on target.",
          zh: "数日内给出“实用 / 品质 / 旗舰”三档配置：把预算花在客厅与大堂焦点区，次要空间科学控本，不因单一高价吓跑客户。"
        },
        deliverables: {
          en: ["Room-Split BOQ", "3-Tier Material Swaps", "20GP/40HQ CBM Plan"],
          zh: ["按房号拆分工程量清单", "三档同风格换材方案", "柜量与海运周期测算"]
        },
        image: "/images/home/why-materials-trade.jpg",
        imageAlt: {
          en: "Architectural material specification and global trade planning",
          zh: "结构化主材规格对标与跨国项目预算统筹"
        },
        caption: {
          en: "Multi-tier value engineering — closing budget-conscious villa & hotel owners faster.",
          zh: "多档价值工程优化 —— 快速贴合业主真实预算，抢占成交先机。"
        }
      },
      {
        id: "sample-kits",
        numeral: "03",
        phase: { en: "Tactile Trust", zh: "实物信任" },
        title: { en: "Couriered Architectural Sample Boxes", zh: "佛山直寄实体高定样板箱" },
        impactBadge: { en: "$0 Showroom Stock", zh: "零囤货高定成交" },
        summary: {
          en: "Let clients touch real honed stone, ENF moisture-proof cores, thermal-break window corners, and PVD brassware — matched to sealed QC twins in Foshan.",
          zh: "将岩板、ENF 防潮板切面、断桥铝窗角样与 PVD 五金直寄您手中；佛山总部同步封存同批大样，让客户摸得到真材实料。"
        },
        deliverables: {
          en: ["Project Swatch Box", "Aluminum & Core Cuts", "HQ Sealed QC Twin"],
          zh: ["项目定制主材样板盒", "门窗型材与柜体剖面样", "总部同步签字留样"]
        },
        image: "/images/diy-sourcing/foshan-factory-shortlist.jpg",
        imageAlt: {
          en: "Curated architectural sample tray with stone, aluminum profiles, walnut veneers and hardware",
          zh: "包含石材、断桥铝型材角样、胡桃木饰面与五金的实体样板盒"
        },
        caption: {
          en: "Tactile factory benchmarks — turning any meeting table into a high-trust showroom.",
          zh: "实体工艺对标盒 —— 把任何一张洽谈桌变成高信任度选材展厅。"
        }
      },
      {
        id: "whole-house-supply",
        numeral: "04",
        phase: { en: "Ticket Multiplier", zh: "客单倍增" },
        title: { en: "8+ Integrated Trades · Single-Villa Friendly", zh: "千厂八大品类直通 · 单套别墅无门槛" },
        impactBadge: { en: "3×–5× Contract Size", zh: "单客体量放大 3–5 倍" },
        summary: {
          en: "Access 1,000+ vetted Guangdong plants without MOQ walls — consolidating slabs, millwork, glazing, bath, lighting, FF&E, and optional solar in one container.",
          zh: "直接接入 1,000+ 佛山/乐从/中山合作源头厂，单套别墅亦无起订量门槛，全屋八大品类加可选光伏储能一柜集运。"
        },
        deliverables: {
          en: ["1,000+ Vetted Plants", "Zero Villa MOQ Wall", "Full-Cube 40HQ Mix"],
          zh: ["1,000+ 严选合作产线", "破除单栋别墅起订门槛", "重轻混装满柜省运费"]
        },
        image: "/images/diy-sourcing/solution-container-full.jpg",
        imageAlt: {
          en: "Professionally loaded 40HQ container with fumigated wooden crates",
          zh: "佛山总仓满载加固的 40HQ 出口集装箱"
        },
        caption: {
          en: "Foshan hub consolidation — blending heavy stone and bulky FF&E into one balanced load.",
          zh: "佛山总仓集货配载 —— 重货石材与轻泡家具科学混装，摊薄单件运费。"
        }
      },
      {
        id: "zero-guesswork-handover",
        numeral: "05",
        phase: { en: "Margin Shield", zh: "保住施工利润" },
        title: { en: "Pre-Fitted, Room-Coded & Video-Guided Install", zh: "车间预检、分房贴唛与实时视频工程督导" },
        impactBadge: { en: "Zero Site Rework", zh: "消除现场窝工返工" },
        summary: {
          en: "Complex joinery is trial-fitted in Foshan, 100% QC-inspected, packed in English room-coded crates (`RM-201`), and backed by live engineer video calls.",
          zh: "复杂木作离厂前车间预试装、100% 实拍验货，按英文房号分装并配独立五金总箱、英文 CAD 安装图与工程师实时视频答疑。"
        },
        deliverables: {
          en: ["100% Pre-Ship QC Video", "Room-ID Crates & Kits", "Live Video Engineer"],
          zh: ["出运前 100% 质检视频", "英文房号箱唛与五金总箱", "佛山工程师视频连线"]
        },
        image: "/images/diy-sourcing/overseas-install-support.jpg",
        imageAlt: {
          en: "Room-coded export crates with English CAD shop drawings and live video call",
          zh: "英文分房编号木箱、CAD 安装图与佛山工程师实时视频连线"
        },
        caption: {
          en: "Engineered for local crews — unpack straight into each room without guesswork.",
          zh: "专为海外安装班组设计 —— 按房号搬箱入室，对照英文节点图顺畅落地。"
        }
      },
      {
        id: "two-way-pipeline",
        numeral: "06",
        phase: { en: "Pipeline Growth", zh: "商机导流" },
        title: { en: "Inbound City Leads & 26-Year Brand Backing", zh: "同城客户派单与 26 年跨国品牌联合背书" },
        impactBadge: { en: "Two-Way Revenue", zh: "双向稳定增量业务" },
        summary: {
          en: "Certified partners receive priority local measurement, installation, and after-sales jobs from Decoropic's global inbound inquiries — at zero franchise fee.",
          zh: "通过认证后优先承接 Decoropic 全球官网导入的同城付费量尺、安装与售后业务，共享 200+ 全球项目与 20 年加纳落地背书。"
        },
        deliverables: {
          en: ["Priority City Leads", "200+ Project Portfolio", "$0 Franchise Fee"],
          zh: ["同城询盘优先委派", "共享 200+ 实景案例库", "零加盟费长期合作"]
        },
        image: "/images/home/why-precision-detail.jpg",
        imageAlt: {
          en: "Precision fluted walnut cabinetry, travertine cladding and bronze glass pivot door",
          zh: "格栅胡桃木定制柜、洞石墙面与古铜玻璃枢轴门毫米级收口实景"
        },
        caption: {
          en: "Architectural finish precision — backed by 26 years in Foshan and 20 years on site in Ghana.",
          zh: "毫米级实景交付品质 —— 源于佛山 26 年供应链与加纳 20 年一线实战。"
        }
      }
    ] satisfies EmpowermentPillar[]
  },
  personas: {
    eyebrow: {
      en: "02 — Partner Profiles",
      zh: "02 — 三类核心招募伙伴"
    },
    title: {
      en: "Tailored growth for your business model.",
      zh: "匹配您的团队基因，开启双向变现。"
    },
    radarLabels: {
      pitchSpeed: { en: "Quote Speed", zh: "报价效率" },
      dealSize: { en: "Deal Size", zh: "单客体量" },
      tradeScope: { en: "8-Trade Scope", zh: "品类覆盖" },
      designFidelity: { en: "1:1 Fidelity", zh: "落地还原" },
      marginSafety: { en: "Margin Safety", zh: "利润护栏" }
    } satisfies Record<RadarAxisKey, LocalizedText>,
    items: [
      {
        id: "contractor",
        shortLabel: { en: "01 · Contractors & Installers", zh: "01 · 装修总包与安装队" },
        title: { en: "Fit-Out Contractors & Installation Crews", zh: "本地装修总包商 & 橱柜/门窗安装团队" },
        subtitle: {
          en: "Step up from labor-only subcontracting to high-value design + material + install packages.",
          zh: "从微利的纯清包人工，升级为“设计深化 + 全屋源头主材 + 专业安装”整案承包商。"
        },
        streamA: {
          title: { en: "Decoropic Inbound Jobs", zh: "收益一 · 承接总部同城派单" },
          points: {
            en: ["Paid pre-order site measurement surveys", "Room-coded installation & local after-sales"],
            zh: ["承接同城客户的付费上门精准复尺", "按房号拆箱安装及本地长期维保响应"]
          }
        },
        streamB: {
          title: { en: "Multiply Your Own Client Deals", zh: "收益二 · 放大自有客户合同额" },
          points: {
            en: ["Pitch all 8 trades using our CAD & sample boxes", "Capture both material supply & install margin"],
            zh: ["借总部图纸与样板盒向自有客户提案整屋主材", "同一业主同时锁定“全屋供材 + 施工”双收益"]
          }
        },
        radar: {
          pitchSpeed: { solo: 38, backed: 92 },
          dealSize: { solo: 30, backed: 95 },
          tradeScope: { solo: 26, backed: 96 },
          designFidelity: { solo: 44, backed: 90 },
          marginSafety: { solo: 46, backed: 95 }
        }
      },
      {
        id: "designer",
        shortLabel: { en: "02 · Designers & Architects", zh: "02 · 独立设计师与事务所" },
        title: { en: "Interior Design Studios & Architects", zh: "海外独立室内设计师 & 建筑事务所" },
        subtitle: {
          en: "Realize 1:1 bespoke spaces on budget instead of compromising on overpriced local retail stock.",
          zh: "把佛山千家工厂变成您的 1:1 专属实现车间，不再因本地选材匮乏或高价而妥协作品。"
        },
        streamA: {
          title: { en: "Local Design & Site Supervision", zh: "收益一 · 本地空间复尺与美学监理" },
          points: {
            en: ["Paid spatial surveys & local finish alignment", "On-site aesthetic walkthroughs during install"],
            zh: ["为当地项目提供现场勘测与审美沟通", "安装关键节点的现场美学与品质巡检"]
          }
        },
        streamB: {
          title: { en: "Turn Drawings into FF&E Supply", zh: "收益二 · 将设计延伸至全屋采购交付" },
          points: {
            en: ["Custom stone, millwork & lighting matched to 3D", "Foshan QC & 40HQ shipping managed behind you"],
            zh: ["按 3D 效果图精准定制石材、木作与灯饰家具", "总部包揽封样质检与海运集货，释放创作精力"]
          }
        },
        radar: {
          pitchSpeed: { solo: 54, backed: 94 },
          dealSize: { solo: 36, backed: 92 },
          tradeScope: { solo: 42, backed: 98 },
          designFidelity: { solo: 52, backed: 97 },
          marginSafety: { solo: 50, backed: 93 }
        }
      },
      {
        id: "showroom",
        shortLabel: { en: "03 · Showrooms & Logistics", zh: "03 · 建材展厅与清关商" },
        title: { en: "Showrooms, Trade Agents & Customs Partners", zh: "本地建材展厅、工程买手 & 清关服务商" },
        subtitle: {
          en: "Expand from single-category stock into an 8-trade custom project hub with zero inventory lockup.",
          zh: "零库存风险扩充八大定制品类，把单品类门店或清关渠道升级为区域整装交付中心。"
        },
        streamA: {
          title: { en: "Regional Sample & Clearance Hub", zh: "收益一 · 城市样板点与清关配送" },
          points: {
            en: ["Host local clients viewing physical sample kits", "Execute destination clearance & site haulage"],
            zh: ["承接同城业主到店体验佛山实体主材样板", "提供目的港合规清关、提柜拖车与入场服务"]
          }
        },
        streamB: {
          title: { en: "Close Custom Villa & Hotel Tenders", zh: "收益二 · 轻资产承接整屋与酒店标单" },
          points: {
            en: ["Display curated boards; manufacture per sold order", "Backed by ChAFTA / Form E duty-saving docs"],
            zh: ["陈列高定样板墙，按单排产彻底告别压货", "配套优惠原产地证（ChAFTA/Form E）与深化支持"]
          }
        },
        radar: {
          pitchSpeed: { solo: 46, backed: 93 },
          dealSize: { solo: 44, backed: 96 },
          tradeScope: { solo: 32, backed: 98 },
          designFidelity: { solo: 40, backed: 91 },
          marginSafety: { solo: 54, backed: 94 }
        }
      }
    ] satisfies PartnerPersona[]
  },
  sop: {
    eyebrow: {
      en: "03 — Division of Labor & Liability SOP",
      zh: "03 — 七步清晰分工与权责护栏"
    },
    title: {
      en: "Clean handoffs. Zero grey zones.",
      zh: "每一步谁主导、凭什么验收，一目了然。"
    },
    stages: [
      {
        step: "01",
        owner: "local",
        ownerLabel: { en: "Local Partner", zh: "当地伙伴主导" },
        shortTitle: { en: "Measure", zh: "上门复尺" },
        title: { en: "Guided Site Measurement", zh: "按标准核验表上门复尺拍照" },
        action: { en: "Record wall openings & MEP points with site photos.", zh: "采集墙体净距、门窗洞口与水电点位并附现场照。" },
        proof: { en: "Signed Measurement Sheet + Photo Set", zh: "《现场复尺核验单》+ 实景照片包" },
        safeguard: { en: "HQ cross-checks dimensions against photos before CAD lock.", zh: "佛山工程师对照照片二次复核，源头杜绝尺寸误差。" }
      },
      {
        step: "02",
        owner: "hq",
        ownerLabel: { en: "Foshan HQ", zh: "佛山总部主导" },
        shortTitle: { en: "CAD & Samples", zh: "深化与封样" },
        title: { en: "Design, 3-Tier BOQ & Master Samples", zh: "深化 CAD、三档清单与实体封样" },
        action: { en: "Deliver shop drawings, 110V/220V specs & couriered swatches.", zh: "输出 CAD 施工图、目的国电压核对并直寄实体样板。" },
        proof: { en: "Approved CAD Pack + Co-Signed Sample", zh: "三方确认 CAD 图 + 封存实体主样" },
        safeguard: { en: "No factory order starts until drawings and samples are signed.", zh: "图纸与封样确认后方排产，彻底消除货不对板。" }
      },
      {
        step: "03",
        owner: "hq",
        ownerLabel: { en: "Foshan HQ", zh: "佛山总部主导" },
        shortTitle: { en: "Pre-Fit", zh: "排产预试装" },
        title: { en: "Multi-Plant Production & Trial-Fit", zh: "多厂同步排产与木作车间预试装" },
        action: { en: "Manage 8+ plant schedules; pre-assemble complex joinery.", zh: "统筹八大品类交期，复杂定制柜在车间先行预试装。" },
        proof: { en: "Unified Tracker + Workshop Trial Video", zh: "排产总进度表 + 车间预试装视频" },
        safeguard: { en: "One Foshan PM owns all factories — zero midnight chasing.", zh: "佛山专属项目经理单点把控，无需您跨时区催十家厂。" }
      },
      {
        step: "04",
        owner: "hq",
        ownerLabel: { en: "Foshan HQ", zh: "佛山总部主导" },
        shortTitle: { en: "QC & 40HQ", zh: "全检与满柜" },
        title: { en: "100% QC, Room-ID Crating & Export", zh: "100% 驻厂验货、分房装箱与出口报关" },
        action: { en: "Inspect vs. master samples, pack IPPC crates & ship docs.", zh: "尾款前对照封样全检，打熏蒸木箱贴英文房号并报关。" },
        proof: { en: "HD QC Report + Room Load Map + B/L & CO", zh: "高清质检报告 + 分房装箱图 + 清关单证" },
        safeguard: { en: "Container bracing & seal lock are photo-logged for insurance.", zh: "加固装柜与铅封全程影像留档，运输证据链完整。" }
      },
      {
        step: "05",
        owner: "local",
        ownerLabel: { en: "Local Partner", zh: "当地伙伴主导" },
        shortTitle: { en: "Clear & Tally", zh: "清关与开箱" },
        title: { en: "Port Clearance & Unboxing Video", zh: "提柜送达工地与剪铅开箱清点" },
        action: { en: "Clear customs, haul to site & film seal-break tally.", zh: "凭预审单证顺畅提柜入场，拍摄剪铅与分房外箱清点。" },
        proof: { en: "Seal-Break & Crate Tally Video", zh: "剪铅开箱与外箱清点视频" },
        safeguard: { en: "Cleanly separates sea-transit claims from site handling.", zh: "清晰切分海运/原厂责任与现场搬运责任，不背黑锅。" }
      },
      {
        step: "06",
        owner: "joint",
        ownerLabel: { en: "Joint Team", zh: "双方实时协同" },
        shortTitle: { en: "Install", zh: "分房安装" },
        title: { en: "Room-Coded Install + Video Engineer", zh: "按房号拆箱安装 + 实时视频指导" },
        action: { en: "Install using English CAD sheets & live HQ video support.", zh: "木箱按房号入室，照英文节点图施工，随时视频连线。" },
        proof: { en: "English CAD Sheets + Live Tech Channel", zh: "英文 CAD 安装图册 + 实时视频技术群" },
        safeguard: { en: "On-site Chinese supervisor dispatch available for hotels.", zh: "大型酒店项目亦可按需商定派驻中国技术督导到场。" }
      },
      {
        step: "07",
        owner: "joint",
        ownerLabel: { en: "Joint Team", zh: "长期联合售后" },
        shortTitle: { en: "After-Sales", zh: "维保与补件" },
        title: { en: "Local Care + Factory Spare Backing", zh: "本地快速响应 + 佛山原厂备件兜底" },
        action: { en: "Solve minor tweaks with pre-shipped spares; HQ backs warranty.", zh: "用随柜备件包当天完成微调；总部直通原厂负责质保补件。" },
        proof: { en: "In-Load Spare Hardware Box + HQ SLA", zh: "随柜标配五金备件箱 + 原厂质保通道" },
        safeguard: { en: "Buffer hinges & touch-up kits ship inside every container.", zh: "每柜预置富余铰链滑轨与修色包，省去跨国漫长等待。" }
      }
    ] satisfies SopStage[]
  },
  regions: {
    eyebrow: {
      en: "04 — Priority Global Corridors",
      zh: "04 — 全球六大重点招募走廊"
    },
    title: {
      en: "Proven 20 years in Ghana. Now recruiting city partners.",
      zh: "加纳 20 年直营跑通，现面向六大区域招募城市伙伴。"
    },
    ghanaProof: {
      image: "/images/projects/hotel-kumasi.jpg",
      badge: { en: "20-Year Benchmark · Accra & Kumasi", zh: "20 年实战标杆 · 加纳直营基地" },
      text: {
        en: "Every measurement sheet, crate code, and CAD template comes from 20 years of our own Ghana team installing villas & hotels.",
        zh: "全套复尺表、箱唛编码与安装图，均源自我们加纳直营团队 20 年亲手落地别墅与酒店的实战经验。"
      }
    },
    items: [
      {
        id: "middle-east",
        name: { en: "Middle East & GCC", zh: "中东与海湾地区（GCC）" },
        shortName: { en: "Middle East", zh: "中东 GCC" },
        cities: { en: ["Dubai", "Riyadh", "Jeddah", "Doha", "Muscat"], zh: ["迪拜", "利雅得", "吉达", "多哈", "马斯喀特"] },
        transit: { en: "14–25 Days Sea", zh: "14–25 天直航" },
        standards: { en: "220–240V · UV Glazing · SASO", zh: "220–240V · 高隔热窗 · 海湾合规" },
        coords: { x: 405, y: 185 },
        projects: { en: "Luxury villas, boutique hotel FF&E, sintered stone & bespoke joinery", zh: "高端私人别墅、精品酒店 FF&E、奢石岩板与高定木作" },
        roles: { en: "Fit-out contractors, architectural studios & millwork/stone crews", zh: "精装总包商、建筑设计事务所与木作/石材安装队" }
      },
      {
        id: "australia",
        name: { en: "Australia & Oceania", zh: "澳大利亚与大洋洲" },
        shortName: { en: "Australia", zh: "澳大利亚" },
        cities: { en: ["Sydney", "Melbourne", "Brisbane", "Perth", "Auckland"], zh: ["悉尼", "墨尔本", "布里斯班", "珀斯", "奥克兰"] },
        transit: { en: "14–22 Days Sea", zh: "14–22 天直航" },
        standards: { en: "ChAFTA 0% Duty · AS/NZS · WaterMark", zh: "中澳零关税产地证 · 澳标水电门窗" },
        coords: { x: 565, y: 300 },
        projects: { en: "Custom architectural homes, kitchen/wardrobe packs & double glazing", zh: "定制独栋住宅、全屋橱衣柜与澳标双玻断桥门窗" },
        roles: { en: "Licensed builders, cabinetry/window installers & boutique showrooms", zh: "持牌建商（Builders）、橱柜门窗安装队与精品展厅" }
      },
      {
        id: "southeast-asia",
        name: { en: "Southeast Asia", zh: "东南亚核心市场" },
        shortName: { en: "SE Asia", zh: "东南亚" },
        cities: { en: ["Singapore", "Kuala Lumpur", "Bangkok", "Phuket", "Bali"], zh: ["新加坡", "吉隆坡", "曼谷/普吉", "巴厘岛", "胡志明市"] },
        transit: { en: "5–15 Days Sea", zh: "5–15 天快船" },
        standards: { en: "ACFTA Form E · Moisture-Proof ENF", zh: "东盟减税产地证 · 热带防潮基材" },
        coords: { x: 515, y: 222 },
        projects: { en: "Resort pool villas, boutique hotels, F&B & serviced apartments", zh: "泳池度假别墅、精品酒店、餐饮空间与服务式公寓" },
        roles: { en: "Hospitality contractors, design-build firms & FF&E teams", zh: "酒店公装总包、设计施工一体化团队与 FF&E 公司" }
      },
      {
        id: "pan-africa",
        name: { en: "Pan-Africa Expansion", zh: "泛非重点扩张市场" },
        shortName: { en: "Pan-Africa", zh: "泛非重点国" },
        cities: { en: ["Lagos", "Abuja", "Nairobi", "Abidjan", "Dakar", "Joburg"], zh: ["拉各斯", "阿布贾", "内罗毕", "阿比让", "达喀尔", "约堡"] },
        transit: { en: "28–42 Days Sea", zh: "28–42 天航程" },
        standards: { en: "Form M / FDI Docs · Solar Co-Load", zh: "合规清关单证 · 主材+光伏同柜" },
        coords: { x: 345, y: 245 },
        projects: { en: "Executive & diaspora villas, business hotels & housing developments", zh: "高端自建与侨胞别墅、商务酒店及多套住宅开发" },
        roles: { en: "Building contractors, finishing install crews & port customs agents", zh: "实力装饰工程公司、木作门窗安装班组与清关代理" }
      },
      {
        id: "caribbean-latam",
        name: { en: "Caribbean & Latin America", zh: "加勒比海与拉丁美洲" },
        shortName: { en: "Caribbean & LATAM", zh: "加勒比与拉美" },
        cities: { en: ["Kingston", "Panama City", "Cancún", "Bogotá", "Santiago"], zh: ["金斯敦", "巴拿马城", "坎昆", "波哥大", "圣地亚哥"] },
        transit: { en: "25–38 Days Sea", zh: "25–38 天直达" },
        standards: { en: "110V/60Hz · Hurricane Glass · Anti-Salt", zh: "110V/60Hz · 抗飓风玻璃 · 防盐雾五金" },
        coords: { x: 175, y: 230 },
        projects: { en: "Coastal resort villas, boutique hotels & off-grid solar homes", zh: "海岛度假别墅、精品民宿酒店与离网光伏住宅" },
        roles: { en: "Island fit-out contractors, bilingual architects & local showrooms", zh: "海岛/本地精装总包、双语建筑师与区域主材展厅" }
      },
      {
        id: "europe-na",
        name: { en: "Europe & North America", zh: "欧洲与北美市场" },
        shortName: { en: "Europe & N. America", zh: "欧美市场" },
        cities: { en: ["Miami", "Los Angeles", "Toronto", "London", "Marbella", "Lisbon"], zh: ["迈阿密", "洛杉矶", "多伦多", "伦敦", "马贝拉", "里斯本"] },
        transit: { en: "18–35 Days Sea", zh: "18–35 天干线" },
        standards: { en: "UL / CE Drivers · CARB / ENF Boards", zh: "UL/CE 认证电源 · 欧美环保板材" },
        coords: { x: 255, y: 122 },
        projects: { en: "Bespoke millwork, stone packages, luxury remodels & boutique hotels", zh: "全屋高定木作与石材、私宅翻新与独立精品酒店" },
        roles: { en: "Custom home builders, cabinetry/glazing pros & interior studios", zh: "定制住宅建商、厨卫门窗安装商与室内设计工作室" }
      }
    ] satisfies PriorityRegion[]
  },
  certification: {
    eyebrow: {
      en: "05 — Qualification & Onboarding",
      zh: "05 — 合作适配与四步启动"
    },
    title: {
      en: "Start with one real pilot project.",
      zh: "零加盟费，从首单实战开启长期合作。"
    },
    checks: [
      { id: "entity", label: { en: "Active local crew, studio or registered firm with built work", zh: "拥有当地真实施工班组、设计工作室或实体公司及案例" } },
      { id: "sop", label: { en: "Committed to photo-backed measurement & English CAD drawings", zh: "认同按标准化复尺表拍照量尺与对照英文图纸施工" } },
      { id: "care", label: { en: "Responsive WhatsApp/email updates & local after-sales care", zh: "沟通响应及时，重视当地客户口碑与售后维护" } },
      { id: "ambition", label: { en: "Eager to pitch larger whole-villa & boutique-hotel packages", zh: "希望借力佛山设计供应中台承接更大规模全案订单" } }
    ],
    steps: [
      { number: "01", timing: { en: "5 Mins", zh: "5 分钟" }, title: { en: "Submit Partner Profile", zh: "提交团队名片与能力标签" } },
      { number: "02", timing: { en: "48 Hours", zh: "48 小时" }, title: { en: "1-on-1 Foshan HQ Video Call", zh: "佛山总部一对一视频对齐条款" } },
      { number: "03", timing: { en: "Order #1", zh: "首单试跑" }, title: { en: "Sample Kit & First Live Pilot", zh: "寄送实体样板盒，联合落地首单" } },
      { number: "04", timing: { en: "Long-Term", zh: "城市授牌" }, title: { en: "Certified Partner & Lead Priority", zh: "正式认证并开放同城商机优先派单" } }
    ]
  },
  application: {
    eyebrow: {
      en: "06 — Partner Application",
      zh: "06 — 在线申请加入"
    },
    title: {
      en: "Tell us about your team.",
      zh: "提交您的团队信息。"
    },
    subtitle: {
      en: "Reviewed personally by our Foshan HQ partnership lead within 48 hours. Zero upfront franchise fee.",
      zh: "佛山总部国际合作负责人 48 小时内亲自对接，全程零加盟费。"
    },
    promises: {
      en: [
        "1-on-1 discovery call & written terms within 48 hours",
        "Pre-sales design, 3-tier quoting & sample kit onboarding",
        "Confidential review — zero spam, zero upfront fees"
      ],
      zh: [
        "48 小时内一对一视频对接，书面明确双向收益条款",
        "开通谈单期配色深化、三档快速报价与样板箱支持",
        "资料严格保密，无任何加盟费或囤货捆绑要求"
      ]
    },
    capabilities: [
      { id: "measure", label: { en: "Site Measurement", zh: "上门复尺" } },
      { id: "millwork", label: { en: "Cabinetry Install", zh: "橱衣柜安装" } },
      { id: "windows", label: { en: "Doors & Glazing", zh: "门窗安装" } },
      { id: "tiles-bath", label: { en: "Stone & Sanitary", zh: "砖石卫浴施工" } },
      { id: "lighting-ffe", label: { en: "Lighting & FF&E", zh: "灯饰与家具摆场" } },
      { id: "clearance", label: { en: "Customs & Haulage", zh: "清关与拖车" } },
      { id: "design", label: { en: "Design & Pitch", zh: "本地设计谈单" } },
      { id: "aftersales", label: { en: "After-Sales Care", zh: "本地售后维保" } }
    ]
  },
  faqs: {
    eyebrow: {
      en: "07 — Essential Q&A",
      zh: "07 — 核心问题解答"
    },
    title: {
      en: "Common questions, answered plainly.",
      zh: "六个最关键的合作细节。"
    },
    items: [
      {
        tag: { en: "Pre-Sales Support", zh: "谈单支持" },
        question: {
          en: "Do you help with designs, quotes, and samples before our client signs?",
          zh: "客户签约前，总部就能协助出配色方案、多档预算和寄样板吗？"
        },
        answer: {
          en: "Yes — once onboarded, share any real client floor plan and budget to receive finish boards, 3-tier BOQ options, and physical swatches to help close the project.",
          zh: "可以。完成初步对接后，发来真实客户平面图与目标预算，总部即协同输出主材配搭、三档清单与实体小样助您拿单。"
        }
      },
      {
        tag: { en: "1-Villa Friendly", zh: "单栋可接" },
        question: {
          en: "Can we order all 8 trades for just one single private villa?",
          zh: "只有一套私人别墅，也能八大品类直通工厂拼一柜发货吗？"
        },
        answer: {
          en: "Yes — our 26-year partnerships across 1,000+ Foshan plants remove MOQ walls for single-villa and boutique-hotel orders, consolidated into one 20GP or 40HQ.",
          zh: "完全可以。依托 26 年沉淀的千家源头厂资源，单套别墅亦无起订量限制，全屋品类统一入佛山总仓质检拼柜直发。"
        }
      },
      {
        tag: { en: "Clear Liability", zh: "权责分明" },
        question: {
          en: "How are sizing errors or sea-transit breakage disputes prevented?",
          zh: "尺寸误差或海运破损怎么划清责任，避免扯皮？"
        },
        answer: {
          en: "Three documented gates protect everyone: photo-verified Measurement Sheet before CAD lock, HD pre-shipment QC + loading photos in Foshan, and seal-break unboxing video on arrival.",
          zh: "三道留证节点清晰划界：排产前照片复尺双向核定 CAD、出运前佛山全检与装柜影像留档、抵港剪铅开箱录像清点。"
        }
      },
      {
        tag: { en: "Easy Install", zh: "顺畅安装" },
        question: {
          en: "Will local crews struggle with custom Chinese cabinetry or glazing?",
          zh: "当地工人没装过中国高定橱柜或系统门窗，会很难上手吗？"
        },
        answer: {
          en: "Complex joinery is trial-fitted in Foshan, packed in English room-coded crates (`RM-201`) with master hardware boxes, English CAD install sheets, and live Foshan video support.",
          zh: "复杂木作离厂前预试装，木箱按英文房号编码并配独立五金总箱、清晰英文 CAD 节点图与佛山工程师实时视频指导。"
        }
      },
      {
        tag: { en: "Team Size", zh: "团队规模" },
        question: {
          en: "Can a lean 3–8 person crew or independent design studio join?",
          zh: "3–8 人的精干安装队或独立设计师工作室可以申请吗？"
        },
        answer: {
          en: "Yes — hands-on crews and boutique studios where founders personally oversee measurement and craft are often our highest-rated partners.",
          zh: "非常欢迎。负责人亲抓复尺与交付品质的精干班组和设计工作室，往往是口碑最稳固的核心伙伴。"
        }
      },
      {
        tag: { en: "$0 Franchise Fee", zh: "零加盟费" },
        question: {
          en: "Are there franchise fees, and how do earnings work?",
          zh: "需要加盟费吗？派单与自有客户供货怎么结算？"
        },
        answer: {
          en: "Zero franchise fee. Written terms cover fair local service fees on Decoropic-referred jobs plus partner-tier Foshan supply backing for your own clients' projects.",
          zh: "零加盟费。书面协议明确双向机制：承接总部导流单享透明本地服务费；自有客户整屋单接入佛山中台享伙伴级项目供货支持。"
        }
      }
    ] satisfies PartnerFaqItem[]
  }
} as const;
