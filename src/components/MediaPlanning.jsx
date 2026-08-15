"use client";

import React, { useState, useMemo } from "react";
import mockAdverts from "@/data/mockAdverts.json";
import { getRecommendedListings } from "@/utils/recommendationEngine";
import { useBag } from "@/context/BagContext";

const sectorsList = [
  "FMCG",
  "Real Estate",
  "Finance",
  "Automobiles",
  "Tech",
  "Fashion & Lifestyle",
  "Food & Hospitality",
  "Education",
  "Healthcare",
  "Travel & Tourism",
  "Sports & Gaming",
  "Jewelry",
  "Retail",
  "News & Infotainment",
];

const mediaChannelsList = [
  "All Channels",
  "Radio",
  "Television",
  "Outdoor",
  "Digital",
  "Print",
  "Cinema",
  "Airport",
  "BTL",
];

const audienceList = [
  "Mass Urban",
  "Gen-Z & Youth",
  "Urban Professionals",
  "HNIs & Commuters",
  "FMCG",
  "Food & Hospitality",
  "Fashion & Lifestyle",
  "Finance",
  "Real Estate",
  "Education",
  "Wellness & Fitness",
];

export default function MediaPlanning({ onBackToLanding }) {
  const { addToBag, isInBag } = useBag();

  // Form Filter State
  const [selectedSector, setSelectedSector] = useState("FMCG");
  const [selectedChannel, setSelectedChannel] = useState("All Channels");
  const [selectedAudience, setSelectedAudience] = useState("Mass Urban");
  const [selectedGoal, setSelectedGoal] = useState("Brand Awareness");

  // Dynamic Filtering & Strategy Recommendation Mapping
  const filteredListings = useMemo(() => {
    let pool = mockAdverts;

    // Filter by Media Channel if specified
    if (selectedChannel && selectedChannel !== "All Channels") {
      const chLower = selectedChannel.toLowerCase();
      pool = pool.filter((item) => {
        const mType = (item.mediaType || "").toLowerCase();
        if (chLower === "radio") return mType.includes("radio");
        if (chLower === "television" || chLower === "tv") return mType.includes("television") || mType.includes("tv");
        if (chLower === "outdoor" || chLower === "ooh") return mType.includes("outdoor");
        if (chLower === "digital") return mType.includes("digital") || mType.includes("mobile");
        if (chLower === "print") return mType.includes("print");
        if (chLower === "cinema") return mType.includes("cinema");
        if (chLower === "airport") return mType.includes("airport");
        if (chLower === "btl") return mType.includes("btl");
        return mType.includes(chLower);
      });
    }

    // Run recommendation scoring engine
    return getRecommendedListings(selectedSector, selectedGoal, pool);
  }, [selectedSector, selectedChannel, selectedAudience, selectedGoal]);

  const handleResetFilters = () => {
    setSelectedSector("FMCG");
    setSelectedChannel("All Channels");
    setSelectedAudience("Mass Urban");
    setSelectedGoal("Brand Awareness");
  };

  const handleRequestUnlistedMedia = () => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("open-lead-popup"));
    }
  };

  return (
    <div className="w-full max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8 text-inkslate dark:text-white font-sans">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-midnight bg-amp border border-amp px-3 py-1 rounded-full">
            🎯 Smart Media Planning Studio
          </span>
          <h1 className="text-3xl sm:text-5xl font-sans font-bold tracking-tight text-inkslate dark:text-white mt-3">
            Media Planning <span className="font-sans italic text-amp dark:text-amp font-extrabold">Engine</span>
          </h1>
          <p className="text-xs font-mono text-inkslate-secondary dark:text-slate-400 mt-1">
            Configure campaign parameters to unlock matching advertisement cards dynamically filtered from our 100-slot verified inventory dataset.
          </p>
        </div>

        {onBackToLanding && (
          <button
            onClick={onBackToLanding}
            className="self-start sm:self-auto font-mono text-xs uppercase tracking-wider text-inkslate hover:text-amp bg-slate-100 border border-border dark:text-slate-300 dark:hover:text-white dark:bg-midnight dark:border-white/10 dark:hover:border-amp/50 px-4 py-2.5 rounded-xl transition-all cursor-pointer font-bold"
          >
            ← Back to Pillars
          </button>
        )}
      </div>

      {/* Campaign Parameter Selection Form */}
      <div className="rounded-3xl border border-border dark:border-white/10 bg-cardwhite dark:bg-midnight p-6 sm:p-10 shadow-2xl backdrop-blur-xl mb-10 space-y-8">
        <div className="border-b border-border dark:border-white/10 pb-4">
          <h3 className="text-xl font-sans font-bold text-inkslate dark:text-white">
            1. Campaign <span className="text-amp italic font-extrabold">Targeting & Criteria</span>
          </h3>
          <p className="text-xs font-mono text-inkslate-secondary dark:text-slate-400 uppercase tracking-wider mt-1">
            Select parameters to filter and score matching ad placements
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Product Sector */}
          <div className="space-y-2 font-mono">
            <label className="block text-xs font-bold uppercase tracking-wider text-inkslate dark:text-slate-300">
              Product Sector / Industry
            </label>
            <select
              value={selectedSector}
              onChange={(e) => setSelectedSector(e.target.value)}
              className="w-full rounded-2xl border border-border bg-gridwhite px-4 py-3.5 text-xs text-inkslate outline-none focus:border-amp dark:focus:border-amp dark:border-white/10 dark:bg-midnight/90 dark:text-slate-200 cursor-pointer shadow-sm"
            >
              {sectorsList.map((sec) => (
                <option key={sec} value={sec}>
                  {sec}
                </option>
              ))}
            </select>
          </div>

          {/* Media Category / Channel Filter */}
          <div className="space-y-2 font-mono">
            <label className="block text-xs font-bold uppercase tracking-wider text-inkslate dark:text-slate-300">
              Media Channel Domain
            </label>
            <select
              value={selectedChannel}
              onChange={(e) => setSelectedChannel(e.target.value)}
              className="w-full rounded-2xl border border-border bg-gridwhite px-4 py-3.5 text-xs text-inkslate outline-none focus:border-amp dark:focus:border-amp dark:border-white/10 dark:bg-midnight/90 dark:text-slate-200 cursor-pointer shadow-sm"
            >
              {mediaChannelsList.map((ch) => (
                <option key={ch} value={ch}>
                  {ch}
                </option>
              ))}
            </select>
          </div>

          {/* Target Audience */}
          <div className="space-y-2 font-mono">
            <label className="block text-xs font-bold uppercase tracking-wider text-inkslate dark:text-slate-300">
              Target Audience Vertical
            </label>
            <select
              value={selectedAudience}
              onChange={(e) => setSelectedAudience(e.target.value)}
              className="w-full rounded-2xl border border-border bg-gridwhite px-4 py-3.5 text-xs text-inkslate outline-none focus:border-amp dark:focus:border-amp dark:border-white/10 dark:bg-midnight/90 dark:text-slate-200 cursor-pointer shadow-sm"
            >
              {audienceList.map((aud) => (
                <option key={aud} value={aud}>
                  {aud}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Channel Filter Pills Quick Select */}
        <div className="pt-4 border-t border-border dark:border-white/10 flex flex-wrap items-center gap-2 font-mono text-xs">
          <span className="text-inkslate-secondary font-bold uppercase tracking-wider mr-2">Quick Channel Filter:</span>
          {mediaChannelsList.map((ch) => (
            <button
              key={ch}
              type="button"
              onClick={() => setSelectedChannel(ch)}
              className={`px-3.5 py-1.5 rounded-xl font-bold uppercase tracking-wider transition-all cursor-pointer ${
                selectedChannel === ch
                  ? "bg-amp text-midnight shadow-md shadow-amp/30"
                  : "bg-slate-100 dark:bg-slate-800 text-inkslate dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
              }`}
            >
              {ch}
            </button>
          ))}
        </div>
      </div>

      {/* RESULTS DISPLAY SECTION */}
      <div id="results-section" className="space-y-6">
        {/* Results Summary Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 font-mono text-xs text-inkslate-secondary dark:text-slate-400 bg-slate-100 dark:bg-midnight border border-border dark:border-white/10 p-4 rounded-2xl">
          <div>
            Showing <strong>{filteredListings.length}</strong> verified advertisement cards for{" "}
            <strong className="text-cobalt dark:text-amp">{selectedSector}</strong> in{" "}
            <strong>{selectedChannel}</strong>
          </div>
          {selectedSector && (
            <span className="text-cobalt dark:text-amp font-bold">
              {filteredListings.filter((i) => i.isRecommended).length} Recommended Strategy Matches
            </span>
          )}
        </div>

        {/* EMPTY STATE COMPONENT */}
        {filteredListings.length === 0 ? (
          <div className="text-center py-16 px-6 bg-cardwhite dark:bg-midnight/80 rounded-3xl border border-border dark:border-white/10 shadow-lg font-mono">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-500 text-3xl mx-auto mb-4">
              🔍
            </div>
            <h3 className="text-xl font-bold text-inkslate dark:text-white">
              No Matching Ad Slots Found
            </h3>
            <p className="text-xs text-inkslate-secondary dark:text-slate-400 max-w-md mx-auto mt-2 leading-relaxed">
              We couldn't find active placements matching your exact combination of channel (<strong>{selectedChannel}</strong>) and sector (<strong>{selectedSector}</strong>).
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={handleResetFilters}
                className="rounded-2xl border border-border bg-slate-100 dark:bg-slate-800 text-inkslate dark:text-white px-6 py-3 text-xs font-bold uppercase tracking-wider hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer"
              >
                Reset Filters
              </button>
              <button
                type="button"
                onClick={handleRequestUnlistedMedia}
                className="rounded-2xl bg-amp text-midnight font-bold px-6 py-3 text-xs uppercase tracking-wider shadow-lg hover:bg-[#A6DC00] transition-all cursor-pointer"
              >
                📩 Request Unlisted Media
              </button>
            </div>
          </div>
        ) : (
          /* DYNAMIC RESULT CARDS GRID */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredListings.map((item) => {
              const itemInBag = isInBag(item.id);

              return (
                <div
                  key={item.id}
                  className={`group relative flex flex-col overflow-hidden bg-cardwhite dark:bg-midnight rounded-2xl border transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${
                    item.isRecommended
                      ? "border-amp/60 shadow-lg shadow-amp/10 ring-1 ring-amp/30"
                      : "border-border dark:border-white/10"
                  }`}
                >
                  <div className="p-5 flex flex-col justify-between h-full space-y-4">
                    <div>
                      {/* Media Type & Recommendation Badges */}
                      <div className="flex items-start justify-between gap-2 mb-3">
                        <span className="rounded-full bg-slate-100 dark:bg-slate-800 text-inkslate dark:text-slate-200 border border-border dark:border-white/10 font-mono text-[10px] font-bold uppercase tracking-wider px-3 py-1">
                          {item.mediaType}
                        </span>

                        {item.isRecommended && (
                          <span className="rounded-full bg-amp text-midnight font-mono text-[9px] font-extrabold uppercase tracking-wider px-2.5 py-1 shadow-md shadow-amp/30 animate-pulse flex items-center gap-1">
                            <span>⭐</span> Recommended ({item.recommendationScore}%)
                          </span>
                        )}
                      </div>

                      {/* Property / Ad Slot Title */}
                      <h3 className="text-base font-sans font-bold text-inkslate dark:text-white group-hover:text-cobalt dark:group-hover:text-amp transition-colors">
                        {item.name}
                      </h3>

                      {/* Geography & Audience Tag */}
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-inkslate-secondary dark:text-slate-400 mt-2">
                        <span className="flex items-center gap-1 text-cobalt dark:text-amp font-bold">
                          📍 {item.geography}
                        </span>
                        <span>•</span>
                        <span>Audience: <strong>{item.targetAudience}</strong></span>
                      </div>

                      {/* Sector Tag Pills */}
                      {item.sector && Array.isArray(item.sector) && (
                        <div className="flex flex-wrap gap-1 mt-3">
                          {item.sector.map((sec) => (
                            <span
                              key={sec}
                              className={`text-[9px] font-mono font-semibold px-2 py-0.5 rounded-full border ${
                                selectedSector && sec.toLowerCase().includes(selectedSector.toLowerCase())
                                  ? "bg-amp/20 text-inkslate border-amp/40 font-bold"
                                  : "bg-slate-100 dark:bg-slate-800/80 text-inkslate-secondary dark:text-slate-400 border-border dark:border-white/10"
                              }`}
                            >
                              {sec}
                            </span>
                          ))}
                        </div>
                      )}

                      {/* Verified Reach Metric with Source Label */}
                      <div className="mt-4 pt-3 border-t border-border dark:border-white/10 flex items-center justify-between text-xs font-mono">
                        <span className="text-inkslate-secondary dark:text-slate-300 font-semibold">
                          👁️ {item.reach}
                        </span>
                        <span className="text-[10px] text-cobalt dark:text-blue-400 bg-cobalt/10 border border-cobalt/20 px-2 py-0.5 rounded-full font-bold">
                          ✓ {item.source}
                        </span>
                      </div>
                    </div>

                    {/* Price Band & Pricing Model Footer + Action CTA */}
                    <div className="pt-4 border-t border-border dark:border-white/10 flex items-center justify-between">
                      <div>
                        <span className="block text-[10px] font-mono text-inkslate-secondary uppercase tracking-wider font-bold">
                          {item.pricingModel || "Rate"}
                        </span>
                        <span className="text-base font-mono font-extrabold text-inkslate dark:text-amp">
                          {item.priceBand}
                        </span>
                      </div>

                      <button
                        type="button"
                        disabled={itemInBag}
                        onClick={() => {
                          if (!itemInBag) {
                            addToBag({
                              id: item.id,
                              title: item.name,
                              category: item.mediaType,
                              subCategory: item.mediaType,
                              price: parseInt(item.priceBand.replace(/[^0-9]/g, "")) || 50000,
                              location: item.geography,
                              reach: item.reach,
                              image: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=800",
                            });
                          }
                        }}
                        className={`rounded-xl px-4 py-2.5 text-xs font-mono font-bold uppercase tracking-wider transition-all cursor-pointer ${
                          itemInBag
                            ? "bg-cobalt/10 text-cobalt border border-cobalt/30 cursor-not-allowed"
                            : "bg-amp text-midnight font-bold hover:bg-[#A6DC00] shadow-md hover:shadow-amp/30"
                        }`}
                      >
                        {itemInBag ? "Added" : "+ Add to Bag"}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export { getRecommendedListings, mockAdverts };
