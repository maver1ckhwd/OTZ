"use client";

import React from "react";

export default function ListingCard({
  asset,
  inBag = false,
  onAddToBag,
  onOpenDetail,
  isCompared = false,
  onToggleCompare,
}) {
  if (!asset) return null;

  return (
    <div className="group relative flex flex-col overflow-hidden bg-cardwhite rounded-2xl shadow-raised border border-border focus-within:ring-2 focus-within:ring-amp dark:bg-midnight dark:border-white/10 transition-all duration-[220ms] ease-out hover:shadow-floating hover:-translate-y-1">
      {/* 16:9 Aspect Ratio Image Container */}
      <div
        className="relative aspect-video w-full overflow-hidden bg-slate-100 dark:bg-midnight cursor-pointer shadow-inner"
        onClick={() => onOpenDetail && onOpenDetail(asset)}
      >
        <img
          src={asset.image}
          alt={asset.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <span className="absolute top-3 left-3 rounded-full border border-amp/40 bg-midnight/80 text-amp font-mono text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-1 backdrop-blur-md">
          {asset.subCategory || asset.category}
        </span>

        {/* Micro Badges */}
        <div className="absolute bottom-3 left-3 flex flex-wrap items-center gap-1.5 z-10">
          {(asset.recommendationBadge || asset.isRecommended) && (
            <span className="rounded-full border border-midnight bg-amp text-midnight font-mono text-[9px] font-extrabold uppercase tracking-widest px-2.5 py-0.5 backdrop-blur-md shadow-md animate-pulse">
              ⭐ {asset.recommendationBadge || "Recommended Strategy Match"} {asset.recommendationScore ? `(${asset.recommendationScore}% Match)` : ""}
            </span>
          )}
          <span className="rounded-full border border-cobalt/30 bg-cobalt/10 px-2 py-0.5 font-mono text-[9px] font-bold text-cobalt dark:text-blue-400 uppercase tracking-widest backdrop-blur-sm shadow-xs select-none">
            ✓ Verified Spot
          </span>
        </div>

        {/* Compare Checkbox */}
        {onToggleCompare && (
          <div
            className="absolute top-3 right-3 z-10"
            onClick={(e) => e.stopPropagation()}
          >
            <label className="flex items-center space-x-1.5 rounded-full bg-midnight/80 hover:bg-midnight px-2.5 py-1 text-[10px] font-mono font-bold uppercase tracking-wider text-white border border-white/20 backdrop-blur-md cursor-pointer transition-colors shadow-sm select-none">
              <input
                type="checkbox"
                checked={isCompared}
                onChange={() => onToggleCompare(asset)}
                className="h-3.5 w-3.5 rounded border-border text-amp focus:ring-amp accent-amp cursor-pointer"
              />
              <span>Compare</span>
            </label>
          </div>
        )}
      </div>

      {/* Card Content */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex-1">
          {/* Location Claim */}
          <p className="text-[12px] font-mono font-bold text-cobalt flex items-center mb-1 uppercase tracking-wider">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="2.5"
              stroke="currentColor"
              className="mr-1 h-3.5 w-3.5 text-cobalt"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
            </svg>
            {asset.location}
          </p>

          {/* Title - H3 */}
          <h3
            className="text-[19px] font-sans font-semibold leading-[26px] text-inkslate dark:text-white group-hover:text-cobalt transition-colors cursor-pointer"
            onClick={() => onOpenDetail && onOpenDetail(asset)}
          >
            {asset.title}
          </h3>

          {/* Reach claim */}
          <p className="mt-1.5 text-[12px] leading-[16px] text-inkslate-secondary dark:text-slate-400 font-sans">
            Est. Reach: <span className="font-semibold text-inkslate dark:text-slate-200">{asset.reach}</span>
          </p>
        </div>

        {/* Footer Rate Card & CTA */}
        <div className="mt-5 flex items-center justify-between border-t border-border dark:border-white/10 pt-4 font-mono">
          <div>
            <p className="text-[10px] text-inkslate-secondary uppercase tracking-wider font-bold">Price per slot</p>
            {/* Price in tabular figures */}
            <p className="font-mono tabular-nums text-[16px] font-extrabold text-inkslate dark:text-amp">
              ₹{asset.price.toLocaleString()}
              <span className="text-[12px] font-normal text-inkslate-secondary font-sans">/day</span>
            </p>
          </div>

          <button
            type="button"
            disabled={inBag}
            onClick={() => !inBag && onAddToBag && onAddToBag(asset)}
            className={`rounded-xl h-[38px] px-4 text-xs font-mono font-bold uppercase tracking-wider transition-all duration-[220ms] ease-out cursor-pointer ${
              inBag
                ? "bg-cobalt/10 text-cobalt border border-cobalt/30 dark:text-blue-400 cursor-not-allowed"
                : "bg-amp text-midnight font-bold hover:bg-[#A6DC00] focus-visible:ring-2 focus-visible:ring-amp"
            }`}
          >
            {inBag ? "Added" : "Add to Bag"}
          </button>
        </div>
      </div>
    </div>
  );
}
