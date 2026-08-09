"use client";

import React, { useState } from "react";
import { CardFlip, CardFlipFront, CardFlipBack } from "@/components/ui/card-flip";

// Inline Lucide-style Icon Components
function InfoIcon({ className = "w-4 h-4" }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className={className}>
      <circle cx="12" cy="12" r="10" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 16v-4m0-4h.01" />
    </svg>
  );
}

function ArrowRightIcon({ className = "w-4 h-4" }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor" className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
    </svg>
  );
}

function XIcon({ className = "w-4 h-4" }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
  );
}

function TvIcon({ className = "w-5 h-5" }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className={className}>
      <rect width="20" height="15" x="2" y="7" rx="2" />
      <polyline points="17 2 12 7 7 2" />
    </svg>
  );
}

function CalendarIcon({ className = "w-5 h-5" }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className={className}>
      <rect width="18" height="18" x="3" y="4" rx="2" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M16 2v4M8 2v4M3 10h18" />
    </svg>
  );
}

function GlobeIcon({ className = "w-5 h-5" }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className={className}>
      <circle cx="12" cy="12" r="10" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 2a14.5 14.5 0 000 20M12 2a14.5 14.5 0 010 20M2 12h20" />
    </svg>
  );
}

function MapPinIcon({ className = "w-5 h-5" }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0116 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function SmartphoneIcon({ className = "w-5 h-5" }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className={className}>
      <rect width="14" height="20" x="5" y="2" rx="2" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 18h.01" />
    </svg>
  );
}

const mediaCategories = [
  {
    id: "Mass-Media",
    title: "Mass-Media",
    desc: "TV, Radio, Print, Outdoor",
    Icon: TvIcon,
    badge: "6 Channels",
  },
  {
    id: "Events",
    title: "Events",
    desc: "Exhibitions, Seminars",
    Icon: CalendarIcon,
    badge: "5 Channels",
  },
  {
    id: "Digital",
    title: "Digital",
    desc: "PR, Web, Influencer, UGC",
    Icon: GlobeIcon,
    badge: "5 Channels",
  },
  {
    id: "BTL",
    title: "BTL",
    desc: "In-Transit, Malls, Societies",
    Icon: MapPinIcon,
    badge: "4 Channels",
  },
  {
    id: "Mobile",
    title: "Mobile",
    desc: "In-App, Broadcast",
    Icon: SmartphoneIcon,
    badge: "2 Channels",
  },
];

export default function MediaBuyingFlipCard({ onSelectCategory }) {
  const [isFlipped, setIsFlipped] = useState(false);

  const handleCategoryClick = (categoryId) => {
    setIsFlipped(false);
    if (onSelectCategory) {
      onSelectCategory(categoryId);
    }
  };

  return (
    <CardFlip isFlipped={isFlipped} className="w-full md:col-span-7 min-h-[420px]">
      {/* Front Face */}
      <CardFlipFront>
        <div className="group relative flex flex-col justify-between h-full rounded-3xl border border-slate-200/90 dark:border-white/10 bg-white/90 dark:bg-[#111726]/80 p-8 lg:p-10 shadow-xl backdrop-blur-lg transition-all duration-300 hover:border-indigo-500/50 hover:shadow-[0_0_30px_rgba(99,102,241,0.2)] overflow-hidden">
          {/* Glowing background accent */}
          <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-indigo-500/10 dark:bg-indigo-500/15 blur-3xl group-hover:bg-indigo-500/25 transition-all pointer-events-none"></div>

          <div>
            {/* Top Bar with Icon & Info Toggle Button */}
            <div className="flex items-center justify-between mb-8">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 dark:border dark:border-indigo-800/40 text-indigo-600 dark:text-indigo-400 text-3xl group-hover:scale-110 transition-transform duration-300">
                🛒
              </div>

              <div className="flex items-center gap-3">
                <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-700 dark:bg-indigo-950/80 dark:text-indigo-300 dark:border dark:border-indigo-800/40">
                  ⚡ Direct Catalog Access
                </span>
                {/* Info "i" Toggle Button */}
                <button
                  type="button"
                  title="View Media Categories"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsFlipped(true);
                  }}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-indigo-200 bg-indigo-50 text-indigo-700 dark:border-indigo-800/60 dark:bg-indigo-950/80 dark:text-indigo-300 hover:bg-indigo-600 hover:text-white dark:hover:bg-indigo-600 dark:hover:text-white shadow-xs transition-all duration-200 cursor-pointer"
                >
                  <InfoIcon className="w-4 h-4" />
                </button>
              </div>
            </div>

            <h3 className="text-2xl font-black text-slate-900 dark:text-white font-display group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
              Media Buying
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Instantly discover, compare, and reserve verified ad placements across billboards, transit, digital networks, and cinema spots in real-time.
            </p>

            {/* Micro-features pill list */}
            <div className="mt-6 flex flex-wrap gap-2">
              <span className="text-[11px] font-semibold text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-900 px-2.5 py-1 rounded-md">
                ✓ Instant Booking
              </span>
              <span className="text-[11px] font-semibold text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-900 px-2.5 py-1 rounded-md">
                ✓ Matrix Filter
              </span>
              <span className="text-[11px] font-semibold text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-900 px-2.5 py-1 rounded-md">
                ✓ 3-Way Compare
              </span>
            </div>
          </div>

          {/* Primary Action Button */}
          <div className="mt-10 border-t border-slate-100 dark:border-slate-800/80 pt-6">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setIsFlipped(true);
              }}
              className="w-full flex items-center justify-center gap-2 rounded-2xl bg-indigo-600 py-3 px-5 text-sm font-bold text-white shadow-md hover:bg-indigo-500 hover:shadow-indigo-600/30 transition-all duration-200 cursor-pointer"
            >
              <span>Explore Channels</span>
              <ArrowRightIcon className="w-4 h-4" />
            </button>
          </div>
        </div>
      </CardFlipFront>

      {/* Back Face */}
      <CardFlipBack>
        <div className="relative flex flex-col justify-between h-full rounded-3xl border border-slate-200/90 dark:border-white/10 bg-white/95 dark:bg-[#111726]/95 p-6 lg:p-8 shadow-xl backdrop-blur-lg overflow-hidden">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800/80 pb-3">
            <div>
              <h4 className="text-lg font-black font-display text-slate-900 dark:text-white flex items-center gap-2">
                <span>🛒</span> Select Media Category
              </h4>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">Choose a vertical to configure placements</p>
            </div>
            {/* Close Button */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setIsFlipped(false);
              }}
              className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 hover:bg-rose-500 hover:text-white dark:hover:bg-rose-600 dark:hover:text-white transition-all cursor-pointer"
            >
              <span>Close</span>
              <XIcon className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* 5 Clickable Category Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 my-3">
            {mediaCategories.map((cat) => {
              const { Icon } = cat;
              return (
                <div
                  key={cat.id}
                  onClick={() => handleCategoryClick(cat.id)}
                  className="group/cat flex items-center justify-between rounded-2xl border border-slate-200/80 bg-slate-50/80 p-3 hover:border-indigo-500 hover:bg-indigo-50/60 dark:border-slate-800 dark:bg-[#090D16]/80 dark:hover:border-indigo-500/70 dark:hover:bg-indigo-950/50 transition-all cursor-pointer shadow-xs"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-100/70 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-400 group-hover/cat:scale-110 transition-transform">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-black uppercase tracking-wider text-slate-900 dark:text-slate-100 group-hover/cat:text-indigo-600 dark:group-hover/cat:text-indigo-400 transition-colors">
                        {cat.title}
                      </p>
                      <p className="text-[10px] text-slate-500 dark:text-slate-400 line-clamp-1">
                        {cat.desc}
                      </p>
                    </div>
                  </div>
                  <span className="text-[10px] font-extrabold text-indigo-700 bg-indigo-50 border border-indigo-200/60 dark:text-indigo-300 dark:bg-indigo-950/80 dark:border-indigo-800/50 px-2 py-0.5 rounded-full flex-shrink-0">
                    {cat.badge} &rarr;
                  </span>
                </div>
              );
            })}
          </div>

          {/* Footer */}
          <div className="border-t border-slate-100 dark:border-slate-800/80 pt-3 flex items-center justify-between">
            <span className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">Or explore the full catalog grid</span>
            <button
              type="button"
              onClick={() => handleCategoryClick("Mass-Media")}
              className="text-xs font-extrabold text-indigo-600 dark:text-indigo-400 hover:underline underline-offset-2 cursor-pointer"
            >
              Full Catalog Grid &rarr;
            </button>
          </div>
        </div>
      </CardFlipBack>
    </CardFlip>
  );
}
