"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  Building,
  Building2,
  Check,
  ChevronRight,
  FileText,
  Home as HomeIcon,
  Hotel,
  Loader2,
  Lock,
  MessageCircle,
  Package,
  RefreshCw,
  Send,
  Ship,
  SlidersHorizontal,
  Sparkles,
  Volume2,
  VolumeX,
  X
} from "lucide-react";
import type { Locale } from "@/content/types";
import { setEnhancedConversionUserData, trackEvent, trackLead } from "@/lib/analytics/gtag";
import { pixelTrack } from "@/lib/analytics/meta-pixel";
import { WHATSAPP_DISPLAY, WHATSAPP_LINK } from "@/lib/constants/contact";
import { estimatorConfig } from "@/lib/estimator/config";
import { readSubmissionError } from "@/lib/forms/submission-feedback";
import { formatPrice } from "@/lib/utils/format";
import { InquirySuccess } from "@/components/forms/inquiry-success";
import type {
  DestinationRegion,
  EstimatorPreviewInput,
  EstimatorResult,
  FinishLevel,
  InvestmentKey,
  KitchenType,
  MaterialCategoryId,
  ProjectTrack,
  ProjectType,
  ServiceScope,
  StyleKey
} from "@/types/estimator";

type Props = {
  locale: Locale;
  initialProjectType?: ProjectType;
};

type Step =
  | "intro"
  | "s1"
  | "s2"
  | "s3"
  | "s4"
  | "s5"
  | "s6"
  | "s7"
  | "loading"
  | "reveal"
  | "contact"
  | "submitting"
  | "thank_you";

type FormState = {
  track: ProjectTrack;
  projectType: ProjectType;
  destinationRegion: DestinationRegion;
  builtUpArea: number;
  bedrooms: number;
  bathrooms: number;
  kitchenType: KitchenType;
  hotelKeys: number;
  avgRoomArea: number;
  lobbyArea: number;
  corridorArea: number;
  restaurantArea: number;
  includeCommercialKitchen: boolean;
  categories: MaterialCategoryId[];
  includeExteriorWindows: boolean;
  style: StyleKey;
  finishLevel: FinishLevel;
  serviceScope: ServiceScope;
  timeline: string;
  investmentRange: InvestmentKey;
  name: string;
  company: string;
  email: string;
  whatsapp: string;
  notes: string;
};

const RESIDENTIAL_CATEGORIES: MaterialCategoryId[] = [
  "tiles_stone",
  "sanitary_bath",
  "doors_windows",
  "kitchen_cabinetry",
  "custom_millwork",
  "lighting_electrical",
  "loose_furniture",
  "curtains_soft_decor",
  "appliances_ac",
  "outdoor_package",
  "roof_railing"
];

const HOTEL_CATEGORIES: MaterialCategoryId[] = [
  "tiles_stone",
  "sanitary_bath",
  "doors_windows",
  "custom_millwork",
  "lighting_electrical",
  "loose_furniture",
  "curtains_soft_decor",
  "appliances_ac",
  "public_lobby",
  "public_corridors",
  "public_restaurant",
  "commercial_kitchen",
  "roof_railing"
];

const STYLE_OPTIONS: Array<{
  key: StyleKey;
  labelEn: string;
  labelZh: string;
  descEn: string;
  descZh: string;
  img: string;
}> = [
  {
    key: "modern_luxury",
    labelEn: "Modern Luxury",
    labelZh: "现代轻奢",
    descEn: "Walnut veneer, marble-look slabs, brushed brass accents & layered 3000K lighting.",
    descZh: "胡桃木饰面、连纹岩板质感、拉丝金属线条与分层暖光照明。",
    img: "/projects/01-east-legon-villa/living-room.webp"
  },
  {
    key: "contemporary_minimal",
    labelEn: "Contemporary Minimalist",
    labelZh: "现代简约",
    descEn: "Clean architectural lines, light oak & warm grey matte surfaces, high cost-efficiency.",
    descZh: "极简线条、浅橡木与暖灰哑光饰面，耐看易维护、预算友好。",
    img: "/projects/02-cantonments-penthouse/open-plan-living.webp"
  },
  {
    key: "tropical_resort",
    labelEn: "Tropical & Afro-Contemporary",
    labelZh: "热带度假 / 当代自然",
    descEn: "Teak tones, travertine, breathable upholstery & coastal corrosion-resistant hardware.",
    descZh: "柚木与洞石质感、自然棉麻软装及沿海防潮耐候五金配置。",
    img: "/projects/11-accra-hotel-lobby-restaurant/tropical-lounge.webp"
  },
  {
    key: "classic_transitional",
    labelEn: "Classic / Transitional American",
    labelZh: "经典欧式 / 聚焦小美式",
    descEn: "Framed wall wainscoting, warm walnut trim, bespoke mouldings & timeless luxury craft.",
    descZh: "实木框线护墙板、精致线条收口与典雅星级酒店/大宅工艺。",
    img: "/projects/08-tamale-hotel-room-renovation/bedroom-entry.webp"
  }
];

const TIER_OPTIONS: Array<{
  key: FinishLevel;
  labelEn: string;
  labelZh: string;
  badgeEn?: string;
  badgeZh?: string;
  summaryEn: string;
  summaryZh: string;
  bulletsEn: string[];
  bulletsZh: string[];
}> = [
  {
    key: "standard",
    labelEn: "Standard",
    labelZh: "实用标准（Standard）",
    summaryEn: "Clean, durable factory-direct essentials — ideal for rental units, 3★ business hotels & smart budgets.",
    summaryZh: "干净耐用的佛山工厂直采标品 — 适合高性价比自住、出租公寓与三星商务酒店。",
    bulletsEn: [
      "600×1200 matte/glazed porcelain tiles",
      "Moisture-resistant cabinetry & quartz top",
      "Reliable chrome sanitary & 3000K LED"
    ],
    bulletsZh: [
      "600×1200 一线哑光/抛釉瓷砖",
      "防潮板材定制柜体 + 石英石台面",
      "稳定亮铬卫浴套件与基础分层照明"
    ]
  },
  {
    key: "premium",
    labelEn: "Premium",
    labelZh: "质感轻奢（Premium）",
    badgeEn: "Most Chosen",
    badgeZh: "最受欢迎",
    summaryEn: "Our signature specification — where Foshan direct sourcing delivers 4★ hotel & luxury villa feel.",
    summaryZh: "我们的主力招牌配置 — 佛山源头直采轻松落地四星级酒店与轻奢私宅观感。",
    bulletsEn: [
      "750×1500 marble-look slabs & wood-plank tiles",
      "E0 plywood + walnut veneer / matte lacquer joinery",
      "10 mm shower enclosures, LED mirrors & designer FF&E"
    ],
    bulletsZh: [
      "750×1500 大板岩板质感砖与木纹砖",
      "E0 多层实木 + 胡桃木饰面 / 烤漆定制",
      "10mm 钢化淋浴房、智能灯镜与设计师款家具"
    ]
  },
  {
    key: "luxury",
    labelEn: "Luxury",
    labelZh: "高定奢华（Luxury）",
    summaryEn: "Bespoke architectural craft for flagship villas, estates & 4.5–5★ boutique hospitality.",
    summaryZh: "旗舰独栋大宅与高端精品酒店的整屋高定标准，工艺与材质全面拉满。",
    bulletsEn: [
      "Natural stone / travertine & sintered slab feature walls",
      "Full-room wainscoting, walk-in closets & statement lighting",
      "Freestanding tubs, double vanities & Italian-inspired leather FF&E"
    ],
    bulletsZh: [
      "天然洞石/大理石与连纹岩板整面背景墙",
      "满墙护墙板、步入式衣帽间与艺术主灯",
      "独立浴缸+双盆四件套与意式头层皮软装"
    ]
  }
];

function createInitialState(initialProjectType?: ProjectType): FormState {
  const projectType: ProjectType = initialProjectType ?? "villa";
  const track: ProjectTrack = projectType === "hotel" || projectType === "commercial" ? "hotel" : "residential";
  const defaultCats: MaterialCategoryId[] =
    projectType === "commercial"
      ? ["public_lobby", "public_restaurant"]
      : track === "hotel"
        ? [...estimatorConfig.presets.hotel.full_hotel.categories]
        : [...estimatorConfig.presets.residential.full_turnkey.categories];

  return {
    track,
    projectType,
    destinationRegion: "ghana_accra",
    builtUpArea: projectType === "apartment" ? 160 : 320,
    bedrooms: projectType === "apartment" ? 2 : 4,
    bathrooms: projectType === "apartment" ? 2 : 4,
    kitchenType: projectType === "apartment" ? "standard" : "island",
    hotelKeys: projectType === "commercial" ? 0 : 24,
    avgRoomArea: 25,
    lobbyArea: projectType === "commercial" ? 240 : 0,
    corridorArea: 0,
    restaurantArea: projectType === "commercial" ? 160 : 0,
    includeCommercialKitchen: false,
    categories: defaultCats,
    includeExteriorWindows: true,
    style: "modern_luxury",
    finishLevel: "premium",
    serviceScope: "measure_design_sourcing",
    timeline: "3–6 months",
    investmentRange: "unsure",
    name: "",
    company: "",
    email: "",
    whatsapp: "",
    notes: ""
  };
}

function useChime() {
  const ctxRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    return () => {
      ctxRef.current?.close();
      ctxRef.current = null;
    };
  }, []);

  const initContext = useCallback(() => {
    if (typeof window === "undefined") return;
    if (!ctxRef.current) {
      const Ctor =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (Ctor) ctxRef.current = new Ctor();
    }
  }, []);

  const playChime = useCallback(() => {
    if (!ctxRef.current) return;
    const ctx = ctxRef.current;
    if (ctx.state === "suspended") ctx.resume();

    const frequencies = [784, 1046];
    const startTime = ctx.currentTime;
    frequencies.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = freq;
      const t0 = startTime + i * 0.06;
      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.exponentialRampToValueAtTime(0.08, t0 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.28);
      osc.connect(gain).connect(ctx.destination);
      osc.start(t0);
      osc.stop(t0 + 0.32);
    });
  }, []);

  return { initContext, playChime };
}

function toPreviewPayload(form: FormState): EstimatorPreviewInput {
  const regionMeta = estimatorConfig.regions[form.destinationRegion];
  const categories = [...form.categories];
  if (form.track === "hotel") {
    if (form.lobbyArea > 0 && !categories.includes("public_lobby")) categories.push("public_lobby");
    if (form.corridorArea > 0 && !categories.includes("public_corridors")) categories.push("public_corridors");
    if (form.restaurantArea > 0 && !categories.includes("public_restaurant")) categories.push("public_restaurant");
    if (form.includeCommercialKitchen && !categories.includes("commercial_kitchen")) {
      categories.push("commercial_kitchen");
    }
  }

  return {
    track: form.track,
    projectType: form.projectType,
    builtUpArea: form.builtUpArea,
    bedrooms: form.bedrooms,
    bathrooms: form.bathrooms,
    kitchenType: form.kitchenType,
    hotelKeys: form.hotelKeys,
    avgRoomArea: form.avgRoomArea,
    lobbyArea: form.lobbyArea,
    corridorArea: form.corridorArea,
    restaurantArea: form.restaurantArea,
    includeCommercialKitchen: form.includeCommercialKitchen,
    categories: categories.length > 0 ? categories : ["tiles_stone"],
    includeExteriorWindows: form.includeExteriorWindows,
    style: form.style,
    finishLevel: form.finishLevel,
    serviceScope: form.serviceScope,
    destinationRegion: form.destinationRegion,
    projectLocation: regionMeta.labelEn,
    timeline: form.timeline,
    investmentRange: form.investmentRange
  };
}

function buildWhatsappSummary(form: FormState, result: EstimatorResult, locale: Locale): string {
  const isZh = locale === "zh";
  const region = estimatorConfig.regions[form.destinationRegion];
  const scale =
    form.track === "hotel"
      ? [
          form.hotelKeys > 0 ? `${form.hotelKeys} keys (~${form.avgRoomArea}m²)` : "",
          form.lobbyArea > 0 ? `Lobby ${form.lobbyArea}m²` : "",
          form.restaurantArea > 0 ? `Restaurant ${form.restaurantArea}m²` : "",
          form.includeCommercialKitchen ? "Commercial Kitchen" : ""
        ]
          .filter(Boolean)
          .join(", ")
      : `${form.builtUpArea}m² (${form.bedrooms} bed / ${form.bathrooms} bath)`;

  const catNames = result.allocations.map((a) => (isZh ? a.labelZh : a.label)).join(", ");
  const rangeStr = `${formatPrice(result.fobMin, result.currency)}–${formatPrice(result.fobMax, result.currency)} FOB Foshan`;

  if (isZh) {
    return [
      `您好 Decoropic 团队，我刚在官网完成了项目预算测算，想进一步沟通并发送户型图/清单：`,
      `• 项目类型：${form.projectType} | 规模：${scale}`,
      `• 目的市场：${region.labelZh}`,
      `• 档次与风格：${form.finishLevel} / ${form.style}`,
      `• 测算区间：${rangeStr}（预计 ${result.logistics.containerRecommendation}）`,
      `• 勾选品类：${catNames}`,
      `请问方便安排顾问对接并深化正式报价吗？`
    ].join("\n");
  }

  return [
    `Hi Decoropic team, I just completed your project budget estimator and would like to refine it into a formal quotation:`,
    `• Project: ${form.projectType} | Scale: ${scale}`,
    `• Destination: ${region.labelEn}`,
    `• Tier & Style: ${form.finishLevel} / ${form.style}`,
    `• Preliminary Range: ${rangeStr} (Est. ${result.logistics.containerRecommendation})`,
    `• Selected Scope: ${catNames}`,
    `I'd love to share my floor plan / brief for the next step.`
  ].join("\n");
}

export function HomeEstimatorHook({ locale, initialProjectType }: Props) {
  const isZh = locale === "zh";
  const [step, setStep] = useState<Step>("intro");
  const [form, setForm] = useState<FormState>(() => createInitialState(initialProjectType));
  const [result, setResult] = useState<EstimatorResult | null>(null);
  const [isRecalculating, setIsRecalculating] = useState(false);
  const [soundOn, setSoundOn] = useState(true);
  const [submitError, setSubmitError] = useState("");
  const [helpOpen, setHelpOpen] = useState(false);
  const [exitedAtStep, setExitedAtStep] = useState<Step | null>(null);
  const [submittedRefId, setSubmittedRefId] = useState<string>("");
  const [showSandboxControls, setShowSandboxControls] = useState(true);

  const { initContext, playChime } = useChime();

  useEffect(() => {
    if (!helpOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setHelpOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [helpOpen]);

  const stepIndex: Record<Step, number> = {
    intro: 0,
    s1: 1,
    s2: 2,
    s3: 3,
    s4: 4,
    s5: 5,
    s6: 6,
    s7: 7,
    loading: 7,
    reveal: 7,
    contact: 7,
    submitting: 7,
    thank_you: 7
  };

  const prevStepMap: Partial<Record<Step, Step>> = {
    s2: "s1",
    s3: "s2",
    s4: "s3",
    s5: "s4",
    s6: "s5",
    s7: "s6",
    reveal: "s7",
    contact: result ? "reveal" : "s1"
  };

  const progress = stepIndex[step];

  const requestEstimate = useCallback(async (nextForm: FormState, isSandboxUpdate = false) => {
    if (isSandboxUpdate) {
      setIsRecalculating(true);
    } else {
      setStep("loading");
    }

    try {
      const payload = toPreviewPayload(nextForm);
      const res = await fetch("/api/estimator/preview", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      if (!res.ok) throw new Error("Preview calculation failed");
      const json = await res.json();
      setResult(json.data);
      if (!isSandboxUpdate) {
        setStep("reveal");
        trackEvent("estimator_hook_reveal", {
          source_site: "decoropic",
          track: nextForm.track,
          project_type: nextForm.projectType,
          finish_level: nextForm.finishLevel,
          region: nextForm.destinationRegion
        });
        trackEvent("estimator_complete", {
          estimator: "parametric_v2",
          source_page: typeof window !== "undefined" ? window.location.pathname : "/estimator"
        });
      } else {
        trackEvent("estimator_sandbox_adjusted", {
          finish_level: nextForm.finishLevel,
          categories_count: nextForm.categories.length
        });
      }
    } catch {
      if (!isSandboxUpdate) {
        setStep("s7");
        setSubmitError(isZh ? "暂时无法完成测算，请检查输入或稍后重试。" : "Could not calculate right now. Please try again.");
      }
    } finally {
      setIsRecalculating(false);
    }
  }, [isZh]);

  const selectProjectType = (pt: ProjectType) => {
    const isHotel = pt === "hotel" || pt === "commercial";
    const track: ProjectTrack = isHotel ? "hotel" : "residential";
    const defaultCats: MaterialCategoryId[] =
      pt === "commercial"
        ? ["public_lobby", "public_restaurant"]
        : isHotel
          ? [...estimatorConfig.presets.hotel.full_hotel.categories]
          : [...estimatorConfig.presets.residential.full_turnkey.categories];

    setForm((f) => ({
      ...f,
      track,
      projectType: pt,
      builtUpArea: pt === "apartment" ? 160 : 320,
      bedrooms: pt === "apartment" ? 2 : 4,
      bathrooms: pt === "apartment" ? 2 : 4,
      kitchenType: pt === "apartment" ? "standard" : "island",
      hotelKeys: pt === "commercial" ? 0 : 24,
      lobbyArea: pt === "commercial" ? 240 : 0,
      restaurantArea: pt === "commercial" ? 160 : 0,
      categories: defaultCats
    }));
  };

  const toggleCategory = (cat: MaterialCategoryId, liveUpdate = false) => {
    setForm((current) => {
      const exists = current.categories.includes(cat);
      // Keep at least 1 category selected
      if (exists && current.categories.length <= 1) return current;
      const nextCats = exists ? current.categories.filter((c) => c !== cat) : [...current.categories, cat];
      const nextForm: FormState = {
        ...current,
        categories: nextCats,
        lobbyArea: cat === "public_lobby" && !exists && current.lobbyArea === 0 ? 220 : current.lobbyArea,
        corridorArea: cat === "public_corridors" && !exists && current.corridorArea === 0 ? 100 : current.corridorArea,
        restaurantArea: cat === "public_restaurant" && !exists && current.restaurantArea === 0 ? 160 : current.restaurantArea,
        includeCommercialKitchen: cat === "commercial_kitchen" ? !exists : current.includeCommercialKitchen
      };
      if (liveUpdate) {
        void requestEstimate(nextForm, true);
      }
      return nextForm;
    });
  };

  const applySandboxTier = (tier: FinishLevel) => {
    const nextForm = { ...form, finishLevel: tier };
    setForm(nextForm);
    void requestEstimate(nextForm, true);
  };

  const applyValueEngineering = () => {
    const nextCats: MaterialCategoryId[] =
      form.track === "hotel"
        ? ["tiles_stone", "sanitary_bath", "doors_windows", "custom_millwork", "lighting_electrical", "loose_furniture"]
        : [...estimatorConfig.presets.residential.hard_finishes.categories];
    const nextForm: FormState = {
      ...form,
      finishLevel: form.finishLevel === "luxury" ? "premium" : "standard",
      categories: nextCats
    };
    setForm(nextForm);
    void requestEstimate(nextForm, true);
  };

  const handleContactSubmit = async () => {
    if (!form.name.trim() || !form.email.trim() || !form.whatsapp.trim()) {
      setSubmitError(isZh ? "请填写姓名、邮箱和 WhatsApp 号码。" : "Please fill in your name, email and WhatsApp number.");
      return;
    }
    setSubmitError("");
    setStep("submitting");

    try {
      const previewPayload = toPreviewPayload(form);
      const leadPayload = {
        ...previewPayload,
        name: form.name.trim(),
        company: form.company.trim(),
        whatsapp: form.whatsapp.trim(),
        email: form.email.trim(),
        notes: form.notes.trim(),
        sourcePage: typeof window !== "undefined" ? window.location.pathname : "/estimator",
        exitedAtStep: exitedAtStep ?? undefined
      };

      const res = await fetch("/api/estimator/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(leadPayload)
      });

      if (!res.ok) {
        const err = await readSubmissionError(res, isZh ? "提交失败，请重试。" : "Submission failed. Please try again.");
        setSubmitError(err.message);
        setStep("contact");
        return;
      }

      const data = await res.json();
      const latestResult: EstimatorResult = data.data?.result ?? result;
      const refId: string = data.data?.id ?? "";
      setResult(latestResult);
      setSubmittedRefId(refId);

      trackEvent("form_submit", { form_name: "estimator_lead", source_page: window.location.pathname });
      setEnhancedConversionUserData({
        email: form.email.trim(),
        phone: form.whatsapp.trim()
      });
      trackLead("estimator_lead_submitted", {
        source_site: "decoropic",
        track: form.track,
        project_type: form.projectType,
        finish_level: form.finishLevel,
        lead_grade: latestResult?.leadScore?.grade ?? "B",
        currency: "USD"
      });
      pixelTrack("CompleteRegistration", {
        project_type: form.projectType,
        finish_level: form.finishLevel,
        service_scope: form.serviceScope
      });

      if (soundOn) playChime();
      setStep("thank_you");
    } catch {
      setSubmitError(isZh ? "网络异常，请稍后重试或直接通过 WhatsApp 联系。" : "Network error. Please retry or message us on WhatsApp.");
      setStep("contact");
    }
  };

  const activeCategoryList = form.track === "hotel" ? HOTEL_CATEGORIES : RESIDENTIAL_CATEGORIES;
  const choiceCardClass =
    "group relative flex w-full items-center justify-between rounded-2xl border border-brand-pine-dark/15 bg-white/75 px-5 py-4 text-left transition-all hover:border-brand-gold hover:bg-white";
  const selectedCardClass =
    "group relative flex w-full items-center justify-between rounded-2xl border-2 border-brand-pine-dark bg-white px-5 py-4 text-left shadow-sm transition-all";

  return (
    <div
      className="relative min-h-[640px] rounded-3xl p-6 sm:p-10 lg:p-14 overflow-hidden border"
      style={{
        background: "#f7f3ec",
        borderColor: "rgba(174, 146, 96, 0.3)"
      }}
    >
      {/* Top control bar */}
      <div className="mb-8 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          {prevStepMap[step] && (
            <button
              type="button"
              onClick={() => setStep(prevStepMap[step]!)}
              className="inline-flex items-center gap-1.5 rounded-full border border-brand-pine-dark/15 bg-white/70 px-3.5 py-1.5 text-xs font-medium text-brand-pine-dark hover:border-brand-gold transition-colors"
            >
              <ArrowLeft size={14} />
              <span>{isZh ? "上一步" : "Back"}</span>
            </button>
          )}
          {step !== "intro" && step !== "thank_you" && (
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-gold">
              {step === "reveal"
                ? isZh
                  ? "测算结果与沙盘"
                  : "Interactive Report"
                : step === "contact" || step === "submitting"
                  ? isZh
                    ? "申请分项清单审核"
                    : "Request Itemised BOQ"
                  : `${isZh ? "第" : "Step"} ${progress} / 7`}
            </span>
          )}
        </div>

        <div className="flex items-center gap-4">
          {step !== "intro" && step !== "thank_you" && step !== "loading" && step !== "reveal" && (
            <button
              type="button"
              onClick={() => setHelpOpen(true)}
              className="text-xs text-brand-pine-dark/60 hover:text-brand-gold transition-colors underline-offset-2 hover:underline"
            >
              {isZh ? "不确定怎么选？" : "Need help?"}
            </button>
          )}
          <button
            type="button"
            onClick={() => setSoundOn((s) => !s)}
            className="text-brand-pine-dark/50 hover:text-brand-gold transition-colors"
            aria-label={soundOn ? "Mute sound" : "Unmute sound"}
          >
            {soundOn ? <Volume2 size={17} /> : <VolumeX size={17} />}
          </button>
        </div>
      </div>

      {/* Progress segments */}
      {step !== "intro" && step !== "thank_you" && (
        <div className="mb-10 flex items-center gap-2">
          {Array.from({ length: 7 }).map((_, i) => (
            <span
              key={i}
              className={`h-[3px] flex-1 rounded-full transition-colors ${
                i < progress ? "bg-brand-gold" : "bg-brand-pine-dark/15"
              }`}
            />
          ))}
        </div>
      )}

      {/* Mid-flow exit help dialog */}
      {helpOpen && (
        <div
          className="absolute inset-0 z-30 flex items-center justify-center bg-brand-pine-dark/45 backdrop-blur-sm p-6"
          onClick={() => setHelpOpen(false)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="relative max-w-md w-full rounded-3xl bg-white p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setHelpOpen(false)}
              className="absolute right-4 top-4 text-brand-pine-dark/40 hover:text-brand-pine-dark"
              aria-label="Close help dialog"
            >
              <X size={18} />
            </button>
            <h4 className="text-brand-pine-dark mb-3 pr-6" style={{ fontFamily: "var(--serif)", fontSize: "1.45rem", fontWeight: 700 }}>
              {isZh ? "已有图纸，想直接人工评估？" : "Already have drawings or stuck on a step?"}
            </h4>
            <p className="text-sm leading-6 text-brand-pine-dark/70 mb-6">
              {isZh
                ? "您可以继续完成剩余步骤获取即时分项预估，也可以直接把当前已选参数发给顾问，由我们人工为您测算。"
                : "Finish the remaining steps for an instant calibrated BOQ range, or send what you've shared so far directly to our team."}
            </p>
            <div className="flex flex-col gap-3">
              <button
                type="button"
                onClick={() => setHelpOpen(false)}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-pine-dark px-6 py-3 text-sm font-semibold text-white hover:bg-brand-pine-dark/90"
              >
                {isZh ? "继续完成 7 步测算" : "Continue the 7-step estimator"}
                <ChevronRight size={16} />
              </button>
              <button
                type="button"
                onClick={() => {
                  setExitedAtStep(step);
                  setHelpOpen(false);
                  setStep("contact");
                }}
                className="text-xs text-brand-pine-dark/60 hover:text-brand-pine-dark py-2 underline underline-offset-2"
              >
                {isZh ? "直接留联系方式，由顾问跟进" : "Skip ahead & talk to a project advisor"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* INTRO */}
      {step === "intro" && (
        <div className="mx-auto max-w-3xl py-8 text-center">
          <p className="text-brand-gold mb-5 text-xs font-bold uppercase tracking-[0.26em]">
            {isZh ? "✦ 7 步精准测算 · 住宅 & 酒店商业双赛道" : "✦ Seven Calibrated Steps · Residential & Hospitality"}
          </p>
          <h3
            className="text-brand-pine-dark mb-6"
            style={{ fontFamily: "var(--serif)", fontSize: "clamp(1.85rem, 3.8vw, 3rem)", fontWeight: 700, lineHeight: 1.12 }}
          >
            {isZh
              ? "基于真实佛山出口项目 BOQ 校准，一分钟测出您的材料预算与拼柜方案"
              : "Calibrated against real Foshan export BOQs — get your material range, breakdown & container plan in a minute"}
          </h3>
          <p className="mx-auto max-w-2xl text-sm sm:text-base leading-7 text-brand-pine-dark/70 mb-8">
            {isZh
              ? "覆盖别墅、公寓、酒店客房及公区大堂/餐厅。无需留联系方式即可查看三层透明预算、分品类清单与实时调参沙盘。"
              : "Built for villas, apartments, hotels & commercial spaces worldwide. No contact details required to explore your FOB Foshan range, container count and live What-If tier comparison."}
          </p>
          <div className="mb-10 grid grid-cols-1 gap-3 sm:grid-cols-3 text-left">
            {[
              {
                title: isZh ? "±12% 校准精度" : "±12% Calibrated Band",
                sub: isZh ? "按面积、房卫数与勾选品类独立驱动算量" : "Driven by exact area, keys, baths & selected categories"
              },
              {
                title: isZh ? "自动核算 20GP / 40HQ" : "Auto Container & Freight",
                sub: isZh ? "同步估算体积 CBM、载重与海运参考" : "Instant CBM, tonnage, container count & port transit"
              },
              {
                title: isZh ? "支持实时沙盘调参" : "Live What-If Sandbox",
                sub: isZh ? "结果页自由切档与增减品类，支持申请顾问版分项清单" : "Toggle tiers & items live, then request an advisor-reviewed BOQ"
              }
            ].map((item) => (
              <div key={item.title} className="rounded-2xl border border-brand-pine-dark/10 bg-white/70 p-4">
                <div className="text-sm font-bold text-brand-pine-dark">{item.title}</div>
                <div className="mt-1 text-xs leading-5 text-brand-pine-dark/65">{item.sub}</div>
              </div>
            ))}
          </div>
          <button
            type="button"
            onClick={() => {
              initContext();
              setStep("s1");
            }}
            className="inline-flex items-center gap-3 rounded-full bg-brand-pine-dark px-10 py-4 text-sm font-semibold text-white hover:bg-brand-pine-dark/90 transition-colors"
          >
            <span>{isZh ? "开始精准测算" : "Start Budget Estimator"}</span>
            <ChevronRight size={18} />
          </button>
        </div>
      )}

      {/* STEP 1: Project Type & Destination Market */}
      {step === "s1" && (
        <StepShell
          title={isZh ? "项目类型与目的市场" : "Project type & destination market"}
          subtitle={isZh ? "支持住宅整包与酒店商业双赛道，覆盖加纳及全球出口市场。" : "Choose residential or hospitality/commercial, plus where your container will ship."}
        >
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {([
              {
                v: "villa" as ProjectType,
                labelEn: "Villa / Detached Home",
                labelZh: "独栋别墅 / 私宅整装",
                descEn: "Whole-house finishes, kitchen, joinery & furniture",
                descZh: "全屋主材、橱柜衣柜、门窗与家具配套",
                Icon: HomeIcon
              },
              {
                v: "apartment" as ProjectType,
                labelEn: "Apartment / Penthouse / Multi-Unit",
                labelZh: "公寓 / 顶层豪宅 / 开发商套房",
                descEn: "Single residence or repeatable developer units",
                descZh: "单套精装或批量标准化公寓配套",
                Icon: Building
              },
              {
                v: "hotel" as ProjectType,
                labelEn: "Hotel / Boutique Resort (Per-Key)",
                labelZh: "酒店 / 精品度假村（按客房数 + 公区）",
                descEn: "Repeatable guestrooms, bathrooms, FF&E & public areas",
                descZh: "批量客房、卫浴、家具软装及大堂/走廊/餐厅",
                Icon: Hotel
              },
              {
                v: "commercial" as ProjectType,
                labelEn: "Hotel Lobby / Restaurant / Commercial",
                labelZh: "酒店大堂 / 餐厅商厨 / 商业公区",
                descEn: "Public lobby, dining hall, bar counter & kitchen equipment",
                descZh: "大堂接待、自助餐厅、吧台及商用厨房整套",
                Icon: Building2
              }
            ]).map((opt) => {
              const active = form.projectType === opt.v;
              return (
                <button
                  key={opt.v}
                  type="button"
                  onClick={() => selectProjectType(opt.v)}
                  className={active ? selectedCardClass : choiceCardClass}
                >
                  <span className="flex items-start gap-3.5">
                    <opt.Icon size={22} className="mt-0.5 shrink-0 text-brand-gold" strokeWidth={1.6} />
                    <span>
                      <span className="block text-sm font-bold text-brand-pine-dark">
                        {isZh ? opt.labelZh : opt.labelEn}
                      </span>
                      <span className="mt-1 block text-xs text-brand-pine-dark/60">
                        {isZh ? opt.descZh : opt.descEn}
                      </span>
                    </span>
                  </span>
                  {active ? (
                    <Check size={18} className="shrink-0 text-brand-pine-dark" />
                  ) : (
                    <ChevronRight size={18} className="shrink-0 text-brand-pine-dark/35" />
                  )}
                </button>
              );
            })}
          </div>

          <div className="mt-8">
            <label className="block text-xs font-bold uppercase tracking-[0.16em] text-brand-pine-dark/70 mb-3">
              {isZh ? "项目所在地 / 目的港区域" : "Project location / destination region"}
            </label>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
              {(Object.keys(estimatorConfig.regions) as DestinationRegion[]).map((rk) => {
                const reg = estimatorConfig.regions[rk];
                const active = form.destinationRegion === rk;
                return (
                  <button
                    key={rk}
                    type="button"
                    onClick={() => setForm((f) => ({ ...f, destinationRegion: rk }))}
                    className={`rounded-xl border px-3.5 py-2.5 text-left text-xs font-medium transition-all ${
                      active
                        ? "border-brand-pine-dark bg-brand-pine-dark text-white"
                        : "border-brand-pine-dark/15 bg-white/75 text-brand-pine-dark hover:border-brand-gold"
                    }`}
                  >
                    {isZh ? reg.labelZh : reg.labelEn}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8 flex justify-end">
            <button
              type="button"
              onClick={() => setStep("s2")}
              className="inline-flex items-center gap-2 rounded-full bg-brand-pine-dark px-8 py-3.5 text-sm font-semibold text-white hover:bg-brand-pine-dark/90"
            >
              <span>{isZh ? "下一步：填写精确规模" : "Next: Exact Project Scale"}</span>
              <ChevronRight size={17} />
            </button>
          </div>
        </StepShell>
      )}

      {/* STEP 2: Exact Scale */}
      {step === "s2" && (
        <StepShell
          title={
            form.track === "hotel"
              ? isZh
                ? "酒店客房数量与公区面积"
                : "Guestroom count & public area scale"
              : isZh
                ? "您的房屋面积与房卫配置"
                : "Exact area, bedrooms & bathrooms"
          }
          subtitle={
            isZh
              ? "精确的面积与套数直接驱动卫浴、门窗、定制柜和家具工程量，是达到 80%+ 准确率的关键。"
              : "Exact dimensions drive real tile, bathroom, joinery and furniture quantities — eliminating coarse range errors."
          }
        >
          {form.track === "residential" ? (
            <div className="space-y-6">
              {/* Built-up Area Slider + Direct Input */}
              <div className="rounded-2xl border border-brand-pine-dark/15 bg-white/80 p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <label className="text-sm font-bold text-brand-pine-dark">
                    {isZh ? "室内建筑面积（㎡）" : "Built-up interior area (m²)"}
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      min={40}
                      max={3000}
                      value={form.builtUpArea}
                      onChange={(e) => setForm((f) => ({ ...f, builtUpArea: Math.max(40, Number(e.target.value) || 40) }))}
                      className="w-24 rounded-xl border border-brand-pine-dark/20 bg-white px-3 py-1.5 text-right text-base font-bold text-brand-pine-dark focus:border-brand-gold focus:outline-none"
                    />
                    <span className="text-sm font-medium text-brand-pine-dark/65">m²</span>
                  </div>
                </div>
                <input
                  type="range"
                  min={60}
                  max={1200}
                  step={10}
                  value={Math.min(1200, form.builtUpArea)}
                  onChange={(e) => setForm((f) => ({ ...f, builtUpArea: Number(e.target.value) }))}
                  className="mt-4 w-full accent-[#1f4a3a]"
                />
                <div className="mt-3 flex flex-wrap gap-2">
                  {[120, 180, 250, 320, 480, 650, 900].map((v) => (
                    <button
                      key={v}
                      type="button"
                      onClick={() => setForm((f) => ({ ...f, builtUpArea: v }))}
                      className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                        form.builtUpArea === v
                          ? "bg-brand-pine-dark text-white"
                          : "bg-[#f7f3ec] text-brand-pine-dark/75 hover:bg-brand-gold/20"
                      }`}
                    >
                      {v} m²
                    </button>
                  ))}
                </div>
              </div>

              {/* Bedrooms, Bathrooms, Kitchen */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <StepperCard
                  label={isZh ? "卧室数量" : "Bedrooms"}
                  value={form.bedrooms}
                  min={1}
                  max={15}
                  onChange={(v) => setForm((f) => ({ ...f, bedrooms: v }))}
                />
                <StepperCard
                  label={isZh ? "卫生间数量" : "Bathrooms"}
                  value={form.bathrooms}
                  min={1}
                  max={15}
                  onChange={(v) => setForm((f) => ({ ...f, bathrooms: v }))}
                />
                <div className="rounded-2xl border border-brand-pine-dark/15 bg-white/80 p-4">
                  <div className="text-xs font-bold uppercase tracking-[0.12em] text-brand-pine-dark/65 mb-2.5">
                    {isZh ? "厨房规格" : "Kitchen Layout"}
                  </div>
                  <div className="grid grid-cols-3 gap-1.5">
                    {([
                      ["standard", isZh ? "标准" : "Std"],
                      ["island", isZh ? "带岛台" : "Island"],
                      ["dual", isZh ? "中西双厨" : "Dual"]
                    ] as const).map(([val, lbl]) => (
                      <button
                        key={val}
                        type="button"
                        onClick={() => setForm((f) => ({ ...f, kitchenType: val as KitchenType }))}
                        className={`rounded-lg py-2 text-xs font-semibold transition-colors ${
                          form.kitchenType === val
                            ? "bg-brand-pine-dark text-white"
                            : "bg-[#f7f3ec] text-brand-pine-dark hover:bg-brand-gold/20"
                        }`}
                      >
                        {lbl}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-brand-pine-dark/15 bg-white/80 p-5">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-brand-pine-dark">
                      {isZh ? "客房数量（Keys）" : "Guestroom Count (Keys)"}
                    </span>
                    <input
                      type="number"
                      min={0}
                      max={300}
                      value={form.hotelKeys}
                      onChange={(e) => setForm((f) => ({ ...f, hotelKeys: Math.max(0, Number(e.target.value) || 0) }))}
                      className="w-20 rounded-xl border border-brand-pine-dark/20 bg-white px-2.5 py-1 text-right text-base font-bold text-brand-pine-dark"
                    />
                  </div>
                  <p className="mt-1 text-xs text-brand-pine-dark/55">
                    {isZh ? "若仅做大堂/餐厅公区，可设为 0" : "Set to 0 if quoting lobby/restaurant public areas only"}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {[0, 6, 12, 24, 36, 60].map((k) => (
                      <button
                        key={k}
                        type="button"
                        onClick={() => setForm((f) => ({ ...f, hotelKeys: k }))}
                        className={`rounded-full px-3 py-1 text-xs font-medium ${
                          form.hotelKeys === k
                            ? "bg-brand-pine-dark text-white"
                            : "bg-[#f7f3ec] text-brand-pine-dark/75 hover:bg-brand-gold/20"
                        }`}
                      >
                        {k === 0 ? (isZh ? "仅公区" : "0 (Public)") : `${k} ${isZh ? "间" : "keys"}`}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl border border-brand-pine-dark/15 bg-white/80 p-5">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-brand-pine-dark">
                      {isZh ? "单间客房均面积（㎡）" : "Avg. Guestroom Size (m²)"}
                    </span>
                    <span className="text-base font-bold text-brand-pine-dark">{form.avgRoomArea} m²</span>
                  </div>
                  <input
                    type="range"
                    min={16}
                    max={55}
                    step={1}
                    value={form.avgRoomArea}
                    onChange={(e) => setForm((f) => ({ ...f, avgRoomArea: Number(e.target.value) }))}
                    className="mt-4 w-full accent-[#1f4a3a]"
                  />
                  <div className="mt-2 flex justify-between text-[11px] text-brand-pine-dark/55">
                    <span>18 m² (3★)</span>
                    <span>25 m² (Std 4★)</span>
                    <span>32 m² (Deluxe)</span>
                    <span>45+ m² (Suite)</span>
                  </div>
                </div>
              </div>

              {/* Public Areas */}
              <div className="rounded-2xl border border-brand-pine-dark/15 bg-white/80 p-5">
                <div className="text-xs font-bold uppercase tracking-[0.14em] text-brand-gold mb-3">
                  {isZh ? "可选：酒店公区与餐饮模块（填 0 则不含）" : "Optional: Public Areas & F&B Modules (0 = excluded)"}
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <label className="block">
                    <span className="text-xs font-semibold text-brand-pine-dark">
                      {isZh ? "大堂与接待区（㎡）" : "Lobby & Reception (m²)"}
                    </span>
                    <input
                      type="number"
                      min={0}
                      max={3000}
                      value={form.lobbyArea}
                      onChange={(e) => setForm((f) => ({ ...f, lobbyArea: Math.max(0, Number(e.target.value) || 0) }))}
                      className="mt-1.5 w-full rounded-xl border border-brand-pine-dark/20 bg-white px-3 py-2 text-sm font-semibold text-brand-pine-dark"
                    />
                  </label>
                  <label className="block">
                    <span className="text-xs font-semibold text-brand-pine-dark">
                      {isZh ? "公区走廊（㎡）" : "Corridors & Lift Lobby (m²)"}
                    </span>
                    <input
                      type="number"
                      min={0}
                      max={3000}
                      value={form.corridorArea}
                      onChange={(e) => setForm((f) => ({ ...f, corridorArea: Math.max(0, Number(e.target.value) || 0) }))}
                      className="mt-1.5 w-full rounded-xl border border-brand-pine-dark/20 bg-white px-3 py-2 text-sm font-semibold text-brand-pine-dark"
                    />
                  </label>
                  <label className="block">
                    <span className="text-xs font-semibold text-brand-pine-dark">
                      {isZh ? "餐厅 / 酒吧（㎡）" : "Restaurant & Bar (m²)"}
                    </span>
                    <input
                      type="number"
                      min={0}
                      max={3000}
                      value={form.restaurantArea}
                      onChange={(e) => setForm((f) => ({ ...f, restaurantArea: Math.max(0, Number(e.target.value) || 0) }))}
                      className="mt-1.5 w-full rounded-xl border border-brand-pine-dark/20 bg-white px-3 py-2 text-sm font-semibold text-brand-pine-dark"
                    />
                  </label>
                </div>
                <label className="mt-4 inline-flex items-center gap-2.5 text-sm font-medium text-brand-pine-dark cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.includeCommercialKitchen}
                    onChange={(e) => setForm((f) => ({ ...f, includeCommercialKitchen: e.target.checked }))}
                    className="h-4 w-4 accent-[#1f4a3a]"
                  />
                  <span>
                    {isZh ? "包含商用不锈钢厨房设备整套（炉灶/排烟/制冷）" : "Include full commercial stainless kitchen equipment line"}
                  </span>
                </label>
              </div>
            </div>
          )}

          <div className="mt-8 flex justify-end">
            <button
              type="button"
              onClick={() => setStep("s3")}
              className="inline-flex items-center gap-2 rounded-full bg-brand-pine-dark px-8 py-3.5 text-sm font-semibold text-white hover:bg-brand-pine-dark/90"
            >
              <span>{isZh ? "下一步：选择采购品类" : "Next: Procurement Scope"}</span>
              <ChevronRight size={17} />
            </button>
          </div>
        </StepShell>
      )}

      {/* STEP 3: Procurement Categories */}
      {step === "s3" && (
        <StepShell
          title={isZh ? "计划从佛山直采哪些品类？" : "Which material categories do you need?"}
          subtitle={isZh ? "可先点选一键套餐预设，再自由增减单项（直接决定预算与集装箱柜数）。" : "Start with a preset bundle or toggle individual categories — this drives both budget and container count."}
        >
          {/* Quick Presets */}
          <div className="mb-6 flex flex-wrap gap-2.5">
            {Object.entries(
              form.track === "hotel" ? estimatorConfig.presets.hotel : estimatorConfig.presets.residential
            ).map(([pkey, preset]) => (
              <button
                key={pkey}
                type="button"
                onClick={() => setForm((f) => ({ ...f, categories: [...preset.categories] }))}
                className="rounded-full border border-brand-gold/60 bg-white px-4 py-2 text-xs font-semibold text-brand-pine-dark hover:bg-brand-gold hover:text-white transition-colors"
              >
                ✦ {isZh ? preset.labelZh : preset.labelEn}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {activeCategoryList.map((catId) => {
              const meta = estimatorConfig.categoryMeta[catId];
              const selected = form.categories.includes(catId);
              return (
                <button
                  key={catId}
                  type="button"
                  onClick={() => toggleCategory(catId, false)}
                  className={`flex items-center justify-between gap-3 rounded-2xl border px-4 py-3.5 text-left transition-all ${
                    selected
                      ? "border-brand-pine-dark bg-white shadow-sm"
                      : "border-brand-pine-dark/15 bg-white/50 text-brand-pine-dark/65 hover:border-brand-gold"
                  }`}
                >
                  <span className="text-sm font-medium text-brand-pine-dark">
                    {isZh ? meta.labelZh : meta.labelEn}
                  </span>
                  <span
                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                      selected ? "border-brand-pine-dark bg-brand-pine-dark text-white" : "border-brand-pine-dark/25"
                    }`}
                  >
                    {selected && <Check size={12} />}
                  </span>
                </button>
              );
            })}
          </div>

          {form.categories.includes("doors_windows") && (
            <label className="mt-5 flex items-center gap-2.5 rounded-xl border border-brand-gold/35 bg-white/80 px-4 py-3 text-xs sm:text-sm text-brand-pine-dark cursor-pointer">
              <input
                type="checkbox"
                checked={form.includeExteriorWindows}
                onChange={(e) => setForm((f) => ({ ...f, includeExteriorWindows: e.target.checked }))}
                className="h-4 w-4 accent-[#1f4a3a]"
              />
              <span>
                {isZh
                  ? "同时包含全屋铝合金外窗（若仅更换室内房门/卫浴门，可取消勾选立省外窗预算）"
                  : "Include exterior aluminium windows (uncheck if you only need interior doors & smart locks)"}
              </span>
            </label>
          )}

          <div className="mt-8 flex justify-end">
            <button
              type="button"
              onClick={() => setStep("s4")}
              className="inline-flex items-center gap-2 rounded-full bg-brand-pine-dark px-8 py-3.5 text-sm font-semibold text-white hover:bg-brand-pine-dark/90"
            >
              <span>{isZh ? "下一步：选择设计风格" : "Next: Design Style"}</span>
              <ChevronRight size={17} />
            </button>
          </div>
        </StepShell>
      )}

      {/* STEP 4: Design Style (Visual Project Photos) */}
      {step === "s4" && (
        <StepShell
          title={isZh ? "更偏好哪种空间风格？" : "Which style direction fits your project?"}
          subtitle={isZh ? "不同风格对应不同的木作工艺与护墙/线条复杂度，将精准计入定制与家具测算。" : "Style determines joinery complexity, panelling craft and furniture finish allowances."}
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {STYLE_OPTIONS.map((opt) => {
              const active = form.style === opt.key;
              return (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => {
                    setForm((f) => ({ ...f, style: opt.key }));
                    if (soundOn) playChime();
                    setStep("s5");
                  }}
                  className={`group overflow-hidden rounded-2xl border text-left transition-all ${
                    active
                      ? "border-2 border-brand-pine-dark bg-white shadow-md"
                      : "border-brand-pine-dark/15 bg-white/80 hover:border-brand-gold hover:bg-white"
                  }`}
                >
                  <div className="relative h-40 w-full overflow-hidden bg-[#efe7d9]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={opt.img}
                      alt={isZh ? opt.labelZh : opt.labelEn}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    {active && (
                      <span className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full bg-brand-pine-dark text-white">
                        <Check size={14} />
                      </span>
                    )}
                  </div>
                  <div className="p-4">
                    <div className="text-base font-bold text-brand-pine-dark" style={{ fontFamily: "var(--serif)" }}>
                      {isZh ? opt.labelZh : opt.labelEn}
                    </div>
                    <p className="mt-1 text-xs leading-5 text-brand-pine-dark/65">
                      {isZh ? opt.descZh : opt.descEn}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </StepShell>
      )}

      {/* STEP 5: Finish Tier */}
      {step === "s5" && (
        <StepShell
          title={isZh ? "目标材质与完成档次" : "Select your material & finish tier"}
          subtitle={isZh ? "每一档均对应真实佛山供应链用材标准，出结果后您也可以随时一键切换对比。" : "Each tier maps to concrete Foshan material specifications. You can also toggle tiers live on the results screen."}
        >
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            {TIER_OPTIONS.map((tier) => {
              const active = form.finishLevel === tier.key;
              return (
                <button
                  key={tier.key}
                  type="button"
                  onClick={() => {
                    setForm((f) => ({ ...f, finishLevel: tier.key }));
                    setStep("s6");
                  }}
                  className={`flex flex-col justify-between rounded-2xl border p-5 text-left transition-all ${
                    active
                      ? "border-2 border-brand-pine-dark bg-white shadow-md"
                      : "border-brand-pine-dark/15 bg-white/80 hover:border-brand-gold hover:bg-white"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-lg font-bold text-brand-pine-dark" style={{ fontFamily: "var(--serif)" }}>
                        {isZh ? tier.labelZh : tier.labelEn}
                      </span>
                      {tier.badgeEn && (
                        <span className="rounded-full bg-brand-gold/20 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-brand-pine-dark">
                          {isZh ? tier.badgeZh : tier.badgeEn}
                        </span>
                      )}
                    </div>
                    <p className="mt-2 text-xs leading-5 text-brand-pine-dark/70">
                      {isZh ? tier.summaryZh : tier.summaryEn}
                    </p>
                    <ul className="mt-4 space-y-1.5 border-t border-brand-pine-dark/10 pt-3 text-xs text-brand-pine-dark/80">
                      {(isZh ? tier.bulletsZh : tier.bulletsEn).map((b) => (
                        <li key={b} className="flex items-start gap-2">
                          <span className="text-brand-gold">✦</span>
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="mt-5 flex items-center justify-between text-xs font-semibold text-brand-pine-dark">
                    <span>{isZh ? "选择此档次" : "Select tier"}</span>
                    <ChevronRight size={15} className="text-brand-gold" />
                  </div>
                </button>
              );
            })}
          </div>
        </StepShell>
      )}

      {/* STEP 6: Service Support & Delivery Timeline */}
      {step === "s6" && (
        <StepShell
          title={isZh ? "希望我们提供哪一层的服务支持？" : "How would you like Decoropic to support?"}
          subtitle={isZh ? "所有服务模式均包含佛山仓集拼与出货前驻厂 QC 验货。" : "Every option includes Foshan warehouse consolidation and pre-shipment photo/video QC."}
        >
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {(Object.keys(estimatorConfig.serviceScopeMeta) as ServiceScope[]).map((sk) => {
              const m = estimatorConfig.serviceScopeMeta[sk];
              const active = form.serviceScope === sk;
              return (
                <button
                  key={sk}
                  type="button"
                  onClick={() => setForm((f) => ({ ...f, serviceScope: sk }))}
                  className={active ? selectedCardClass : choiceCardClass}
                >
                  <div>
                    <div className="text-sm font-bold text-brand-pine-dark">{isZh ? m.labelZh : m.labelEn}</div>
                    <div className="mt-1 text-xs text-brand-pine-dark/60">
                      {isZh ? `参考周期：${m.leadTimeWeeks}` : `Est. lead time: ${m.leadTimeWeeks}`}
                    </div>
                  </div>
                  {active ? <Check size={17} className="shrink-0 text-brand-pine-dark" /> : <ChevronRight size={17} className="shrink-0 text-brand-pine-dark/35" />}
                </button>
              );
            })}
          </div>

          <div className="mt-8">
            <div className="text-xs font-bold uppercase tracking-[0.16em] text-brand-pine-dark/70 mb-3">
              {isZh ? "期望货物到达工地时间" : "Target delivery window"}
            </div>
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {[
                { v: "Within 3 months", en: "Within 3 months", zh: "3 个月内（加急）" },
                { v: "3–6 months", en: "3 – 6 months", zh: "3 – 6 个月（标准）" },
                { v: "6–12 months", en: "6 – 12 months", zh: "6 – 12 个月（从容）" },
                { v: "Flexible", en: "Flexible", zh: "时间灵活" }
              ].map((tl) => (
                <button
                  key={tl.v}
                  type="button"
                  onClick={() => setForm((f) => ({ ...f, timeline: tl.v }))}
                  className={`rounded-xl border px-3 py-2.5 text-xs font-semibold transition-colors ${
                    form.timeline === tl.v
                      ? "border-brand-pine-dark bg-brand-pine-dark text-white"
                      : "border-brand-pine-dark/15 bg-white/75 text-brand-pine-dark hover:border-brand-gold"
                  }`}
                >
                  {isZh ? tl.zh : tl.en}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 flex justify-end">
            <button
              type="button"
              onClick={() => setStep("s7")}
              className="inline-flex items-center gap-2 rounded-full bg-brand-pine-dark px-8 py-3.5 text-sm font-semibold text-white hover:bg-brand-pine-dark/90"
            >
              <span>{isZh ? "最后一步：心理预算对标" : "Final Step: Target Budget"}</span>
              <ChevronRight size={17} />
            </button>
          </div>
        </StepShell>
      )}

      {/* STEP 7: Target Investment Range */}
      {step === "s7" && (
        <StepShell
          title={isZh ? "这个项目，您心里的材料投入区间大概是多少？" : "What material budget range feels right for this project?"}
          subtitle={isZh ? "用于自动生成「预算匹配诊断」与保视觉降本/升级建议（也可直接跳过看测算基准）。" : "Used to generate personalised value-engineering or upgrade guidance — or skip straight to our benchmark."}
        >
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {(Object.keys(estimatorConfig.investmentBands) as InvestmentKey[]).map((ik) => {
              const band = estimatorConfig.investmentBands[ik];
              return (
                <button
                  key={ik}
                  type="button"
                  onClick={() => {
                    const nextForm = { ...form, investmentRange: ik };
                    setForm(nextForm);
                    if (soundOn) playChime();
                    void requestEstimate(nextForm, false);
                  }}
                  className={choiceCardClass}
                >
                  <span className="text-sm font-semibold text-brand-pine-dark" style={{ fontFamily: "var(--serif)", fontSize: "1.02rem" }}>
                    {isZh ? band.labelZh : band.labelEn}
                  </span>
                  <ChevronRight size={17} className="text-brand-pine-dark/40 group-hover:text-brand-gold" />
                </button>
              );
            })}
          </div>
          {submitError && <p className="mt-4 text-sm text-rose-700">{submitError}</p>}
        </StepShell>
      )}

      {/* LOADING */}
      {step === "loading" && (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <Loader2 size={32} className="text-brand-gold animate-spin mb-6" />
          <p className="text-brand-pine-dark/80" style={{ fontFamily: "var(--serif)", fontSize: "1.3rem", fontStyle: "italic" }}>
            {isZh ? "正在按真实项目工程量模型测算中..." : "Calculating your parametric BOQ & container plan..."}
          </p>
          <div className="mt-5 space-y-1.5 text-xs text-brand-pine-dark/55">
            <p>✦ {isZh ? "核算各品类工程量与风格工艺系数" : "Computing category quantities & style craft allowances"}</p>
            <p>✦ {isZh ? "测算装柜体积 CBM、载重吨位与海运航期" : "Estimating CBM volume, payload weight & 40HQ container mix"}</p>
            <p>✦ {isZh ? "生成预算匹配度诊断与同档次主材清单" : "Generating budget-fit advice & reference material board"}</p>
          </div>
        </div>
      )}

      {/* REVEAL: INTERACTIVE REPORT & WHAT-IF SANDBOX */}
      {step === "reveal" && result && (
        <div className="space-y-8">
          {/* Layer 1 Core Estimate Card */}
          <div className="rounded-3xl bg-brand-pine-dark p-6 sm:p-8 text-white">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-brand-gold text-xs font-bold uppercase tracking-[0.22em]">
                {isZh ? "Layer 1 · 佛山 FOB 出口主材/FF&E 核心测算（±12% 校准区间）" : "Layer 1 · Calibrated FOB Foshan Goods Package (±12% Band)"}
              </p>
              {isRecalculating && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs text-brand-gold">
                  <RefreshCw size={12} className="animate-spin" />
                  {isZh ? "实时重算中..." : "Updating..."}
                </span>
              )}
            </div>

            <div
              className="mt-4 text-white"
              style={{ fontFamily: "var(--serif)", fontSize: "clamp(2rem, 5vw, 3.6rem)", fontWeight: 800, lineHeight: 1.05 }}
            >
              {formatPrice(result.fobMin, result.currency)} — {formatPrice(result.fobMax, result.currency)}
              <span className="ml-2 text-base font-medium text-white/70">USD</span>
            </div>

            {result.logistics.showGhanaGhs && (
              <p className="mt-2 text-sm text-brand-gold/95">
                ≈ GHS {Math.round(result.fobMin * result.ghsRate).toLocaleString("en-US")} — GHS{" "}
                {Math.round(result.fobMax * result.ghsRate).toLocaleString("en-US")}{" "}
                <span className="text-xs text-white/55">
                  ({isZh ? `按 1 USD = ${result.ghsRate.toFixed(1)} GHS 参考换算` : `indicative @ ${result.ghsRate.toFixed(1)} GHS/USD`})
                </span>
              </p>
            )}

            <div className="mt-6 grid grid-cols-2 gap-3 border-t border-white/15 pt-5 sm:grid-cols-4">
              <div>
                <div className="text-[11px] uppercase tracking-wider text-white/55">
                  {isZh ? result.unitMetricLabelZh : result.unitMetricLabelEn}
                </div>
                <div className="mt-1 text-base font-bold text-white">
                  {formatPrice(result.unitMetricMin, result.currency)} – {formatPrice(result.unitMetricMax, result.currency)}
                </div>
              </div>
              <div>
                <div className="text-[11px] uppercase tracking-wider text-white/55">
                  {isZh ? "推荐装柜方案" : "Container Plan"}
                </div>
                <div className="mt-1 text-base font-bold text-brand-gold">
                  {result.logistics.containerRecommendation}
                </div>
              </div>
              <div>
                <div className="text-[11px] uppercase tracking-wider text-white/55">
                  {isZh ? "估算体积 / 载重" : "Est. CBM / Weight"}
                </div>
                <div className="mt-1 text-base font-bold text-white">
                  {result.logistics.estimatedCbm} m³ · {result.logistics.estimatedTons} t
                </div>
              </div>
              <div>
                <div className="text-[11px] uppercase tracking-wider text-white/55">
                  {isZh ? "建议筹备周期" : "Est. Lead Time"}
                </div>
                <div className="mt-1 text-base font-bold text-white">
                  {result.serviceSupport.leadTimeWeeks}
                </div>
              </div>
            </div>
          </div>

          {/* LIVE WHAT-IF SANDBOX BAR */}
          <div className="rounded-2xl border border-brand-gold/40 bg-white p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-sm font-bold text-brand-pine-dark">
                <SlidersHorizontal size={16} className="text-brand-gold" />
                <span>{isZh ? "实时预算沙盘（切换档次或增减品类，秒看价格与柜数变化）" : "Live What-If Sandbox (switch tiers or toggle categories in real time)"}</span>
              </div>
              <button
                type="button"
                onClick={() => setShowSandboxControls((v) => !v)}
                className="text-xs font-semibold text-brand-gold hover:underline"
              >
                {showSandboxControls ? (isZh ? "收起调参" : "Hide controls") : (isZh ? "展开调参" : "Adjust scope")}
              </button>
            </div>

            {showSandboxControls && (
              <div className="mt-4 space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-semibold text-brand-pine-dark/65 mr-1">
                    {isZh ? "配置档次：" : "Finish tier:"}
                  </span>
                  {(["standard", "premium", "luxury"] as FinishLevel[]).map((lv) => (
                    <button
                      key={lv}
                      type="button"
                      onClick={() => applySandboxTier(lv)}
                      className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                        form.finishLevel === lv
                          ? "bg-brand-pine-dark text-white"
                          : "bg-[#f7f3ec] text-brand-pine-dark hover:bg-brand-gold/20"
                      }`}
                    >
                      {lv === "standard"
                        ? isZh ? "实用 Standard" : "Standard"
                        : lv === "premium"
                          ? isZh ? "轻奢 Premium" : "Premium"
                          : isZh ? "高定 Luxury" : "Luxury"}
                    </button>
                  ))}
                </div>

                <div>
                  <div className="text-xs font-semibold text-brand-pine-dark/65 mb-2">
                    {isZh ? "点击开关包含的品类：" : "Toggle included categories:"}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {activeCategoryList.map((catId) => {
                      const active = form.categories.includes(catId);
                      const meta = estimatorConfig.categoryMeta[catId];
                      return (
                        <button
                          key={catId}
                          type="button"
                          onClick={() => toggleCategory(catId, true)}
                          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                            active
                              ? "border-brand-pine-dark bg-brand-pine-dark/10 text-brand-pine-dark"
                              : "border-brand-pine-dark/15 bg-white text-brand-pine-dark/45 line-through"
                          }`}
                        >
                          {active && <Check size={11} />}
                          <span>{isZh ? meta.labelZh : meta.labelEn}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* BUDGET-FIT ADVISOR */}
          <div
            className={`rounded-2xl border p-5 ${
              result.budgetFit.status === "tight"
                ? "border-brand-gold bg-[#fbf5e8]"
                : "border-brand-pine-dark/15 bg-white"
            }`}
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-brand-gold">
                  <Sparkles size={13} />
                  <span>{isZh ? "售前预算匹配诊断" : "Budget-Fit Advisor"}</span>
                </div>
                <h4 className="mt-1.5 text-base font-bold text-brand-pine-dark">
                  {isZh ? result.budgetFit.headlineZh : result.budgetFit.headlineEn}
                </h4>
              </div>
              {result.budgetFit.status === "tight" && (
                <button
                  type="button"
                  onClick={applyValueEngineering}
                  className="rounded-full bg-brand-pine-dark px-4 py-2 text-xs font-semibold text-white hover:bg-brand-pine-dark/90"
                >
                  {isZh ? "一键试算降本一期方案" : "Preview Value-Engineered Phase 1"}
                </button>
              )}
            </div>
            <p className="mt-2 text-sm leading-6 text-brand-pine-dark/75">
              {isZh ? result.budgetFit.adviceZh : result.budgetFit.adviceEn}
            </p>
            <ul className="mt-3 space-y-1.5 text-xs leading-5 text-brand-pine-dark/80">
              {(isZh ? result.budgetFit.tipsZh : result.budgetFit.tipsEn).map((tip) => (
                <li key={tip} className="flex items-start gap-2">
                  <span className="text-brand-gold font-bold">→</span>
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* DYNAMIC CATEGORY BREAKDOWN */}
          <div className="rounded-2xl border border-brand-pine-dark/15 bg-white p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <h4 className="text-lg font-bold text-brand-pine-dark" style={{ fontFamily: "var(--serif)" }}>
                {isZh ? "分品类预算占比与对应主材标准" : "Category Budget Share & Material Standard"}
              </h4>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f7f3ec] px-3 py-1 text-xs font-medium text-brand-pine-dark/75">
                <Lock size={12} className="text-brand-gold" />
                {isZh ? "具体分项美元单价由顾问审核后发送" : "Exact line-item USD figures released on advisor review"}
              </span>
            </div>

            <div className="space-y-4">
              {result.allocations.map((alloc) => (
                <div key={alloc.key} className="border-b border-brand-pine-dark/8 pb-3.5 last:border-b-0 last:pb-0">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div className="text-sm font-semibold text-brand-pine-dark">
                      {isZh ? alloc.labelZh : alloc.label}
                    </div>
                    <div className="text-sm font-bold text-brand-pine-dark tabular-nums">
                      ~{alloc.percentage}%
                    </div>
                  </div>
                  <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[#efe7d9]">
                    <div
                      className="h-full rounded-full bg-brand-pine-dark transition-all duration-300"
                      style={{ width: `${Math.max(4, Math.min(100, alloc.percentage))}%` }}
                    />
                  </div>
                  <p className="mt-1.5 text-xs text-brand-pine-dark/60">
                    {isZh ? alloc.specSummaryZh : alloc.specSummaryEn}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* LAYER 2 & LAYER 3 SIDE-BY-SIDE */}
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <div className="rounded-2xl border border-brand-pine-dark/15 bg-white p-5">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-brand-gold">
                <Ship size={15} />
                <span>{isZh ? "Layer 2 · 国际海运与目的港清关参考" : "Layer 2 · Sea Freight & Customs Reference"}</span>
              </div>
              <div className="mt-3 space-y-2 text-sm text-brand-pine-dark/80">
                <div className="flex justify-between">
                  <span className="text-brand-pine-dark/60">{isZh ? "目的区域" : "Destination"}</span>
                  <span className="font-semibold text-right">{isZh ? result.logistics.regionLabelZh : result.logistics.regionLabelEn}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-brand-pine-dark/60">{isZh ? "参考海运费" : "Est. Ocean Freight"}</span>
                  <span className="font-semibold">
                    {formatPrice(result.logistics.oceanFreightMinUsd, "USD")} – {formatPrice(result.logistics.oceanFreightMaxUsd, "USD")}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-brand-pine-dark/60">{isZh ? "参考海运一切险" : "Marine Insurance (~0.33%)"}</span>
                  <span className="font-semibold">~{formatPrice(result.logistics.marineInsuranceUsd, "USD")}</span>
                </div>
                <p className="pt-2 border-t border-brand-pine-dark/10 text-xs leading-5 text-brand-pine-dark/65">
                  {isZh ? result.logistics.dutyGuidanceZh : result.logistics.dutyGuidanceEn}
                </p>
                <div className="pt-2 flex flex-wrap gap-4 text-xs font-semibold text-brand-pine-dark">
                  <Link href="/tools/container-calculator" className="hover:text-brand-gold underline underline-offset-2">
                    {isZh ? "精细拼柜计算器 →" : "Detailed Container Calculator →"}
                  </Link>
                  {result.logistics.showGhanaGhs && (
                    <Link href="/tools/tema-duty-calculator" className="hover:text-brand-gold underline underline-offset-2">
                      {isZh ? "加纳 Tema 关税测算 →" : "Ghana Tema Duty Calculator →"}
                    </Link>
                  )}
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-brand-pine-dark/15 bg-white p-5">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-brand-gold">
                <Package size={15} />
                <span>{isZh ? "Layer 3 · 设计深化与落地执行支持" : "Layer 3 · Design, QC & Delivery Scope"}</span>
              </div>
              <div className="mt-3 space-y-2 text-sm text-brand-pine-dark/80">
                <div className="font-semibold text-brand-pine-dark">
                  {isZh ? result.serviceSupport.scopeLabelZh : result.serviceSupport.scopeLabelEn}
                </div>
                <p className="text-xs leading-5 text-brand-pine-dark/70">
                  {isZh ? result.serviceSupport.supportNoteZh : result.serviceSupport.supportNoteEn}
                </p>
                <p className="pt-2 border-t border-brand-pine-dark/10 text-xs leading-5 text-brand-pine-dark/55 italic">
                  {isZh
                    ? "说明：不含当地土建施工、水电人工及目的国进口税费；深度设计及一站式出口协调费根据项目体量在确认方案后合理核定。"
                    : "Note: Excludes local civil works, MEP labour and destination import duties. Tailored design and export coordination fees are scoped transparently once drawings are reviewed."}
                </p>
              </div>
            </div>
          </div>

          {/* MATCHED REFERENCE CASES */}
          {result.matchedCases.length > 0 && (
            <div>
              <h4 className="text-sm font-bold uppercase tracking-[0.18em] text-brand-gold mb-3">
                {isZh ? "与您项目最接近的 Decoropic 参考案例" : "Closest Decoropic Reference Projects"}
              </h4>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {result.matchedCases.map((refCase) => (
                  <Link
                    key={refCase.slug}
                    href={`/projects/${refCase.slug}`}
                    className="group flex gap-4 rounded-2xl border border-brand-pine-dark/12 bg-white p-3.5 hover:border-brand-gold transition-all"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={refCase.img}
                      alt={refCase.title}
                      className="h-20 w-24 shrink-0 rounded-xl object-cover"
                    />
                    <div className="min-w-0">
                      <div className="text-sm font-bold text-brand-pine-dark group-hover:text-brand-gold truncate">
                        {refCase.title}
                      </div>
                      <div className="text-[11px] font-medium text-brand-gold mt-0.5">{refCase.meta}</div>
                      <p className="mt-1 text-xs leading-4 text-brand-pine-dark/65 line-clamp-2">
                        {isZh ? refCase.reasonZh : refCase.reasonEn}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* 3-PATH CONVERSION CTA PANEL */}
          <div className="rounded-3xl border border-brand-gold/40 bg-[#efe7d9] p-6 sm:p-8">
            <h4 className="text-brand-pine-dark" style={{ fontFamily: "var(--serif)", fontSize: "clamp(1.35rem, 2.5vw, 1.85rem)", fontWeight: 700 }}>
              {isZh ? "把这份 85% 预估升级为 ±5% 正式分项报价" : "Ready to turn this ±12% planning range into a line-by-line quotation?"}
            </h4>
            <p className="mt-2 text-sm text-brand-pine-dark/70 max-w-2xl">
              {isZh
                ? "您可以直接带这份测算摘要在 WhatsApp 与顾问沟通/发户型图，或填写联系资料申请获取由顾问审核发送的详细分项报价清单（BOQ）与主材方案包。"
                : "Message our project advisor on WhatsApp with your scope pre-filled, or submit your details to request an advisor-reviewed itemised BOQ & material specification sheet."}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={WHATSAPP_LINK(buildWhatsappSummary(form, result, locale))}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent("estimator_cta_whatsapp_clicked", {
                    source_site: "decoropic",
                    track: form.track,
                    fob_mid: result.fobMid
                  })
                }
                className="inline-flex items-center gap-2.5 rounded-full bg-brand-pine-dark px-7 py-3.5 text-sm font-semibold text-white hover:bg-brand-pine-dark/90 transition-colors"
              >
                <MessageCircle size={17} />
                <span>{isZh ? "带测算参数直接 WhatsApp 沟通 / 发图纸" : "Discuss & Send Floor Plans on WhatsApp"}</span>
              </a>

              <button
                type="button"
                onClick={() => setStep("contact")}
                className="inline-flex items-center gap-2.5 rounded-full bg-brand-gold px-7 py-3.5 text-sm font-semibold text-brand-pine-dark hover:bg-brand-gold/90 transition-colors"
              >
                <FileText size={17} />
                <span>{isZh ? "申请获取详细分项报价清单（BOQ）" : "Request Advisor-Reviewed Itemised BOQ"}</span>
              </button>

              {result.serviceSupport.includesOnSiteOption && (
                <Link
                  href="/contact"
                  onClick={() => trackEvent("estimator_cta_measurement_clicked", { source_site: "decoropic" })}
                  className="inline-flex items-center gap-2 rounded-full border border-brand-pine-dark/25 bg-white px-6 py-3.5 text-sm font-semibold text-brand-pine-dark hover:border-brand-gold transition-colors"
                >
                  <FileText size={16} />
                  <span>{isZh ? "预约加纳现场复尺" : "Book Ghana Site Measurement"}</span>
                </Link>
              )}
            </div>

            {/* Dual-Engine Cross-Link: Estimator → DIY China Sourcing Concierge */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-brand-pine-dark/12 pt-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-gold">
                  {isZh ? "计划亲自飞来中国佛山采购？" : "Planning to fly to Foshan to source yourself?"}
                </p>
                <p className="mt-1 text-xs sm:text-sm text-brand-pine-dark/75">
                  {isZh
                    ? "查看我们的 M1–M6 模块化 DIY 来华保姆式协助：深化审图、1,000+ 源头选厂、7座专车陪同、100%驻厂验货与满柜出口。"
                    : "Explore our modular M1–M6 DIY China Sourcing Concierge: CAD checks, vetted factory matching, 7-seater MPV tours, 100% QC & consolidation."}
                </p>
              </div>
              <Link
                href="/source-from-china/diy-sourcing-assistance?utm_source=internal&utm_medium=estimator_reveal&utm_campaign=dual_engine"
                onClick={() => trackEvent("estimator_crosslink_diy_clicked", { source_site: "decoropic", track: form.track })}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-brand-pine-dark/30 bg-white px-5 py-2.5 text-xs font-bold text-brand-pine-dark hover:border-brand-gold hover:text-brand-gold transition-colors"
              >
                <span>{isZh ? "了解 DIY 来华采购协助" : "Explore DIY Foshan Concierge"}</span>
                <ChevronRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* CONTACT / ADVISOR BOQ REQUEST STEP */}
      {(step === "contact" || step === "submitting") && (
        <div className="-m-6 sm:-m-10 lg:-m-14 rounded-3xl bg-brand-pine-dark p-6 sm:p-10 lg:p-14 text-white">
          <p className="text-brand-gold mb-4 text-xs font-bold uppercase tracking-[0.26em]">
            {isZh ? "━━ 申请顾问审核版分项预算清单" : "━━ Request Your Advisor-Reviewed BOQ"}
          </p>
          <h3 className="text-white mb-3" style={{ fontFamily: "var(--serif)", fontSize: "clamp(1.75rem, 3.8vw, 2.75rem)", fontWeight: 700, lineHeight: 1.1 }}>
            {isZh ? "提交项目联系信息，由资深顾问核对后发送完整分项清单" : "Share your contact details for our advisor to review & send your itemised BOQ"}
          </h3>
          <p className="text-white/75 text-sm leading-6 mb-8 max-w-2xl">
            {isZh
              ? "为确保报价口径准确并保护客户项目方案，每一份详细分项报价清单（BOQ）与主材参考包均由我们的资深项目顾问核对您的配置后，通过邮件或 WhatsApp 单独发送（工作时间通常 4 小时内响应）。"
              : "Every detailed itemised BOQ and material spec package is reviewed by a senior project advisor to confirm scope accuracy, then sent directly to your email or WhatsApp (typically within 4 business hours)."}
          </p>

          <div className="space-y-4 max-w-2xl">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <input
                type="text"
                placeholder={isZh ? "您的姓名 *" : "Your name *"}
                value={form.name}
                onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                className="w-full rounded-2xl border border-white/20 bg-white/10 px-5 py-3 text-sm text-white placeholder-white/50 focus:border-brand-gold focus:outline-none"
              />
              <input
                type="text"
                placeholder={isZh ? "公司 / 项目名称（建议填写，加快审核）" : "Company / Project name (helps us tailor your BOQ)"}
                value={form.company}
                onChange={(e) => setForm((f) => ({ ...f, company: e.target.value }))}
                className="w-full rounded-2xl border border-white/20 bg-white/10 px-5 py-3 text-sm text-white placeholder-white/50 focus:border-brand-gold focus:outline-none"
              />
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <input
                type="email"
                placeholder={isZh ? "电子邮箱 *" : "Email address *"}
                value={form.email}
                onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                className="w-full rounded-2xl border border-white/20 bg-white/10 px-5 py-3 text-sm text-white placeholder-white/50 focus:border-brand-gold focus:outline-none"
              />
              <input
                type="text"
                placeholder={isZh ? "WhatsApp 号码（含国家区号）*" : "WhatsApp number (with country code) *"}
                value={form.whatsapp}
                onChange={(e) => setForm((f) => ({ ...f, whatsapp: e.target.value }))}
                className="w-full rounded-2xl border border-white/20 bg-white/10 px-5 py-3 text-sm text-white placeholder-white/50 focus:border-brand-gold focus:outline-none"
              />
            </div>
            <textarea
              placeholder={
                isZh
                  ? "补充说明（如项目所在城市、是否有图纸、预计动工或采购时间等，选填）"
                  : "Optional notes (e.g. project city, whether you have floor plans, target procurement date)"
              }
              value={form.notes}
              onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))}
              rows={3}
              className="w-full rounded-2xl border border-white/20 bg-white/10 px-5 py-3 text-sm text-white placeholder-white/50 focus:border-brand-gold focus:outline-none"
            />
            {submitError && <p className="text-rose-300 text-sm">{submitError}</p>}

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={handleContactSubmit}
                disabled={step === "submitting"}
                className="inline-flex items-center gap-2.5 rounded-full bg-brand-gold px-9 py-4 text-sm font-bold text-brand-pine-dark hover:bg-brand-gold/90 transition-colors disabled:opacity-50"
              >
                {step === "submitting" ? <Loader2 size={17} className="animate-spin" /> : <Send size={16} />}
                <span>{isZh ? "提交申请，由顾问发送分项清单" : "Submit Request for Itemised BOQ"}</span>
              </button>
              <button
                type="button"
                onClick={() => setStep(result ? "reveal" : "s1")}
                className="rounded-full border border-white/25 px-6 py-3.5 text-xs font-semibold text-white/80 hover:text-white"
              >
                {isZh ? "返回测算报告" : "Back to estimate"}
              </button>
            </div>
            <p className="text-xs text-white/50 pt-2">
              {isZh
                ? `如需加急沟通，也可直接联系官方 WhatsApp：${WHATSAPP_DISPLAY}`
                : `Need a faster response? Message our team directly on WhatsApp at ${WHATSAPP_DISPLAY}.`}
            </p>
          </div>
        </div>
      )}

      {/* THANK YOU (Advisor Review Confirmation — No Unvetted Direct BOQ Download) */}
      {step === "thank_you" && (
        <div className="space-y-6">
          <InquirySuccess
            locale={locale}
            customerName={form.name || undefined}
            showResetCta={true}
            onReset={() => {
              setForm(createInitialState(initialProjectType));
              setResult(null);
              setSubmitError("");
              setExitedAtStep(null);
              setSubmittedRefId("");
              setStep("intro");
            }}
          />
          <div className="mx-auto max-w-xl rounded-2xl border border-brand-gold/35 bg-white p-5 text-center">
            <p className="text-sm font-semibold text-brand-pine-dark">
              {isZh
                ? `您的分项报价清单申请已通知项目顾问${submittedRefId ? `（编号 ${submittedRefId.slice(0, 8).toUpperCase()}）` : ""}`
                : `Your itemised BOQ request has been sent to our advisor${submittedRefId ? ` (Ref ${submittedRefId.slice(0, 8).toUpperCase()})` : ""}`}
            </p>
            <p className="mt-1.5 text-xs leading-5 text-brand-pine-dark/70">
              {isZh
                ? "我们将在审核项目配置后，通过您留下的邮箱或 WhatsApp 发送定制版分项清单与主材参考。"
                : "Once our advisor reviews your scope, we will send your tailored itemised BOQ and material spec package to your email or WhatsApp."}
            </p>
            {result && (
              <div className="mt-4 flex justify-center">
                <a
                  href={WHATSAPP_LINK(buildWhatsappSummary(form, result, locale))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-brand-pine-dark px-6 py-2.5 text-xs font-semibold text-white hover:bg-brand-pine-dark/90"
                >
                  <MessageCircle size={15} />
                  <span>{isZh ? "有户型图？立即在 WhatsApp 发给顾问加速审核" : "Have floor plans? Send via WhatsApp to fast-track"}</span>
                </a>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function StepShell({
  title,
  subtitle,
  children
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="py-2">
      <h3
        className="text-brand-pine-dark mb-2"
        style={{
          fontFamily: "var(--serif)",
          fontSize: "clamp(1.5rem, 2.8vw, 2.15rem)",
          fontWeight: 700,
          lineHeight: 1.15,
          letterSpacing: "-0.02em"
        }}
      >
        {title}
      </h3>
      {subtitle && <p className="text-brand-pine-dark/65 mb-7 text-sm leading-6">{subtitle}</p>}
      <div className="mt-6">{children}</div>
    </div>
  );
}

function StepperCard({
  label,
  value,
  min,
  max,
  onChange
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  onChange: (next: number) => void;
}) {
  return (
    <div className="rounded-2xl border border-brand-pine-dark/15 bg-white/80 p-4 flex flex-col justify-between">
      <div className="text-xs font-bold uppercase tracking-[0.12em] text-brand-pine-dark/65">{label}</div>
      <div className="mt-3 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => onChange(Math.max(min, value - 1))}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-brand-pine-dark/20 bg-white text-lg font-bold text-brand-pine-dark hover:border-brand-gold"
        >
          −
        </button>
        <span className="text-xl font-bold text-brand-pine-dark tabular-nums" style={{ fontFamily: "var(--serif)" }}>
          {value}
        </span>
        <button
          type="button"
          onClick={() => onChange(Math.min(max, value + 1))}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-brand-pine-dark/20 bg-white text-lg font-bold text-brand-pine-dark hover:border-brand-gold"
        >
          +
        </button>
      </div>
    </div>
  );
}
