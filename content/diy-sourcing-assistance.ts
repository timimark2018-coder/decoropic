import type { LocalizedText } from "@/content/types";

export const FOSHAN_WHATSAPP_NUMBER = "8613392247649";
export const FOSHAN_WHATSAPP_DISPLAY = "+86 133 9224 7649";
export const FOSHAN_WHATSAPP_LINK = (text: string) =>
  `https://api.whatsapp.com/send?phone=${FOSHAN_WHATSAPP_NUMBER}&text=${encodeURIComponent(text)}`;

export type PitfallContrast = {
  id: string;
  numeral: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  badImage: string;
  badAlt: LocalizedText;
  badLabel: LocalizedText;
  badDetail: LocalizedText;
  goodImage: string;
  goodAlt: LocalizedText;
  goodLabel: LocalizedText;
  goodDetail: LocalizedText;
};

export type ServiceModule = {
  code: string;
  title: LocalizedText;
  summary: LocalizedText;
  deliverables: { en: string[]; zh: string[] };
  image?: string;
  imageAlt?: LocalizedText;
  imageCaption?: LocalizedText;
};

export type EngagementTrack = {
  numeral: string;
  badge: LocalizedText;
  title: LocalizedText;
  forWhom: LocalizedText;
  body: LocalizedText;
};

export type WorkflowStep = {
  number: string;
  title: LocalizedText;
  body: LocalizedText;
};

export type DiyFaqItem = {
  question: LocalizedText;
  answer: LocalizedText;
};

export const diySourcingContent = {
  meta: {
    title: {
      en: "DIY China Sourcing Assistance in Foshan",
      zh: "DIY 来华采购协助服务 — 佛山建材家具选厂、验货与拼柜出口"
    },
    description: {
      en: "Planning to source building materials and furniture in Foshan yourself? Decoropic supports overseas DIY buyers with CAD detailing, vetted factory matching, guided showroom visits, factory QC, consolidation and export.",
      zh: "计划亲自来中国佛山采购别墅、酒店或项目建材家具？Decoropic 为海外 DIY 采购业主提供深化设计、标准选厂对接、佛山专车陪同、驻厂验货、精细算柜装柜及合规出口一站式协助。"
    }
  },
  hero: {
    eyebrow: {
      en: "Foshan HQ · Since 1999 · Over 26 Years in Building Materials",
      zh: "佛山总部 · 创始人 1999 年入行 · 逾 26 年建材装修深耕经验"
    },
    h1: {
      en: "Planning to Source in China Yourself? We Help You Do It Right.",
      zh: "计划亲自来中国采购建材家具？我们助您把每一步做准、做稳。"
    },
    subtitle: {
      en: "Flying to Foshan to furnish a villa, boutique hotel, or development on your own is exciting—until mismatched finishes, uncooperative factories, under-filled containers, and missing installation drawings turn savings into costly rework. Choose only the support modules you need, backed by a modest, transparent service fee.",
      zh: "亲自飞来佛山为别墅、精品酒店或自建项目选材采购，原本是为了提升品质与性价比；但若缺乏专业落地支持，往往会陷入风格错乱、找不到合适厂家、装柜浪费与破损、收货后装不上的困境。按需选配模块，仅收小额合理服务费，让您的来华采购省心可控。"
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
      en: "Free Pre-Trip Plan Review",
      zh: "免费行前图纸评估"
    },
    whatsappCta: {
      en: "WhatsApp Foshan HQ",
      zh: "WhatsApp 联系佛山总部"
    },
    whatsappMessage: {
      en: "Hi Decoropic Foshan team, I'm planning a DIY sourcing trip to China for my project and would like to share my floor plans and learn about your assistance modules.",
      zh: "您好 Decoropic 佛山团队，我计划来中国/佛山自行采购项目建材家具，想发平面图了解一下你们的来华采购协助模块。"
    }
  },
  keyTakeaways: {
    heading: {
      en: "At a Glance — Built for Self-Directed Overseas Buyers",
      zh: "服务速览 — 专为海外自主来华采购业主与买手打造"
    },
    items: {
      en: [
        "Modular assistance: pick only what you need—pre-trip design detailing, vetted factory shortlisting, guided Foshan tours with a 7-seater executive MPV, factory QC, hub consolidation, or full export execution.",
        "Zero-pressure office-first start: review your floor plans over tea at our Foshan showroom & headquarters before committing to a scope or signing.",
        "Modest, scope-based service fee agreed transparently after consultation—no hidden obligations and no rigid all-or-nothing packages.",
        "Full-house & specialty scope: tiles, porcelain slabs, doors & windows, custom cabinetry, lighting, sanitaryware, furniture, plus optional solar energy & off-grid systems consolidated into one shipment."
      ],
      zh: [
        "模块化按需选配：可单独或组合选用深化设计、定位匹配选厂、佛山 7 座商务专车陪同、驻厂验货、佛山仓集货拼柜与出口报关等服务。",
        "佛山总部先面谈、再决策：欢迎先到佛山顺德总部喝茶沟通，带着平面图一起梳理方案，确认合拍后再签约启动。",
        "仅收取小额合理的专业服务费：按实际服务模块与工作量透明核算，不设隐性门槛，先看需求再定范围。",
        "全屋主材及配套一站式集货：涵盖瓷砖岩板、全屋定制柜、系统门窗、卫浴灯具、成品家具，亦可根据项目需要协同采购太阳能发电及储能等配套设备。"
      ]
    }
  },
  pitfalls: {
    eyebrow: {
      en: "01 · Why DIY Trips Go Wrong",
      zh: "01 · 海外 DIY 自行来华采购的四大真实痛点"
    },
    title: {
      en: "Four Real Pitfalls—and How Structured Local Support Prevents Them",
      zh: "同样来佛山采购，有专业团队护航与孤军奋战的天壤之别"
    },
    intro: {
      en: "Since our founder entered the building materials trade in 1999, we have met hundreds of capable homeowners, hotel owners, and developers who came to China with great taste—only to lose months and tens of thousands of dollars to avoidable coordination gaps.",
      zh: "自创始人 1999 年进入建材装修行业以来，逾 26 年间我们见过无数极具品味的海外业主与开发商——他们亲自飞来中国选材，却往往因为缺乏系统协同，在尺寸、选厂、装柜与安装环节付出远超预期的隐性代价。"
    },
    items: [
      {
        id: "design-fit",
        numeral: "01",
        title: {
          en: "Style Clashes & Millimeter Sizing Errors",
          zh: "风格不搭与尺寸把控失准"
        },
        subtitle: {
          en: "Buying room-by-room from unrelated showrooms creates clashing wood tones, incompatible voltage/plumbing specs, and visible wall gaps on site.",
          zh: "跨店零散看图下单，极易导致色温纹理割裂、水电规格不兼容，定制柜运到海外现场出现明显靠墙缝隙。"
        },
        badImage: "/images/diy-sourcing/pitfall-wall-gap.jpg",
        badAlt: {
          en: "Unplanned DIY cabinet installation showing mismatched tile and wood finishes and a 7cm gap against the wall",
          zh: "缺乏统一深化设计导致的瓷砖与木饰面色差冲突及定制柜靠墙明显空隙反面实景"
        },
        badLabel: {
          en: "Without Coordination",
          zh: "反面 · 零散自采"
        },
        badDetail: {
          en: "Clashing tiles, warm/cool tone mismatch, and a 7 cm cabinet-to-wall gap that cannot be fixed locally.",
          zh: "材质色温冲突、收口粗糙，靠墙留出数厘米空隙，海外现场难以补救。"
        },
        goodImage: "/images/diy-sourcing/solution-flush-fit.jpg",
        goodAlt: {
          en: "Cohesive walnut cabinetry and coordinated warm stone flooring installed flush against the wall with zero gap",
          zh: "经深化审核后整体色系和谐、胡桃木定制柜紧贴墙面严丝合缝的正面落地效果"
        },
        goodLabel: {
          en: "With Decoropic Detailing",
          zh: "正面 · 深化统筹"
        },
        goodDetail: {
          en: "Unified finish board and verified CAD dimensions ensure cabinetry lands wall-to-wall flush.",
          zh: "统一主材配搭体系与精确 CAD 施工尺寸复核，确保木作与墙面严丝合缝。"
        }
      },
      {
        id: "factory-matching",
        numeral: "02",
        title: {
          en: "Small-Batch Rejections & Positioning Mismatch",
          zh: "零散小单拒接与厂家定位错配"
        },
        subtitle: {
          en: "Foshan has tens of thousands of showrooms. Walk-in single-villa buyers struggle to tell export-ready factories apart—or get turned away by MOQs.",
          zh: "佛山展厅与工厂成千上万，单套别墅或精品项目往往单品数量零散，自行跑市场既难辨工艺定位，又常因起订量门槛被专业工厂拒接。"
        },
        badImage: "/images/diy-sourcing/pitfall-factory-mismatch.jpg",
        badAlt: {
          en: "Cluttered table of mismatched low-grade and overpriced samples representing unvetted factory sourcing",
          zh: "工艺标准、材质等级与项目预算严重错配的杂乱样品桌面反面展示"
        },
        badLabel: {
          en: "Blind Market Walk-Ins",
          zh: "反面 · 定位错配"
        },
        badDetail: {
          en: "Days wasted visiting showrooms whose quality tier, lead time, or pricing never fit your project.",
          zh: "耗时奔波却屡屡碰到品质标准或价格体系与项目定位完全不吻合的供应商。"
        },
        goodImage: "/images/diy-sourcing/solution-factory-match.jpg",
        goodAlt: {
          en: "Standardized four-slot architectural material tray aligned to target quality grade and budget",
          zh: "依据项目质量标准与期望成本精准筛选的四槽标准化主材对标样板盒正面展示"
        },
        goodLabel: {
          en: "Standardized Factory Shortlist",
          zh: "正面 · 标准化精准对接"
        },
        goodDetail: {
          en: "Pre-vetted, cooperative factories matched precisely to your target quality standard and budget.",
          zh: "按品质标准、出口配合度与目标成本精准匹配，每品类直推优质合作源头厂家。"
        }
      },
      {
        id: "container-loading",
        numeral: "03",
        title: {
          en: "Wasted Container Space & Transit Breakage",
          zh: "分散装柜空间浪费与货损风险"
        },
        subtitle: {
          en: "Ordering from 10+ suppliers means uncoordinated freight bookings, poor weight distribution, half-empty cubes, and cracked stone or glass on arrival.",
          zh: "十余家工厂交期不一，难以统一订舱集货；算柜不准与非专业装柜，轻则白交海运费，重则岩板、玻璃与定制木作在海运途中大面积破损。"
        },
        badImage: "/images/diy-sourcing/pitfall-container-damage.jpg",
        badAlt: {
          en: "Poorly packed shipping container with wasted overhead air space and cracked marble slabs and glass",
          zh: "装柜计算失准导致顶部大量空置、岩板玻璃在海运中倾倒破损的反面实景"
        },
        badLabel: {
          en: "Uncoordinated Loading",
          zh: "反面 · 非专业散装"
        },
        badDetail: {
          en: "Paying ocean freight for empty air while heavy tiles crush fragile glass and cabinetry mid-voyage.",
          zh: "重轻货混放无序、空间浪费严重，颠簸海运导致易碎石材玻璃破损索赔无门。"
        },
        goodImage: "/images/diy-sourcing/solution-container-full.jpg",
        goodAlt: {
          en: "Professionally loaded 40HQ shipping container with fumigated wooden crates, A-frames and ratchet straps maximizing cube",
          zh: "精细核算配柜并采用熏蒸木箱、重轻分层及拉紧绑带满柜出运的正面实景"
        },
        goodLabel: {
          en: "Meticulous Calculation & Seasoned Loading",
          zh: "正面 · 精细核算 + 多年专业配柜"
        },
        goodDetail: {
          en: "Foshan hub consolidation, fumigated crating, heavy-bottom/light-top stacking, and full-cube efficiency.",
          zh: "佛山仓统一集货验放，结合精细体积重量核算与多年装柜经验，严守重下轻上、防震加固，大幅降本防损。"
        }
      },
      {
        id: "site-install",
        numeral: "04",
        title: {
          en: "Arrival Confusion & Stalled Site Installation",
          zh: "到货混杂难辨与海外安装卡壳"
        },
        subtitle: {
          en: "When unlabeled flat-pack crates arrive overseas with Chinese-only manuals and no room index, local crews guess—delaying completion by weeks.",
          zh: "货物漂洋过海到现场，若满地都是中文标签、缺少房间编号与英文施工节点图，当地工人无从下手，工期拖延且售后无着。"
        },
        badImage: "/images/diy-sourcing/pitfall-install-stalled.jpg",
        badAlt: {
          en: "Stalled overseas renovation site with unlabeled cabinet panels and missing hardware scattered on the floor",
          zh: "缺乏房间编码与英文安装图纸导致满地无标签板件、海外工地被迫停工的反面实景"
        },
        badLabel: {
          en: "Unlabeled Crates & Chinese Docs",
          zh: "反面 · 到货无指引"
        },
        badDetail: {
          en: "Local installers cannot match panels to rooms or troubleshoot missing hardware across time zones.",
          zh: "当地施工队分不清板件归属与安装顺序，遇到细节问题跨国沟通困难重重。"
        },
        goodImage: "/images/diy-sourcing/solution-install-cad.jpg",
        goodAlt: {
          en: "Organized villa site workbench displaying numbered English CAD shop drawings alongside room-coded export crates",
          zh: "现场工位整齐摊开英文编号 CAD 安装图纸与按房间编码分装木箱的正面落地场景"
        },
        goodLabel: {
          en: "Room-Coded Crates & English Shop Drawings",
          zh: "正面 · 编号分装 + 远程技术护航"
        },
        goodDetail: {
          en: "Room-by-room English labels, clear CAD installation sheets, and live remote video guidance for your crew.",
          zh: "逐房逐件英文编码贴标，配套清晰英文深化安装图与远程视频技术答疑，帮当地团队顺畅落地。"
        }
      }
    ] satisfies PitfallContrast[]
  },
  modules: {
    eyebrow: {
      en: "02 · Modular Support System (M1 – M6)",
      zh: "02 · 六大模块化协作服务（M1 – M6 按需选配）"
    },
    title: {
      en: "Take One Module, or Combine All Six",
      zh: "按需组合，不捆绑消费——仅收小额合理的专业服务费"
    },
    intro: {
      en: "Every overseas buyer arrives at a different stage. Some already have architectural drawings and only need vetted factories and container consolidation; others need full pre-trip design coordination and airport-to-factory hosting. Pick only what fits your project—we agree on a modest, transparent service fee in writing before any work starts.",
      zh: "每位来华采购客户所处的阶段各不相同：有的已备好深化图纸，只需靠谱工厂对接与拼柜出口；有的则需要从前期空间方案、佛山行程接待到驻厂验货全链路托付。我们不推销冗余套餐，评估需求后按选定模块书面确认合理服务费。"
    },
    items: [
      {
        code: "M1",
        title: {
          en: "Design & Technical Detailing",
          zh: "整体空间设计与工程深化"
        },
        summary: {
          en: "Lock style coherence, room dimensions, and local voltage/plumbing compatibility before you place a single deposit.",
          zh: "下单前锁定全屋美学基调、精准尺寸及目的国水电电压标准，从源头杜绝错买漏买。"
        },
        deliverables: {
          en: [
            "Space planning, 3D concept direction & unified finish palette",
            "Verified CAD elevations, cabinetry/door schedules & BOM takeoff",
            "Destination voltage (110V/220V, 50/60Hz) & plumbing compatibility review"
          ],
          zh: [
            "空间布局梳理、整体风格基调与全屋主材色板统一",
            "核心立面 CAD 深化、定制木作/门窗尺寸清单与工程量核算",
            "目的国电压频率（110V/220V）及水电接口标准前置校核"
          ]
        },
        image: "/images/diy-sourcing/foshan-material-salon.jpg",
        imageAlt: {
          en: "Quiet architectural material consultation table with stone, walnut, brass hardware and floor plan blueprints at Decoropic Foshan",
          zh: "Decoropic 佛山总部主材选样室内的石材、木饰面、五金小样与平面深化图纸"
        },
        imageCaption: {
          en: "Foshan material consultation salon — aligning every finish on one table before factory orders.",
          zh: "佛山总部主材对标室——所有石材、木作与五金在下单前先同桌比色定标。"
        }
      },
      {
        code: "M2",
        title: {
          en: "Pre-Trip Market Research & Vetted Factory Shortlist",
          zh: "行前深度寻源与精准工厂匹配"
        },
        summary: {
          en: "Arrive in Foshan with appointments locked in—not wandering mega-malls guessing who actually manufactures and exports.",
          zh: "抵华前即为您锁定对口源头厂家与考察清单，告别盲逛批发市场的无效消耗。"
        },
        deliverables: {
          en: [
            "Shortlisted, export-ready factories per category matched to your quality tier & target budget",
            "Small-batch / project-quantity negotiation leveraging our 26+ years of factory relationships",
            "Pre-visit sample comparisons & structured itinerary planning"
          ],
          zh: [
            "按您的品质标准与预算定位，为每一核心品类精准筛选并预约优质源头工厂",
            "依托逾 26 年行业合作沉淀，协助破解单套别墅/精品项目的零散起订量难题",
            "行前初步比样与高效率工厂/展厅动线排期"
          ]
        }
      },
      {
        code: "M3",
        title: {
          en: "Guided Foshan Factory Visits & Executive MPV",
          zh: "佛山专业选材陪同 + 7 座商务专车"
        },
        summary: {
          en: "Move calmly between Foshan's tile, furniture, lighting, and cabinetry hubs with a seasoned bilingual sourcing specialist by your side.",
          zh: "配备熟悉建材工艺的双语资深采购顾问与舒适 7 座商务专车，高效穿梭佛山及珠三角各大产业带。"
        },
        deliverables: {
          en: [
            "Dedicated 7-seater executive MPV with driver across Foshan, Lecong, Zhongshan & Guangzhou",
            "Bilingual technical translation on materials, construction specs & lead times",
            "Structured spec sheets, quotes & sample tracking at every stop"
          ],
          zh: [
            "专属 7 座商务专车接送，高效覆盖佛山乐从、陶瓷城、中山古镇及周边产区",
            "专业双语工艺翻译，精准传达材质、表面处理、五金配置与交期要求",
            "全程记录各厂报价、型号规格与封样信息，防止信息混淆"
          ]
        },
        image: "/images/diy-sourcing/foshan-mpv-showroom.jpg",
        imageAlt: {
          en: "Black seven-seater executive business MPV parked outside a modern stone and glass Foshan architectural building materials showroom",
          zh: "停靠在佛山现代建材展厅门前的黑色 7 座商务接待专车"
        },
        imageCaption: {
          en: "Dedicated 7-seater executive MPV — efficient factory-to-factory routing without transit friction.",
          zh: "佛山产区专属 7 座商务专车——点对点高效看厂选样，把宝贵时间留给核心决策。"
        }
      },
      {
        code: "M4",
        title: {
          en: "Airport Transfers & Trip Logistics",
          zh: "机场专车接送与商旅落地协助"
        },
        summary: {
          en: "Smooth arrivals and departures from Guangzhou Baiyun Airport (CAN), Foshan West Station, or nearby business hotels.",
          zh: "广州白云机场、佛山西站及商旅酒店无缝接驳，让您首次来华依然从容安心。"
        },
        deliverables: {
          en: [
            "Private airport pick-up / drop-off (Guangzhou Baiyun CAN & surrounding hubs)",
            "Business hotel recommendations near our Shunde / Lecong Foshan HQ",
            "Local SIM, payment, and itinerary coordination support"
          ],
          zh: [
            "广州白云机场（CAN）及周边高铁枢纽专车接送机服务",
            "佛山顺德乐从总部周边高品质商旅酒店推荐与行程衔接",
            "来华期间本地交通、通讯及日常商旅便利指引"
          ]
        }
      },
      {
        code: "M5",
        title: {
          en: "Order Follow-Up, Factory QC, Consolidation & Export",
          zh: "跟单驻厂验货、集货装柜与合规出口"
        },
        summary: {
          en: "Once you fly home, we stay on the factory floor—inspecting every batch, consolidating at our Foshan hub, and shipping cleanly.",
          zh: "您放心回国推进工程，我们留守中国源头——盯进度、逐批驻厂验货、佛山仓集货精算装柜并完成全套出口报关。"
        },
        deliverables: {
          en: [
            "On-site factory pre-shipment QC with photo & video inspection reports against sealed samples",
            "Foshan warehouse consolidation across multiple suppliers (including optional solar/inverter energy gear)",
            "Meticulous volume & weight calculation + seasoned loading with fumigated crating & bracing",
            "Compliant China export customs clearance, Bill of Lading, Packing List, Commercial Invoice & CO"
          ],
          zh: [
            "对照封样清单逐厂驻厂验货，出具清晰实拍图文及视频质检报告，合格再放行尾款",
            "佛山集货仓多品类统一收货验放（亦支持协同集货太阳能板、逆变器、储能电池等能源设备）",
            "精细体积重量核算 + 多年专业配柜装柜经验，熏蒸木箱加固与重轻合理配载",
            "熟悉中国出口监管合规，一站式办妥报关、提单、箱单、商业发票及原产地证等全套清关单证"
          ]
        },
        image: "/images/diy-sourcing/foshan-qc-real.jpg",
        imageAlt: {
          en: "Decoropic quality control specialist inspecting building materials and finishes on site inside a Foshan partner factory",
          zh: "Decoropic 资深中国质检人员在佛山合作工厂一线核验建材成品与细节品质的真实工作场景"
        },
        imageCaption: {
          en: "Real on-site factory inspection in Foshan—catching defects before a single crate is sealed.",
          zh: "Decoropic 佛山驻厂实拍验货——把尺寸、色差与工艺问题全部拦截在装柜离厂之前。"
        }
      },
      {
        code: "M6",
        title: {
          en: "Room-Coded Packing, English Drawings & After-Sales Support",
          zh: "分房编号包装、英文施工图与远程售后支持"
        },
        summary: {
          en: "Your shipment arrives organized for real construction crews—with English drawings, remote video troubleshooting, and factory liaison.",
          zh: "让漂洋过海的货箱一开箱就能顺畅施工——配套英文分房清单、安装节点图及远程技术支持，售后不失联。"
        },
        deliverables: {
          en: [
            "Room-by-room English crate labeling & itemized master packing map",
            "Clear English installation shop drawings & hardware checklists for local contractors",
            "Remote video engineering guidance & warranty/replacement liaison with China factories",
            "Optional on-site Chinese technical supervisor dispatch available by project arrangement"
          ],
          zh: [
            "逐房逐件英文编码贴标与总装箱索引清单，现场拆箱对号入座",
            "配套清晰英文安装节点图与五金配件清单，助力海外当地工人高效施工",
            "安装期远程视频技术指导，并统筹协调中国原厂处理质保及补件售后",
            "大型或复杂项目可按需商定选派资深中国技术督导赴海外现场指导"
          ]
        }
      }
    ] satisfies ServiceModule[]
  },
  tracks: {
    eyebrow: {
      en: "03 · Three Ways to Work With Us",
      zh: "03 · 三种灵活协作模式，匹配您的实际行程"
    },
    title: {
      en: "Whether You Are Flying Next Month or Sourcing Remotely",
      zh: "无论您即将飞抵佛山，还是计划远程选样定货"
    },
    items: [
      {
        numeral: "A",
        badge: {
          en: "Most Popular for DIY Visitors",
          zh: "来华自采首选"
        },
        title: {
          en: "In-Person Foshan Guided Trip",
          zh: "亲临佛山 · 专车陪同与全链路落地"
        },
        forWhom: {
          en: "Ideal for villa owners, boutique hoteliers & self-builders flying to Guangdong for 4–10 days.",
          zh: "适合计划飞赴广东佛山停留 4–10 天亲自选材的别墅业主、酒店主理人及自建买家。"
        },
        body: {
          en: "Send your floor plans before flying. We shortlist matched factories in advance, meet you at our Foshan office to align priorities, escort you by executive MPV to every showroom, and stay behind afterward to run QC, consolidate, and export your container.",
          zh: "行前先发平面图，我们提前筛选匹配厂家；抵华后先到佛山总部面谈敲定动线，随后专车陪同高效看厂封样；您回国后由我们负责跟单验货、集货装柜与出口发运。"
        }
      },
      {
        numeral: "B",
        badge: {
          en: "Zero Travel Required",
          zh: "无需飞来中国"
        },
        title: {
          en: "Remote Sample-Box Sourcing",
          zh: "远程选样 · 样板箱直寄海外确认"
        },
        forWhom: {
          en: "Ideal for busy owners, developers & designers who prefer not to travel internationally.",
          zh: "适合行程紧凑或不便跨国出行的业主、开发商及海外设计师。"
        },
        body: {
          en: "We translate your floor plans into a cohesive material scheme, courier physical stone, wood, fabric, and hardware sample boxes to your door, host live factory video walkthroughs, and manage full QC and consolidation once approved.",
          zh: "我们依据平面图整合主材方案，将石材、木饰面、布艺与五金实体样板盒国际快递至您手中，配合工厂实时视频看货与驻厂质检，确认无误后统一集货发运。"
        }
      },
      {
        numeral: "C",
        badge: {
          en: "Already Have Suppliers?",
          zh: "已有心仪供应商？"
        },
        title: {
          en: "QC, Consolidation & Export Only",
          zh: "独立质检 · 佛山仓集货拼柜与出口"
        },
        forWhom: {
          en: "Ideal for experienced buyers who already selected suppliers and need reliable China-side execution.",
          zh: "适合已自行谈妥部分或全部工厂、需要可靠中国本地团队收口验货与拼柜出运的买手。"
        },
        body: {
          en: "Hand us your supplier list and proforma invoices. We verify dimensions and quality at each factory, gather all cargo into our Foshan consolidation hub, optimize container loading, and prepare compliant export documentation.",
          zh: "将您的供应商清单与形式发票交给我们——我们逐厂核验尺寸与品质、统一归集至佛山仓、精细配载加固装柜，并办妥全套合规出口报关与海运单证。"
        }
      }
    ] satisfies EngagementTrack[]
  },
  categories: {
    eyebrow: {
      en: "04 · What You Can Consolidate in One Shipment",
      zh: "04 · 一站式可协同采购与拼柜的核心品类"
    },
    title: {
      en: "Whole-House Architectural Finishes, Furniture & Project Systems",
      zh: "从全屋主材、定制家具到能源配套，一柜配齐"
    },
    items: [
      {
        en: "Porcelain Slabs, Ceramic Tiles & Natural Stone",
        zh: "岩板大板、精品瓷砖与天然石材"
      },
      {
        en: "Custom Kitchen Cabinets, Wardrobes & Vanities",
        zh: "全屋定制橱柜、衣柜与浴室柜"
      },
      {
        en: "Aluminum Windows, Pivot & Solid-Wood Doors",
        zh: "系统铝合金门窗、入户装甲门与室内木门"
      },
      {
        en: "Residential & Hospitality Furniture (FF&E)",
        zh: "全屋精品家具与酒店商用固装/活动家具"
      },
      {
        en: "Architectural & Decorative Lighting (110V/220V)",
        zh: "全屋装饰灯具与工程无主灯照明（适配目的国电压）"
      },
      {
        en: "Sanitaryware, Brassware & Spa Fixtures",
        zh: "卫浴洁具、龙头五金与浴缸花洒"
      },
      {
        en: "Curtains, Soft Furnishings & Wall Panels",
        zh: "窗帘软装、木饰面护墙板与艺术背景墙"
      },
      {
        en: "Optional Off-Grid & Solar Systems (PV, Inverters, Batteries & Solar Water Heaters)",
        zh: "可选配新能源配套（光伏板、逆变器、储能电池及独立太阳能热水器协同集货）"
      }
    ] satisfies LocalizedText[]
  },
  boundary: {
    eyebrow: {
      en: "Clear & Honest Service Scope",
      zh: "坦诚清晰的服务边界"
    },
    body: {
      en: "We take full accountability for the China side worldwide—design detailing, factory matching, accompanied Foshan tours, pre-shipment QC, Foshan hub consolidation, seasoned container loading, China export compliance, and remote English drawings/video guidance for your installation crew. Local import customs clearance, destination port haulage, and physical site construction abroad stay with you or your local contractor. Full local turnkey construction and on-site installation are offered directly in Ghana, where our own team has delivered projects for 20 years (and on-site Chinese technical supervisor dispatch to other countries can be arranged separately when needed).",
      zh: "面向全球海外项目，我们全面负责中国侧全流程交付——包括深化设计、标准选厂、佛山专车陪同、驻厂验货、佛山仓集货、精细配柜装柜、中国出口报关单证，以及面向当地施工队的英文安装图纸与远程视频技术指引。目的国当地进口清关、港口拖车及现场物理施工由您或当地承包商执行。目前仅在加纳提供含当地完整施工安装的交钥匙总包服务（我们在当地拥有 20 年实战团队）；其他国家如需中国技术督导赴现场指导，可按项目单独商定。"
    }
  },
  workflow: {
    eyebrow: {
      en: "05 · How We Start",
      zh: "05 · 合作启动四步法"
    },
    title: {
      en: "Meet Us at Our Foshan Office First—Decide Only When It Feels Right",
      zh: "先看图纸、佛山总部面谈，确认合拍后再签约启动"
    },
    steps: [
      {
        number: "01",
        title: {
          en: "Share Your Floor Plans & Trip Window",
          zh: "发送项目平面图与预计行程"
        },
        body: {
          en: "Send your architectural plans, room list, style references, and destination country via WhatsApp or our contact form. We review feasibility and reply within 24 hours—at zero cost.",
          zh: "通过 WhatsApp 或网站表单发送您的建筑平面图、意向风格参考、目的国及来华时间。我们在 24 小时内免费反馈初步可行性与采购建议。"
        }
      },
      {
        number: "02",
        title: {
          en: "Consultation & Modular Scope Proposal",
          zh: "需求深聊与模块化服务建议"
        },
        body: {
          en: "On a video call—or face-to-face over tea at our Shunde, Foshan headquarters—we walk through which modules (M1–M6) actually add value to your trip and present a clear, modest, scope-based service fee.",
          zh: "通过视频会议或直接来佛山顺德总部面谈，我们帮您理清哪些模块（M1–M6）真正值得投入，并给出一份透明、合理的书面服务范围与费用方案。"
        }
      },
      {
        number: "03",
        title: {
          en: "Pre-Vetted Sourcing, Guided Visits & Sealed Samples",
          zh: "精准看厂封样与订单落地"
        },
        body: {
          en: "With scope agreed, we line up matched factories, escort you across Foshan by executive MPV, verify technical specs against your plans, and archive signed physical samples for every confirmed item.",
          zh: "确认合作后，我们按计划带您高效考察对口源头工厂，逐项核对规格尺寸与工艺标准，并为每一项确认订购的产品留存签字封样。"
        }
      },
      {
        number: "04",
        title: {
          en: "Factory QC, Foshan Consolidation, Export & Remote Support",
          zh: "驻厂验货、集货出运与远程安装支持"
        },
        body: {
          en: "We inspect production before balance payment, consolidate all suppliers at our Foshan hub, load and brace your container with experienced hands, issue complete export paperwork, and stay available on video during your local installation.",
          zh: "大货完工后逐厂实拍验货、统一入佛山仓集货配载装柜，出齐出口报关与海运单证；货物运抵后，继续提供英文图纸与远程视频技术答疑。"
        }
      }
    ] satisfies WorkflowStep[]
  },
  faqs: {
    eyebrow: {
      en: "06 · Frequently Asked Questions",
      zh: "06 · DIY 来华采购常见问题解答"
    },
    title: {
      en: "Straight Answers Before You Book Your Flight",
      zh: "订机票来佛山前，您最关心的核心问题"
    },
    items: [
      {
        question: {
          en: "Do I have to buy all six modules, or can I just hire Decoropic for factory visits or consolidation?",
          zh: "必须打包购买全部六个模块吗？可以只委托陪同看厂或只做验货拼柜吗？"
        },
        answer: {
          en: "You choose only the modules you need. Some clients hire us solely for pre-trip factory matching and guided Foshan tours (M2–M3), while others already have suppliers and engage us strictly for factory QC, Foshan hub consolidation, container loading, and export documentation (M5–M6). We define the exact scope together after reviewing your plans.",
          zh: "完全按需选配，不强制打包。有的客户仅委托行前选厂与佛山专车陪同（M2–M3）；也有客户已自行选好供应商，仅委托我们负责驻厂验货、佛山仓集货装柜与合规出口（M5–M6）。我们先了解您的平面图与需求，再书面约定具体协作范围。"
        }
      },
      {
        question: {
          en: "How are your service fees structured?",
          zh: "你们的服务费用是如何核算的？"
        },
        answer: {
          en: "We charge a modest, transparent service fee scaled strictly to the modules and project scope you select. Because every villa, boutique hotel, or multi-unit project differs in category count and complexity, we first review your floor plans and requirements—either online or in person at our Foshan headquarters—and then confirm all service terms and fees clearly in writing before any commitment.",
          zh: "我们按您选定的服务模块与项目实际工作量收取小额合理的专业服务费。由于不同别墅、精品酒店或工程项目的品类跨度与定制深度差异较大，我们会先免费评估您的平面图与需求（支持线上沟通或佛山总部面谈），再将清晰的模块范围与费用写入正式协议，确认无误后再启动。"
        }
      },
      {
        question: {
          en: "I am only furnishing one private villa—will Foshan factories accept my small quantities?",
          zh: "我只是装修一套私人别墅，单品数量不多，佛山源头工厂愿意接单吗？"
        },
        answer: {
          en: "On walk-in visits, many production-focused factories turn down single-residence orders because of MOQ rules or export unfamiliarity. Because our founder has built supplier relationships across Foshan and Guangdong since 1999, we direct you specifically to vetted, export-capable factories that cooperate on project and villa-scale orders without sacrificing quality standards.",
          zh: "自行上门沟通时，许多专注批发的工厂确实会因起订量门槛或不熟悉单票出口而婉拒。但自创始人 1999 年入行至今，我们在佛山及周边产区积累了逾 26 年的深度合作工厂资源，能够直接为您对接定位吻合、懂出口标准且愿意深度配合单套别墅或精品项目订单的优质厂家。"
        }
      },
      {
        question: {
          en: "Can you also help consolidate specialty items like solar panels, inverters, batteries, or solar water heaters?",
          zh: "除了装修建材和家具，还能顺带协助采购太阳能板、逆变器或储能设备一起装柜吗？"
        },
        answer: {
          en: "Yes. Alongside full-house interior finishes, cabinetry, doors/windows, lighting, and furniture, we regularly assist overseas villa and resort owners in sourcing and coordinating specialty equipment—such as solar PV panels, inverters, lithium storage batteries (subject to destination & carrier DG rules), and standalone solar water heaters—so your project arrives cleanly documented.",
          zh: "可以。除全屋主材、定制木作、系统门窗、照明卫浴与家具外，我们也常协助海外别墅及度假项目业主协同采购光伏板、逆变器、储能电池（依航线及危险品合规要求安排）以及独立太阳能热水器等配套设备，统筹核验与合规出口。"
        }
      },
      {
        question: {
          en: "How long should I plan to stay in Foshan for a whole-house sourcing trip?",
          zh: "如果亲自飞来佛山采购整套别墅或小型酒店的材料，建议安排几天行程？"
        },
        answer: {
          en: "With pre-trip floor-plan review and factory shortlisting completed in advance (M1/M2), most private villa owners accomplish all major selections and sample sign-offs in 5 to 7 focused working days in Foshan. Without pre-trip preparation, buyers often spend two to three weeks walking wholesale markets and still return home with unresolved specifications.",
          zh: "若在出发前先完成平面图梳理与工厂初筛预约（M1/M2），大多数整套别墅业主在佛山集中安排 5–7 个工作日即可高效完成核心主材、定制与家具的看厂封样；若毫无准备直接来逛市场，往往耗费两三周仍难以拍板定案。"
        }
      },
      {
        question: {
          en: "What happens if something is damaged, unclear, or needs adjustment when the container reaches my site?",
          zh: "货物运抵海外工地后，如果当地工人看不懂安装或出现售后问题怎么办？"
        },
        answer: {
          en: "Prevention starts in Foshan: we run pre-shipment factory QC against your sealed samples, build fumigated wooden crates for fragile stone/glass, pack and label every crate by room in English, and supply clear English CAD installation sheets. Once cargo arrives on site, our team remains reachable for live remote video guidance with your local crew and coordinates directly with China factories for any warranty or spare-part needs.",
          zh: "风险拦截始于佛山源头：我们出货前逐厂对照封样验货、对易碎石材玻璃打熏蒸木箱加固、逐房英文编码贴标并提供清晰英文安装节点图。货物抵港施工期间，我们持续提供远程视频安装答疑，并作为您在中国的长期联络点，直接协调原厂跟进质保与补件。"
        }
      }
    ] satisfies DiyFaqItem[]
  },
  finalCta: {
    eyebrow: {
      en: "Start Before You Fly",
      zh: "行前免费评估 · 开启安心来华采购"
    },
    heading: {
      en: "Send Us Your Floor Plans—Get Honest Pre-Trip Feedback Before You Fly",
      zh: "发来您的项目平面图，免费获取行前专业评估与采购建议"
    },
    body: {
      en: "Tell us your destination country, project type, and rough travel dates. We will reply within 24 hours with practical guidance on what makes sense to source in Foshan and how we can support your trip.",
      zh: "告诉我们您的项目所在国家、物业类型及大致来华时间。我们将在 24 小时内给您务实建议：哪些品类最适合在佛山采购、大概需要几天行程，以及我们如何帮您省心落地。"
    }
  },
  related: {
    eyebrow: {
      en: "Continue Exploring",
      zh: "延伸了解"
    },
    links: [
      {
        href: "/source-from-china",
        label: { en: "Source from China — Overview", zh: "中国整套材料采购与出口总览" }
      },
      {
        href: "/tools/container-calculator",
        label: { en: "Global Container & Port Calculator", zh: "全球装柜与海运计算器" }
      },
      {
        href: "/source-from-china/hotel-ff-e",
        label: { en: "Hotel FF&E Sourcing", zh: "酒店 FF&E 专项采购" }
      },
      {
        href: "/projects",
        label: { en: "See Delivered Projects", zh: "查看真实交付项目案例" }
      },
      {
        href: "/guides/china-export-qc-consolidation-checklist",
        label: { en: "QC & Consolidation Checklist", zh: "中国出口验货与拼柜核对清单" }
      }
    ]
  }
} as const;
