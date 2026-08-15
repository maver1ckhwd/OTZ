"use client";

import React from "react";

export default function Logo({ size = "md", onClick, className = "" }) {
  // Size scaling helper
  const sizeClasses = {
    sm: "text-lg",
    md: "text-2xl",
    lg: "text-4xl md:text-5xl",
    xl: "text-6xl md:text-8xl",
  };

  const bracketSizes = {
    sm: "border-[1.5px] rounded-[3px] px-1 py-0.5 text-xs ml-1",
    md: "border-2 rounded-[4px] px-1.5 py-0.5 text-sm ml-1.5",
    lg: "border-2 rounded-[4px] px-2 py-0.5 text-xl ml-2",
    xl: "border-3 rounded-[6px] px-3 py-1 text-3xl md:text-5xl ml-3",
  };

  return (
    <div
      onClick={onClick}
      className={`inline-flex items-center font-display font-bold tracking-tight select-none cursor-pointer ${sizeClasses[size] || sizeClasses.md} ${className}`}
    >
      <span className="text-current uppercase tracking-tight">OWN THE</span>
      <span className={`inline-block border-2 border-amp text-amp rounded-[4px] font-display font-extrabold uppercase ${bracketSizes[size] || bracketSizes.md}`}>
        ZONE
      </span>
    </div>
  );
}
