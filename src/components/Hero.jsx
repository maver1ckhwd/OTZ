"use client";

import React from "react";
import Logo from "@/components/Logo";

export default function Hero({
  searchQuery,
  setSearchQuery,
  locationQuery,
  setLocationQuery,
}) {
  const handleSearchSubmit = (e) => {
    e.preventDefault();
  };

  return (
    <section className="relative overflow-hidden bg-midnight text-white transition-colors duration-300 py-16">
      {/* Background radial obsidian glow effects */}
      <div className="absolute top-1/4 left-1/2 -z-10 h-[450px] w-[650px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-amp/[0.12] blur-[140px]"></div>

      <div className="flex flex-col items-center justify-center text-center px-4 py-12 bg-midnight text-white">
        {/* OFFICIAL WORDMARK LOGO */}
        <div className="mb-6 flex items-center justify-center">
          <Logo size="xl" className="text-white" />
        </div>

        {/* MAIN HEADLINE */}
        <h1 className="font-display font-bold text-4xl sm:text-6xl lg:text-7xl text-white leading-[1.05] tracking-tight mb-6">
          The New Age <span className="font-display italic text-amp font-extrabold">Marketing Enablement</span>
          <br />
          Engine.
        </h1>

        {/* SUB-HEADLINE USING SPACE MONO */}
        <p className="font-mono text-xs md:text-sm tracking-[0.2em] text-slate-400 max-w-2xl mx-auto uppercase mb-10 leading-relaxed">
          PRECISION MEDIA BUYING, INTELLIGENT CAMPAIGN PLANNING, & VERIFIED EXECUTION.
        </p>

        {/* SEARCH PILL CONTAINER */}
        <form onSubmit={handleSearchSubmit} className="w-full max-w-2xl bg-midnight/90 border border-white/10 rounded-2xl sm:rounded-full p-2 flex flex-col sm:flex-row items-center gap-2 shadow-2xl transition-all">
          <div className="flex-1 flex items-center gap-2 px-4 sm:border-r border-white/10 text-sm text-slate-400 w-full py-1.5 sm:py-0">
            <span className="text-amp">🔍</span>
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search media (e.g. Bandra Sea Link)" 
              className="bg-transparent text-white w-full focus:outline-none text-xs md:text-sm placeholder:text-slate-500 font-sans"
            />
          </div>
          <div className="flex-1 flex items-center gap-2 px-4 text-sm text-slate-400 w-full py-1.5 sm:py-0">
            <span className="text-amp">📍</span>
            <input 
              type="text" 
              value={locationQuery}
              onChange={(e) => setLocationQuery(e.target.value)}
              placeholder="Enter Location (e.g. Mumbai, Delhi)" 
              className="bg-transparent text-white w-full focus:outline-none text-xs md:text-sm placeholder:text-slate-500 font-sans"
            />
          </div>
          <button type="submit" className="w-full sm:w-auto bg-amp text-midnight font-mono text-xs font-bold uppercase tracking-wider rounded-xl sm:rounded-full h-[44px] min-h-[44px] px-8 hover:bg-[#A6DC00] focus-visible:ring-2 focus-visible:ring-amp focus-visible:ring-offset-2 transition-all cursor-pointer flex items-center justify-center">
            SEARCH
          </button>
        </form>
      </div>
    </section>
  );
}
