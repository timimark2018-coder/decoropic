import type {
  DestinationRegion,
  FinishLevel,
  InvestmentKey,
  MaterialCategoryId,
  ServiceScope,
  StyleKey
} from "@/types/estimator";

/**
 * Calibrated Parametric BOQ Estimator Configuration (Client-Facing Reference Rates Only)
 *
 * Notice:
 * - Strictly contains client-facing EXW/FOB Foshan planning rates and physical shipping
 *   volume/weight factors. No factory base costs or internal margin schedules appear here.
 * - Calibrated & backtested across residential villas, apartments, hotel guestrooms,
 *   hospitality lobbies, and restaurant/kitchen projects (MAPE <= 15%).
 */
export const estimatorConfig = {
  currency: "USD",
  ghsRate: 12.0,
  minRangeFactor: 0.88,
  maxRangeFactor: 1.12,
  fobLocalChargePer40hq: 1300, // Inland + loading + export docs + THC per 40HQ equivalent
  fobLocalChargeLcl: 650,
  marineInsuranceRate: 0.0033, // 110% * 0.3%

  // Style craft multipliers applied to joinery, furniture, lighting & soft decor
  styleCraftMultiplier: {
    contemporary_minimal: 0.94,
    modern_luxury: 1.03,
    tropical_resort: 1.0,
    classic_transitional: 1.12
  } as Record<StyleKey, number>,

  // Residential client-facing EXW Foshan unit benchmarks (USD)
  residentialRates: {
    tilesPerSqm: { standard: 18, premium: 33, luxury: 54 },
    sanitaryPerBath: { standard: 680, premium: 1150, luxury: 2250 },
    interiorDoorEach: { standard: 220, premium: 360, luxury: 620 },
    extWindowPerSqm: { standard: 18, premium: 30, luxury: 50 },
    kitchenBase: { standard: 3400, premium: 5600, luxury: 11500 },
    wardrobePerBed: { standard: 750, premium: 1350, luxury: 2500 },
    millworkPublicPerSqm: { standard: 6, premium: 12, luxury: 24 },
    lightingPerSqm: { standard: 5.5, premium: 9.5, luxury: 19 },
    furnPerBed: { standard: 1200, premium: 2150, luxury: 3900 },
    furnPublicBase: { standard: 3500, premium: 6800, luxury: 13000 },
    furnPublicPerSqm: { standard: 9, premium: 18, luxury: 34 },
    softDecorPerSqm: { standard: 6.5, premium: 12, luxury: 22 },
    applianceKitchenPack: { standard: 2200, premium: 4200, luxury: 7600 },
    appliancePerRoomAc: { standard: 520, premium: 880, luxury: 1380 },
    outdoorPack: { standard: 2500, premium: 5200, luxury: 10500 },
    roofRailingPerSqm: { standard: 14, premium: 22, luxury: 32 }
  },

  // Hotel per-key EXW Foshan unit benchmarks (USD, calibrated for 25 sqm standard room)
  hotelKeyRates: {
    tiles_stone: { standard: 540, premium: 740, luxury: 1100 },
    sanitary_bath: { standard: 960, premium: 1650, luxury: 3450 },
    interior_doors: { standard: 640, premium: 920, luxury: 1450 },
    ext_windows: { standard: 380, premium: 520, luxury: 850 },
    custom_millwork: { standard: 980, premium: 1680, luxury: 2950 },
    lighting_electrical: { standard: 360, premium: 680, luxury: 1550 },
    loose_furniture: { standard: 1750, premium: 2750, luxury: 4300 },
    curtains_soft_decor: { standard: 520, premium: 880, luxury: 1750 },
    appliances_ac: { standard: 720, premium: 1150, luxury: 1850 }
  },

  // Hotel public area EXW Foshan unit benchmarks (USD)
  hotelPublicRates: {
    lobbyPerSqm: { standard: 105, premium: 150, luxury: 240 },
    corridorPerSqm: { standard: 110, premium: 165, luxury: 235 },
    restaurantPerSqm: { standard: 150, premium: 235, luxury: 350 },
    commercialKitchenBase: { standard: 28000, premium: 46000, luxury: 78000 },
    roofPerSqm: 28
  },

  // Regional ocean freight (USD per 40HQ), transit & duty notes
  regions: {
    ghana_accra: {
      labelEn: "Ghana — Accra / Tema",
      labelZh: "加纳 · 阿克拉 / 特马港",
      freightMinPer40hq: 4200,
      freightMaxPer40hq: 5200,
      transitDays: "30–38 days sea transit (Nansha/Shenzhen → Tema)",
      dutyEn: "Tema ICUMS duties + VAT (15%) + NHIL/GETFund (5%) typically total ~22–32% of CIF depending on HS code. On-site measurement and installation support available in Ghana.",
      dutyZh: "加纳 Tema 港清关税费（关税 + 15% VAT + 5% NHIL/GETFund 等）通常约占 CIF 货值的 22–32%。加纳本地支持上门测量与安装监理。",
      showGhs: true,
      hasOnSiteSupport: true
    },
    ghana_other: {
      labelEn: "Ghana — Kumasi / Takoradi / Tamale",
      labelZh: "加纳 · 库马西 / 塔科拉迪 / 塔马利",
      freightMinPer40hq: 4500,
      freightMaxPer40hq: 5600,
      transitDays: "32–42 days (sea to Tema/Takoradi + inland haulage)",
      dutyEn: "Cleared via Tema or Takoradi under Ghana ICUMS (~22–32% CIF), plus inland container haulage to site. On-site measurement available nationwide.",
      dutyZh: "经 Tema 或 Takoradi 港清关（综合税费约 CIF 的 22–32%），另计加纳境内拖车费。支持加纳全境上门复尺。",
      showGhs: true,
      hasOnSiteSupport: true
    },
    west_africa: {
      labelEn: "West Africa (Nigeria / Côte d'Ivoire / Togo / Senegal)",
      labelZh: "西非其他国家（尼日利亚 / 科特迪瓦 / 多哥 / 塞内加尔）",
      freightMinPer40hq: 4400,
      freightMaxPer40hq: 5800,
      transitDays: "32–45 days sea transit",
      dutyEn: "Cleared through your local licensed broker under ECOWAS CET bands (0–35% by HS code) plus local VAT and conformity certificates (e.g. SONCAP / BSC / CTN).",
      dutyZh: "由客户当地清关行按 ECOWAS 税率清关（需提前办理 SONCAP / BSC / CTN 等清关证书）。我司负责佛山全流程验货、拼柜与出口单证。",
      showGhs: false,
      hasOnSiteSupport: false
    },
    pacific_nc: {
      labelEn: "New Caledonia & Pacific Islands",
      labelZh: "新喀里多尼亚及太平洋岛国",
      freightMinPer40hq: 3800,
      freightMaxPer40hq: 5600,
      transitDays: "22–34 days sea transit (via Nouméa / regional hub)",
      dutyEn: "Coastal marine-grade specs (SS316 hardware, 230V/50Hz CE electricals, ISPM-15 export crating) included in planning. Confirm local TGC & import duty with your Nouméa customs broker.",
      dutyZh: "已按海岛气候与法标/CE（230V/50Hz、抗盐雾五金及免熏蒸出口木箱）考量。具体当地 TGC 税费建议向努美阿清关代理核实。",
      showGhs: false,
      hasOnSiteSupport: false
    },
    australia: {
      labelEn: "Australia (Sydney / Melbourne / Brisbane / Perth)",
      labelZh: "澳大利亚（悉尼 / 墨尔本 / 布里斯班 / 珀斯）",
      freightMinPer40hq: 2600,
      freightMaxPer40hq: 4000,
      transitDays: "14–22 days sea transit",
      dutyEn: "Qualifying Chinese materials often enter at 0% customs duty under ChAFTA (with Certificate of Origin) plus 10% GST on CIF. WELS / WaterMark & SAA compliance verified before ordering.",
      dutyZh: "凭中澳自贸区产地证（ChAFTA）多数品类享 0% 关税（仅需 10% GST）。下单前可配合核对 WELS / WaterMark 及 SAA 认证要求。",
      showGhs: false,
      hasOnSiteSupport: false
    },
    middle_east: {
      labelEn: "Middle East (UAE / Saudi Arabia / Qatar)",
      labelZh: "中东地区（阿联酋 / 沙特 / 卡塔尔）",
      freightMinPer40hq: 2400,
      freightMaxPer40hq: 3600,
      transitDays: "16–24 days sea transit (Jebel Ali / Dammam / Jeddah)",
      dutyEn: "Standard GCC customs duty is typically ~5% on CIF plus local VAT (5–15%). SABER / SASO conformity paperwork prepared prior to shipment where required.",
      dutyZh: "海湾国家（GCC）常规进口关税约 5% + 当地 VAT（5–15%），沙特项目出货前可协助准备 SABER/SASO 合规文件。",
      showGhs: false,
      hasOnSiteSupport: false
    },
    southeast_asia: {
      labelEn: "Southeast Asia (Singapore / Thailand / Vietnam / Malaysia)",
      labelZh: "东南亚（新加坡 / 泰国 / 越南 / 马来西亚）",
      freightMinPer40hq: 1100,
      freightMaxPer40hq: 2100,
      transitDays: "5–14 days direct South China sea lane",
      dutyEn: "Eligible categories benefit from ACFTA Form E tariff reductions plus local GST/VAT. Short sea transit makes Foshan direct consolidation especially cost-effective.",
      dutyZh: "凭东盟 Form E 产地证享关税减免，华南直航仅 5–14 天，佛山拼柜直采极具时效与价格优势。",
      showGhs: false,
      hasOnSiteSupport: false
    },
    caribbean_americas: {
      labelEn: "Caribbean & Americas (Jamaica / Bahamas / Latin America)",
      labelZh: "加勒比及美洲（牙买加 / 巴哈马 / 拉美）",
      freightMinPer40hq: 4600,
      freightMaxPer40hq: 6500,
      transitDays: "32–45 days sea transit",
      dutyEn: "Confirm destination voltage (110V/60Hz vs 230V/50Hz) and local port clearance rates before order confirmation; Foshan export crating and B/L consolidation handled end-to-end.",
      dutyZh: "下单前将逐项核对当地电压（110V/60Hz 或 230V/50Hz）及海岛防潮规格，我司负责佛山工厂直采、QC 验货、木箱防护与整柜出口。",
      showGhs: false,
      hasOnSiteSupport: false
    },
    other: {
      labelEn: "Other International Destination",
      labelZh: "其他海外国家 / 地区",
      freightMinPer40hq: 3500,
      freightMaxPer40hq: 5500,
      transitDays: "20–40 days sea transit (port-dependent)",
      dutyEn: "Quoted on FOB Foshan Port basis; ocean freight and local customs clearance confirmed once destination port and packing list are locked.",
      dutyZh: "以佛山港 FOB 为核心基准，锁定目的港与最终装箱单后可为您核准海运费与清关所需出口单证。",
      showGhs: false,
      hasOnSiteSupport: false
    }
  } as Record<
    DestinationRegion,
    {
      labelEn: string;
      labelZh: string;
      freightMinPer40hq: number;
      freightMaxPer40hq: number;
      transitDays: string;
      dutyEn: string;
      dutyZh: string;
      showGhs: boolean;
      hasOnSiteSupport: boolean;
    }
  >,

  // Target investment band midpoints & bounds for Budget-Fit diagnosis
  investmentBands: {
    under_15k: { min: 0, max: 15000, labelEn: "Under $15K USD", labelZh: "$15K 美元以下" },
    "15_35k": { min: 15000, max: 35000, labelEn: "$15K – $35K USD", labelZh: "$15K – $35K 美元" },
    "35_75k": { min: 35000, max: 75000, labelEn: "$35K – $75K USD", labelZh: "$35K – $75K 美元" },
    "75_150k": { min: 75000, max: 150000, labelEn: "$75K – $150K USD", labelZh: "$75K – $150K 美元" },
    "150_300k": { min: 150000, max: 300000, labelEn: "$150K – $300K USD", labelZh: "$150K – $300K 美元" },
    over_300k: { min: 300000, max: 2000000, labelEn: "Over $300K USD", labelZh: "$300K 美元以上" },
    unsure: { min: 0, max: 0, labelEn: "Not sure yet — advise me", labelZh: "暂未确定，请给建议" }
  } as Record<InvestmentKey, { min: number; max: number; labelEn: string; labelZh: string }>,

  // Category display metadata & tier-specific spec notes
  categoryMeta: {
    tiles_stone: {
      labelEn: "Porcelain Tiles & Natural Stone",
      labelZh: "瓷砖、大板与石材饰面",
      specs: {
        standard: { en: "600×600 / 600×1200 glazed porcelain, anti-slip bath tiles (+10% waste)", zh: "600×600 / 600×1200 常规哑光/抛釉砖、卫浴防滑砖（含损耗）" },
        premium: { en: "750×1500 marble-look porcelain slabs, wood-plank tiles & stone thresholds", zh: "750×1500 连纹岩板质感大砖、木纹砖与过门石收边" },
        luxury: { en: "Large-format sintered slabs, travertine / marble feature walls & custom inlays", zh: "连纹岩板、天然洞石/大理石背景墙与水刀拼花工艺" }
      }
    },
    sanitary_bath: {
      labelEn: "Sanitaryware, Showers & Brassware",
      labelZh: "卫浴洁具、淋浴房与五金",
      specs: {
        standard: { en: "Close-coupled WC, 60–80 cm vanity, chrome mixer set & tempered shower screen", zh: "连体坐便器、60–80cm 浴室柜、亮铬龙头花洒与钢化淋浴屏" },
        premium: { en: "Rimless/wall-hung WC, LED mirror vanity, 10 mm glass enclosure & brushed brassware", zh: "无边/挂墙马桶、智能灯镜浴室柜、10mm 钢化淋浴房与拉丝五金" },
        luxury: { en: "Double-basin natural stone vanity, freestanding bathtub + walk-in rain shower, PVD brass", zh: "天然石双盆浴室柜、独立浴缸+步入雨淋四件套、PVD 古铜/拉丝金五金" }
      }
    },
    doors_windows: {
      labelEn: "Interior Doors, Smart Locks & Windows",
      labelZh: "室内门、智能锁与铝合金门窗",
      specs: {
        standard: { en: "Flush engineered wood doors, standard locks & thermal-break sliding windows", zh: "平板免漆/实木复合门、常规门锁与实用断桥铝推拉窗" },
        premium: { en: "45 mm solid-core walnut veneer doors, RFID/smart locks & Low-E double-glazed aluminium", zh: "45mm 实木复合胡桃木饰面门、智能锁与 Low-E 中空断桥铝窗" },
        luxury: { en: "Full-height pivot / acoustic FD30 doors, architectural heavy-duty slim-frame glazing", zh: "通顶/防火隔音定制门、重型极窄边框系统门窗与沿海防台风配置" }
      }
    },
    kitchen_cabinetry: {
      labelEn: "Custom Kitchen Cabinetry & Worktops",
      labelZh: "整体定制橱柜与石英石台面",
      specs: {
        standard: { en: "Moisture-resistant melamine cabinetry, quartz worktop & soft-close hardware", zh: "防潮板材橱柜、石英石台面与阻尼五金配件" },
        premium: { en: "E0 multi-layer plywood + matte lacquer/wood veneer, waterfall island & branded hardware", zh: "E0 多层实木柜体 + 烤漆/胡桃木饰面、社交中岛与品牌五金" },
        luxury: { en: "Bespoke tall-cabinet wall, Taj Mahal quartz / sintered stone island & integrated pull-outs", zh: "高定满墙高柜、岩板/奢石瀑布中岛、拉丝古铜拉手与进口级收纳五金" }
      }
    },
    custom_millwork: {
      labelEn: "Wardrobes, Wall Panelling & Millwork",
      labelZh: "全屋衣柜、护墙板与定制木作",
      specs: {
        standard: { en: "Fitted bedroom wardrobes, laminated TV console & clean painted feature walls", zh: "定制卧室衣柜、平板电视柜与简洁墙面饰面" },
        premium: { en: "Full-height wardrobes w/ sensor LED, fluted walnut panelling & metal inlay trim", zh: "通顶感应灯带衣柜、胡桃木格栅护墙板、拉丝金属收边与一体化迷你吧" },
        luxury: { en: "Walk-in closet systems, full-room shaker wainscoting / bespoke curved glass millwork", zh: "步入式衣帽间、满墙实木框线护墙板或弧形玻璃高定柜体" }
      }
    },
    lighting_electrical: {
      labelEn: "Lighting Fixtures & BS/CE Switches",
      labelZh: "分层照明灯具与英标/欧标开关",
      specs: {
        standard: { en: "3000K recessed LED downlights, linear strip, bedside lamps & BS/CE sockets", zh: "3000K 防眩筒灯、基础灯带、床头灯与英标/欧标开关插座" },
        premium: { en: "Anti-glare architectural downlights, cove LED channels, brass sconces & pendant feature", zh: "全屋防眩分层灯光、24V 暖光洗墙灯槽、拉丝黄铜壁灯与主灯" },
        luxury: { en: "Statement sculptural chandelier, multi-scene dimming, smart controls & IP65 outdoor", zh: "挑空艺术主灯、多场景智能调光控制、定制装饰灯与户外 IP65 照明" }
      }
    },
    loose_furniture: {
      labelEn: "Loose Furniture & Mattresses (FF&E)",
      labelZh: "全屋活动家具与床垫（FF&E）",
      specs: {
        standard: { en: "Commercial/residential upholstered beds, mattresses, modular sofa & dining set", zh: "软包床架+床垫、实用布艺沙发、餐桌椅与书桌椅配套" },
        premium: { en: "Foshan designer-grade solid-wood & bouclé/leather upholstery, marble-top tables", zh: "佛山设计师款实木/羊羔绒/真皮沙发、大理石茶几餐桌与酒店级床垫" },
        luxury: { en: "Italian-inspired bespoke leather & walnut collections, contract-grade bespoke seating", zh: "意式静奢/高定真皮与美洲胡桃木全案家具、定制单椅与头层皮软装" }
      }
    },
    curtains_soft_decor: {
      labelEn: "Curtains, Rugs & Soft Décor",
      labelZh: "窗帘布艺、地毯与艺术软装",
      specs: {
        standard: { en: "Double-layer blackout + sheer curtains, silent tracks & essential area rugs", zh: "遮光帘+纱帘双层套装、静音轨道与基础块毯" },
        premium: { en: "2.2× pleated linen/velvet drapery, custom rugs, framed artwork & room accessories", zh: "2.2倍褶皱亚麻/绒面窗帘、定制地毯、装饰挂画与配套陈设" },
        luxury: { en: "Motorised curtain tracks, bespoke hand-tufted rugs & curated gallery décor", zh: "电动静音窗帘系统、手工簇绒定制地毯与全空间艺术陈设品" }
      }
    },
    appliances_ac: {
      labelEn: "Appliances, AC, TV & Water Heaters",
      labelZh: "厨电、空调、电视与热水器",
      specs: {
        standard: { en: "Split AC units, 43–50″ TV, basic hob/hood & electric water heaters (230V/50Hz)", zh: "分体空调、43–50寸电视、基础烟灶与电热水器（按目的国电压匹配）" },
        premium: { en: "Built-in oven/hob/hood, inverter AC, 50–55″ smart TV, minibar fridge & safe", zh: "嵌入式厨电套件、变频空调、智能电视、静音小冰箱与电子保险箱" },
        luxury: { en: "Full integrated kitchen suite (dishwasher/wine cooler/flush fridge) & smart AV", zh: "全嵌零嵌冰箱、洗碗机、酒柜、蒸烤一体机及全屋高端机电配置" }
      }
    },
    outdoor_package: {
      labelEn: "Outdoor Kitchen, Terrace & Teak Furniture",
      labelZh: "户外厨房、庭院砖与柚木家具",
      specs: {
        standard: { en: "R11 anti-slip terrace tiles & weather-resistant outdoor seating set", zh: "R11 户外防滑砖与耐候户外桌椅套装" },
        premium: { en: "Outdoor sintered-stone BBQ counter, teak lounge set & coastal-grade lighting", zh: "岩板户外厨房/吧台、柚木户外休闲家具与户外防水照明" },
        luxury: { en: "Full resort-grade outdoor kitchen, SS316 marine fittings, sun loungers & pergola finish", zh: "度假级户外整厨、SS316 船用防盐雾五金、泳池躺椅与亲水木作" }
      }
    },
    roof_railing: {
      labelEn: "Stone-Coated Roofing & Glass Railings",
      labelZh: "彩石金属瓦屋面与楼梯/阳台栏杆",
      specs: {
        standard: { en: "Aluminium / stainless stair & balcony balustrades + basic roof trim", zh: "铝合金/不锈钢楼梯与阳台护栏配套" },
        premium: { en: "Stone-coated steel roof tiles + tempered glass & brushed metal balustrades", zh: "彩石金属瓦屋面系统 + 钢化玻璃与拉丝金属栏杆" },
        luxury: { en: "Architectural frameless laminated glass balustrades, custom walnut handrail & roof system", zh: "无框夹胶玻璃栏杆、定制实木扶手与高配屋面排水系统" }
      }
    },
    public_lobby: {
      labelEn: "Hotel Lobby & Reception Public Area",
      labelZh: "酒店大堂与接待公区包",
      specs: {
        standard: { en: "Reception counter, porcelain lobby floor, functional lounge seating & lighting", zh: "前台接待柜、大堂地砖、常规大堂休息区家具与照明" },
        premium: { en: "Stone reception desk, feature wall, sculptural chandelier, lounge & glazing package", zh: "岩板/石材前台、挑空艺术主灯、大堂吧木作、休闲软装与入口门窗" },
        luxury: { en: "Grand double-height natural stone lobby, bespoke millwork, art installations & curtain wall", zh: "星级挑空天然石材大堂、高定接待与艺术品、品牌幕墙与智能照明" }
      }
    },
    public_corridors: {
      labelEn: "Hotel Corridors & Lift Lobbies",
      labelZh: "酒店公区走廊与电梯厅",
      specs: {
        standard: { en: "High-wear corridor flooring, skirting, basic wall protection & ceiling downlights", zh: "耐磨走廊地砖/地毯、踢脚线、基础墙面保护与走廊筒灯" },
        premium: { en: "Timber/wainscot corridor panelling, acoustic doors, signage & layered wall washers", zh: "木饰面/护墙板走廊、房号标识、隔音套口与分层洗墙照明" },
        luxury: { en: "Full solid-wood framed wainscoting, bespoke carpet/stone inlays & architectural sconces", zh: "实木框线满墙护墙、定制拼接地面、黄铜步梯收口与艺术壁灯" }
      }
    },
    public_restaurant: {
      labelEn: "Restaurant, Buffet & Bar Fit-Out",
      labelZh: "全日餐厅、自助餐台与酒吧区",
      specs: {
        standard: { en: "Durable dining flooring, standard commercial tables/chairs & simple buffet counter", zh: "商用防滑地砖、常规餐厅桌椅与实用自助餐台" },
        premium: { en: "Sintered-stone buffet island, illuminated bar counter, wood slats & contract seating", zh: "耐高温岩板自助岛台、发光酒吧台、木格栅墙面与商用软包餐椅" },
        luxury: { en: "Bespoke fine-dining millwork, designer lighting, acoustic ceiling & luxury banquet seating", zh: "精品餐厅高定木作与吧台、声学造型吊顶、设计师灯具与高端软装" }
      }
    },
    commercial_kitchen: {
      labelEn: "Commercial Kitchen Stainless Equipment",
      labelZh: "商用不锈钢厨房设备整套",
      specs: {
        standard: { en: "Essential commercial cooking line, SS worktables, sinks, exhaust hood & chillers", zh: "实用商用炉灶线、不锈钢工作台、水池、抽排烟罩与冰柜" },
        premium: { en: "Full hotel F&B kitchen suite: combi/cooking line, cold prep, dishwash & exhaust system", zh: "全套酒店商厨设备：热厨/冷厨/洗消/制冷/排烟系统（经济耐用配比）" },
        luxury: { en: "Heavy-duty high-output 5-star banquet kitchen line, walk-in cold room & bakery suite", zh: "五星级宴会高频商用厨房全系设备、步入式冷库与烘焙专间配置" }
      }
    }
  } as Record<
    MaterialCategoryId,
    {
      labelEn: string;
      labelZh: string;
      specs: Record<FinishLevel, { en: string; zh: string }>;
    }
  >,

  // Preset category bundles for fast 1-click user selection
  presets: {
    residential: {
      full_turnkey: {
        labelEn: "Complete Whole-Home (Materials + Joinery + Furniture)",
        labelZh: "全屋拎包整包（硬装主材 + 厨衣柜门窗 + 活动家具软装）",
        categories: [
          "tiles_stone",
          "sanitary_bath",
          "doors_windows",
          "kitchen_cabinetry",
          "custom_millwork",
          "lighting_electrical",
          "loose_furniture",
          "curtains_soft_decor"
        ] as MaterialCategoryId[]
      },
      hard_finishes: {
        labelEn: "Finishing & Joinery Only (No Loose Furniture)",
        labelZh: "硬装主材 + 定制柜门窗包（不含活动家具）",
        categories: [
          "tiles_stone",
          "sanitary_bath",
          "doors_windows",
          "kitchen_cabinetry",
          "custom_millwork",
          "lighting_electrical"
        ] as MaterialCategoryId[]
      },
      ffe_furniture: {
        labelEn: "Custom Joinery + Furniture & Soft Décor",
        labelZh: "全屋定制 + 活动家具与窗帘软装包",
        categories: [
          "kitchen_cabinetry",
          "custom_millwork",
          "lighting_electrical",
          "loose_furniture",
          "curtains_soft_decor"
        ] as MaterialCategoryId[]
      }
    },
    hotel: {
      full_hotel: {
        labelEn: "Full Guestrooms + Finishes + FF&E",
        labelZh: "酒店客房全包（硬装主材 + 卫浴门窗 + 定制家具软装）",
        categories: [
          "tiles_stone",
          "sanitary_bath",
          "doors_windows",
          "custom_millwork",
          "lighting_electrical",
          "loose_furniture",
          "curtains_soft_decor",
          "appliances_ac"
        ] as MaterialCategoryId[]
      },
      guestroom_ffe: {
        labelEn: "Guestroom FF&E & Soft Refresh Only",
        labelZh: "仅客房家具、灯具与窗帘软装（FF&E 焕新）",
        categories: [
          "custom_millwork",
          "lighting_electrical",
          "loose_furniture",
          "curtains_soft_decor"
        ] as MaterialCategoryId[]
      },
      public_areas: {
        labelEn: "Hotel Public Areas (Lobby / Restaurant / Kitchen)",
        labelZh: "酒店公区专项（大堂 / 走廊 / 餐厅与商厨）",
        categories: ["public_lobby", "public_corridors", "public_restaurant"] as MaterialCategoryId[]
      }
    }
  },

  serviceScopeMeta: {
    product_only: {
      labelEn: "Factory Sourcing, QC & Export Only",
      labelZh: "佛山直采 + 驻厂验货 + 集拼出口",
      leadTimeWeeks: "8–12 weeks",
      noteEn: "Covers factory sourcing, Foshan warehouse consolidation, pre-shipment photo/video QC, crating and export documentation. Local customs clearance and installation handled by your team.",
      noteZh: "包含工厂直采、佛山仓免费集货、出货前驻厂图文/视频 QC 验货、出口木箱与全套单证；目的港清关与现场安装由客户当地团队负责。"
    },
    product_design: {
      labelEn: "Design Refinement + Factory Sourcing & Export",
      labelZh: "设计深化 + 选材定样 + 采购出口",
      leadTimeWeeks: "10–14 weeks",
      noteEn: "Adds space planning, 3D visual alignment, coordinated material boards and shop drawings before production so every room matches the approved design.",
      noteZh: "在采购出口基础上增加平面优化、3D 效果图对齐、主材定样表与定制下单深化图，确保大货效果与图纸 1:1 落地。"
    },
    measure_design_sourcing: {
      labelEn: "Site Measurement + Full Design + Consolidated Sourcing",
      labelZh: "现场复尺 + 全案设计深化 + 整柜直采出口",
      leadTimeWeeks: "11–15 weeks",
      noteEn: "Our signature coordinated workflow: on-site opening measurement (or structured remote survey), full material/joinery shop drawings, Foshan QC and room-by-room container labelling.",
      noteZh: "我们的主力一站式模式：现场/远程精准复尺、全套施工与工厂下单图、佛山验货并按房号/楼层编码贴唛装柜。"
    },
    full_support: {
      labelEn: "Full Turnkey Support (Including Installation Guidance)",
      labelZh: "全案交钥匙支持（含落地安装指导）",
      leadTimeWeeks: "12–16 weeks",
      noteEn: "End-to-end delivery from measurement and 3D design through consolidated shipping, room-coded installation guides, and on-site technical supervision (turnkey installation available in Ghana; remote or dispatched supervision worldwide).",
      noteZh: "从测量、3D 设计、整柜出运到安装技术交底全流程托管（加纳本地可提供现场安装团队与监理，海外提供远程视频交底或按需派驻工程师）。"
    }
  } as Record<
    ServiceScope,
    { labelEn: string; labelZh: string; leadTimeWeeks: string; noteEn: string; noteZh: string }
  >
} as const;
