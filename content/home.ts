import type { CtaLink, LocalizedText } from "@/content/types";

export const homeContent = {
  hero: {
    eyebrow: {
      en: "26 Years · Building Materials & International Trade",
      zh: "26 年建材行业与国际贸易双经验"
    },
    title: {
      en: "One-Stop Interior Solutions & China Sourcing for Global Projects",
      zh: "面向全球项目的一站式室内设计与中国建材供应"
    },
    subtitle: {
      en: "Backed by 26 years of dual expertise in China's building-materials industry and international trade, we unite budget-led design, Foshan factory sourcing, pre-shipment QC and container consolidation for villas, hotels and developments worldwide — with full turnkey installation in Ghana.",
      zh: "深耕建材行业与国际贸易双领域 26 年，我们面向全球别墅、酒店与商业项目提供预算导向设计、佛山源头多品类采购、驻厂验货与集货拼柜全球出口，并在加纳提供含现场施工安装的全包落地服务。"
    },
    tags: [
      { en: "26 Years Dual Expertise", zh: "26 年建材与国贸双经验" },
      { en: "Budget-Led Premium Design", zh: "预算导向高端设计" },
      { en: "1,000+ Vetted Factories", zh: "1,000+ 严选源头工厂" },
      { en: "Worldwide Export & Ghana Turnkey", zh: "全球出口 · 加纳全包交付" }
    ] satisfies LocalizedText[],
    ctas: [
      { label: { en: "Start Your Project", zh: "开始您的项目" }, href: "/contact" },
      { label: { en: "Estimate Budget", zh: "60 秒预算测算" }, href: "/estimator" },
      { label: { en: "China Sourcing", zh: "来华采购协助" }, href: "/source-from-china/diy-sourcing-assistance" },
      { label: { en: "Browse Products", zh: "浏览产品" }, href: "/products" }
    ] satisfies CtaLink[],
    stats: [
      { value: "26", label: { en: "Years in materials & trade", zh: "年建材与国际贸易双经验" } },
      { value: "30+", label: { en: "Countries & markets served", zh: "个出口服务国家与市场" } },
      { value: "200+", label: { en: "Projects delivered worldwide", zh: "全球交付住宅与工程项目" } }
    ]
  },
  brandPositioning: {
    title: {
      en: "From Foshan Factory Floor to Global Project Delivery",
      zh: "从佛山制造源头，到全球项目落地"
    },
    pullQuote: {
      en: "The project doesn't end when the container sails.",
      zh: "项目交付，远不止于集装箱装船离港。"
    },
    body: {
      en: "Most suppliers know either materials or export logistics — rarely both. For 26 years, Decoropic has built deep dual expertise across China's building-materials industry and cross-border international trade. From our Foshan sourcing headquarters, we coordinate technical design, 1,000+ vetted factories, pre-shipment quality control and multi-category container consolidation for villas, boutique hotels and developments across Africa, Australia, the Middle East, Southeast Asia, the Caribbean and beyond — supported worldwide with room-coded English CAD installation drawings and remote engineering guidance, and backed by 20 years of hands-on turnkey delivery in Ghana.",
      zh: "大多数供应商只懂单品类材料，或只懂外贸物流——很少能将两者真正打通。26 年来，Decoropic 深耕建材制造行业与国际贸易双领域，以佛山总部为枢纽，为非洲、澳大利亚、中东、东南亚、加勒比及欧美等全球别墅、精品酒店与商业项目统筹深化设计、1,000+ 严选源头工厂、驻厂质检与多品类集货拼柜；面向全球交付按房号编码的英文 CAD 安装图纸与远程工程指导，并依托加纳 20 年实战团队提供本地全包落地标杆。"
    },
    stats: [
      {
        value: "26",
        label: {
          en: "Years · Building Materials & Global Trade",
          zh: "年建材行业与国际贸易双经验"
        }
      },
      {
        value: "30+",
        label: {
          en: "Countries & Markets Shipped",
          zh: "个全球出口与服务市场"
        }
      },
      {
        value: "200+",
        label: {
          en: "Projects Delivered Worldwide",
          zh: "全球交付别墅与酒店项目"
        }
      }
    ]
  },
  whyChooseUs: {
    eyebrow: {
      en: "Why Decoropic",
      zh: "为什么选择 Decoropic"
    },
    title: {
      en: "Six reasons global clients trust us with their projects.",
      zh: "全球客户把项目交给我们，有六个核心理由。"
    },
    subtitle: {
      en: "We don't just export loose products. We engineer complete cross-border project delivery.",
      zh: "我们不只是出口零散单品——我们交付经得起跨国落地考验的完整项目。"
    },
    items: [
      {
        title: {
          en: "26 years of dual expertise in building materials and international trade.",
          zh: "26 年建材行业与国际贸易双经验沉淀。"
        },
        body: {
          en: "We understand porcelain calibres, thermal-break aluminium profiles and moisture-resistant joinery just as deeply as Incoterms, export compliance, container weight-volume planning and destination standards — turning factory capability into reliable overseas delivery.",
          zh: "我们既精通瓷砖色号、系统门窗壁厚与防潮定制木作工艺，又深谙国际贸易条款、出口合规单证、精细配柜装柜与各国水电标准——把中国源头制造实力稳妥转化为全球项目交付。"
        }
      },
      {
        title: {
          en: "We don't quote loose SKUs. We coordinate whole projects.",
          zh: "我们不只报单品——我们统筹整个项目。"
        },
        body: {
          en: "Tiles, stone, cabinetry, doors, windows, sanitaryware, lighting and furniture — not a dozen disconnected invoices, but one unified specification speaking in one architectural voice.",
          zh: "瓷砖、石材、定制柜、门窗、卫浴、灯饰与家具——不是十几张互不衔接的零散发票，而是风格、尺寸与交期高度统一的一整套方案。"
        }
      },
      {
        title: {
          en: "We start with your drawings and local standards. Not a generic catalog.",
          zh: "我们从您的图纸与目的国标准出发，而非照搬通用目录。"
        },
        body: {
          en: "Architectural layouts, destination voltage (110V/220V, 50/60Hz), plumbing rough-ins, climate demands and build schedule — we align technical details before production begins so costly site surprises never ship.",
          zh: "建筑平面、目的国电压频率（110V/220V）、给排水节点、气候耐候性及工期节奏——我们在排产前完成全维度技术校核，从源头避免海外工地返工。"
        }
      },
      {
        title: {
          en: "Budget isn't a ceiling. It's the starting line.",
          zh: "预算不是天花板，是起跑线。"
        },
        body: {
          en: "We treat budget as the clear engineering decision about where to invest in signature finishes and where to stay disciplined — backed by multi-tier factory benchmarking.",
          zh: "我们把预算当作“哪里投入视觉核心、哪里保持理性克制”的科学决策起点，依托多档位源头工厂对标让每一分预算花在刀刃上。"
        }
      },
      {
        title: {
          en: "Pre-shipment QC and room-coded packing before a single crate sails.",
          zh: "每一箱货离港前，皆经驻厂验货与按房号英文编码。"
        },
        body: {
          en: "Every batch is inspected in Foshan against sealed master samples, consolidated into full-cube containers with fumigated crating, and delivered worldwide with English CAD shop drawings and live remote video guidance — plus on-site turnkey teams in Ghana.",
          zh: "大货完工后逐厂对照签字封样实拍验货，统一入佛山总仓熏蒸加固配柜；面向全球配套按房号英文贴标、CAD 安装图及远程视频指导，加纳项目更享本地驻场团队全程施工落地。"
        }
      },
      {
        title: {
          en: "One accountable partner across five voices of the project.",
          zh: "一支团队，贯穿跨国项目的五方协同。"
        },
        body: {
          en: "Owner, architect, contractor, buyer and factories — our bilingual Foshan and international desks keep all five aligned from first drawing to final handover.",
          zh: "业主、建筑设计师、施工方、采购方与源头工厂——我们的双语团队让五方信息同频共振，大幅降低跨国跨时区沟通偏差。"
        }
      }
    ]
  },
  services: {
    eyebrow: {
      en: "Our services",
      zh: "我们的服务"
    },
    title: {
      en: "From technical briefing to global handover.",
      zh: "从图纸深化，到全球交付落地。"
    },
    subtitle: {
      en: "Six stages. One team. Worldwide execution.",
      zh: "六个阶段，一支团队，覆盖全球项目。"
    },
    endNote: {
      en: "Every project moves through a structured, transparent chain — whether you source remotely, fly to Foshan with our buying team, or engage our Ghana turnkey team.",
      zh: "无论您选择远程托付选样、亲赴佛山由我们陪同采购，或在加纳委托全包落地，每个项目都遵循严谨透明的六步交付链路。"
    },
    items: [
      {
        title: {
          en: "Technical briefing & site dimensions",
          zh: "图纸复核与尺寸定标"
        },
        body: {
          en: "Every project starts with verified numbers. For global projects we review your architectural drawings, room schedules, voltage/plumbing standards and video walk-throughs before a single deposit is placed. In Ghana, our local Accra team also conducts full on-site measurement. Accurate dimensions keep tile cuts, cabinetry runs and window openings right the first time.",
          zh: "在下单前锁定真实尺寸与技术标准。针对全球海外项目，我们逐房审核您的建筑图纸、门窗表、水电电压标准与现场视频；在加纳，阿克拉本地团队可直接上门完成毫米级现场复尺，确保瓷砖、定制柜与门窗一次严丝合缝。"
        }
      },
      {
        title: {
          en: "Budget-led design & specification",
          zh: "预算导向深化设计与选型"
        },
        body: {
          en: "Tell us the target budget before the mood board. Our Foshan design desk turns your brief into 2D layouts, 3D renders, a unified material schedule and tiered factory-level pricing so you see the cost impact of every finish choice upfront and keep the project smoothly on budget.",
          zh: "先定预算框架，再落视觉方案。佛山设计团队将您的空间功能与风格方向转化为平面布置、3D 效果图、统一主材表及多档位工厂级预算方案，让每一项选材的成本清晰可控。"
        }
      },
      {
        title: {
          en: "Multi-category Foshan factory sourcing",
          zh: "佛山源头多品类整合采购"
        },
        body: {
          en: "One coordinated scope across every category. Drawing on 26 years in building materials and international trade, we source tiles, stone, sanitaryware, kitchens, wardrobes, doors, windows, lighting and furniture directly from 1,000+ vetted factories across Foshan, Lecong and Zhongshan — either remotely with couriered sample boxes or in person via our guided 5-day Foshan buying trips.",
          zh: "依托 26 年建材行业与国际贸易双经验，我们从佛山、乐从与中山 1,000+ 严选合作源头工厂为您统筹采购瓷砖岩板、卫浴厨柜、系统门窗、照明灯具及全屋/酒店家具——既支持样板盒直寄远程定货，也支持 5 天佛山专车陪同实地选厂。"
        }
      },
      {
        title: {
          en: "Factory QC & Foshan hub consolidation",
          zh: "驻厂质检与佛山总仓集货"
        },
        body: {
          en: "Every item is inspected before balance release. Our Foshan QC specialists verify tile calibre and shade, cabinetry joinery, aluminium thickness, glass and hardware against your sealed master samples with full photo and video reports. Cargo from all factories is then consolidated at our Foshan warehouse and loaded into full-cube 20GP/40HQ containers or LCL crates.",
          zh: "尾款放行前逐批驻厂核验：佛山质检团队对照双方签字封样，实拍检验瓷砖色号平整度、木作收口、铝材玻璃及五金细节；所有合作厂家货物统一归集至佛山总仓，精细核算体积重量并采用熏蒸木箱加固满载装柜。"
        }
      },
      {
        title: {
          en: "International freight & export compliance",
          zh: "国际海运与合规出口单证"
        },
        body: {
          en: "Backed by 26 years of cross-border trade compliance, we coordinate sea or air freight from Shenzhen, Guangzhou or Nansha to ports across Africa, Australia, the Middle East, Southeast Asia, Europe and the Americas — preparing complete commercial invoices, packing lists, Bills of Lading and preferential Certificates of Origin (such as ChAFTA and ACFTA Form E). In Ghana, our local partners also handle Tema port clearance.",
          zh: "凭借 26 年国际贸易实操底蕴，我们统筹深圳/广州/南沙港至非洲、澳洲、中东、东南亚、欧美及加勒比各港的海空运订舱，办妥全套合规商业发票、箱单、提单及优惠原产地证（如中澳 ChAFTA、东盟 Form E 等）；加纳项目更可一站衔接特马港清关放行。"
        }
      },
      {
        title: {
          en: "Global installation support & Ghana turnkey",
          zh: "全球安装技术指引与加纳交钥匙交付"
        },
        body: {
          en: "Delivery doesn't stop at the port. Every international shipment is packed with room-by-room English crate labels, clear CAD installation shop drawings and direct remote WhatsApp video support from our technical team for your local contractors. In Ghana, our dedicated Accra installation team provides full on-site turnkey execution.",
          zh: "服务不止于货抵目的港。所有全球出口订单均配备按房间编号的英文装箱标签、清晰英文 CAD 安装节点图及佛山技术团队实时视频远程指导，助力海外当地施工队顺畅落地；在加纳则由我们深耕 20 年的本地团队提供完整驻场安装交付。"
        }
      }
    ]
  },
  estimator: {
    title: {
      en: "Get your project budget in 60 seconds.",
      zh: "60 秒测算您的项目预算与柜数。"
    },
    subtitle: {
      en: "",
      zh: ""
    },
    note: {
      en: "Preliminary FOB Foshan goods & container estimate for global residential and hospitality projects. Final quotation depends on drawings, material standards and destination logistics.",
      zh: "适用于全球住宅与酒店项目的佛山 FOB 货值及柜数初步测算。最终正式报价将依据深化图纸、选材档次及目的港物流方案进一步核定。"
    },
    hookIntro: {
      en: "In one minute, see what your project could cost.",
      zh: "一分钟，看看你的项目可能要多少预算。"
    },
    revealLabel: {
      en: "See what your project becomes →",
      zh: "看看你的项目会变成什么 →"
    },
    contactTitle: {
      en: "This is just the early sense.",
      zh: "这只是初步感觉。"
    },
    contactSubtitle: {
      en: "Want to see what your project actually becomes?",
      zh: "想看看你的项目实际会变成什么吗？"
    },
    contactBullets: [
      { en: "A refined budget breakdown", zh: "精细化预算拆解" },
      { en: "A few project references at your scale", zh: "几个同规模项目参考" },
      { en: "An honest scope discussion", zh: "一次坦诚的项目范围讨论" }
    ],
    contactPrincipal: {
      en: "Our team will reach out within 24 hours.",
      zh: "我们的团队将在 24 小时内联系你。"
    },
    contactDisclaimer: {
      en: "We respect your time. No mass marketing, no automated follow-ups. We reach out personally, once.",
      zh: "我们尊重你的时间。不发垃圾营销，不自动跟进。我们亲自联系，只联系一次。"
    },
    submitLabel: {
      en: "Submit — request consultation",
      zh: "提交 —— 请求咨询"
    },
    thankYouTitle: {
      en: "Thank you.",
      zh: "感谢你。"
    },
    thankYouBody: {
      en: "Your conversation with Decoropic has begun. Our team will reach out within 24 hours. Not before. Not later.",
      zh: "你和 Decoropic 的对话已经开始。我们的团队将在 24 小时内联系你——不会更早，也不会更晚。"
    }
  },
  solutionsBySpace: {
    eyebrow: {
      en: "Solutions by space",
      zh: "按空间查看解决方案"
    },
    title: {
      en: "Six spaces. Six playbooks.",
      zh: "六种空间，六套打法。"
    },
    subtitle: {
      en: "Villas, hotels & commercial interiors worldwide — China-sourced precision, project-level delivery.",
      zh: "面向全球别墅、酒店与商业空间 — 中国佛山源头直供，全案项目级交付。"
    },
    subtitleDetail: {
      en: "From private residences to multi-key hospitality — every space carries its own priorities, standards and delivery calculus.",
      zh: "从私人别墅到精品酒店餐饮——每一种空间都有专属的品质优先级、规范标准与交付逻辑。"
    },
    tagline: {
      en: "Every space has its own playbook. See how we shape the delivery for yours.",
      zh: "每种空间都有自己的方法论。看看我们如何为你的项目量身打造。"
    },
    ctaLabel: {
      en: "Explore Solutions",
      zh: "查看全部空间方案"
    },
    ctaHref: "/solutions",
    items: [
      {
        icon: "Home",
        title: { en: "Private Villas", zh: "私人别墅" },
        quote: { en: "Your home, as drawn.", zh: "住进设计图里的房子。" },
        href: "/solutions/villas",
        ctaLabel: { en: "Villa interior solutions →", zh: "别墅整案解决方案 →" }
      },
      {
        icon: "Building",
        title: { en: "High-End Apartments", zh: "高端公寓" },
        quote: { en: "Every unit carries the same finishes.", zh: "每一户都讲同一个故事。" },
        href: "/solutions/apartments",
        ctaLabel: { en: "Apartment fit-out packages →", zh: "公寓批量配套方案 →" }
      },
      {
        icon: "Building2",
        title: { en: "Hotels & Hospitality", zh: "酒店与度假村" },
        quote: { en: "Every room tells one story.", zh: "每一间房说同一个故事。" },
        href: "/solutions/hotels",
        ctaLabel: { en: "Hotel FF&E solutions →", zh: "酒店 FF&E 解决方案 →" }
      },
      {
        icon: "Briefcase",
        title: { en: "Corporate Offices", zh: "企业办公" },
        quote: { en: "A workplace that says what you say.", zh: "办公空间替你说话。" },
        href: "/solutions/offices",
        ctaLabel: { en: "Office fit-out solutions →", zh: "办公空间方案 →" }
      },
      {
        icon: "UtensilsCrossed",
        title: { en: "Restaurants & F&B", zh: "餐饮空间" },
        quote: { en: "Design that holds until the last table.", zh: "从第一桌到最后一桌。" },
        href: "/solutions/restaurants",
        ctaLabel: { en: "Restaurant fit-out solutions →", zh: "餐饮空间方案 →" }
      },
      {
        icon: "Store",
        title: { en: "Showrooms & Retail", zh: "展厅与零售" },
        quote: { en: "Where the brand doesn't get lost in shipping.", zh: "品牌不会在运输中丢失。" },
        href: "/solutions/retail",
        ctaLabel: { en: "Retail & showroom solutions →", zh: "展厅与零售方案 →" }
      }
    ]
  },
  productCenterBridge: {
    title: {
      en: "Explore Full-Project Material Categories from Foshan",
      zh: "探索佛山源头全品类工程与家装主材"
    },
    body: {
      en: "From structural tiles and architectural windows to hospitality FF&E and certified lighting, explore core categories curated across 26 years of direct manufacturing partnerships.",
      zh: "从大规格瓷砖岩板、系统门窗到酒店固装家具与合规灯饰照明，按品类或空间浏览我们沉淀 26 年严选的佛山源头产品体系。"
    },
    categories: [
      {
        slug: "tiles-flooring",
        title: { en: "Tiles and flooring", zh: "瓷砖、岩板与地板" },
        body: {
          en: "Porcelain, ceramic, marble-effect and outdoor tiles from Foshan, one of the world's largest tile-producing clusters, in 600x600 to 1200x2400 formats, plus SPC, laminate and engineered wood flooring. We supply full project quantities with matched shades and 5–8% cutting allowance, and ship physical samples worldwide within a week.",
          zh: "源自世界陶瓷之都佛山的全规格瓷砖与岩板（600×600 至 1200×2400mm）、防滑户外砖，以及 SPC、强化与实木复合地板。同批次严格控色差并预留 5–8% 合理损耗，支持一周内国际快递实体小样。"
        }
      },
      {
        slug: "furniture",
        title: { en: "Furniture", zh: "全屋与酒店工程家具" },
        body: {
          en: "Loose and fixed furniture for villas, apartments, hotels and offices: sofas, beds, dining sets, wardrobes, reception desks, hotel case goods and restaurant seating. Built from your CAD drawings or curated collections to hospitality FF&E standards, inspected and photographed before loading.",
          zh: "涵盖别墅、公寓、酒店与办公空间的固装与活动家具：沙发、软包床、餐桌椅、定制衣柜、大堂接待台及餐饮卡座。支持按图深化定制与酒店商用 FF&E 标准，装柜前逐件实拍质检。"
        }
      },
      {
        slug: "bathroom-kitchen",
        title: { en: "Bathroom and kitchen", zh: "卫浴洁具与整体厨房" },
        body: {
          en: "Complete sanitaryware sets, shower enclosures, vanities, PVD brassware and accessories, together with custom modular kitchens in lacquer, veneer or stainless steel paired with quartz or sintered-stone worktops — sized to your drawings and consolidated in one shipment.",
          zh: "成套智能/无边马桶、淋浴房、浴室柜、PVD 龙头五金，以及烤漆、实木皮或不锈钢整体定制橱柜配石英石/岩板台面——按项目尺寸精准深化，配套安装图纸一柜发运。"
        }
      },
      {
        slug: "lights-lighting",
        title: { en: "Lighting", zh: "建筑与装饰照明" },
        body: {
          en: "Decorative and architectural lighting from Zhongshan and Guangdong: chandeliers, pendants, wall lights, anti-glare LED downlights, magnetic tracks and outdoor landscape fixtures — matched to destination voltage (110V/220V, 50/60Hz), driver specs and IP ratings.",
          zh: "涵盖艺术吊灯、磁吸轨道、防眩射灯、壁灯及户外亮化灯具。下单前逐项核对目的国电压频率（110V/220V）、驱动电源认证与防水等级，满足别墅全宅与酒店工程批量交付。"
        }
      },
      {
        slug: "doors-windows",
        title: { en: "Doors and windows", zh: "系统门窗与室内木门" },
        body: {
          en: "Thermal-break aluminium and uPVC windows, panoramic sliding and folding doors, solid-wood/WPC interior doors, pivot entrance doors and fire-rated hotel doors — glazed with tempered, laminated or Low-E double glazing for coastal and tropical climates.",
          zh: "断桥隔热铝合金与系统门窗、极简全景推拉门、入户装甲枢轴门、实木/防水木塑室内门及酒店防火门；支持防台风夹胶玻璃与隔热 Low-E 中空玻璃，按房号木箱打包出运。"
        }
      }
    ],
    ctas: [
      { label: { en: "Explore Product Center", zh: "进入产品中心" }, href: "/products" },
      { label: { en: "Send Project Requirements", zh: "提交项目需求" }, href: "/contact" }
    ] satisfies CtaLink[]
  },
  finalCta: {
    title: {
      en: "26 years in building materials & global trade. 200+ projects delivered. Yours next?",
      zh: "26 年建材行业与国际贸易双经验。200+ 全球项目交付。下一个，是不是您？"
    },
    body: {
      en: "Start with our 60-second global budget & container estimator, plan a guided Foshan buying trip with our local team, or send your floor plans directly. We reply personally within 24 hours.",
      zh: "通过 60 秒全球预算与柜数测算器快速摸底，预约佛山本地采购伙伴陪同看厂，或直接发来平面图——我们的专业团队将在 24 小时内亲自回复。"
    },
    ctas: [
      { label: { en: "Open the 60-Second Estimator", zh: "打开 60 秒预算测算器" }, href: "/estimator" },
      { label: { en: "Talk to Our Team", zh: "联系项目团队" }, href: "/contact" },
      { label: { en: "China Sourcing & Buying Agent", zh: "了解来华采购代理服务" }, href: "/source-from-china/diy-sourcing-assistance" }
    ] satisfies CtaLink[]
  }
};
