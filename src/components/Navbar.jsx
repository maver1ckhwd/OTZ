"use client";

import React, { useState } from "react";
import Logo from "@/components/Logo";
import { useBag } from "@/context/BagContext";
import { useTheme } from "@/context/ThemeContext";
import { useAuth } from "@/context/AuthContext";

export default function Navbar({ onLogoClick }) {
  const { bagCount, setIsBagOpen } = useBag();
  const { theme, toggleTheme } = useTheme();
  const { user, setIsAuthModalOpen, setIsCampaignsModalOpen, logout } = useAuth();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border bg-white/90 backdrop-blur-md dark:border-white/10 dark:bg-midnight/95 transition-colors duration-200 no-print">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo Section */}
          <div className="flex-shrink-0 flex items-center">
            <button
              onClick={(e) => {
                if (onLogoClick) onLogoClick();
              }}
              className="flex items-center space-x-2 group focus:outline-none cursor-pointer bg-transparent border-0 p-0 font-inherit text-inkslate dark:text-white"
            >
              <Logo size="sm" />
              <span className="h-1.5 w-1.5 rounded-full bg-amp animate-pulse"></span>
            </button>
          </div>

          {/* Navigation Links, Bag Button & Theme Toggle */}
          <div className="flex items-center space-x-4">
            <div className="hidden sm:flex items-center space-x-6 mr-2 font-mono text-xs uppercase tracking-wider">
              <a
                href="#contact"
                className="text-inkslate-secondary hover:text-amp dark:text-slate-400 dark:hover:text-amp transition-colors duration-200"
              >
                Contact Us
              </a>
              
              {user ? (
                <div className="relative">
                  <button
                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                    className="flex items-center space-x-2 rounded-full border border-border bg-slate-50/50 px-3.5 py-1.5 text-sm font-medium text-inkslate transition-all duration-300 hover:border-amp/50 hover:bg-white hover:text-amp dark:border-white/10 dark:bg-midnight/60 dark:text-slate-200 dark:hover:border-amp/50 dark:hover:bg-midnight dark:hover:text-white group cursor-pointer"
                  >
                    <div className="h-6 w-6 rounded-full bg-amp text-midnight flex items-center justify-center font-mono font-black text-[10px] tracking-tighter">
                      {user.name.charAt(0)}
                    </div>
                    <span className="max-w-[100px] truncate font-mono text-xs font-bold text-inkslate dark:text-slate-200">@{user.handle}</span>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth="2.5"
                      stroke="currentColor"
                      className={`h-3 w-3 text-slate-500 dark:text-slate-400 transition-transform duration-200 ${
                        isDropdownOpen ? "rotate-180" : ""
                      }`}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M19.5 8.25l-7.5 7.5-7.5-7.5"
                      />
                    </svg>
                  </button>

                  {isDropdownOpen && (
                    <>
                      {/* Invisible overlay to close dropdown */}
                      <div
                        className="fixed inset-0 z-30"
                        onClick={() => setIsDropdownOpen(false)}
                      ></div>

                      <div className="absolute right-0 mt-2 w-48 rounded-2xl border border-border bg-white py-2 shadow-xl dark:border-white/10 dark:bg-midnight z-40 animate-scale-up">
                        <div className="px-4 py-2 border-b border-border dark:border-white/10">
                          <p className="text-[10px] font-mono font-extrabold text-inkslate-secondary dark:text-slate-500 uppercase tracking-wider">
                            Signed in as
                          </p>
                          <p className="text-xs font-mono font-bold text-inkslate truncate dark:text-slate-200">
                            {user.name}
                          </p>
                        </div>
                        <button
                          onClick={() => {
                            setIsCampaignsModalOpen(true);
                            setIsDropdownOpen(false);
                          }}
                          className="flex w-full items-center px-4 py-2.5 text-xs font-mono font-bold text-inkslate hover:bg-slate-50 hover:text-amp dark:text-slate-300 dark:hover:bg-slate-900 dark:hover:text-amp transition-colors cursor-pointer"
                        >
                          <span className="mr-2">📊</span> My Campaigns
                        </button>
                        <button
                          onClick={() => {
                            logout();
                            setIsDropdownOpen(false);
                          }}
                          className="flex w-full items-center px-4 py-2.5 text-xs font-mono font-bold text-alertred hover:bg-red-50 dark:text-alertred dark:hover:bg-red-950/30 transition-colors cursor-pointer"
                        >
                          <span className="mr-2">🚪</span> Log Out
                        </button>
                      </div>
                    </>
                  )}
                </div>
              ) : (
                <button
                  onClick={() => setIsAuthModalOpen(true)}
                  className="text-xs font-mono font-bold uppercase tracking-wider text-inkslate-secondary transition-colors duration-200 hover:text-amp dark:text-slate-300 dark:hover:text-amp cursor-pointer"
                >
                  Login
                </button>
              )}
            </div>

            {/* Your Bag Button */}
            <button
              className="relative flex items-center space-x-2 rounded-xl bg-amp text-midnight font-bold px-4 py-2 text-xs font-mono uppercase tracking-wider shadow-md transition-all duration-300 hover:bg-[#A6DC00] group cursor-pointer"
              onClick={() => setIsBagOpen(true)}
            >
              {/* Shopping Bag Icon */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="2.5"
                stroke="currentColor"
                className="h-4 w-4 text-midnight"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z"
                />
              </svg>
              <span>Your Bag</span>

              {/* Interactive Count Badge */}
              <span className={`flex h-5 min-w-5 items-center justify-center rounded-md px-1.5 text-[11px] font-black transition-all duration-300 ${
                bagCount > 0
                  ? "bg-midnight text-amp"
                  : "bg-midnight/20 text-midnight"
              }`}>
                {bagCount}
              </span>
            </button>

            {/* Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-slate-50 text-inkslate transition-all duration-300 hover:border-amp/50 hover:bg-white hover:text-amp dark:border-slate-700 dark:bg-midnight/60 dark:text-slate-350 dark:hover:border-amp/50 dark:hover:bg-midnight dark:hover:text-white"
              aria-label="Toggle Theme"
            >
              {theme === "light" ? (
                /* Sun Icon */
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="2"
                  stroke="currentColor"
                  className="h-5 w-5 text-cobalt"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 3v2.25m0 13.5V21M9.75 12h-.5m11.25 0h-.5M5.029 5.03l1.59 1.59m10.762 10.762l1.59 1.59M5.03 18.97l1.59-1.59M18.97 5.03l1.59-1.59M12 7.5a4.5 4.5 0 100 9 4.5 4.5 0 000-9z"
                  />
                </svg>
              ) : (
                /* Moon Icon */
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="2"
                  stroke="currentColor"
                  className="h-5 w-5 text-amp"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
