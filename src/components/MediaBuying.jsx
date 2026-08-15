"use client";

import React, { useState, useMemo } from "react";
import mockAdverts from "@/data/mockAdverts.json";
import { getRecommendedListings } from "@/utils/recommendationEngine";
import { useBag } from "@/context/BagContext";

// 5 Parent Domain Categories
const categoriesList = [
  {
    id: "MASS-MEDIA",
    name: "MASS-MEDIA",
    icon: "📺",
    badge: "Mass Reach Channels",
    description: "Broad-scale broadcast channels: Radio, Television, Print Newspapers & Cinema Screens.",
  },
  {
    id: "EVENTS",
    name: "EVENTS",
    icon: "🎪",
    badge: "Expos & Venue IP",
    description: "Physical activations: Trade show exhibition booths, mall atrium standees & venue sponsorships.",
  },
  {
    id: "DIGITAL",
    name: "DIGITAL",
    icon: "💻",
    badge: "Web & Social Networks",
    description: "Digital display, web portals, social video interstitials, search ads & native content.",
  },
  {
    id: "BTL",
    name: "BTL",
    icon: "🏬",
    badge: "OOH, Transit & Local",
    description: "Below-the-line physical touchpoints: Billboards, Airport terminals & Transit wraps.",
  },
  {
    id: "MOBILE",
    name: "MOBILE",
    icon: "📱",
    badge: "App-First & In-App Ads",
    description: "Mobile-native placements: In-App video interstitials, audio ads & swipe cards.",
  },
];

// Sub-Channels mapping per parent category
const subChannelsMap = {
  "MASS-MEDIA": [
    { id: "RADIO", name: "RADIO", title: "Radio & Audio", icon: "📻", desc: "Radio Mirchi 98.3, Red FM 93.5, Big FM, Radio City & Podcasts" },
    { id: "TELEVISION", name: "TELEVISION", title: "Television & OTT", icon: "📺", desc: "Star Plus, Sun TV, Zee TV, Star Vijay & Primetime TV" },
    { id: "PRINT", name: "PRINT", title: "Print Media", icon: "📰", desc: "Times of India, Economic Times, Hindustan Times & Magazines" },
    { id: "CINEMA", name: "CINEMA", title: "Cinema Screens", icon: "🎬", desc: "PVR Inox Gold Class pre-show spots & Cinepolis VIP Lounge" },
  ],
  "EVENTS": [
    { id: "EVENTS_EXPOS", name: "EVENTS_EXPOS", title: "Expos & Venue IP", icon: "🎪", desc: "Pragati Maidan Tech Expo Booths, Mall Atrium Standees & Venues" },
  ],
  "DIGITAL": [
    { id: "DIGITAL_ADS", name: "DIGITAL_ADS", title: "Digital & Social Platforms", icon: "💻", desc: "Disney+ Hotstar IPL, YouTube Shorts, Meta Instagram & LinkedIn" },
    { id: "WEB_DISPLAY", name: "WEB_DISPLAY", title: "Web & News Display", icon: "🌐", desc: "Inshorts App, Moneycontrol, LiveMint & Economic Times Prime" },
  ],
  "BTL": [
    { id: "OUTDOOR", name: "OUTDOOR", title: "Out of Home (OOH)", icon: "🛣️", desc: "Bandra Worli Sea Link Billboard, Expressways & LED Walls" },
    { id: "AIRPORT", name: "AIRPORT", title: "Airport & Transit", icon: "🛫", desc: "Delhi Airport T3, Bengaluru Airport T2 & IndiGo Seat-backs" },
    { id: "BTL_LOCAL", name: "BTL_LOCAL", title: "BTL & Local Branding", icon: "🏬", desc: "BMTC Bus Wraps, Mumbai Metro Line 1 & Food Court Branding" },
  ],
  "MOBILE": [
    { id: "IN_APP", name: "IN_APP", title: "In-App & Mobile Native", icon: "📱", desc: "Truecaller After-Call, Tinder Cards, Paytm Carousel & Spotify" },
  ],
};

const sectorOptions = [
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

const audienceOptions = [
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

export default function MediaBuying() {
  const { addToBag, isInBag } = useBag();

  // 1. Explicit React State Control (4-step Funnel State Machine)
  const [currentStep, setCurrentStep] = useState(1); // 1: Categories, 2: Sub-channels, 3: Matcher Form, 4: Ad Cards
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedSubChannel, setSelectedSubChannel] = useState(null);
  const [selectedSector, setSelectedSector] = useState('');
  const [selectedAudience, setSelectedAudience] = useState('');

  // Reset helper function to jump back to Step 1
  const handleReset = () => {
    setCurrentStep(1);
    setSelectedCategory(null);
    setSelectedSubChannel(null);
    setSelectedSector('');
    setSelectedAudience('');
  };

  // Filtered mockAdverts calculated ONLY for Step 4
  const filteredListings = useMemo(() => {
    if (currentStep !== 4 || !selectedSubChannel) return [];

    const subId = selectedSubChannel.toLowerCase();

    const subFiltered = mockAdverts.filter((item) => {
      const media = (item.mediaType || item.category || "").toLowerCase();
      const title = (item.name || item.title || "").toLowerCase();

      if (subId === "radio") {
        return media.includes("radio") || title.includes("fm") || title.includes("radio");
      } else if (subId === "television") {
        return media.includes("television") || media.includes("tv") || title.includes("star") || title.includes("zee") || title.includes("sun tv") || title.includes("aaj tak");
      } else if (subId === "print") {
        return media.includes("print") || title.includes("times of india") || title.includes("hindustan") || title.includes("economic times");
      } else if (subId === "cinema") {
        return media.includes("cinema") || title.includes("pvr") || title.includes("inox") || title.includes("cinepolis");
      } else if (subId === "outdoor") {
        return media.includes("outdoor") || title.includes("billboard") || title.includes("sea link");
      } else if (subId === "airport") {
        return media.includes("airport") || title.includes("airport") || title.includes("indigo");
      } else if (subId === "digital_ads" || subId === "web_display") {
        return media.includes("digital") || media.includes("mobile") || title.includes("hotstar") || title.includes("youtube");
      } else if (subId === "in_app") {
        return media.includes("mobile") || media.includes("digital") || title.includes("truecaller") || title.includes("spotify");
      } else if (subId === "btl_local") {
        return media.includes("btl") || title.includes("bus wrap") || title.includes("metro");
      } else if (subId === "events_expos") {
        return media.includes("events") || title.includes("exhibition") || title.includes("expo");
      }
      return media.includes(subId);
    });

    const pool = subFiltered.length > 0 ? subFiltered : mockAdverts;
    return getRecommendedListings(selectedSector, selectedAudience, pool);
  }, [currentStep, selectedSubChannel, selectedSector, selectedAudience]);

  return (
    <div className="w-full max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8 text-inkslate dark:text-white font-sans">
      {/* Top Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-midnight bg-amp border border-amp px-3 py-1 rounded-full">
            📊 Media Buying Marketplace
          </span>
          <h1 className="text-3xl sm:text-4xl font-sans font-bold tracking-tight text-inkslate dark:text-white mt-3">
            Media Buying <span className="text-amp italic">Marketplace</span>
          </h1>
        </div>

        {currentStep > 1 && (
          <button
            onClick={handleReset}
            className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-mono font-bold text-inkslate dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer border border-border dark:border-white/10 w-fit"
          >
            Reset / Change Channel
          </button>
        )}
      </div>

      {/* 4. BREADCRUMB NAVIGATION & RESET (Shown on Steps 2, 3, and 4) */}
      {currentStep > 1 && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 p-4 rounded-2xl bg-slate-100 dark:bg-midnight border border-border dark:border-white/10 font-mono shadow-xs">
          <div className="text-xs font-mono uppercase text-cobalt dark:text-amp font-bold flex flex-wrap items-center gap-2">
            <span>Media Buying</span>
            {selectedCategory && <span>&gt; {selectedCategory}</span>}
            {selectedSubChannel && <span>&gt; {selectedSubChannel}</span>}
            {currentStep === 4 && selectedSector && <span>&gt; {selectedSector} MATCH</span>}
          </div>

          <button
            onClick={handleReset}
            className="px-3.5 py-1.5 rounded-xl bg-slate-200 dark:bg-slate-800 text-xs font-mono font-bold text-inkslate dark:text-slate-200 hover:bg-slate-300 dark:hover:bg-slate-700 transition-colors cursor-pointer w-fit"
          >
            Reset / Change Channel
          </button>
        </div>
      )}

      {/* STEP 1: TOP CATEGORY SELECTION (Render ONLY the 5 domain cards when currentStep === 1) */}
      {currentStep === 1 && (
        <div className="space-y-6 animate-fade-in">
          <div>
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-cobalt dark:text-amp">
              Step 1 of 4 • Select Top Category Domain
            </span>
            <h2 className="text-2xl font-bold font-sans text-inkslate dark:text-white mt-1">
              Select Top Media Category
            </h2>
            <p className="text-xs font-mono text-inkslate-secondary dark:text-slate-400 mt-1">
              Choose a top category domain to begin your sequential discovery path.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {categoriesList.map((cat) => (
              <div
                key={cat.id}
                onClick={() => {
                  setSelectedCategory(cat.id);
                  setCurrentStep(2);
                }}
                className="group relative flex flex-col justify-between rounded-2xl p-6 border border-border dark:border-white/10 bg-cardwhite dark:bg-midnight/90 hover:border-amp hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer overflow-hidden"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-800 text-2xl group-hover:scale-110 transition-transform">
                      {cat.icon}
                    </div>
                    <span className="rounded-full bg-slate-100 dark:bg-slate-800 text-inkslate-secondary dark:text-slate-300 font-mono text-[9px] font-bold uppercase tracking-wider px-2.5 py-1">
                      {cat.badge}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-inkslate dark:text-white group-hover:text-cobalt dark:group-hover:text-amp transition-colors">
                    {cat.name}
                  </h3>

                  <p className="text-xs text-inkslate-secondary dark:text-slate-400 mt-2 leading-relaxed">
                    {cat.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-border dark:border-white/10 flex items-center justify-between font-mono text-xs text-cobalt dark:text-amp font-bold">
                  <span>Explore Sub-Channels</span>
                  <span>Select &rarr;</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* STEP 2: SUB-CHANNEL SELECTION (Shown ONLY if currentStep === 2) */}
      {currentStep === 2 && selectedCategory && subChannelsMap[selectedCategory] && (
        <div className="space-y-6 mb-10 animate-fade-in">
          <div className="flex items-center justify-between">
            <div>
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-cobalt dark:text-amp">
                Step 2 of 4 • Select Sub-Channel
              </span>
              <h2 className="text-2xl font-bold font-sans text-inkslate dark:text-white mt-1">
                Choose Sub-Channel under {selectedCategory}
              </h2>
            </div>

            <button
              onClick={() => {
                setCurrentStep(1);
                setSelectedSubChannel(null);
              }}
              className="text-xs font-mono font-bold text-cobalt dark:text-amp hover:underline cursor-pointer"
            >
              ← Back to Categories
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {subChannelsMap[selectedCategory].map((sub) => (
              <div
                key={sub.id}
                onClick={() => {
                  setSelectedSubChannel(sub.id);
                  setCurrentStep(3);
                }}
                className="group relative flex flex-col justify-between rounded-2xl p-6 border border-border dark:border-white/10 bg-cardwhite dark:bg-midnight/90 hover:border-amp hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer overflow-hidden"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-800 text-xl group-hover:scale-110 transition-transform">
                      {sub.icon}
                    </div>
                    <span className="rounded-full bg-slate-100 dark:bg-slate-800 text-inkslate-secondary dark:text-slate-300 font-mono text-[9px] font-bold uppercase tracking-wider px-2.5 py-1">
                      {sub.name}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-inkslate dark:text-white group-hover:text-cobalt dark:group-hover:text-amp transition-colors">
                    {sub.title}
                  </h3>

                  <p className="text-xs text-inkslate-secondary dark:text-slate-400 mt-2 leading-relaxed">
                    {sub.desc}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-border dark:border-white/10 text-right font-mono text-xs text-cobalt dark:text-amp font-bold">
                  Configure Matcher &rarr;
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* STEP 3: CONFIGURE CAMPAIGN MATCHER (Shown ONLY if currentStep === 3) */}
      {currentStep === 3 && selectedSubChannel && (
        <div className="mb-10 animate-fade-in">
          <div className="rounded-3xl border border-border bg-cardwhite p-8 shadow-xl dark:border-white/10 dark:bg-midnight/90 space-y-8">
            <div className="border-b border-border dark:border-white/10 pb-6">
              <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-cobalt dark:text-amp">
                <span>🎯</span>
                <span>[{selectedSubChannel}] CAMPAIGN MATCHER</span>
              </div>
              <h3 className="text-2xl font-sans font-bold text-inkslate dark:text-white mt-1">
                [{selectedSubChannel}] CAMPAIGN MATCHER: Configure Your Campaign Match
              </h3>
              <p className="text-xs font-mono uppercase tracking-wider text-inkslate-secondary dark:text-slate-400 mt-1">
                Select your business vertical matrix mapping to unlock the best-fit advertisement placements.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Dropdown 1: PRODUCT SECTOR */}
              <div className="space-y-3 font-mono">
                <label htmlFor="sector-select" className="block text-xs uppercase tracking-wider font-bold text-inkslate dark:text-slate-300">
                  PRODUCT SECTOR
                </label>
                <select
                  id="sector-select"
                  value={selectedSector}
                  onChange={(e) => setSelectedSector(e.target.value)}
                  className="w-full rounded-2xl border border-border bg-gridwhite px-4 py-3.5 text-xs text-inkslate outline-none focus:border-amp dark:focus:border-amp dark:border-white/10 dark:bg-midnight dark:text-slate-200 cursor-pointer"
                >
                  <option value="">Select Product Sector...</option>
                  {sectorOptions.map((sec) => (
                    <option key={sec} value={sec}>
                      {sec}
                    </option>
                  ))}
                </select>
              </div>

              {/* Dropdown 2: TARGET AUDIENCE */}
              <div className="space-y-3 font-mono">
                <label htmlFor="audience-select" className="block text-xs uppercase tracking-wider font-bold text-inkslate dark:text-slate-300">
                  TARGET AUDIENCE
                </label>
                <select
                  id="audience-select"
                  value={selectedAudience}
                  onChange={(e) => setSelectedAudience(e.target.value)}
                  className="w-full rounded-2xl border border-border bg-gridwhite px-4 py-3.5 text-xs text-inkslate outline-none focus:border-amp dark:focus:border-amp dark:border-white/10 dark:bg-midnight dark:text-slate-200 cursor-pointer"
                >
                  <option value="">Select Target Audience...</option>
                  {audienceOptions.map((aud) => (
                    <option key={aud} value={aud}>
                      {aud}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Step 3 CTA Button */}
            <div className="pt-4 border-t border-border dark:border-white/10">
              <button
                type="button"
                disabled={!selectedSector || !selectedAudience}
                onClick={() => setCurrentStep(4)}
                className={`w-full rounded-2xl px-6 py-4 text-xs font-mono font-extrabold uppercase tracking-wider shadow-lg transition-all cursor-pointer flex items-center justify-center gap-2 ${
                  selectedSector && selectedAudience
                    ? "bg-amp text-midnight font-extrabold hover:bg-[#A6DC00] shadow-amp/30 hover:shadow-xl hover:scale-[1.005]"
                    : "bg-slate-200 dark:bg-slate-800 text-slate-400 dark:text-slate-600 cursor-not-allowed shadow-none"
                }`}
              >
                <span>🔍</span> REVEAL MATCHING AD SLOTS
              </button>
            </div>
          </div>
        </div>
      )}

      {/* STEP 4: RELEVANT AD CARDS (Strictly Hidden if currentStep < 4) */}
      {currentStep === 4 && (
        <div className="space-y-6 animate-fade-in">
          <div className="flex items-center justify-between mb-2 font-mono text-xs text-inkslate-secondary dark:text-slate-400">
            <span>
              Showing <strong>{filteredListings.length}</strong> matching ad slots for{" "}
              <strong>{selectedSubChannel}</strong> ({selectedSector})
            </span>
            <span className="text-cobalt dark:text-amp font-bold">
              {filteredListings.filter((i) => i.isRecommended).length} Recommended Strategy Matches
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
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
                      <div className="flex items-start justify-between gap-2 mb-3">
                        <span className="rounded-full bg-slate-100 dark:bg-slate-800 text-inkslate dark:text-slate-200 border border-border dark:border-white/10 font-mono text-[10px] font-bold uppercase tracking-wider px-3 py-1">
                          {item.mediaType || selectedSubChannel}
                        </span>

                        {item.isRecommended && (
                          <span className="rounded-full bg-amp text-midnight font-mono text-[9px] font-extrabold uppercase tracking-wider px-2.5 py-1 shadow-md shadow-amp/30 animate-pulse flex items-center gap-1">
                            <span>⭐</span> Recommended ({item.recommendationScore}%)
                          </span>
                        )}
                      </div>

                      <h3 className="text-base font-sans font-bold text-inkslate dark:text-white group-hover:text-cobalt dark:group-hover:text-amp transition-colors">
                        {item.name || item.title}
                      </h3>

                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-inkslate-secondary dark:text-slate-400 mt-2">
                        <span className="flex items-center gap-1 text-cobalt dark:text-amp font-bold">
                          📍 {item.geography || item.location}
                        </span>
                        <span>•</span>
                        <span>Audience: <strong>{item.targetAudience}</strong></span>
                      </div>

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

                      <div className="mt-4 pt-3 border-t border-border dark:border-white/10 flex items-center justify-between text-xs font-mono">
                        <span className="text-inkslate-secondary dark:text-slate-300 font-semibold">
                          👁️ {item.reach}
                        </span>
                        <span className="text-[10px] text-cobalt dark:text-blue-400 bg-cobalt/10 border border-cobalt/20 px-2 py-0.5 rounded-full font-bold">
                          ✓ {item.source || "Verified"}
                        </span>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-border dark:border-white/10 flex items-center justify-between">
                      <div>
                        <span className="block text-[10px] font-mono text-inkslate-secondary uppercase tracking-wider font-bold">
                          {item.pricingModel || "Rate"}
                        </span>
                        <span className="text-base font-mono font-extrabold text-inkslate dark:text-amp">
                          {item.priceBand || `₹${(item.price || 50000).toLocaleString()}`}
                        </span>
                      </div>

                      <button
                        type="button"
                        disabled={itemInBag}
                        onClick={() => {
                          if (!itemInBag) {
                            addToBag({
                              id: item.id,
                              title: item.name || item.title,
                              category: item.mediaType || selectedSubChannel,
                              subCategory: item.mediaType || selectedSubChannel,
                              price: parseInt((item.priceBand || "").replace(/[^0-9]/g, "")) || item.price || 50000,
                              location: item.geography || item.location,
                              reach: item.reach,
                              image: item.image || "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=800",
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
        </div>
      )}
    </div>
  );
}
