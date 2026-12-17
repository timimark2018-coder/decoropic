import type { LocalizedText } from "./types";

// /estimator 页的服务端文案（可被搜索引擎完整索引，与前端 7 步参数化测算器严格一致）。
export const estimatorContent = {
  hero: {
    title: {
      en: "Project budget estimator",
      zh: "项目预算测算器"
    },
    subtitle: {
      en: "Seven calibrated steps, about a minute — get an indicative FOB Foshan material budget, category breakdown, 40HQ container count and live What-If tier comparison for villas, apartments, hotels and commercial spaces.",
      zh: "七个校准步骤、约一分钟 —— 即刻获得别墅、公寓、酒店及商业空间的佛山 FOB 出口主材预算区间、分品类清单、集装箱柜数估算与实时调参沙盘。"
    } as LocalizedText
  },
  questionsHeading: {
    en: "How the calibrated estimator works",
    zh: "校准版测算器会评估哪些维度"
  } as LocalizedText,
  questionsIntro: {
    en: "No contact details are needed to view your full three-layer estimate or test tiers in the live sandbox. Each input drives real material quantities and container volume rather than a flat per-square-metre guess.",
    zh: "查看三层透明预算、分品类明细或在沙盘中切换档次均无需留联系方式。每一项输入都直接驱动真实工程量与集装箱体积测算，而非粗放的面积一口价。"
  } as LocalizedText,
  questions: [
    {
      en: "Project track & destination market (Villa, Apartment, Hotel or Commercial · Ghana & Worldwide)",
      zh: "项目赛道与目的市场（独栋别墅、公寓、酒店客房或商业公区 · 加纳及全球出口）"
    },
    {
      en: "Exact scale (interior m², bedrooms, bathrooms & kitchen — or hotel keys & public areas)",
      zh: "精确项目规模（室内面积、卧室/卫浴数与厨房规格，或酒店客房数与大堂/餐厅公区面积）"
    },
    {
      en: "Procurement scope from Foshan (select a turnkey preset or toggle individual categories & exterior windows)",
      zh: "佛山直采品类范围（一键选择整包预设，或自由勾选主材、卫浴、门窗、厨衣柜与家具软装）"
    },
    {
      en: "Design style direction (Modern Luxury, Contemporary Minimalist, Tropical Resort or Classic/Transitional)",
      zh: "空间设计风格（现代轻奢、现代简约、热带度假或经典欧式/小美式工艺系数）"
    },
    {
      en: "Material & finish tier (Standard, Premium or Luxury — mapped to real Foshan supply specs)",
      zh: "材质与完成档次（实用 Standard / 质感轻奢 Premium / 高定奢华 Luxury，对应真实用材标准）"
    },
    {
      en: "Service depth & target delivery timeline (Factory QC & Export through Design & Turnkey support)",
      zh: "服务深度与交付时间窗口（涵盖佛山驻厂验货集拼、深化设计至落地安装指导）"
    },
    {
      en: "Target investment benchmark (powers our Budget-Fit Advisor & value-engineering guidance)",
      zh: "心理预期投入区间（自动生成预算匹配度诊断及保视觉降本/升级建议）"
    }
  ] as LocalizedText[],
  scope: {
    heading: {
      en: "Three transparent layers — what the range covers",
      zh: "三层透明报价结构：预算包含与不含什么"
    } as LocalizedText,
    body: {
      en: "Layer 1 covers your selected FOB Foshan material & FF&E package (tiles, sanitaryware, doors & windows, kitchens, custom joinery, lighting, furniture and export local loading). Layer 2 gives an indicative 20GP/40HQ container count, ocean freight range and destination customs guidance. Layer 3 outlines design coordination and delivery lead time. Structural civil works, local M&E labour and destination import duties are excluded and handled separately.",
      zh: "第一层（Layer 1）为您勾选的佛山 FOB 出口主材/FF&E 核心货值区间（瓷砖、卫浴、门窗、橱柜衣柜、灯具、家具软装及佛山装柜报关港杂）；第二层（Layer 2）提供预计 20GP/40HQ 柜数、海运参考区间与目的国清关提示；第三层（Layer 3）明确设计深化与交付周期。不含当地土建施工、机电安装人工及目的港进口关税。"
    } as LocalizedText
  },
  disclaimer: {
    en: "Calibrated against real Decoropic export BOQs for early planning (~±12% accuracy when scope is locked). Final line-by-line quotation is confirmed against measured drawings or site survey.",
    zh: "本模型基于 Decoropic 真实出口项目 BOQ 校准（范围锁定后误差约 ±12%），仅供前期精准预算规划；最终逐项正式报价以复尺图纸或现场实测为准。"
  } as LocalizedText
};
