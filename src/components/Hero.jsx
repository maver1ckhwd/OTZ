"use client";

import React from "react";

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
    <section className="relative overflow-hidden bg-white dark:bg-[#080808] transition-colors duration-300 py-16">
      {/* Background radial obsidian glow effects */}
      <div className="absolute top-1/4 left-1/2 -z-10 h-[450px] w-[650px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-500/[0.05] dark:bg-[#D4FF00]/[0.04] blur-[140px]"></div>

      <div className="flex flex-col items-center justify-center text-center px-4 py-12 bg-white dark:bg-[#080808] transition-colors duration-300">
        {/* LOGO */}
        <div className="mb-6 flex items-center justify-center">
          <span className="text-7xl md:text-9xl tracking-tight text-slate-900 dark:text-white font-sans font-bold select-none">
            OT<span className="font-serif italic font-bold text-indigo-600 dark:text-[#D4FF00]">Z</span>
          </span>
        </div>

        {/* MAIN HEADLINE USING INSTRUMENT SERIF */}
        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-slate-900 dark:text-white font-normal leading-[1.05] tracking-tight mb-6">
          The New Age <span className="font-serif italic text-indigo-600 dark:text-[#D4FF00]">Marketing Enablement</span>
          <br />
          Engine.
        </h1>

        {/* SUB-HEADLINE USING SPACE MONO */}
        <p className="font-mono text-xs md:text-sm tracking-[0.2em] text-slate-500 dark:text-slate-400 max-w-2xl mx-auto uppercase mb-10 leading-relaxed">
          PRECISION MEDIA BUYING, INTELLIGENT CAMPAIGN PLANNING, & VERIFIED EXECUTION.
        </p>

        {/* SEARCH PILL CONTAINER */}
        <form onSubmit={handleSearchSubmit} className="w-full max-w-2xl bg-slate-100 dark:bg-[#121212] border border-slate-200 dark:border-white/10 rounded-2xl sm:rounded-full p-2 flex flex-col sm:flex-row items-center gap-2 shadow-2xl transition-all">
          <div className="flex-1 flex items-center gap-2 px-4 sm:border-r border-slate-200 dark:border-white/10 text-sm text-slate-400 w-full py-1.5 sm:py-0">
            <span className="text-indigo-600 dark:text-[#D4FF00]">🔍</span>
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search media (e.g. Bandra Sea Link)" 
              className="bg-transparent text-slate-900 dark:text-white w-full focus:outline-none text-xs md:text-sm placeholder:text-slate-400 dark:placeholder:text-slate-500 font-sans"
            />
          </div>
          <div className="flex-1 flex items-center gap-2 px-4 text-sm text-slate-400 w-full py-1.5 sm:py-0">
            <span className="text-indigo-600 dark:text-[#D4FF00]">📍</span>
            <input 
              type="text" 
              value={locationQuery}
              onChange={(e) => setLocationQuery(e.target.value)}
              placeholder="Enter Location (e.g. Mumbai, Delhi)" 
              className="bg-transparent text-slate-900 dark:text-white w-full focus:outline-none text-xs md:text-sm placeholder:text-slate-400 dark:placeholder:text-slate-500 font-sans"
            />
          </div>
          <button type="submit" className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-700 dark:bg-[#D4FF00] dark:hover:bg-[#c6ff00] text-white dark:text-black font-mono font-bold text-xs uppercase px-6 py-2.5 rounded-xl sm:rounded-full transition-all cursor-pointer">
            SEARCH
          </button>
        </form>
      </div>
    </section>
  );
}
