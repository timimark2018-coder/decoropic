import { z } from "zod";

const materialCategoryEnum = z.enum([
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
  "roof_railing",
  "public_lobby",
  "public_corridors",
  "public_restaurant",
  "commercial_kitchen"
]);

const functionalZoneEnum = z.enum([
  "livingRoom",
  "dining",
  "familyArea",
  "study",
  "kitchen",
  "outdoorArea",
  "entranceHall"
]);

const styleEnum = z.enum([
  "contemporary_minimal",
  "modern_luxury",
  "tropical_resort",
  "classic_transitional"
]);

const destinationRegionEnum = z.enum([
  "ghana_accra",
  "ghana_other",
  "west_africa",
  "pacific_nc",
  "australia",
  "middle_east",
  "southeast_asia",
  "caribbean_americas",
  "other"
]);

const investmentEnum = z.enum([
  "under_15k",
  "15_35k",
  "35_75k",
  "75_150k",
  "150_300k",
  "over_300k",
  "unsure"
]);

export const estimatorPreviewSchema = z
  .object({
    track: z.enum(["residential", "hotel"]).optional(),
    projectType: z.enum(["villa", "apartment", "hotel", "commercial"]),

    // Residential dimensions
    builtUpArea: z.coerce.number().positive("Please enter the built-up area.").optional(),
    bedrooms: z.coerce.number().int().min(0).max(50).optional(),
    bathrooms: z.coerce.number().int().min(0).max(50).optional(),
    kitchenType: z.enum(["standard", "island", "dual"]).optional(),

    // Hotel / Commercial dimensions
    hotelKeys: z.coerce.number().int().min(0).max(500).optional(),
    avgRoomArea: z.coerce.number().min(12).max(120).optional(),
    lobbyArea: z.coerce.number().min(0).max(5000).optional(),
    corridorArea: z.coerce.number().min(0).max(5000).optional(),
    restaurantArea: z.coerce.number().min(0).max(5000).optional(),
    includeCommercialKitchen: z.boolean().optional(),

    // Procurement scope
    categories: z.array(materialCategoryEnum).min(1, "Select at least one material category.").optional(),
    includeExteriorWindows: z.boolean().optional(),

    // Legacy compatibility fields
    functionalZones: z.array(functionalZoneEnum).optional(),
    customItems: z.enum(["yes", "no", "not_sure"]).optional(),

    // Style, finish, service, destination, timeline & target investment
    style: styleEnum.optional(),
    finishLevel: z.enum(["standard", "premium", "luxury"]),
    serviceScope: z.enum(["product_only", "product_design", "measure_design_sourcing", "full_support"]),
    destinationRegion: destinationRegionEnum.optional(),
    projectLocation: z.string().min(2, "Please enter the project location."),
    timeline: z.string().min(2, "Please share the expected timeline."),
    investmentRange: investmentEnum.optional()
  })
  .superRefine((data, ctx) => {
    const isHotel = data.track === "hotel" || data.projectType === "hotel" || data.projectType === "commercial";
    if (!isHotel) {
      if (!data.builtUpArea || data.builtUpArea <= 0) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["builtUpArea"],
          message: "Please enter the built-up area."
        });
      }
    } else {
      const hasScale =
        (data.hotelKeys ?? 0) > 0 ||
        (data.lobbyArea ?? 0) > 0 ||
        (data.corridorArea ?? 0) > 0 ||
        (data.restaurantArea ?? 0) > 0 ||
        Boolean(data.includeCommercialKitchen) ||
        (data.builtUpArea ?? 0) > 0;
      if (!hasScale) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["hotelKeys"],
          message: "Please enter guestroom count or public area size."
        });
      }
    }

    if (!data.categories?.length && !data.functionalZones?.length) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["categories"],
        message: "Select at least one category or space."
      });
    }
  });

export const estimatorLeadSchema = estimatorPreviewSchema.and(
  z.object({
    name: z.string().min(2, "Please enter your name."),
    company: z.string().optional(),
    whatsapp: z.string().min(6, "Please enter a valid WhatsApp number."),
    email: z.email("Please enter a valid email address."),
    notes: z.string().optional(),
    sourcePage: z.string().optional(),
    exitedAtStep: z.string().optional()
  })
);
