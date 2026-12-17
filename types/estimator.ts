export type ProjectTrack = "residential" | "hotel";
export type ProjectType = "villa" | "apartment" | "hotel" | "commercial";
export type FinishLevel = "standard" | "premium" | "luxury";
export type ServiceScope = "product_only" | "product_design" | "measure_design_sourcing" | "full_support";
export type CustomItems = "yes" | "no" | "not_sure";
export type FunctionalZone =
  | "livingRoom"
  | "dining"
  | "familyArea"
  | "study"
  | "kitchen"
  | "outdoorArea"
  | "entranceHall";

export type StyleKey =
  | "contemporary_minimal"
  | "modern_luxury"
  | "tropical_resort"
  | "classic_transitional";

export type DestinationRegion =
  | "ghana_accra"
  | "ghana_other"
  | "west_africa"
  | "pacific_nc"
  | "australia"
  | "middle_east"
  | "southeast_asia"
  | "caribbean_americas"
  | "other";

export type MaterialCategoryId =
  | "tiles_stone"
  | "sanitary_bath"
  | "doors_windows"
  | "kitchen_cabinetry"
  | "custom_millwork"
  | "lighting_electrical"
  | "loose_furniture"
  | "curtains_soft_decor"
  | "appliances_ac"
  | "outdoor_package"
  | "roof_railing"
  | "public_lobby"
  | "public_corridors"
  | "public_restaurant"
  | "commercial_kitchen";

export type KitchenType = "standard" | "island" | "dual";

export type InvestmentKey =
  | "under_15k"
  | "15_35k"
  | "35_75k"
  | "75_150k"
  | "150_300k"
  | "over_300k"
  | "unsure";

export type BudgetFitStatus = "tight" | "aligned" | "comfortable" | "unselected";
export type LeadGrade = "A" | "B" | "C";

export type EstimatorPreviewInput = {
  // Core track & type
  track?: ProjectTrack;
  projectType: ProjectType;

  // Residential dimensions
  builtUpArea?: number;
  bedrooms?: number;
  bathrooms?: number;
  kitchenType?: KitchenType;

  // Hotel / Commercial dimensions
  hotelKeys?: number;
  avgRoomArea?: number;
  lobbyArea?: number;
  corridorArea?: number;
  restaurantArea?: number;
  includeCommercialKitchen?: boolean;

  // Material scope (v2 parametric categories)
  categories?: MaterialCategoryId[];
  includeExteriorWindows?: boolean;

  // Legacy fields kept optional for backward compatibility (/lp/villa-renovation-quote)
  functionalZones?: FunctionalZone[];
  customItems?: CustomItems;

  // Style, finish, service, destination, timeline & target investment
  style?: StyleKey;
  finishLevel: FinishLevel;
  serviceScope: ServiceScope;
  destinationRegion?: DestinationRegion;
  projectLocation: string;
  timeline: string;
  investmentRange?: InvestmentKey;
};

export type EstimatorLeadInput = EstimatorPreviewInput & {
  name: string;
  company?: string;
  whatsapp: string;
  email: string;
  notes?: string;
  sourcePage?: string;
  exitedAtStep?: string;
};

export type EstimatorAllocation = {
  key: string;
  label: string;
  labelZh: string;
  percentage: number;
  amount: number;
  minAmount: number;
  maxAmount: number;
  specSummaryEn: string;
  specSummaryZh: string;
};

export type LogisticsEstimate = {
  estimatedCbm: number;
  estimatedTons: number;
  containerRecommendation: string;
  containers40hqEq: number;
  fobPortChargesUsd: number;
  oceanFreightMinUsd: number;
  oceanFreightMaxUsd: number;
  marineInsuranceUsd: number;
  transitDaysLabel: string;
  regionLabelEn: string;
  regionLabelZh: string;
  dutyGuidanceEn: string;
  dutyGuidanceZh: string;
  showGhanaGhs: boolean;
};

export type ServiceSupportSummary = {
  scope: ServiceScope;
  scopeLabelEn: string;
  scopeLabelZh: string;
  leadTimeWeeks: string;
  supportNoteEn: string;
  supportNoteZh: string;
  includesOnSiteOption: boolean;
};

export type BudgetFitDiagnosis = {
  status: BudgetFitStatus;
  gapPercent: number | null;
  headlineEn: string;
  headlineZh: string;
  adviceEn: string;
  adviceZh: string;
  tipsEn: string[];
  tipsZh: string[];
};

export type MaterialBoardItem = {
  category: string;
  categoryZh: string;
  specEn: string;
  specZh: string;
};

export type MatchedCaseReference = {
  slug: string;
  title: string;
  meta: string;
  img: string;
  reasonEn: string;
  reasonZh: string;
};

export type LeadScoreSummary = {
  grade: LeadGrade;
  score: number;
  reasons: string[];
  suggestedOpenerEn: string;
};

export type EstimatorResult = {
  currency: string;
  ghsRate: number;
  track: ProjectTrack;

  // Layer 1: EXW / FOB Foshan Goods (core 80%+ accurate band)
  exwMin: number;
  exwMid: number;
  exwMax: number;
  fobMin: number;
  fobMid: number;
  fobMax: number;

  // Unit benchmark metric ($/sqm or $/key)
  unitMetricLabelEn: string;
  unitMetricLabelZh: string;
  unitMetricMin: number;
  unitMetricMax: number;

  // Backward-compatible top-level fields (mapped to FOB Foshan core range)
  baseEstimate: number;
  zoneAddOnsTotal: number;
  minEstimate: number;
  maxEstimate: number;
  midpointEstimate: number;

  // Dynamic category breakdown
  allocations: EstimatorAllocation[];

  // Layer 2 & Layer 3
  logistics: LogisticsEstimate;
  serviceSupport: ServiceSupportSummary;

  // Pre-sales guidance & intelligence
  budgetFit: BudgetFitDiagnosis;
  materialBoard: MaterialBoardItem[];
  matchedCases: MatchedCaseReference[];
  leadScore: LeadScoreSummary;
  recommendations: string[];
};
