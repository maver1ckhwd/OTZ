"use client";

import React from "react";

export default function ForBrandsSection({ onExploreClick }) {
  return (
    <section className="py-16 md:py-24 border-t border-white/10 bg-midnight text-white transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block rounded-none border border-amp/30 bg-amp/10 text-amp px-3.5 py-1.5 text-xs font-mono font-extrabold uppercase tracking-widest mb-4">
            [ FOR BRANDS & ADVERTISERS ]
          </span>
          <h2 className="font-display text-2xl md:text-3xl font-bold text-amp mt-3 mb-2">
            Launch High-Impact Campaigns in Minutes
          </h2>
          <p className="text-white text-sm md:text-base max-w-xl mx-auto opacity-90 leading-relaxed">
            Eliminate opaque agency markups. Discover, plan, and execute multi-channel advertising with complete transparency.
          </p>
        </div>

        {/* 3 Feature Cards Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8 mb-12">
          {/* Feature 1: Unified Multi-Channel Catalog */}
          <div className="group relative md:col-span-4 flex flex-col justify-between rounded-2xl border border-white/10 bg-midnight/90 p-8 shadow-raised backdrop-blur-lg transition-all duration-[220ms] ease-out hover:border-amp/50 hover:shadow-floating hover:-translate-y-1 overflow-hidden">
            {/* Background Glow */}
            <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-amp/10 blur-2xl group-hover:scale-125 transition-all pointer-events-none"></div>
            
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amp/10 border border-amp/30 text-amp text-2xl mb-6 group-hover:scale-110 transition-transform">
                🌐
              </div>
              <h3 className="text-xl font-display font-bold tracking-tight text-white group-hover:text-amp transition-colors">
                Unified Multi-Channel Catalog
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                Access Mass-Media, Digital, BTL, Events, and Mobile ad slots from a single interface.
              </p>
            </div>

            <div className="mt-8 pt-4 border-t border-white/10 flex flex-wrap gap-1.5 font-mono text-[10px] uppercase tracking-wider text-slate-400">
              <span className="bg-midnight border border-white/10 px-2 py-0.5 rounded-full">Mass Media</span>
              <span className="bg-midnight border border-white/10 px-2 py-0.5 rounded-full">Digital</span>
              <span className="bg-midnight border border-white/10 px-2 py-0.5 rounded-full">BTL & Events</span>
            </div>
          </div>

          {/* Feature 2: Intelligent Campaign Planning */}
          <div className="group relative md:col-span-4 flex flex-col justify-between rounded-2xl border border-white/10 bg-midnight/90 p-8 shadow-raised backdrop-blur-lg transition-all duration-[220ms] ease-out hover:border-amp/50 hover:shadow-floating hover:-translate-y-1 overflow-hidden">
            <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-amp/10 blur-2xl group-hover:scale-125 transition-all pointer-events-none"></div>
            
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amp/10 border border-amp/30 text-amp text-2xl mb-6 group-hover:scale-110 transition-transform">
                🎯
              </div>
              <h3 className="text-xl font-display font-bold tracking-tight text-white group-hover:text-amp transition-colors">
                Intelligent Campaign Planning
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                Filter by product sector, target audience vertical, and custom budget caps to receive optimal media splits.
              </p>
            </div>

            <div className="mt-8 pt-4 border-t border-white/10 flex flex-wrap gap-1.5 font-mono text-[10px] uppercase tracking-wider text-slate-400">
              <span className="bg-midnight border border-white/10 px-2 py-0.5 rounded-full">Smart Allocation</span>
              <span className="bg-midnight border border-white/10 px-2 py-0.5 rounded-full">Audience Match</span>
            </div>
          </div>

          {/* Feature 3: Verified Execution & Proof */}
          <div className="group relative md:col-span-4 flex flex-col justify-between rounded-2xl border border-white/10 bg-midnight/90 p-8 shadow-raised backdrop-blur-lg transition-all duration-[220ms] ease-out hover:border-amp/50 hover:shadow-floating hover:-translate-y-1 overflow-hidden">
            <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-amp/10 blur-2xl group-hover:scale-125 transition-all pointer-events-none"></div>
            
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amp/10 border border-amp/30 text-amp text-2xl mb-6 group-hover:scale-110 transition-transform">
                ⚡
              </div>
              <h3 className="text-xl font-display font-bold tracking-tight text-white group-hover:text-amp transition-colors">
                Verified Execution & Proof
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                Get real-time campaign tracking and transparent proof-of-performance documentation upon launch.
              </p>
            </div>

            <div className="mt-8 pt-4 border-t border-white/10 flex flex-wrap gap-1.5 font-mono text-[10px] uppercase tracking-wider text-slate-400">
              <span className="bg-midnight border border-white/10 px-2 py-0.5 rounded-full">Live Audit</span>
              <span className="bg-midnight border border-white/10 px-2 py-0.5 rounded-full">Guaranteed Delivery</span>
            </div>
          </div>
        </div>

        {/* CTA Button */}
        <div className="text-center">
          <button
            type="button"
            onClick={onExploreClick}
            className="inline-flex items-center gap-3 rounded-2xl bg-amp text-midnight font-mono text-xs font-bold uppercase tracking-wider px-8 py-4 shadow-lg hover:bg-[#A6DC00] transition-all cursor-pointer"
          >
            <span>Explore Inventory & Plan Campaign</span>
            <span>&rarr;</span>
          </button>
        </div>
      </div>
    </section>
  );
}
