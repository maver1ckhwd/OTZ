import mockAdverts from "@/data/mockAdverts.json";

/**
 * Calculates a dynamic recommendation score (0 - 100) for a listing
 * based on selected product sector, campaign goal, media type alignment, and verified reach metrics.
 */
export function calculateListingScore(item, selectedSector = "", selectedGoal = "") {
  let score = 0;

  // 1. Sector Relevance Weight (50%)
  if (selectedSector) {
    const itemSectors = Array.isArray(item.sector)
      ? item.sector.map((s) => s.toLowerCase())
      : item.productSector
      ? [item.productSector.toLowerCase()]
      : [];

    const secLower = selectedSector.toLowerCase();

    // Check direct match or substring match
    if (itemSectors.some((s) => s === secLower || s.includes(secLower) || secLower.includes(s))) {
      score += 50;
    } else {
      score += 15; // Partial sector match
    }
  } else {
    score += 30; // Default base sector score
  }

  // 2. Media Type Alignment (30%)
  const mediaType = (item.mediaType || item.category || "").toLowerCase();
  const secLower = (selectedSector || "").toLowerCase();

  let mediaTypeScore = 15; // Default alignment score

  if (secLower.includes("real estate") || secLower.includes("property")) {
    // Real Estate prioritizes Outdoor, Airport, and Print
    if (["outdoor", "airport", "print"].includes(mediaType)) {
      mediaTypeScore = 30;
    } else if (["btl", "digital"].includes(mediaType)) {
      mediaTypeScore = 20;
    }
  } else if (secLower.includes("fmcg") || secLower.includes("consumer goods") || secLower.includes("food")) {
    // FMCG prioritizes Digital, TV, and Radio
    if (["digital", "television", "tv", "radio"].includes(mediaType)) {
      mediaTypeScore = 30;
    } else if (["btl", "outdoor", "cinema"].includes(mediaType)) {
      mediaTypeScore = 22;
    }
  } else if (secLower.includes("finance") || secLower.includes("banking")) {
    // Finance prioritizes Digital, Print, Airport
    if (["digital", "print", "airport"].includes(mediaType)) {
      mediaTypeScore = 30;
    } else if (["television", "tv", "outdoor"].includes(mediaType)) {
      mediaTypeScore = 20;
    }
  } else if (secLower.includes("automobiles") || secLower.includes("auto")) {
    if (["outdoor", "television", "tv", "digital", "cinema"].includes(mediaType)) {
      mediaTypeScore = 30;
    }
  } else if (secLower.includes("tech") || secLower.includes("e-commerce")) {
    if (["digital", "airport", "outdoor"].includes(mediaType)) {
      mediaTypeScore = 30;
    }
  } else if (secLower.includes("fashion") || secLower.includes("lifestyle")) {
    if (["print", "digital", "cinema", "outdoor"].includes(mediaType)) {
      mediaTypeScore = 30;
    }
  } else {
    mediaTypeScore = 20;
  }

  // Adjust for selected campaign goal if provided
  if (selectedGoal) {
    const goalLower = selectedGoal.toLowerCase();
    if (goalLower.includes("awareness") && ["outdoor", "television", "tv", "cinema", "print"].includes(mediaType)) {
      mediaTypeScore = Math.min(30, mediaTypeScore + 5);
    } else if (goalLower.includes("lead") && ["digital", "print", "btl"].includes(mediaType)) {
      mediaTypeScore = Math.min(30, mediaTypeScore + 5);
    }
  }

  score += mediaTypeScore;

  // 3. Verification & Reach Score (20%)
  const sourceStr = (item.source || "").toUpperCase();
  let verificationScore = 10; // Base verification score

  if (
    sourceStr.includes("IRS") ||
    sourceStr.includes("BARC") ||
    sourceStr.includes("RAM") ||
    sourceStr.includes("ABC") ||
    sourceStr.includes("COMSCORE") ||
    sourceStr.includes("NIELSEN") ||
    sourceStr.includes("DMRC") ||
    sourceStr.includes("AAI")
  ) {
    verificationScore = 20; // Verified by official rating body
  } else if (
    sourceStr.includes("VERIFIED") ||
    sourceStr.includes("ANALYTICS") ||
    sourceStr.includes("STUDIO") ||
    sourceStr.includes("REPORT")
  ) {
    verificationScore = 16;
  }

  score += verificationScore;

  return Math.min(100, Math.round(score));
}

/**
 * Filters, ranks, and returns listings with recommendation scores & badges.
 *
 * @param {string} selectedSector - Selected product sector (e.g. FMCG, Real Estate, Finance)
 * @param {string} selectedGoal - Selected campaign goal (e.g. Brand Awareness)
 * @param {Array} currentListings - Optional listings array (defaults to mockAdverts 100 dataset)
 * @returns {Array} Sorted listings with recommendationScore and recommendationBadge
 */
export function getRecommendedListings(
  selectedSector = "",
  selectedGoal = "",
  currentListings = mockAdverts
) {
  const listingsToScore = currentListings && currentListings.length > 0 ? currentListings : mockAdverts;

  const scoredListings = listingsToScore.map((item) => {
    const score = calculateListingScore(item, selectedSector, selectedGoal);
    const isRecommended = selectedSector ? score >= 75 : false;

    return {
      ...item,
      recommendationScore: score,
      isRecommended,
      recommendationBadge: isRecommended ? "Recommended Strategy Match" : null,
    };
  });

  // Sort results in descending order by recommendation score
  return scoredListings.sort((a, b) => b.recommendationScore - a.recommendationScore);
}
