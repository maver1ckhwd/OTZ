"use client";

import React from "react";

const domains = [
  { name: "National OOH Network", icon: "🏙️", badge: "5,000+ Screens" },
  { name: "Premium OTT Platforms", icon: "🍿", badge: "80M+ Monthly Reach" },
  { name: "Metro Transit Ads", icon: "🚆", badge: "12 Metro Lines" },
  { name: "Digital Radio", icon: "🎙️", badge: "Pan-India Broadcast" },
  { name: "Commercial Malls & Hubs", icon: "🛍️", badge: "Top 50 Premium Malls" },
  { name: "Cinema Screen Network", icon: "🎬", badge: "PVR & INOX Inventory" },
  { name: "Airport Digital Screens", icon: "✈️", badge: "Major Metro Terminals" },
  { name: "High-Impact DOOH", icon: "⚡", badge: "Real-time Programmatic" },
];

export default function MarqueeTicker() {
  // Duplicate array to ensure a seamless infinite loop animation
  const tickerItems = [...domains, ...domains];

  return (
    <div className="w-full border-y border-slate-200/80 bg-slate-100/60 dark:border-white/10 dark:bg-[#0A0A0A] py-3.5 overflow-hidden backdrop-blur-md relative select-none">
      {/* Edge gradient masks for smooth fade */}
      <div className="pointer-events-none absolute left-0 top-0 bottom-0 z-10 w-20 bg-gradient-to-r from-slate-50 dark:from-[#0A0A0A] to-transparent"></div>
      <div className="pointer-events-none absolute right-0 top-0 bottom-0 z-10 w-20 bg-gradient-to-l from-slate-50 dark:from-[#0A0A0A] to-transparent"></div>

      {/* Marquee Track */}
      <div className="flex items-center">
        <div className="animate-marquee flex items-center gap-6">
          {tickerItems.map((item, index) => (
            <div
              key={index}
              className="flex items-center gap-2.5 rounded-lg border border-slate-200 bg-white px-4 py-2 shadow-xs dark:border-white/10 dark:bg-[#121212] transition-all duration-300 hover:border-indigo-500/40 dark:hover:border-[#D4FF00]/50 flex-shrink-0"
            >
              <span className="text-base">{item.icon}</span>
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-800 dark:text-slate-200">
                {item.name}
              </span>
              <span className="rounded-none border border-indigo-200 bg-indigo-50 text-indigo-700 dark:border-slate-800 dark:bg-[#D4FF00]/10 dark:text-[#D4FF00] px-2 py-0.5 text-[10px] font-mono font-extrabold uppercase tracking-widest">
                {item.badge}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
