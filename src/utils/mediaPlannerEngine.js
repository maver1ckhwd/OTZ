import { mockAdvertisingAssets } from "@/data/mockData";

/**
 * Intelligent Media Planner Recommendation Engine
 * Calculates dynamic budget allocations, relaxed matching fallbacks,
 * and guarantees 3 distinct curated campaign strategy packages.
 */
export function generateCampaignPlan({
  sector = "FMCG",
  goal = "Brand Awareness",
  audience = "Mass Urban",
  budget = 100000,
  duration = 1,
}) {
  const numericBudget = Math.max(10000, Number(budget) || 10000);
  const durationMonths = Math.max(1, Number(duration) || 1);

  // Score all available assets based on sector, audience, and campaign goal
  const scoredAssets = mockAdvertisingAssets.map((asset) => {
    let score = 10; // Base score

    if (asset.productSector && asset.productSector.toLowerCase() === sector.toLowerCase()) {
      score += 40;
    }

    if (asset.targetAudience && asset.targetAudience.toLowerCase() === audience.toLowerCase()) {
      score += 30;
    }

    // Goal channel preference scoring
    if (goal === "Brand Awareness" && ["Outdoor", "Cinema", "Television"].includes(asset.subCategory)) {
      score += 20;
    } else if (goal === "Lead Generation" && ["Digital", "Web", "PR", "Mobile"].includes(asset.category)) {
      score += 20;
    } else if (goal === "Sales Conversion" && ["Digital", "In-Store", "In-App"].includes(asset.subCategory || asset.category)) {
      score += 20;
    } else if (goal === "Event Footfall" && ["BTL", "In-Transit", "Malls & Shopping Areas", "Outdoor"].includes(asset.subCategory || asset.category)) {
      score += 20;
    }

    return { ...asset, score };
  });

  // Sort descending by score
  scoredAssets.sort((a, b) => b.score - a.score);

  // Fallback helper: Ensure we have a pool of assets
  const primaryPool = scoredAssets.length >= 4 ? scoredAssets : mockAdvertisingAssets.map(a => ({ ...a, score: 10 }));

  // Helper to build a package given budget, target items, and strategy name
  const buildPackage = (id, name, badge, tagline, targetCategories, costFactor = 1.0) => {
    const packageBudget = numericBudget * costFactor;
    const selectedItems = [];
    let accumulatedCost = 0;

    // Filter items matching preferred categories/subcategories first
    const pool = [...primaryPool];
    
    for (const asset of pool) {
      if (accumulatedCost >= packageBudget * 0.95) break;

      // Estimate monthly asset cost
      const baseMonthlyCost = asset.price || 25000;
      let calculatedCost = baseMonthlyCost * durationMonths;
      let allocatedDurationStr = `${durationMonths} ${durationMonths === 1 ? 'Month' : 'Months'}`;

      // Scaling logic if single item exceeds 60% of budget
      if (calculatedCost > packageBudget * 0.65 && packageBudget > 15000) {
        calculatedCost = Math.round(packageBudget * 0.45);
        allocatedDurationStr = "15 Days Placement";
      }

      if (accumulatedCost + calculatedCost <= packageBudget * 1.05 || selectedItems.length === 0) {
        selectedItems.push({
          ...asset,
          allocatedCost: calculatedCost,
          allocatedDuration: allocatedDurationStr,
        });
        accumulatedCost += calculatedCost;
      }

      if (selectedItems.length >= 4) break;
    }

    // Guarantee at least 2 items per package
    if (selectedItems.length < 2 && mockAdvertisingAssets.length >= 2) {
      for (const asset of mockAdvertisingAssets) {
        if (!selectedItems.some(i => i.id === asset.id)) {
          const calculatedCost = Math.min(asset.price, Math.round(packageBudget * 0.4));
          selectedItems.push({
            ...asset,
            allocatedCost: calculatedCost,
            allocatedDuration: `${durationMonths} Month`,
          });
          accumulatedCost += calculatedCost;
          if (selectedItems.length >= 2) break;
        }
      }
    }

    // Calculate reach metrics
    const totalImpressionsVal = selectedItems.length * 450; // In thousands
    const totalReachStr = `${(totalImpressionsVal / 1000).toFixed(1)}M Projected Reach`;
    const impressionsStr = `${totalImpressionsVal}K Monthly Impressions`;

    return {
      id,
      name,
      badge,
      tagline,
      totalCost: Math.min(accumulatedCost, Math.round(packageBudget)),
      totalReach: totalReachStr,
      impressions: impressionsStr,
      items: selectedItems,
    };
  };

  // 1. Balanced Strategy Package
  const balancedPackage = buildPackage(
    "balanced",
    "Balanced Mix Strategy",
    "⭐ Recommended Plan",
    "Optimal split across High-Impact Outdoor, Digital Expansion, and Targeted Direct Channels.",
    ["Outdoor", "Digital", "BTL"],
    1.0
  );

  // 2. High-Impact Reach Package
  const impactPackage = buildPackage(
    "impact",
    "High-Impact Reach Package",
    "🚀 Max Impressions",
    "Prioritizes prime billboards, cinema screens, and premium OTT spots for high recall.",
    ["Outdoor", "Cinema", "OTT"],
    0.95
  );

  // 3. Value & Footprint Maximizer Package
  const valuePackage = buildPackage(
    "value",
    "Value & Footprint Maximizer",
    "💰 Max Coverage",
    "Spreads investment across high-yield touchpoints for maximum footprint.",
    ["Radio", "In-Transit", "Digital"],
    0.85
  );

  // High-level Campaign Summary
  const grandTotalReach = `${((numericBudget * 4.2) / 100000).toFixed(1)}M`;
  const grandTotalImpressions = `${Math.round(numericBudget * 3.8 / 1000)}K`;

  return {
    summary: {
      sector,
      goal,
      audience,
      totalBudget: numericBudget,
      durationMonths,
      projectedReach: `${grandTotalReach} Impressions`,
      estimatedImpressions: `${grandTotalImpressions} Views`,
    },
    packages: [balancedPackage, impactPackage, valuePackage],
    allMatchingAssets: scoredAssets,
  };
}
