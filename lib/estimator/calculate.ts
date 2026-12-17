import { estimatorConfig } from "@/lib/estimator/config";
import type {
  BudgetFitDiagnosis,
  DestinationRegion,
  EstimatorAllocation,
  EstimatorLeadInput,
  EstimatorPreviewInput,
  EstimatorResult,
  FinishLevel,
  LeadScoreSummary,
  MatchedCaseReference,
  MaterialBoardItem,
  MaterialCategoryId,
  ProjectTrack,
  StyleKey
} from "@/types/estimator";

function hotelVolumeDiscount(keys: number): number {
  if (keys <= 8) return 1.06;
  if (keys <= 16) return 1.02;
  if (keys <= 28) return 1.0;
  if (keys <= 50) return 0.96;
  return 0.91;
}

function resolveRegion(input: EstimatorPreviewInput): DestinationRegion {
  if (input.destinationRegion) return input.destinationRegion;
  const loc = (input.projectLocation || "").toLowerCase();
  if (loc.includes("accra") || loc.includes("tema")) return "ghana_accra";
  if (loc.includes("kumasi") || loc.includes("takoradi") || loc.includes("tamale") || loc.includes("ghana")) {
    return "ghana_other";
  }
  if (loc.includes("caledonia") || loc.includes("noum") || loc.includes("pacific") || loc.includes("fiji")) {
    return "pacific_nc";
  }
  if (loc.includes("australia") || loc.includes("sydney") || loc.includes("melbourne") || loc.includes("brisbane")) {
    return "australia";
  }
  if (loc.includes("dubai") || loc.includes("uae") || loc.includes("saudi") || loc.includes("qatar")) {
    return "middle_east";
  }
  if (loc.includes("singapore") || loc.includes("thailand") || loc.includes("vietnam") || loc.includes("malaysia")) {
    return "southeast_asia";
  }
  if (loc.includes("jamaica") || loc.includes("caribbean") || loc.includes("bahamas") || loc.includes("trinidad")) {
    return "caribbean_americas";
  }
  if (loc.includes("nigeria") || loc.includes("lagos") || loc.includes("abidjan") || loc.includes("lome") || loc.includes("dakar")) {
    return "west_africa";
  }
  return "ghana_accra";
}

function resolveTrack(input: EstimatorPreviewInput): ProjectTrack {
  if (input.track) return input.track;
  return input.projectType === "hotel" || input.projectType === "commercial" ? "hotel" : "residential";
}

function resolveCategories(input: EstimatorPreviewInput, track: ProjectTrack): MaterialCategoryId[] {
  if (input.categories && input.categories.length > 0) {
    return Array.from(new Set(input.categories));
  }

  // Backward compatibility for legacy EstimatorExperience payloads (functionalZones -> categories)
  if (track === "hotel") {
    return [...estimatorConfig.presets.hotel.full_hotel.categories];
  }

  const base: MaterialCategoryId[] = [
    "tiles_stone",
    "sanitary_bath",
    "doors_windows",
    "custom_millwork",
    "lighting_electrical",
    "loose_furniture",
    "curtains_soft_decor"
  ];
  const zones = input.functionalZones ?? [];
  if (zones.length === 0 || zones.includes("kitchen")) {
    base.push("kitchen_cabinetry");
  }
  if (zones.includes("outdoorArea")) {
    base.push("outdoor_package");
  }
  return base;
}

function buildBudgetFit(
  input: EstimatorPreviewInput,
  fobMin: number,
  fobMid: number,
  fobMax: number,
  track: ProjectTrack
): BudgetFitDiagnosis {
  const inv = input.investmentRange;
  if (!inv || inv === "unsure") {
    return {
      status: "unselected",
      gapPercent: null,
      headlineEn: "Calibrated baseline for your scope",
      headlineZh: "已按您的配置生成基准测算区间",
      adviceEn:
        "Use the interactive toggles above to compare Standard, Premium and Luxury tiers or adjust included categories until the total aligns comfortably with your project plan.",
      adviceZh:
        "您可以直接在上方沙盘中切换「实用 / 轻奢 / 高定」档次或增减采购品类，实时查看总价与集装箱柜数变化，快速锁定最适合的投入组合。",
      tipsEn: [
        "Set aside 10–15% project contingency alongside freight and local clearance.",
        "Lock room dimensions and openings before Foshan factory production begins."
      ],
      tipsZh: [
        "建议在主材预算之外预留 10–15% 的项目机动金，并单独规划海运清关与当地人工。",
        "佛山定制下单前先完成现场复尺或图纸核对，可避免 90% 的安装返工风险。"
      ]
    };
  }

  const band = estimatorConfig.investmentBands[inv];
  if (band.max < fobMin * 0.92) {
    const gapPct = Math.round(((fobMid - band.max) / fobMid) * 100);
    return {
      status: "tight",
      gapPercent: -gapPct,
      headlineEn: `Your target (${band.labelEn}) sits ~${gapPct}% below full-scope FOB cost`,
      headlineZh: `您的目标投入（${band.labelZh}）较当前全配测算低约 ${gapPct}%`,
      adviceEn:
        "Don't cut visual impact blindly — our value-engineering workflow keeps your signature spaces looking high-end while bringing the Foshan export package inside your budget.",
      adviceZh:
        "无需盲目降档牺牲整体效果。通过我们常用的「保视觉降本组合」，可以把佛山直采货值压进目标区间，同时守住关键空间的高级感：",
      tipsEn:
        track === "hotel"
          ? [
              "Standardise one repeatable room layout across all keys to unlock batch production savings.",
              "Keep signature millwork, sanitaryware and lighting from Foshan; source basic commodity tiles locally if needed.",
              "Phase procurement by floor or wing (e.g. Phase 1 hard finishes, Phase 2 loose FF&E) to match cash flow."
            ]
          : [
              "Apply mixed-tier specification: keep Premium finishes in living/kitchen/master suite, use Standard in secondary bedrooms.",
              "Focus China direct import on highest-savings items (kitchen, wardrobes, sanitaryware, lighting, furniture — typically 30–50% below local retail).",
              "Switch finish tier to Standard or temporarily uncheck loose furniture / appliances in the sandbox above to test a tighter Phase 1 budget."
            ],
      tipsZh:
        track === "hotel"
          ? [
              "尽量统一客房标准房型设计，用批量重复生产摊薄单间定制成本。",
              "优先保留佛山价差最大的定制木作、洁具、灯具与客房家具；大宗基础砖可按需在当地搭配。",
              "可参考我们 SO/UG 酒店做法，按「一期硬装主材 → 二期家具软装」分批出柜，平滑现金流。"
            ]
          : [
              "采用「分区配档」：客厅、厨房与主卧保持轻奢质感，次卧与辅助空间切换实用标准，通常可立省 15–22%。",
              "聚焦中国直采价差最大的核心品类（整体橱柜、定制衣柜、卫浴、灯具与家具，通常比当地零售省 30–50%）。",
              "可在上方沙盘一键切换至「实用标准」或先勾选「硬装主材包」，实时对比一期启动资金。"
            ]
    };
  }

  if (band.min > fobMax * 1.15) {
    const headroomPct = Math.round(((band.min - fobMid) / fobMid) * 100);
    return {
      status: "comfortable",
      gapPercent: headroomPct,
      headlineEn: `Comfortable budget headroom (~${headroomPct}% above baseline FOB)`,
      headlineZh: `预算充裕（高于当前 FOB 基准约 ${headroomPct}%）`,
      adviceEn:
        "Your target investment comfortably covers the Foshan material package plus sea freight, local clearance, and room for bespoke upgrades or turnkey design execution.",
      adviceZh:
        "您的目标预算不仅足以覆盖佛山主材/FF&E 货值、海运清关与预备金，还有充足空间升级高定材质或引入全案深化设计与落地托管。",
      tipsEn: [
        "Try switching to the next finish tier above to see sintered stone slabs, custom walnut joinery and full appliance suites.",
        "Allocate headroom to 3D design coordination & pre-shipment room-coded packing so on-site installation runs effortlessly."
      ],
      tipsZh: [
        "可在上方沙盘尝试切换至更高档次，查看连纹岩板、胡桃木高定木作与全嵌电器配置的投入。",
        "建议把部分预算投入 3D 深化设计与按房号编码装柜，大幅缩短现场工期并杜绝返工。"
      ]
    };
  }

  return {
    status: "aligned",
    gapPercent: 0,
    headlineEn: `Well aligned with your ${band.labelEn} target`,
    headlineZh: `与您的 ${band.labelZh} 预算预期高度匹配`,
    adviceEn:
      "Your scope, finish level and expected budget are realistic for Foshan factory-direct sourcing. Next step is locking exact openings/floor plans to turn this ±12% planning range into a line-by-line quotation.",
    adviceZh:
      "您选择的项目范围、档次与目标投入非常务实，完全符合佛山工厂直采的真实落地区间。下一步只需核对户型图或现场尺寸，即可将这份 ±12% 的预估升级为逐项正式报价单。",
    tipsEn: [
      "Send your floor plan or room schedule via WhatsApp to tighten accuracy from ~85% to ±5%.",
      "Consolidating all selected categories into full 40HQ containers minimises per-unit freight overhead."
    ],
    tipsZh: [
      "通过 WhatsApp 发送户型图或房型表，我们可在 48 小时内将其深化为 ±5% 的正式分项报价。",
      "将所有已选品类在佛山仓集拼整柜（40HQ）发运，可显著降低单品海运分摊成本。"
    ]
  };
}

function buildMatchedCases(
  track: ProjectTrack,
  projectType: string,
  tier: FinishLevel
): MatchedCaseReference[] {
  if (track === "hotel") {
    if (tier === "luxury") {
      return [
        {
          slug: "08-tamale-hotel-room-renovation",
          title: "Tamale Four-Star Hotel Room Renovation",
          meta: "Four-Star · Luxury Millwork & Bath · Ghana",
          img: "/projects/08-tamale-hotel-room-renovation/bedroom-entry.webp",
          reasonEn: "Bespoke transitional wall panelling, coordinated bathroom four-piece suite and consolidated 40HQ delivery.",
          reasonZh: "四星级定制护墙板、浴缸+淋浴四件套卫浴与整柜出口全案参考。"
        },
        {
          slug: "11-accra-hotel-lobby-restaurant",
          title: "Accra Hotel Lobby, Lounge & Buffet Restaurant",
          meta: "Four-Star Public Areas · Lobby + F&B",
          img: "/projects/11-accra-hotel-lobby-restaurant/lobby-reception.webp",
          reasonEn: "Double-height stone reception desk, contract lounge seating and sintered-stone buffet island.",
          reasonZh: "挑空大堂接待台、商用休闲软装与岩板自助餐厅公区整包参考。"
        }
      ];
    }
    return [
      {
        slug: "09-accra-24-key-hotel-ffe",
        title: "Accra 24-Key Hotel Guestrooms FF&E Package",
        meta: "24 Repeatable Keys · Mid-to-4★ · 10–14 weeks",
        img: "/projects/09-accra-24-key-hotel-ffe/guestroom-main.webp",
        reasonEn: "Repeatable Foshan room production: beds, continuous TV/desk joinery, lighting, sanitaryware and tiles.",
        reasonZh: "24 间标准客房批量化佛山生产标杆：家具、衣柜书桌、卫浴洁具与瓷砖整柜打包。"
      },
      {
        slug: "11-accra-hotel-lobby-restaurant",
        title: "Accra Hotel Lobby, Lounge & Buffet Restaurant",
        meta: "Public Areas · Lobby + Restaurant + Bar",
        img: "/projects/11-accra-hotel-lobby-restaurant/lobby-reception.webp",
        reasonEn: "Coordinated hospitality public-area package consolidated in Foshan for single-schedule site handover.",
        reasonZh: "大堂、休息吧与自助餐厅公区一体化选材与佛山集拼案例。"
      }
    ];
  }

  if (projectType === "apartment") {
    return [
      {
        slug: "02-cantonments-penthouse",
        title: "Cantonments Penthouse",
        meta: "3-bed · Mid-Range / Premium · 220 m² · 11 weeks",
        img: "/projects/02-cantonments-penthouse/open-plan-living.webp",
        reasonEn: "Travertine porcelain throughout, wall-hung sanitaryware and coordinated designer sofa package.",
        reasonZh: "220㎡ 高端公寓整包标杆：洞石质感大砖、挂墙洁具与设计师软装配套。"
      },
      {
        slug: "03-airport-residential-apartment",
        title: "Airport Residential Apartment",
        meta: "2-bed · Standard Refresh · 140 m² · 6 weeks",
        img: "/projects/03-airport-residential-apt/living-room.webp",
        reasonEn: "Fast-turnaround apartment finishing and furnishing package tailored for rental yield or owner move-in.",
        reasonZh: "140㎡ 紧凑实用型公寓翻新与家具配套参考，周期短、性价比高。"
      }
    ];
  }

  if (tier === "luxury") {
    return [
      {
        slug: "06-trasacco-penthouse-refit",
        title: "Trasacco Penthouse & Luxury Refit",
        meta: "Luxury Tier · 380 m² · Bespoke Millwork · 16 weeks",
        img: "/projects/06-trasacco-penthouse-refit/exterior-entry-door.webp",
        reasonEn: "Pivot entrance door, Italian-inspired leather upholstery, custom walnut joinery and full smart lighting.",
        reasonZh: "380㎡ 奢华级定制交付：高端入户门、意式真皮软装、胡桃木高定与智能灯光。"
      },
      {
        slug: "10-accra-pool-villa-design",
        title: "Accra Contemporary Pool Villa",
        meta: "Luxury Villa · Indoor + Pool Terrace",
        img: "/projects/10-accra-pool-villa-design/dining-living.webp",
        reasonEn: "Seamless indoor-outdoor living, custom kitchen island, architectural lighting and coastal-grade terrace finishes.",
        reasonZh: "泳池别墅室内外一体化设计、瀑布中岛橱柜与庭院露台整包方案。"
      }
    ];
  }

  return [
    {
      slug: "01-east-legon-villa",
      title: "East Legon Villa",
      meta: "4-bed · Premium · 487 m² · 14 weeks",
      img: "/projects/01-east-legon-villa/living-room.webp",
      reasonEn: "Full-house coordinated supply: marble-look porcelain, custom kitchen, bedroom wardrobes, doors and lighting.",
      reasonZh: "487㎡ 四卧别墅全案主材交付标杆：岩板背景墙、定制厨衣柜、门窗、卫浴与分层灯光。"
    },
    {
      slug: "10-accra-pool-villa-design",
      title: "Accra Contemporary Pool Villa",
      meta: "Premium Villa · Living, Kitchen & Outdoor",
      img: "/projects/10-accra-pool-villa-design/dining-living.webp",
      reasonEn: "Modern luxury villa material board balancing Foshan factory-direct value with refined visual consistency.",
      reasonZh: "现代轻奢别墅选材方案，兼顾高端视觉质感与佛山源头直采成本优势。"
    }
  ];
}

function buildLeadScore(
  input: EstimatorPreviewInput,
  fobMid: number,
  budgetFit: BudgetFitDiagnosis,
  track: ProjectTrack
): LeadScoreSummary {
  let score = 45;
  const reasons: string[] = [];

  if (fobMid >= 100000) {
    score += 25;
    reasons.push(`High project value (~$${Math.round(fobMid / 1000)}k FOB)`);
  } else if (fobMid >= 45000) {
    score += 18;
    reasons.push(`Core target ticket (~$${Math.round(fobMid / 1000)}k FOB)`);
  } else if (fobMid >= 20000) {
    score += 10;
    reasons.push(`Mid-size ticket (~$${Math.round(fobMid / 1000)}k FOB)`);
  } else {
    reasons.push(`Compact ticket (~$${Math.round(fobMid / 1000)}k FOB)`);
  }

  const tl = (input.timeline || "").toLowerCase();
  if (tl.includes("3") || tl.includes("6") || tl.includes("immediate") || tl.includes("express")) {
    score += 15;
    reasons.push(`Active timeline (${input.timeline})`);
  } else {
    score += 5;
  }

  if (budgetFit.status === "aligned" || budgetFit.status === "comfortable") {
    score += 12;
    reasons.push(`Budget ${budgetFit.status}`);
  } else if (budgetFit.status === "tight") {
    score -= 5;
    reasons.push(`Budget tight (${budgetFit.gapPercent}% gap — needs VE consultation)`);
  }

  if (track === "hotel" && (input.hotelKeys ?? 0) >= 15) {
    score += 8;
    reasons.push(`Repeatable hospitality scale (${input.hotelKeys} keys)`);
  }

  const clamped = Math.max(10, Math.min(100, score));
  const grade = clamped >= 75 ? "A" : clamped >= 55 ? "B" : "C";

  const scaleDesc =
    track === "hotel"
      ? `${input.hotelKeys ?? 0}-key hotel/commercial project`
      : `${input.builtUpArea ?? 300}m² ${input.projectType}`;

  const suggestedOpenerEn =
    budgetFit.status === "tight"
      ? `Hi! Thanks for running the Decoropic budget estimator for your ${scaleDesc}. I noticed your target budget is slightly below the full-scope FOB estimate — we can easily value-engineer a phased or mixed-tier Foshan package to hit your target without losing the look. Do you have floor plans or a room list we can review?`
      : `Hi! Thanks for using the Decoropic budget estimator for your ${scaleDesc} (${input.finishLevel} tier). Based on your selected categories, your preliminary FOB Foshan range is around $${Math.round(fobMid / 1000)}k. If you share your floor plans or opening schedule, we can prepare an itemised BOQ within 48 hours.`;

  return { grade, score: clamped, reasons, suggestedOpenerEn };
}

export function calculateEstimatorResult(input: EstimatorPreviewInput | EstimatorLeadInput): EstimatorResult {
  const track = resolveTrack(input);
  const tier: FinishLevel = input.finishLevel;
  const style: StyleKey = input.style ?? "modern_luxury";
  const craftM = estimatorConfig.styleCraftMultiplier[style];
  const cats = resolveCategories(input, track);
  const catSet = new Set(cats);
  const includeExtWindows = input.includeExteriorWindows ?? true;
  const regionKey = resolveRegion(input);
  const region = estimatorConfig.regions[regionKey];

  const rawBreakdown = new Map<MaterialCategoryId, number>();
  let totalCbm = 0;
  let totalTons = 0;

  if (track === "residential") {
    const ptype = input.projectType === "apartment" ? "apartment" : "villa";
    const area = Math.max(40, Number(input.builtUpArea) || 300);
    const beds = Math.max(1, Number(input.bedrooms) || 3);
    const baths = Math.max(1, Number(input.bathrooms) || 3);
    const aptFactor = ptype === "apartment" ? 0.88 : 1.0;
    const kitchenScale =
      input.kitchenType === "dual" ? 1.5 : input.kitchenType === "island" ? 1.2 : 1.0;
    const areaScale = area <= 350 ? 1.0 : (350 + (area - 350) * 0.86) / area;
    const R = estimatorConfig.residentialRates;

    if (catSet.has("tiles_stone")) {
      rawBreakdown.set("tiles_stone", area * areaScale * R.tilesPerSqm[tier] * aptFactor);
      totalCbm += area * 0.032;
      totalTons += area * 0.048;
    }
    if (catSet.has("sanitary_bath")) {
      const effBaths = 1.25 + Math.max(0, baths - 1) * 0.92;
      rawBreakdown.set("sanitary_bath", effBaths * R.sanitaryPerBath[tier] * aptFactor);
      totalCbm += baths * 1.4;
      totalTons += baths * 0.35;
    }
    if (catSet.has("doors_windows")) {
      const doorCount = beds + baths + (ptype === "villa" ? 2 : 1);
      const doorsVal = doorCount * R.interiorDoorEach[tier];
      const winVal = area * areaScale * R.extWindowPerSqm[tier] * (ptype === "apartment" ? 0.65 : 1.0);
      rawBreakdown.set("doors_windows", doorsVal + (includeExtWindows ? winVal : 0));
      totalCbm += doorCount * 0.45 + (includeExtWindows ? area * 0.045 : 0);
      totalTons += doorCount * 0.09 + (includeExtWindows ? area * 0.015 : 0);
    }
    if (catSet.has("kitchen_cabinetry")) {
      rawBreakdown.set(
        "kitchen_cabinetry",
        R.kitchenBase[tier] * kitchenScale * aptFactor * (0.95 + 0.05 * craftM)
      );
      totalCbm += 8.5 * kitchenScale;
      totalTons += 1.8 * kitchenScale;
    }
    if (catSet.has("custom_millwork")) {
      rawBreakdown.set(
        "custom_millwork",
        (beds * R.wardrobePerBed[tier] + area * areaScale * R.millworkPublicPerSqm[tier] * aptFactor) * craftM
      );
      totalCbm += beds * 2.8 + area * 0.025;
      totalTons += beds * 0.65 + area * 0.008;
    }
    if (catSet.has("lighting_electrical")) {
      rawBreakdown.set(
        "lighting_electrical",
        area * areaScale * R.lightingPerSqm[tier] * (0.9 + 0.1 * craftM)
      );
      totalCbm += area * 0.012;
      totalTons += area * 0.003;
    }
    if (catSet.has("loose_furniture")) {
      rawBreakdown.set(
        "loose_furniture",
        (beds * R.furnPerBed[tier] +
          (R.furnPublicBase[tier] + area * areaScale * R.furnPublicPerSqm[tier]) * aptFactor) *
          craftM
      );
      totalCbm += beds * 4.5 + 16.0 * aptFactor + area * 0.035;
      totalTons += beds * 0.45 + 1.5 * aptFactor + area * 0.005;
    }
    if (catSet.has("curtains_soft_decor")) {
      rawBreakdown.set("curtains_soft_decor", area * areaScale * R.softDecorPerSqm[tier] * craftM);
      totalCbm += area * 0.015;
      totalTons += area * 0.003;
    }
    if (catSet.has("appliances_ac")) {
      rawBreakdown.set(
        "appliances_ac",
        R.applianceKitchenPack[tier] * (ptype === "apartment" ? 0.8 : 1.0) +
          (beds + 1) * R.appliancePerRoomAc[tier]
      );
      totalCbm += 4.5 + beds * 0.9;
      totalTons += 0.9 + beds * 0.18;
    }
    if (catSet.has("outdoor_package")) {
      rawBreakdown.set("outdoor_package", R.outdoorPack[tier] * craftM);
      totalCbm += 8.0;
      totalTons += 1.2;
    }
    if (catSet.has("roof_railing")) {
      rawBreakdown.set("roof_railing", area * areaScale * R.roofRailingPerSqm[tier]);
      totalCbm += area * 0.02;
      totalTons += area * 0.028;
    }
  } else {
    // Hotel & Commercial Track
    const keys = Math.max(0, Number(input.hotelKeys ?? 0));
    const avgRoomSqm = Math.max(14, Number(input.avgRoomArea) || 25);
    const sizeFactor = 0.65 + 0.35 * (avgRoomSqm / 25.0);
    const volFactor = keys > 0 ? hotelVolumeDiscount(keys) : 1.0;
    const H = estimatorConfig.hotelKeyRates;
    const P = estimatorConfig.hotelPublicRates;

    if (keys > 0) {
      if (catSet.has("tiles_stone")) {
        rawBreakdown.set("tiles_stone", keys * H.tiles_stone[tier] * sizeFactor * volFactor);
        totalCbm += keys * 0.72 * (avgRoomSqm / 25.0);
        totalTons += keys * 1.35 * (avgRoomSqm / 25.0);
      }
      if (catSet.has("sanitary_bath")) {
        rawBreakdown.set(
          "sanitary_bath",
          keys * H.sanitary_bath[tier] * (0.85 + 0.15 * (avgRoomSqm / 25.0)) * volFactor
        );
        totalCbm += keys * 0.95;
        totalTons += keys * 0.32;
      }
      if (catSet.has("doors_windows")) {
        const dwUnit = H.interior_doors[tier] + (includeExtWindows ? H.ext_windows[tier] : 0);
        rawBreakdown.set("doors_windows", keys * dwUnit * volFactor);
        totalCbm += keys * (0.65 + (includeExtWindows ? 0.75 : 0));
        totalTons += keys * (0.16 + (includeExtWindows ? 0.2 : 0));
      }
      if (catSet.has("custom_millwork")) {
        rawBreakdown.set("custom_millwork", keys * H.custom_millwork[tier] * sizeFactor * craftM * volFactor);
        totalCbm += keys * 1.65 * sizeFactor;
        totalTons += keys * 0.42 * sizeFactor;
      }
      if (catSet.has("lighting_electrical")) {
        rawBreakdown.set(
          "lighting_electrical",
          keys * H.lighting_electrical[tier] * sizeFactor * (0.9 + 0.1 * craftM) * volFactor
        );
        totalCbm += keys * 0.35;
        totalTons += keys * 0.07;
      }
      if (catSet.has("loose_furniture")) {
        rawBreakdown.set("loose_furniture", keys * H.loose_furniture[tier] * sizeFactor * craftM * volFactor);
        totalCbm += keys * 3.6 * sizeFactor;
        totalTons += keys * 0.38 * sizeFactor;
      }
      if (catSet.has("curtains_soft_decor")) {
        rawBreakdown.set("curtains_soft_decor", keys * H.curtains_soft_decor[tier] * craftM * volFactor);
        totalCbm += keys * 0.42;
        totalTons += keys * 0.08;
      }
      if (catSet.has("appliances_ac")) {
        rawBreakdown.set("appliances_ac", keys * H.appliances_ac[tier] * volFactor);
        totalCbm += keys * 0.95;
        totalTons += keys * 0.22;
      }
    }

    const lobbySqm = Math.max(0, Number(input.lobbyArea) || 0);
    const corridorSqm = Math.max(0, Number(input.corridorArea) || 0);
    const restaurantSqm = Math.max(0, Number(input.restaurantArea) || 0);

    if (catSet.has("public_lobby") && lobbySqm > 0) {
      rawBreakdown.set("public_lobby", lobbySqm * P.lobbyPerSqm[tier] * (0.9 + 0.1 * craftM));
      totalCbm += lobbySqm * 0.19;
      totalTons += lobbySqm * 0.075;
    }
    if (catSet.has("public_corridors") && corridorSqm > 0) {
      rawBreakdown.set("public_corridors", corridorSqm * P.corridorPerSqm[tier] * craftM);
      totalCbm += corridorSqm * 0.16;
      totalTons += corridorSqm * 0.065;
    }
    if (catSet.has("public_restaurant") && restaurantSqm > 0) {
      rawBreakdown.set("public_restaurant", restaurantSqm * P.restaurantPerSqm[tier] * (0.9 + 0.1 * craftM));
      totalCbm += restaurantSqm * 0.3;
      totalTons += restaurantSqm * 0.075;
    }
    if (catSet.has("commercial_kitchen") || input.includeCommercialKitchen) {
      rawBreakdown.set("commercial_kitchen", P.commercialKitchenBase[tier]);
      totalCbm += 45.0;
      totalTons += 8.5;
    }
    if (catSet.has("roof_railing")) {
      const roofRefSqm =
        (lobbySqm + restaurantSqm > 0 ? (lobbySqm + restaurantSqm) * 0.65 : keys * avgRoomSqm * 0.55) || 200;
      rawBreakdown.set("roof_railing", roofRefSqm * P.roofPerSqm);
      totalCbm += roofRefSqm * 0.025;
      totalTons += roofRefSqm * 0.022;
    }
  }

  // Compute EXW & container plan
  let exwRaw = 0;
  for (const val of rawBreakdown.values()) {
    exwRaw += val;
  }

  // Fallback safeguard if a hotel/commercial user unchecked every area and set 0 keys
  if (exwRaw <= 0) {
    const fallbackArea = Math.max(80, Number(input.builtUpArea) || 200);
    const fallbackVal = fallbackArea * estimatorConfig.hotelPublicRates.lobbyPerSqm[tier];
    rawBreakdown.set("public_lobby", fallbackVal);
    exwRaw = fallbackVal;
    totalCbm = fallbackArea * 0.19;
    totalTons = fallbackArea * 0.075;
  }

  const hqByVol = totalCbm / 65.0;
  const hqByWt = totalTons / 24.0;
  let containerRecommendation: string;
  let containers40hqEq: number;
  let fobPortChargesUsd: number;

  if (totalCbm <= 18 && totalTons <= 14) {
    containerRecommendation = "LCL / Shared Consolidation";
    containers40hqEq = 0.45;
    fobPortChargesUsd = estimatorConfig.fobLocalChargeLcl;
  } else if (totalCbm <= 28 && totalTons <= 22) {
    containerRecommendation = "1 × 20GP Container";
    containers40hqEq = 0.65;
    fobPortChargesUsd = 950;
  } else {
    const n40hq = Math.max(1, Math.ceil(Math.max(hqByVol, hqByWt)));
    containerRecommendation = `${n40hq} × 40HQ Container${n40hq > 1 ? "s" : ""}`;
    containers40hqEq = n40hq;
    fobPortChargesUsd = n40hq * estimatorConfig.fobLocalChargePer40hq;
  }

  const exwMid = Math.round(exwRaw);
  const exwMin = Math.round(exwRaw * estimatorConfig.minRangeFactor);
  const exwMax = Math.round(exwRaw * estimatorConfig.maxRangeFactor);

  const fobMid = exwMid + fobPortChargesUsd;
  const fobMin = exwMin + fobPortChargesUsd;
  const fobMax = exwMax + fobPortChargesUsd;

  // Dynamic category breakdown sorted by amount descending
  const allocations: EstimatorAllocation[] = Array.from(rawBreakdown.entries())
    .filter(([, amount]) => amount > 0)
    .sort((a, b) => b[1] - a[1])
    .map(([key, amount]) => {
      const meta = estimatorConfig.categoryMeta[key];
      const pct = Math.max(1, Math.round((amount / exwRaw) * 100));
      return {
        key,
        label: meta.labelEn,
        labelZh: meta.labelZh,
        percentage: pct,
        amount: Math.round(amount),
        minAmount: Math.round(amount * estimatorConfig.minRangeFactor),
        maxAmount: Math.round(amount * estimatorConfig.maxRangeFactor),
        specSummaryEn: meta.specs[tier].en,
        specSummaryZh: meta.specs[tier].zh
      };
    });

  // Unit benchmark ($/sqm or $/key)
  let unitMetricLabelEn: string;
  let unitMetricLabelZh: string;
  let unitMetricMin: number;
  let unitMetricMax: number;

  if (track === "hotel" && (input.hotelKeys ?? 0) > 0) {
    const keys = Number(input.hotelKeys);
    unitMetricLabelEn = "Est. per guestroom (EXW)";
    unitMetricLabelZh = "折合单间客房参考（EXW）";
    unitMetricMin = Math.round(exwMin / keys);
    unitMetricMax = Math.round(exwMax / keys);
  } else {
    const refArea =
      track === "hotel"
        ? Math.max(
            60,
            (Number(input.lobbyArea) || 0) +
              (Number(input.corridorArea) || 0) +
              (Number(input.restaurantArea) || 0) ||
              Number(input.builtUpArea) ||
              200
          )
        : Math.max(40, Number(input.builtUpArea) || 300);
    unitMetricLabelEn = "Est. per m² (EXW)";
    unitMetricLabelZh = "折合每平米参考（EXW）";
    unitMetricMin = Math.round(exwMin / refArea);
    unitMetricMax = Math.round(exwMax / refArea);
  }

  // Layer 2: Logistics
  const oceanFreightMinUsd = Math.round(region.freightMinPer40hq * containers40hqEq);
  const oceanFreightMaxUsd = Math.round(region.freightMaxPer40hq * containers40hqEq);
  const marineInsuranceUsd = Math.round(exwMid * estimatorConfig.marineInsuranceRate);

  const logistics = {
    estimatedCbm: Math.round(totalCbm * 10) / 10,
    estimatedTons: Math.round(totalTons * 10) / 10,
    containerRecommendation,
    containers40hqEq,
    fobPortChargesUsd,
    oceanFreightMinUsd,
    oceanFreightMaxUsd,
    marineInsuranceUsd,
    transitDaysLabel: region.transitDays,
    regionLabelEn: region.labelEn,
    regionLabelZh: region.labelZh,
    dutyGuidanceEn: region.dutyEn,
    dutyGuidanceZh: region.dutyZh,
    showGhanaGhs: region.showGhs
  };

  // Layer 3: Service support (never exposes raw internal M1-M6 fee schedule!)
  const svcMeta = estimatorConfig.serviceScopeMeta[input.serviceScope];
  const serviceSupport = {
    scope: input.serviceScope,
    scopeLabelEn: svcMeta.labelEn,
    scopeLabelZh: svcMeta.labelZh,
    leadTimeWeeks: svcMeta.leadTimeWeeks,
    supportNoteEn: svcMeta.noteEn,
    supportNoteZh: svcMeta.noteZh,
    includesOnSiteOption: region.hasOnSiteSupport
  };

  const budgetFit = buildBudgetFit(input, fobMin, fobMid, fobMax, track);

  const materialBoard: MaterialBoardItem[] = allocations.slice(0, 5).map((a) => ({
    category: a.label,
    categoryZh: a.labelZh,
    specEn: a.specSummaryEn,
    specZh: a.specSummaryZh
  }));

  const matchedCases = buildMatchedCases(track, input.projectType, tier);
  const leadScore = buildLeadScore(input, fobMid, budgetFit, track);

  const recommendations = [
    budgetFit.tipsEn[0] ?? "Verify final site openings and floor plans before factory production.",
    "Consolidate selected categories at our Foshan warehouse for single-B/L export and pre-shipment QC.",
    "Send your drawings or room schedule on WhatsApp to upgrade this ±12% planning range to an itemised ±5% quotation.",
    region.hasOnSiteSupport
      ? "Book an Accra / Ghana site measurement visit so every custom cabinet and door fits first time."
      : "Share your architectural PDF/CAD so our team prepares room-coded shop drawings and packing labels."
  ];

  return {
    currency: estimatorConfig.currency,
    ghsRate: estimatorConfig.ghsRate,
    track,
    exwMin,
    exwMid,
    exwMax,
    fobMin,
    fobMid,
    fobMax,
    unitMetricLabelEn,
    unitMetricLabelZh,
    unitMetricMin,
    unitMetricMax,
    // Backward-compatible summary fields aligned to core FOB Foshan goods range
    baseEstimate: exwMid,
    zoneAddOnsTotal: fobPortChargesUsd,
    minEstimate: fobMin,
    maxEstimate: fobMax,
    midpointEstimate: fobMid,
    allocations,
    logistics,
    serviceSupport,
    budgetFit,
    materialBoard,
    matchedCases,
    leadScore,
    recommendations
  };
}
