"use client";

import React, { useState } from "react";
import { useBag } from "@/context/BagContext";
import { generateCampaignPlan } from "@/utils/mediaPlannerEngine";

const sectors = [
  "FMCG",
  "Fashion & Apparel",
  "Tech & Electronics",
  "Automobiles",
  "Banking & Finance",
  "Health & Wellness",
  "E-Commerce",
  "Real Estate",
  "Education",
];

const goals = [
  "Brand Awareness",
  "Lead Generation",
  "Sales Conversion",
  "Event Footfall",
];

const audiences = [
  "Mass Urban",
  "Youth & Gen-Z",
  "Premium Professionals",
  "Wellness & Fitness",
  "High-Net-Worth Individuals",
];

const budgetPresets = [
  { label: "₹1L ($12k)", value: 100000 },
  { label: "₹2.5L ($30k)", value: 250000 },
  { label: "₹5L ($60k)", value: 500000 },
  { label: "₹10L ($120k)", value: 1000000 },
];

const durationOptions = [
  { label: "1 Month", value: 1 },
  { label: "3 Months", value: 3 },
  { label: "6 Months", value: 6 },
];

export default function MediaPlanner({ onBackToLanding }) {
  const { addItemsToBag, addToBag, isInBag, setIsBagOpen } = useBag();

  // Form State
  const [sector, setSector] = useState("FMCG");
  const [goal, setGoal] = useState("Brand Awareness");
  const [audience, setAudience] = useState("Mass Urban");
  const [budget, setBudget] = useState(250000);
  const [duration, setDuration] = useState(1);

  // Engine Output State
  const [planResult, setPlanResult] = useState(null);
  const [activePackageId, setActivePackageId] = useState("balanced");
  const [showAllMatchingGrid, setShowAllMatchingGrid] = useState(false);
  const [addedToast, setAddedToast] = useState(false);

  const handleGeneratePlan = (e) => {
    e.preventDefault();
    const result = generateCampaignPlan({
      sector,
      goal,
      audience,
      budget,
      duration,
    });
    setPlanResult(result);
    setActivePackageId("balanced");
    setShowAllMatchingGrid(false);

    // Smooth scroll to results
    setTimeout(() => {
      const resultsSec = document.getElementById("strategy-results");
      if (resultsSec) resultsSec.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  const handleAddStrategyToBag = (packageItems) => {
    if (!packageItems || packageItems.length === 0) return;
    addItemsToBag(packageItems);
    setAddedToast(true);
    setTimeout(() => setAddedToast(false), 3000);
  };

  const activePackage = planResult?.packages.find(p => p.id === activePackageId) || planResult?.packages[0];

  return (
    <div className="w-full max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8 text-slate-900 dark:text-white">
      {/* Header & Breadcrumb Navigation */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-indigo-700 bg-indigo-50 border border-indigo-200 dark:text-[#D4FF00] dark:bg-[#D4FF00]/10 dark:border-[#D4FF00]/30 px-3 py-1 rounded-none">
            🎯 Smart Campaign Engine
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif tracking-tight text-slate-900 dark:text-white mt-3 font-normal">
            The Smart <span className="font-serif italic text-indigo-600 dark:text-[#D4FF00]">Media Planning</span> Engine
          </h2>
        </div>

        {onBackToLanding && (
          <button
            onClick={onBackToLanding}
            className="self-start sm:self-auto font-mono text-xs uppercase tracking-wider text-slate-600 hover:text-slate-900 bg-slate-100 border border-slate-200 dark:text-slate-400 dark:hover:text-white dark:bg-slate-900 dark:border-white/10 dark:hover:border-[#D4FF00]/50 px-4 py-2 rounded-lg transition-all cursor-pointer"
          >
            ← Back to Pillars
          </button>
        )}
      </div>

      {/* Input Form Section (Two-Column Layout) */}
      <form
        onSubmit={handleGeneratePlan}
        className="rounded-3xl border border-slate-200 dark:border-white/10 bg-white/95 dark:bg-[#121212] p-6 sm:p-10 shadow-2xl backdrop-blur-xl mb-12 space-y-8"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Column 1: Strategy Inputs */}
          <div className="space-y-6">
            <div className="border-b border-slate-200 dark:border-white/10 pb-3">
              <h3 className="text-lg font-serif font-normal text-slate-900 dark:text-white">
                1. Strategy <span className="font-serif italic text-indigo-600 dark:text-[#D4FF00]">Targeting</span>
              </h3>
              <p className="text-xs font-mono text-slate-500 dark:text-slate-400 uppercase tracking-wider mt-1">
                Define your industry, goals, & audience
              </p>
            </div>

            {/* Product Sector */}
            <div>
              <label className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2">
                Industry / Product Sector
              </label>
              <select
                value={sector}
                onChange={(e) => setSector(e.target.value)}
                className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0A0A0A] px-4 py-3 text-sm text-slate-900 dark:text-white font-sans outline-none focus:border-[#D4FF00] transition-colors cursor-pointer"
              >
                {sectors.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            {/* Campaign Goal */}
            <div>
              <label className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2">
                Primary Campaign Goal
              </label>
              <div className="grid grid-cols-2 gap-2">
                {goals.map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => setGoal(g)}
                    className={`px-3 py-2.5 rounded-xl border text-xs font-mono font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                      goal === g
                        ? "border-indigo-600 bg-indigo-50 text-indigo-700 dark:border-[#D4FF00] dark:bg-[#D4FF00]/15 dark:text-[#D4FF00] shadow-xs"
                        : "border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0A0A0A] text-slate-600 dark:text-slate-400 hover:border-slate-400"
                    }`}
                  >
                    {g}
                  </button>
                ))}
              </div>
            </div>

            {/* Target Audience */}
            <div>
              <label className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2">
                Target Demographics
              </label>
              <select
                value={audience}
                onChange={(e) => setAudience(e.target.value)}
                className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0A0A0A] px-4 py-3 text-sm text-slate-900 dark:text-white font-sans outline-none focus:border-indigo-500 dark:focus:border-[#D4FF00] transition-colors cursor-pointer"
              >
                {audiences.map((a) => (
                  <option key={a} value={a}>
                    {a}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Column 2: Investment Parameters */}
          <div className="space-y-6">
            <div className="border-b border-slate-200 dark:border-white/10 pb-3">
              <h3 className="text-lg font-serif font-normal text-slate-900 dark:text-white">
                2. Investment <span className="font-serif italic text-indigo-600 dark:text-[#D4FF00]">Parameters</span>
              </h3>
              <p className="text-xs font-mono text-slate-500 dark:text-slate-400 uppercase tracking-wider mt-1">
                Budget cap & flighting timeline
              </p>
            </div>

            {/* Total Campaign Budget */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                  Total Budget Cap (₹)
                </label>
                <span className="text-sm font-mono font-extrabold text-indigo-600 dark:text-[#D4FF00]">
                  ₹{Number(budget).toLocaleString()}
                </span>
              </div>
              <input
                type="number"
                min="10000"
                step="10000"
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                placeholder="Enter budget e.g. 250000"
                className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0A0A0A] px-4 py-3 text-sm text-slate-900 dark:text-white font-mono outline-none focus:border-indigo-500 dark:focus:border-[#D4FF00] transition-colors mb-3"
              />

              {/* Quick Preset Chips */}
              <div className="flex flex-wrap gap-2">
                {budgetPresets.map((preset) => (
                  <button
                    key={preset.value}
                    type="button"
                    onClick={() => setBudget(preset.value)}
                    className={`px-3 py-1.5 rounded-lg border text-xs font-mono font-bold uppercase tracking-wider transition-all cursor-pointer ${
                      Number(budget) === preset.value
                        ? "border-indigo-600 bg-indigo-600 text-white dark:border-[#D4FF00] dark:bg-[#D4FF00] dark:text-black"
                        : "border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:border-indigo-400 dark:hover:border-[#D4FF00]/40"
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Campaign Duration */}
            <div>
              <label className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2">
                Campaign Flight Duration
              </label>
              <div className="grid grid-cols-3 gap-3">
                {durationOptions.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setDuration(opt.value)}
                    className={`px-3 py-3 rounded-xl border text-xs font-mono font-bold uppercase tracking-wider transition-all cursor-pointer ${
                      duration === opt.value
                        ? "border-indigo-600 bg-indigo-50 text-indigo-700 dark:border-[#D4FF00] dark:bg-[#D4FF00]/15 dark:text-[#D4FF00]"
                        : "border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0A0A0A] text-slate-600 dark:text-slate-400 hover:border-slate-400"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Form Submit CTA */}
        <div className="pt-4 border-t border-slate-200 dark:border-white/10 flex justify-end">
          <button
            type="submit"
            className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-indigo-600 text-white dark:bg-[#D4FF00] dark:text-black font-mono text-xs font-bold uppercase tracking-widest shadow-lg hover:bg-indigo-500 dark:hover:bg-[#c6ff00] hover:shadow-indigo-600/30 dark:hover:shadow-[0_0_25px_rgba(212,255,0,0.4)] transition-all cursor-pointer flex items-center justify-center gap-2"
          >
            <span>Generate Strategy Plan</span>
            <span>🚀</span>
          </button>
        </div>
      </form>

      {/* Results Deck Section */}
      {planResult && (
        <section id="strategy-results" className="space-y-8 animate-fade-in pt-4">
          {/* Toast Notification */}
          {addedToast && (
            <div className="fixed bottom-6 right-6 z-50 rounded-2xl border border-indigo-600 bg-indigo-50 text-indigo-900 dark:border-[#D4FF00] dark:bg-[#0A0A0A] dark:text-white p-4 shadow-2xl flex items-center gap-3 font-mono text-xs uppercase tracking-wider animate-bounce">
              <span className="text-xl">⚡</span>
              <span>Items Added to Strategy Bag!</span>
              <button
                onClick={() => setIsBagOpen(true)}
                className="ml-2 text-indigo-600 dark:text-[#D4FF00] underline font-bold cursor-pointer"
              >
                View Bag →
              </button>
            </div>
          )}

          {/* High-Level Campaign Summary Banner */}
          <div className="rounded-3xl border border-slate-200 dark:border-[#D4FF00]/30 bg-white dark:bg-[#121212] p-6 sm:p-8 shadow-2xl backdrop-blur-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 h-40 w-40 rounded-full bg-indigo-500/10 dark:bg-[#D4FF00]/10 blur-3xl pointer-events-none"></div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div>
                <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">
                  Target Sector
                </span>
                <p className="text-lg font-serif text-slate-900 dark:text-white mt-0.5">{planResult.summary.sector}</p>
              </div>

              <div>
                <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">
                  Projected Reach
                </span>
                <p className="text-xl font-mono font-extrabold text-indigo-600 dark:text-[#D4FF00] mt-0.5">
                  {planResult.summary.projectedReach}
                </p>
              </div>

              <div>
                <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">
                  Total Impressions
                </span>
                <p className="text-xl font-mono font-bold text-slate-900 dark:text-white mt-0.5">
                  {planResult.summary.estimatedImpressions}
                </p>
              </div>

              <div>
                <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">
                  Total Campaign Investment
                </span>
                <p className="text-2xl font-mono font-extrabold text-indigo-600 dark:text-[#D4FF00] mt-0.5">
                  ₹{planResult.summary.totalBudget.toLocaleString()}
                </p>
              </div>
            </div>
          </div>

          {/* Package Switcher Tabs */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {planResult.packages.map((pkg) => {
              const isSelected = activePackageId === pkg.id;
              return (
                <div
                  key={pkg.id}
                  onClick={() => setActivePackageId(pkg.id)}
                  className={`rounded-2xl border p-5 transition-all cursor-pointer relative flex flex-col justify-between ${
                    isSelected
                      ? "border-indigo-600 bg-indigo-50 dark:border-[#D4FF00] dark:bg-zinc-900 text-slate-900 dark:text-white shadow-md dark:shadow-[0_0_20px_rgba(212,255,0,0.15)]"
                      : "border-slate-200 dark:border-white/10 bg-white dark:bg-[#0A0A0A] hover:border-slate-400 dark:hover:border-white/20 text-slate-700 dark:text-slate-300"
                  }`}
                >
                  <div>
                    <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-indigo-700 bg-indigo-100 border border-indigo-200 dark:text-[#D4FF00] dark:bg-[#D4FF00]/10 dark:border-[#D4FF00]/30 px-2.5 py-0.5 inline-block mb-3">
                      {pkg.badge}
                    </span>
                    <h4 className="text-xl font-serif font-normal text-slate-900 dark:text-white">
                      {pkg.name}
                    </h4>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 line-clamp-2">
                      {pkg.tagline}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-200 dark:border-white/10 flex items-center justify-between">
                    <span className="font-mono text-sm font-extrabold text-indigo-600 dark:text-[#D4FF00]">
                      ₹{pkg.totalCost.toLocaleString()}
                    </span>
                    <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                      {pkg.items.length} Slots &rarr;
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Active Package Itemized Slot Cards */}
          {activePackage && (
            <div className="rounded-3xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#121212] p-6 sm:p-8 shadow-2xl space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-200 dark:border-white/10 pb-4 gap-4">
                <div>
                  <h4 className="text-2xl font-serif text-slate-900 dark:text-white">
                    {activePackage.name} <span className="font-serif italic text-indigo-600 dark:text-[#D4FF00]">Slots</span>
                  </h4>
                  <p className="text-xs font-mono text-slate-500 dark:text-slate-400 uppercase tracking-wider mt-1">
                    Itemized placements optimized for {planResult.summary.goal}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleAddStrategyToBag(activePackage.items)}
                  className="px-6 py-3 rounded-xl bg-indigo-600 text-white dark:bg-[#D4FF00] dark:text-black font-mono text-xs font-bold uppercase tracking-wider shadow-md hover:bg-indigo-500 dark:hover:bg-[#c6ff00] hover:shadow-indigo-600/30 dark:hover:shadow-[0_0_20px_rgba(212,255,0,0.4)] transition-all cursor-pointer flex items-center gap-2"
                >
                  <span>+ Add Entire Strategy to Bag</span>
                  <span>🛍️</span>
                </button>
              </div>

              {/* Item Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {activePackage.items.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex gap-4 rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-black p-4 hover:border-indigo-500/40 dark:hover:border-[#D4FF00]/40 transition-all"
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-24 h-24 rounded-xl object-cover flex-shrink-0"
                    />
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-[9px] font-extrabold uppercase tracking-widest text-indigo-700 bg-indigo-50 border border-indigo-200 dark:text-[#D4FF00] dark:bg-[#D4FF00]/10 dark:border-[#D4FF00]/30 px-2 py-0.5">
                            {item.subCategory || item.category}
                          </span>
                          <span className="font-mono text-[10px] text-slate-500 dark:text-slate-400">
                            {item.allocatedDuration}
                          </span>
                        </div>
                        <h5 className="text-base font-serif font-normal text-slate-900 dark:text-white mt-1.5 line-clamp-1">
                          {item.title}
                        </h5>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 line-clamp-1">
                          📍 {item.location}
                        </p>
                      </div>

                      <div className="mt-3 pt-2 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
                        <span className="font-mono text-xs font-extrabold text-indigo-600 dark:text-[#D4FF00]">
                          ₹{item.allocatedCost.toLocaleString()}
                        </span>
                        <button
                          type="button"
                          onClick={() => addToBag(item)}
                          className={`text-[10px] font-mono font-bold uppercase tracking-wider px-3 py-1 rounded-lg cursor-pointer transition-all ${
                            isInBag(item.id)
                              ? "bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700"
                              : "bg-indigo-600 text-white hover:bg-indigo-500 dark:bg-[#D4FF00] dark:text-black dark:hover:bg-[#c6ff00]"
                          }`}
                        >
                          {isInBag(item.id) ? "✓ In Bag" : "+ Add"}
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Toggle "Explore All Inventory Matches" Grid */}
          <div className="pt-4 border-t border-slate-200 dark:border-white/10 text-center">
            <button
              type="button"
              onClick={() => setShowAllMatchingGrid(!showAllMatchingGrid)}
              className="font-mono text-xs uppercase tracking-wider text-slate-700 hover:text-slate-900 bg-slate-100 border border-slate-200 dark:text-slate-400 dark:hover:text-white dark:bg-slate-900 dark:border-white/10 dark:hover:border-[#D4FF00]/50 px-6 py-3 rounded-xl transition-all cursor-pointer inline-flex items-center gap-2"
            >
              <span>{showAllMatchingGrid ? "Hide Manual Inventory Matches" : "Explore All Inventory Matches"}</span>
              <span>{showAllMatchingGrid ? "▲" : "▼"}</span>
            </button>

            {showAllMatchingGrid && (
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 text-left animate-fade-in">
                {planResult.allMatchingAssets.map((asset) => (
                  <div
                    key={asset.id}
                    className="flex flex-col justify-between rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#121212] p-5 hover:border-indigo-500/40 dark:hover:border-[#D4FF00]/40 transition-all"
                  >
                    <div>
                      <img
                        src={asset.image}
                        alt={asset.title}
                        className="w-full h-40 rounded-xl object-cover mb-3"
                      />
                      <span className="font-mono text-[10px] font-extrabold uppercase tracking-widest text-indigo-700 bg-indigo-50 border border-indigo-200 dark:text-[#D4FF00] dark:bg-[#D4FF00]/10 dark:border-[#D4FF00]/30 px-2 py-0.5">
                        {asset.category}
                      </span>
                      <h5 className="text-lg font-serif font-normal text-slate-900 dark:text-white mt-2">
                        {asset.title}
                      </h5>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                        📍 {asset.location}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
                      <span className="font-mono text-sm font-extrabold text-indigo-600 dark:text-[#D4FF00]">
                        ₹{asset.price.toLocaleString()}/mo
                      </span>
                      <button
                        type="button"
                        onClick={() => addToBag(asset)}
                        className={`text-xs font-mono font-bold uppercase tracking-wider px-3 py-1.5 rounded-lg cursor-pointer transition-all ${
                          isInBag(asset.id)
                            ? "bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700"
                            : "bg-indigo-600 text-white hover:bg-indigo-500 dark:bg-[#D4FF00] dark:text-black dark:hover:bg-[#c6ff00]"
                        }`}
                      >
                        {isInBag(asset.id) ? "✓ Added" : "+ Add"}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      )}
    </div>
  );
}
