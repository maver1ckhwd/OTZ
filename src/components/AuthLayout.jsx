"use client";

import React from "react";
import Logo from "@/components/Logo";

export default function AuthLayout({ children, title = "Welcome back to OTZ", subtitle = "The New Age Marketing Enablement Engine." }) {
  return (
    <div className="min-h-screen w-full flex flex-col md:flex-row bg-gridwhite dark:bg-midnight transition-colors duration-300">
      {/* Left Branding Panel - Visible on md+ screens */}
      <div className="hidden md:flex md:w-1/2 bg-midnight text-white p-12 flex-col justify-between relative overflow-hidden">
        {/* Obsidian Glow Accent */}
        <div className="absolute top-1/3 left-1/2 -z-0 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-amp/15 blur-3xl"></div>

        <div className="relative z-10">
          <div className="flex items-center space-x-2 mb-12">
            <Logo size="lg" className="text-white" />
            <span className="h-2 w-2 rounded-full bg-amp animate-pulse"></span>
          </div>

          <h1 className="text-4xl lg:text-5xl font-display font-bold leading-tight tracking-tight max-w-md">
            {title}
          </h1>
          <p className="mt-4 text-base font-sans text-slate-300 max-w-sm leading-relaxed">
            {subtitle}
          </p>
        </div>

        {/* Feature Highlights */}
        <div className="relative z-10 space-y-4 font-mono text-xs text-slate-400 uppercase tracking-wider border-t border-white/10 pt-8">
          <div className="flex items-center gap-3">
            <span className="h-2 w-2 rounded-full bg-cobalt"></span>
            <span>Verified Media Inventory & Rates</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="h-2 w-2 rounded-full bg-amp"></span>
            <span>Intelligent Campaign Planning Engine</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="h-2 w-2 rounded-full bg-beacon"></span>
            <span>Direct Publisher Quotations</span>
          </div>
        </div>

        {/* Footer */}
        <div className="relative z-10 text-xs font-mono text-slate-500">
          &copy; {new Date().getFullYear()} OTZ Marketplace Inc. All rights reserved.
        </div>
      </div>

      {/* Mobile Branding Bar (below md breakpoint) */}
      <div className="flex md:hidden bg-midnight text-white p-6 justify-between items-center border-b border-white/10">
        <Logo size="sm" className="text-white" />
        <span className="text-xs font-mono text-amp uppercase tracking-wider font-bold">
          Marketplace Engine
        </span>
      </div>

      {/* Right Form Container - Stacks vertically below 768px */}
      <div className="flex-1 bg-gridwhite dark:bg-midnight p-6 sm:p-12 flex items-center justify-center">
        <div className="w-full max-w-md bg-cardwhite dark:bg-midnight/90 border border-border dark:border-white/10 rounded-2xl p-8 shadow-modal">
          {children}
        </div>
      </div>
    </div>
  );
}
