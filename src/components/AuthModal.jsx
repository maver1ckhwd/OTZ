"use client";

import React, { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import Logo from "@/components/Logo";

export default function AuthModal() {
  const { isAuthModalOpen, setIsAuthModalOpen, login, register } = useAuth();
  const [activeTab, setActiveTab] = useState("login"); // 'login' | 'signup'

  // Form states
  const [name, setName] = useState("");
  const [handle, setHandle] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Validation errors
  const [errors, setErrors] = useState({});

  if (!isAuthModalOpen) return null;

  const validate = () => {
    const errs = {};
    if (activeTab === "signup") {
      if (!name.trim()) errs.name = "Full name is required";
      if (!handle.trim()) errs.handle = "Handle is required";
    }

    if (!email.trim()) {
      errs.email = "Email address is required";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      errs.email = "Please enter a valid email address";
    }

    if (!password) {
      errs.password = "Password is required";
    } else if (password.length < 6) {
      errs.password = "Password must be at least 6 characters";
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    if (activeTab === "login") {
      login({ email, password });
    } else {
      register({ name, handle, email, password });
    }
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setErrors({});
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-midnight/80 backdrop-blur-md transition-opacity animate-fade-in"
        onClick={() => setIsAuthModalOpen(false)}
      ></div>

      {/* Modal Container */}
      <div className="relative w-full max-w-md bg-cardwhite border border-border rounded-3xl overflow-hidden shadow-modal flex flex-col animate-scale-up dark:bg-midnight dark:border-white/10 transition-colors duration-200 z-10">
        
        {/* Close Button */}
        <button
          onClick={() => setIsAuthModalOpen(false)}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-900 p-2 rounded-xl hover:bg-slate-100 dark:hover:text-white dark:hover:bg-midnight/80 transition-colors z-20"
          aria-label="Close modal"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="2.5"
            stroke="currentColor"
            className="h-5 w-5"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>

        {/* Brand Header */}
        <div className="pt-8 px-8 pb-4 text-center">
          <div className="inline-flex items-center justify-center space-x-1.5 mb-2">
            <Logo size="md" />
            <span className="h-2 w-2 rounded-full bg-amp animate-pulse"></span>
          </div>
          <p className="text-xs font-mono text-inkslate-secondary dark:text-slate-400 uppercase tracking-wider">
            {activeTab === "login"
              ? "Access your dashboard and save premium ad spaces"
              : "Register to manage campaigns and download verified quotes"}
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="px-8 pb-4">
          <div className="flex p-1 bg-gridwhite dark:bg-midnight/80 rounded-2xl border border-border dark:border-white/10">
            <button
              onClick={() => handleTabChange("login")}
              className={`flex-1 py-2 text-xs font-mono font-bold uppercase tracking-wider rounded-xl transition-all duration-300 cursor-pointer ${
                activeTab === "login"
                  ? "bg-amp text-midnight shadow-md font-extrabold"
                  : "text-inkslate-secondary hover:text-inkslate dark:text-slate-400 dark:hover:text-white"
              }`}
            >
              Sign In
            </button>
            <button
              onClick={() => handleTabChange("signup")}
              className={`flex-1 py-2 text-xs font-mono font-bold uppercase tracking-wider rounded-xl transition-all duration-300 cursor-pointer ${
                activeTab === "signup"
                  ? "bg-amp text-midnight shadow-md font-extrabold"
                  : "text-inkslate-secondary hover:text-inkslate dark:text-slate-400 dark:hover:text-white"
              }`}
            >
              Create Account
            </button>
          </div>
        </div>

        {/* Form Content */}
        <form onSubmit={handleSubmit} className="px-8 pb-8 space-y-4">
          {activeTab === "signup" && (
            <>
              <div>
                <label className="block text-xs font-mono font-bold uppercase tracking-wider text-inkslate dark:text-slate-400 mb-1.5">
                  Full Name
                </label>
                <input
                  type="text"
                  placeholder="Sanskar"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className={`w-full px-4 h-[44px] rounded-xl border bg-gridwhite text-inkslate placeholder-slate-400 font-sans outline-none focus:border-amp focus:ring-1 focus:ring-amp transition-all dark:bg-midnight dark:border-white/10 dark:text-white ${
                    errors.name
                      ? "border-alert"
                      : "border-border"
                  }`}
                />
                {errors.name && (
                  <span className="text-alert text-xs mt-1 block font-sans">
                    {errors.name}
                  </span>
                )}
              </div>

              <div>
                <label className="block text-xs font-mono font-bold uppercase tracking-wider text-inkslate dark:text-slate-400 mb-1.5">
                  Username/Handle
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500 text-sm font-mono font-medium">
                    @
                  </span>
                  <input
                    type="text"
                    placeholder="maver1ck"
                    value={handle}
                    onChange={(e) => setHandle(e.target.value)}
                    className={`w-full pl-8 pr-4 h-[44px] rounded-xl border bg-gridwhite text-inkslate placeholder-slate-400 font-mono outline-none focus:border-amp focus:ring-1 focus:ring-amp transition-all dark:bg-midnight dark:border-white/10 dark:text-white ${
                      errors.handle
                        ? "border-alert"
                        : "border-border"
                    }`}
                  />
                </div>
                {errors.handle && (
                  <span className="text-alert text-xs mt-1 block font-sans">
                    {errors.handle}
                  </span>
                )}
              </div>
            </>
          )}

          <div>
            <label className="block text-xs font-mono font-bold uppercase tracking-wider text-inkslate dark:text-slate-400 mb-1.5">
              Email Address
            </label>
            <input
              type="text"
              placeholder="test@otz.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={`w-full px-4 h-[44px] rounded-xl border bg-gridwhite text-inkslate placeholder-slate-400 font-mono outline-none focus:border-amp focus:ring-1 focus:ring-amp transition-all dark:bg-midnight dark:border-white/10 dark:text-white ${
                errors.email
                  ? "border-alert"
                  : "border-border"
              }`}
            />
            {errors.email && (
              <span className="text-alert text-xs mt-1 block font-sans">
                {errors.email}
              </span>
            )}
          </div>

          <div>
            <label className="block text-xs font-mono font-bold uppercase tracking-wider text-inkslate dark:text-slate-400 mb-1.5">
              Password
            </label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={`w-full px-4 h-[44px] rounded-xl border bg-gridwhite text-inkslate placeholder-slate-400 font-mono outline-none focus:border-amp focus:ring-1 focus:ring-amp transition-all dark:bg-midnight dark:border-white/10 dark:text-white ${
                errors.password
                  ? "border-alert"
                  : "border-border"
              }`}
            />
            {errors.password && (
              <span className="text-alert text-xs mt-1 block font-sans">
                {errors.password}
              </span>
            )}
          </div>

          <button
            type="submit"
            className="w-full mt-2 bg-amp text-midnight font-bold rounded-xl h-[44px] min-h-[44px] px-6 hover:bg-[#A6DC00] focus-visible:ring-2 focus-visible:ring-amp focus-visible:ring-offset-2 transition-all cursor-pointer font-mono text-xs uppercase tracking-wider shadow-md"
          >
            {activeTab === "login" ? "Sign In" : "Register"}
          </button>
        </form>
      </div>
    </div>
  );
}
