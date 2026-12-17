import { describe, expect, it } from "vitest";
import { calculateEstimatorResult } from "@/lib/estimator/calculate";
import type { EstimatorPreviewInput } from "@/types/estimator";

describe("parametric BOQ estimator engine — calibrated accuracy & business logic", () => {
  const accuracyCases: Array<{
    name: string;
    referenceExwUsd: number;
    maxErrorPct: number;
    input: EstimatorPreviewInput;
  }> = [
    {
      name: "36-key premium West Africa hotel + corridors",
      referenceExwUsd: 325992,
      maxErrorPct: 15,
      input: {
        track: "hotel",
        projectType: "hotel",
        hotelKeys: 36,
        avgRoomArea: 22,
        corridorArea: 130,
        categories: [
          "tiles_stone",
          "sanitary_bath",
          "doors_windows",
          "custom_millwork",
          "lighting_electrical",
          "loose_furniture",
          "curtains_soft_decor",
          "public_corridors"
        ],
        includeExteriorWindows: true,
        style: "modern_luxury",
        finishLevel: "premium",
        serviceScope: "measure_design_sourcing",
        destinationRegion: "ghana_other",
        projectLocation: "Ghana",
        timeline: "3–6 months"
      }
    },
    {
      name: "24-key mid-range Accra hotel guestrooms (~31 sqm/key)",
      referenceExwUsd: 205355,
      maxErrorPct: 15,
      input: {
        track: "hotel",
        projectType: "hotel",
        hotelKeys: 24,
        avgRoomArea: 31,
        categories: [
          "tiles_stone",
          "sanitary_bath",
          "doors_windows",
          "custom_millwork",
          "lighting_electrical",
          "loose_furniture",
          "curtains_soft_decor",
          "appliances_ac",
          "roof_railing"
        ],
        includeExteriorWindows: true,
        style: "contemporary_minimal",
        finishLevel: "standard",
        serviceScope: "measure_design_sourcing",
        destinationRegion: "ghana_accra",
        projectLocation: "Accra, Ghana",
        timeline: "3–6 months"
      }
    },
    {
      name: "6-key luxury transitional hotel wing + 56 sqm corridors",
      referenceExwUsd: 137672,
      maxErrorPct: 15,
      input: {
        track: "hotel",
        projectType: "hotel",
        hotelKeys: 6,
        avgRoomArea: 32,
        corridorArea: 56,
        categories: [
          "tiles_stone",
          "sanitary_bath",
          "doors_windows",
          "custom_millwork",
          "lighting_electrical",
          "loose_furniture",
          "curtains_soft_decor",
          "appliances_ac",
          "public_corridors"
        ],
        includeExteriorWindows: false,
        style: "classic_transitional",
        finishLevel: "luxury",
        serviceScope: "measure_design_sourcing",
        destinationRegion: "ghana_other",
        projectLocation: "Tamale, Ghana",
        timeline: "3–6 months"
      }
    },
    {
      name: "280 sqm standalone 2-storey hotel lobby",
      referenceExwUsd: 46079,
      maxErrorPct: 15,
      input: {
        track: "hotel",
        projectType: "commercial",
        hotelKeys: 0,
        lobbyArea: 280,
        categories: ["public_lobby", "roof_railing"],
        style: "modern_luxury",
        finishLevel: "premium",
        serviceScope: "product_design",
        destinationRegion: "ghana_accra",
        projectLocation: "Accra, Ghana",
        timeline: "3–6 months"
      }
    },
    {
      name: "180 sqm hotel restaurant + commercial kitchen",
      referenceExwUsd: 93491,
      maxErrorPct: 15,
      input: {
        track: "hotel",
        projectType: "commercial",
        hotelKeys: 0,
        restaurantArea: 180,
        includeCommercialKitchen: true,
        categories: ["public_restaurant", "commercial_kitchen", "roof_railing"],
        style: "modern_luxury",
        finishLevel: "premium",
        serviceScope: "product_design",
        destinationRegion: "ghana_accra",
        projectLocation: "Accra, Ghana",
        timeline: "3–6 months"
      }
    },
    {
      name: "227.5 sqm coastal Pacific island 4-bed 3-bath villa (excl. doors/windows)",
      referenceExwUsd: 60191,
      maxErrorPct: 15,
      input: {
        track: "residential",
        projectType: "villa",
        builtUpArea: 227.5,
        bedrooms: 4,
        bathrooms: 3,
        kitchenType: "island",
        categories: [
          "tiles_stone",
          "sanitary_bath",
          "kitchen_cabinetry",
          "custom_millwork",
          "lighting_electrical",
          "loose_furniture",
          "curtains_soft_decor",
          "appliances_ac"
        ],
        style: "tropical_resort",
        finishLevel: "premium",
        serviceScope: "product_design",
        destinationRegion: "pacific_nc",
        projectLocation: "New Caledonia",
        timeline: "3–6 months"
      }
    },
    {
      name: "480 sqm 3-storey Accra villa hard finishes + doors/windows",
      referenceExwUsd: 75267,
      maxErrorPct: 15,
      input: {
        track: "residential",
        projectType: "villa",
        builtUpArea: 480,
        bedrooms: 5,
        bathrooms: 6,
        kitchenType: "island",
        categories: [
          "tiles_stone",
          "sanitary_bath",
          "doors_windows",
          "kitchen_cabinetry",
          "custom_millwork",
          "lighting_electrical",
          "roof_railing"
        ],
        includeExteriorWindows: true,
        style: "modern_luxury",
        finishLevel: "premium",
        serviceScope: "measure_design_sourcing",
        destinationRegion: "ghana_accra",
        projectLocation: "Accra, Ghana",
        timeline: "3–6 months"
      }
    }
  ];

  for (const tc of accuracyCases) {
    it(`stays within ±${tc.maxErrorPct}% EXW accuracy for ${tc.name}`, () => {
      const res = calculateEstimatorResult(tc.input);
      const errPct = Math.abs((res.exwMid - tc.referenceExwUsd) / tc.referenceExwUsd) * 100;
      expect(errPct).toBeLessThanOrEqual(tc.maxErrorPct);
      expect(res.fobMid).toBeGreaterThan(res.exwMid);
      expect(res.allocations.length).toBeGreaterThan(0);
      expect(res.logistics.estimatedCbm).toBeGreaterThan(0);
    });
  }

  it("triggers tight budget-fit value-engineering advice when target investment is below FOB range", () => {
    const res = calculateEstimatorResult({
      track: "residential",
      projectType: "villa",
      builtUpArea: 400,
      bedrooms: 5,
      bathrooms: 5,
      kitchenType: "island",
      categories: [
        "tiles_stone",
        "sanitary_bath",
        "doors_windows",
        "kitchen_cabinetry",
        "custom_millwork",
        "lighting_electrical",
        "loose_furniture",
        "curtains_soft_decor"
      ],
      finishLevel: "luxury",
      serviceScope: "full_support",
      destinationRegion: "ghana_accra",
      projectLocation: "Accra, Ghana",
      timeline: "3–6 months",
      investmentRange: "35_75k"
    });

    expect(res.budgetFit.status).toBe("tight");
    expect(res.budgetFit.tipsEn.length).toBeGreaterThanOrEqual(2);
    expect(res.logistics.showGhanaGhs).toBe(true);
  });

  it("grades high-value active-timeline aligned leads as Grade A", () => {
    const res = calculateEstimatorResult({
      track: "hotel",
      projectType: "hotel",
      hotelKeys: 30,
      avgRoomArea: 25,
      categories: ["tiles_stone", "sanitary_bath", "custom_millwork", "loose_furniture"],
      finishLevel: "premium",
      serviceScope: "measure_design_sourcing",
      destinationRegion: "ghana_accra",
      projectLocation: "Accra, Ghana",
      timeline: "Within 3 months",
      investmentRange: "150_300k"
    });

    expect(res.leadScore.grade).toBe("A");
    expect(res.leadScore.score).toBeGreaterThanOrEqual(75);
  });

  it("remains backward compatible with legacy EstimatorExperience payloads", () => {
    const res = calculateEstimatorResult({
      projectType: "villa",
      builtUpArea: 450,
      bedrooms: 4,
      bathrooms: 5,
      functionalZones: ["livingRoom", "dining", "kitchen"],
      finishLevel: "premium",
      serviceScope: "measure_design_sourcing",
      customItems: "not_sure",
      projectLocation: "Accra, Ghana",
      timeline: "Within 6 months"
    });

    expect(res.currency).toBe("USD");
    expect(res.minEstimate).toBeGreaterThan(20000);
    expect(res.maxEstimate).toBeGreaterThan(res.minEstimate);
    expect(res.allocations.length).toBeGreaterThan(3);
  });
});
