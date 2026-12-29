const rawEnvWhatsapp = process.env.NEXT_PUBLIC_CONTACT_WHATSAPP;
const rawEnvPhoneDisplay = process.env.NEXT_PUBLIC_CONTACT_PHONE_DISPLAY;

export const siteConfig = {
  name: "Decoropic",
  description:
    "26 years in building materials and international trade — one-stop interior design, Foshan factory sourcing, QC and worldwide export for global projects.",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://www.decoropic.com",
  productCenterUrl: process.env.NEXT_PUBLIC_PRODUCT_CENTER_URL || "https://www.decolovely.com",
  whatsappNumber:
    rawEnvWhatsapp && !rawEnvWhatsapp.includes("233592470446")
      ? rawEnvWhatsapp
      : "8613392247649",
  contactPhoneDisplay:
    rawEnvPhoneDisplay &&
    !rawEnvPhoneDisplay.includes("233") &&
    rawEnvPhoneDisplay !== "Available on request"
      ? rawEnvPhoneDisplay
      : "+86 133 9224 7649",
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "service@decoropic.com",
  contactLocation: process.env.NEXT_PUBLIC_CONTACT_LOCATION || "Foshan, China & Accra, Ghana",
  facebookUrl: process.env.NEXT_PUBLIC_FACEBOOK_URL || "https://www.facebook.com/decoropicdesign",
  facebookHandle: "@decoropicdesign"
};

/** Facebook page link with UTM so Meta/GA attribute the traffic to the website. */
export function facebookLink(campaign: string): string {
  return `${siteConfig.facebookUrl}?utm_source=decoropic.com&utm_medium=website&utm_campaign=${campaign}`;
}

export const faqs = [
  {
    question: "Can you support both product sourcing and project coordination?",
    answer: "Yes. We support category sourcing, specification alignment, shipment planning and Ghana-side execution guidance."
  },
  {
    question: "Is the villa budget estimator an exact quotation tool?",
    answer: "No. It is designed as a preliminary estimate only and should be refined after measurement, scope confirmation and design development."
  },
  {
    question: "Do you provide local support in Ghana?",
    answer: "Yes. Ghana local service is a key part of the offer, including site measurement, communication support and implementation guidance."
  },
  {
    question: "Can I browse products separately before starting a project discussion?",
    answer: "Yes. Our product center is available for independent browsing — explore categories, styles and project-type collections before reaching out."
  }
];
