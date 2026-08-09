"use client";

import React from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import MarqueeTicker from "@/components/MarqueeTicker";
import BagDrawer from "@/components/BagDrawer";
import MediaDetailModal from "@/components/MediaDetailModal";
import CompareModal from "@/components/CompareModal";
import MediaPlanner from "@/components/MediaPlanner";
import { mockAdvertisingAssets } from "@/data/mockData";
import { useBag } from "@/context/BagContext";
import { taxonomy, categoryMetadata } from "@/data/structureData";

const subcategoryIcons = {
  "Television": "📺",
  "Radio": "📻",
  "Print": "📰",
  "Outdoor": "🛣️",
  "Cinema": "🎬",
  "OTT": "🍿",
  "Exhibitions & Trade Shows": "🎪",
  "Conferences & Seminars": "🏛️",
  "Social & Cultural": "🎭",
  "Community": "👥",
  "Experiential": "💡",
  "PR": "📢",
  "Web": "🌐",
  "Influencer": "👤",
  "UGCs": "🤳",
  "Communities": "💬",
  "In-Transit": "🚌",
  "In-Store": "🏪",
  "RWAs & Societies": "🏢",
  "Malls & Shopping Areas": "🛍️",
  "Broadcast": "📡",
  "In-App": "📲"
};

const assetAudienceMap = {
  "asset-1": ["General Audience", "News & Infotainment"],
  "asset-2": ["General Audience"],
  "asset-3": ["Fashion & Lifestyle", "Sports & Gaming"],
  "asset-4": ["News & Infotainment", "General Audience"],
  "asset-5": ["General Audience"],
  "asset-6": ["General Audience", "Fashion & Lifestyle"],
  "asset-7": ["Fashion & Lifestyle"],
  "asset-8": ["Sports & Gaming", "News & Infotainment"],
  "asset-9": ["Fashion & Lifestyle"],
  "asset-10": ["News & Infotainment", "General Audience"],
  "asset-11": ["News & Infotainment", "General Audience"],
  "asset-12": ["General Audience", "Sports & Gaming"],
  "asset-13": ["Sports & Gaming", "Fashion & Lifestyle"],
  "asset-14": ["News & Infotainment", "Sports & Gaming"],
  "asset-15": ["Sports & Gaming", "News & Infotainment"]
};

export default function Home() {
  const { addToBag, addItemsToBag, removeFromBag, isInBag, setIsBagOpen } = useBag();

  // Three Pillars Navigation State
  const [mainPillar, setMainPillar] = React.useState("landing"); // 'landing', 'buying', 'planning'
  const [isBuyingCardFlipped, setIsBuyingCardFlipped] = React.useState(false);

  // Media Planning Wizard State
  const [planningProductType, setPlanningProductType] = React.useState("");
  const [planningAudience, setPlanningAudience] = React.useState("");
  const [planningBudget, setPlanningBudget] = React.useState("");
  const [planningDuration, setPlanningDuration] = React.useState(1); // 1-12 months
  const [planningResults, setPlanningResults] = React.useState(null);
  const [planningStep, setPlanningStep] = React.useState(1); // 1: input wizard, 2: recommendation results

  // Search and Taxonomy View State Machine States
  const [searchQuery, setSearchQuery] = React.useState("");
  const [locationQuery, setLocationQuery] = React.useState("");
  const [currentView, setCurrentView] = React.useState("categories"); // 'categories', 'subcategories', 'products', 'intersection'
  const [selectedCategory, setSelectedCategory] = React.useState(null);
  const [selectedSubCategory, setSelectedSubCategory] = React.useState(null);
  const [activeDetailAsset, setActiveDetailAsset] = React.useState(null);
  const [selectedProductSector, setSelectedProductSector] = React.useState("");
  const [selectedTargetAudience, setSelectedTargetAudience] = React.useState("");

  // Helper for lightweight HTML5 History API sync
  const pushViewState = (view, category = null, subCategory = null) => {
    if (typeof window !== "undefined" && window.history) {
      window.history.pushState({ view, category, subCategory }, "");
    }
  };

  const handleCategorySelect = (catId) => {
    setSelectedCategory(catId);
    setMainPillar("buying");
    setCurrentView("subcategories");
    const exploreSec = document.getElementById("explore");
    if (exploreSec) exploreSec.scrollIntoView({ behavior: "smooth" });
    pushViewState("subcategories", catId, null);
  };

  // Popstate navigation sync listener
  React.useEffect(() => {
    const handlePopState = (event) => {
      if (event.state) {
        const { view, category, subCategory } = event.state;
        if (view === 'home') {
          setMainPillar('landing');
          setCurrentView('categories');
          setSelectedCategory(null);
          setSelectedSubCategory(null);
        } else if (view === 'planning') {
          setMainPillar('planning');
          setPlanningStep(1);
        } else {
          setMainPillar('buying');
          setCurrentView(view);
          setSelectedCategory(category);
          setSelectedSubCategory(subCategory);
        }
      } else {
        // Fallback to pristine home screen
        setMainPillar('landing');
        setCurrentView('categories');
        setSelectedCategory(null);
        setSelectedSubCategory(null);
      }
    };

    if (typeof window !== "undefined" && window.history && !window.history.state) {
      window.history.replaceState({ view: 'home', category: null, subCategory: null }, "");
    }

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Budget Splitter States
  const [budgetInput, setBudgetInput] = React.useState("");
  const [smartPlan, setSmartPlan] = React.useState(null);
  const [smartPlanError, setSmartPlanError] = React.useState("");

  // Comparison states
  const [selectedCompareAssets, setSelectedCompareAssets] = React.useState([]);
  const [isCompareModalOpen, setIsCompareModalOpen] = React.useState(false);
  const [compareAlertMessage, setCompareAlertMessage] = React.useState("");

  // Auto-clear comparison alert message
  React.useEffect(() => {
    if (compareAlertMessage) {
      const timer = setTimeout(() => {
        setCompareAlertMessage("");
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [compareAlertMessage]);

  const toggleCompareAsset = (asset) => {
    if (selectedCompareAssets.some((item) => item.id === asset.id)) {
      setSelectedCompareAssets((prev) => prev.filter((item) => item.id !== asset.id));
    } else {
      if (selectedCompareAssets.length >= 3) {
        setCompareAlertMessage("You can compare a maximum of 3 assets at a time.");
        return;
      }
      setSelectedCompareAssets((prev) => [...prev, asset]);
    }
  };

  // Reset all search and category filters
  const handleResetFilters = () => {
    setMainPillar("landing");
    setSearchQuery("");
    setLocationQuery("");
    setSelectedCategory(null);
    setSelectedSubCategory(null);
    setSelectedProductSector("");
    setSelectedTargetAudience("");
    setCurrentView("categories");
    setBudgetInput("");
    setSmartPlan(null);
    setSmartPlanError("");
    setPlanningProductType("");
    setPlanningAudience("");
    setPlanningBudget("");
    setPlanningDuration(1);
    setPlanningResults(null);
    setPlanningStep(1);
    pushViewState("home", null, null);
  };

  // Handle text search bypassing categories and reverting back on clear
  React.useEffect(() => {
    if (searchQuery.trim() !== "" || locationQuery.trim() !== "") {
      setCurrentView("products");
    } else {
      // Revert to correct view based on current selection path
      if (selectedSubCategory) {
        if (selectedProductSector && selectedTargetAudience) {
          setCurrentView("products");
        } else {
          setCurrentView("intersection");
        }
      } else if (selectedCategory) {
        setCurrentView("subcategories");
      } else {
        setCurrentView("categories");
      }
    }
  }, [searchQuery, locationQuery, selectedCategory, selectedSubCategory, selectedProductSector, selectedTargetAudience]);

  // Perform live query filtering on mock dataset with intersectional match logic
  const getFilteredAssetsAndFallback = () => {
    // 1. If keyword/location search is active, bypass categories/intersection
    if (searchQuery || locationQuery) {
      return {
        assets: mockAdvertisingAssets.filter((asset) => {
          if (searchQuery) {
            const query = searchQuery.toLowerCase();
            const titleMatch = asset.title.toLowerCase().includes(query);
            const descMatch = asset.description.toLowerCase().includes(query);
            const specsMatch = asset.specs.toLowerCase().includes(query);
            if (!titleMatch && !descMatch && !specsMatch) return false;
          }
          if (locationQuery) {
            const loc = locationQuery.toLowerCase();
            if (!asset.location.toLowerCase().includes(loc)) return false;
          }
          return true;
        }),
        isFallback: false
      };
    }

    // 2. Standard media buying flow filtering (with category + subcategory)
    if (selectedSubCategory) {
      const subCategoryAssets = mockAdvertisingAssets.filter(
        (asset) => asset.subCategory === selectedSubCategory
      );

      // If we have selected product sector & target audience filters from the configuration step
      if (selectedProductSector && selectedTargetAudience) {
        const exactMatch = subCategoryAssets.filter(
          (asset) =>
            asset.productSector === selectedProductSector &&
            asset.targetAudience === selectedTargetAudience
        );

        if (exactMatch.length > 0) {
          return { assets: exactMatch, isFallback: false };
        } else {
          // Fallback to showing everything in this subcategory
          return { assets: subCategoryAssets, isFallback: true };
        }
      }

      return { assets: subCategoryAssets, isFallback: false };
    }

    // Default case (e.g. no subcategory selected yet or other views)
    return { assets: [], isFallback: false };
  };

  const { assets: filteredAssets, isFallback: showFallbackBanner } = getFilteredAssetsAndFallback();

  // Smart Budget Allocator Logic
  const generateBundle = (totalBudgetInput) => {
    const budget = parseFloat(totalBudgetInput);
    if (isNaN(budget) || budget <= 0) return null;

    if (budget < 100000) {
      return { error: "Try entering a budget of at least ₹1,00,000 to generate a multi-channel plan." };
    }

    const billboardBudget = budget * 0.60;
    const digitalBudget = budget * 0.30;
    const otherBudget = budget * 0.20;

    const billboards = mockAdvertisingAssets.filter(item => item.category === "Mass-Media" && item.subCategory === "Outdoor");
    const digitals = mockAdvertisingAssets.filter(item => item.category === "Digital" || (item.category === "BTL" && item.subCategory === "Malls & Shopping Areas"));
    const others = mockAdvertisingAssets.filter(item => item.category === "Mass-Media" && (item.subCategory === "Radio" || item.subCategory === "Cinema"));

    billboards.sort((a, b) => b.price - a.price);
    digitals.sort((a, b) => b.price - a.price);
    others.sort((a, b) => b.price - a.price);

    let selectedItems = [];
    let currentTotal = 0;

    // 1. Premium item (Billboard) - target 50-60%
    const billboardFit = billboards.find(item => item.price <= billboardBudget);
    if (billboardFit) {
      selectedItems.push(billboardFit);
      currentTotal += billboardFit.price;
    }

    // 2. Digital Ad - target 30% of budget
    const digitalFit = digitals.find(item => item.price <= (budget - currentTotal) && item.price <= digitalBudget);
    if (digitalFit) {
      selectedItems.push(digitalFit);
      currentTotal += digitalFit.price;
    }

    // 3. Radio/Cinema spot - target 10-20%
    const otherFit = others.find(item => item.price <= (budget - currentTotal) && item.price <= otherBudget);
    if (otherFit) {
      selectedItems.push(otherFit);
      currentTotal += otherFit.price;
    }

    if (selectedItems.length === 0) {
      return { error: "Try entering a budget of at least ₹1,00,000 to generate a multi-channel plan." };
    }

    // Leftover optimization: add a low-cost slot if remaining budget allows
    const remaining = budget - currentTotal;
    if (remaining > 0) {
      const extraSpot = mockAdvertisingAssets
        .filter(item => !selectedItems.some(s => s.id === item.id) && item.price <= remaining)
        .sort((a, b) => b.price - a.price)[0];
      if (extraSpot) {
        selectedItems.push(extraSpot);
        currentTotal += extraSpot.price;
      }
    }

    return {
      items: selectedItems,
      totalSpent: currentTotal,
      utilizationPercent: Math.min(100, Math.round((currentTotal / budget) * 100)),
      originalBudget: budget
    };
  };

  const handleAddBundle = () => {
    if (smartPlan && smartPlan.items) {
      addItemsToBag(smartPlan.items);
      setIsBagOpen(true);
    }
  };

  const generatePlanningRecommendation = (e) => {
    if (e) e.preventDefault();
    if (!planningProductType || !planningAudience || !planningBudget) {
      return;
    }

    const budgetVal = parseFloat(planningBudget) || 0;
    const durationMonths = parseInt(planningDuration) || 1;

    // Filter items where productSector matches Dropdown 1 AND targetAudience matches Dropdown 2
    const matchingItems = mockAdvertisingAssets.filter(
      (asset) =>
        asset.productSector === planningProductType &&
        asset.targetAudience === planningAudience
    );

    // Sort matching items by daily price descending to prioritize premium assets
    const sorted = [...matchingItems].sort((a, b) => b.price - a.price);

    const bundle = [];
    let currentTotalCost = 0;

    for (const asset of sorted) {
      const assetCost = asset.price * durationMonths * 30;
      if (currentTotalCost + assetCost <= budgetVal) {
        bundle.push(asset);
        currentTotalCost += assetCost;
      }
    }

    setPlanningResults({
      bundle,
      allMatches: matchingItems,
      totalCost: currentTotalCost,
      maxBudget: budgetVal,
      duration: durationMonths
    });
    setPlanningStep(2);
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#FAFAFA] text-slate-900 dark:bg-[#080808] dark:text-slate-100 selection:bg-indigo-500 selection:text-white transition-colors duration-200">
      {/* Navbar Component */}
      <Navbar onLogoClick={handleResetFilters} />

      {/* Sliding Sidebar Drawer */}
      <BagDrawer />

      {/* Hero Component with state props passed down */}
      <main className="flex-grow no-print">
        <Hero
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          locationQuery={locationQuery}
          setLocationQuery={setLocationQuery}
        />

        {/* Sleek High-Trust Marquee Ticker directly below Hero */}
        <MarqueeTicker />

        {/* Core Operational Pillars Bento Grid Section */}
        {mainPillar === "landing" ? (
          <section id="explore" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
            <div className="space-y-10 animate-fade-in max-w-6xl mx-auto py-4">
              <div className="text-center max-w-3xl mx-auto">
                <h2 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white sm:text-5xl font-display">
                  Orchestrate Your Brand Presence
                </h2>
                <p className="mt-4 text-base font-medium text-slate-600 dark:text-slate-400 leading-relaxed">
                  Engineered for agency professionals and growth leaders. Select an engine below to explore active inventory, build AI strategy plans, or manage production.
                </p>
              </div>

              {/* Bento Grid Layout */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8">
                {/* Media Buying Bento Card (Wide Span - 7 Cols) */}
                <div
                  onClick={() => {
                    setMainPillar("buying");
                    setCurrentView("categories");
                    const exploreSec = document.getElementById("explore");
                    if (exploreSec) exploreSec.scrollIntoView({ behavior: "smooth" });
                    pushViewState("categories", null, null);
                  }}
                  className="group relative md:col-span-7 flex flex-col justify-between rounded-3xl border border-slate-200 dark:border-white/10 bg-white/90 dark:bg-[#121212] p-8 lg:p-10 shadow-xl backdrop-blur-lg transition-all duration-300 hover:border-indigo-500/50 dark:hover:border-[#D4FF00]/50 hover:shadow-xl dark:hover:shadow-[0_0_30px_rgba(212,255,0,0.15)] hover:-translate-y-1.5 cursor-pointer overflow-hidden"
                >
                  {/* Glowing background accent */}
                  <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-indigo-500/10 dark:bg-[#D4FF00]/10 blur-3xl group-hover:bg-indigo-500/20 dark:group-hover:bg-[#D4FF00]/20 transition-all"></div>

                  <div>
                    <div className="flex items-center justify-between mb-8">
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 border border-indigo-200 text-indigo-700 dark:bg-[#D4FF00]/10 dark:border-[#D4FF00]/30 text-2xl group-hover:scale-110 transition-transform duration-300">
                        🛒
                      </div>
                      <span className="rounded-none border border-indigo-200 bg-indigo-50 text-indigo-700 dark:border-[#D4FF00]/30 dark:bg-[#D4FF00]/10 dark:text-[#D4FF00] px-3 py-1 text-xs font-mono font-extrabold uppercase tracking-widest">
                        ⚡ Direct Catalog Access
                      </span>
                    </div>

                    <h3 className="text-3xl font-serif tracking-tight text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-[#D4FF00] transition-colors">
                      Media Buying
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-350">
                      Instantly discover, compare, and reserve verified ad placements across billboards, transit, digital networks, and cinema spots in real-time.
                    </p>

                    {/* Micro-features pill list */}
                    <div className="mt-6 flex flex-wrap gap-2 font-mono text-[11px] uppercase tracking-wider">
                      <span className="text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-2.5 py-1">
                        ✓ Instant Booking
                      </span>
                      <span className="text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-2.5 py-1">
                        ✓ Matrix Filter
                      </span>
                      <span className="text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-2.5 py-1">
                        ✓ 3-Way Compare
                      </span>
                    </div>
                  </div>

                  <div className="mt-10 flex items-center justify-between border-t border-slate-100 dark:border-white/10 pt-6">
                    <span className="text-xs font-mono uppercase tracking-widest text-slate-500 dark:text-slate-400">
                      Multi-Channel Inventory
                    </span>
                    <span className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-indigo-600 dark:text-[#D4FF00] group-hover:translate-x-1 transition-transform">
                      Explore Inventory &rarr;
                    </span>
                  </div>
                </div>

                {/* Media Planning Bento Card (Wide Span - 5 Cols) */}
                <div
                  onClick={() => {
                    setMainPillar("planning");
                    setPlanningStep(1);
                    const exploreSec = document.getElementById("explore");
                    if (exploreSec) exploreSec.scrollIntoView({ behavior: "smooth" });
                    pushViewState("planning", null, null);
                  }}
                  className="group relative md:col-span-5 flex flex-col justify-between rounded-3xl border border-slate-200 dark:border-white/10 bg-white/90 dark:bg-[#121212] p-8 lg:p-10 shadow-xl backdrop-blur-lg transition-all duration-300 hover:border-indigo-500/50 dark:hover:border-[#D4FF00]/50 hover:shadow-xl dark:hover:shadow-[0_0_30px_rgba(212,255,0,0.15)] hover:-translate-y-1.5 cursor-pointer overflow-hidden"
                >
                  {/* Glowing background accent */}
                  <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-indigo-500/10 dark:bg-[#D4FF00]/10 blur-3xl group-hover:bg-indigo-500/20 dark:group-hover:bg-[#D4FF00]/20 transition-all"></div>

                  <div>
                    <div className="flex items-center justify-between mb-8">
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 border border-indigo-200 text-indigo-700 dark:bg-[#D4FF00]/10 dark:border-[#D4FF00]/30 text-2xl group-hover:scale-110 transition-transform duration-300">
                        🎯
                      </div>
                      <span className="rounded-none border border-indigo-200 bg-indigo-50 text-indigo-700 dark:border-[#D4FF00]/30 dark:bg-[#D4FF00]/10 dark:text-[#D4FF00] px-3 py-1 text-xs font-mono font-extrabold uppercase tracking-widest">
                        🎯 Smart Budget Allocator
                      </span>
                    </div>

                    <h3 className="text-3xl font-serif tracking-tight text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-[#D4FF00] transition-colors">
                      Media Planning
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-350">
                      Configure product sector, target vertical, and budget cap to automatically calculate optimized campaign strategies.
                    </p>

                    <div className="mt-6 flex flex-wrap gap-2 font-mono text-[11px] uppercase tracking-wider">
                      <span className="text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-2.5 py-1">
                        ✓ Budget Optimization
                      </span>
                      <span className="text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-2.5 py-1">
                        ✓ Multi-Month Strategy
                      </span>
                    </div>
                  </div>

                  <div className="mt-10 flex items-center justify-between border-t border-slate-100 dark:border-white/10 pt-6">
                    <span className="text-xs font-mono uppercase tracking-widest text-slate-500 dark:text-slate-400">
                      Custom Strategy
                    </span>
                    <span className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-indigo-600 dark:text-[#D4FF00] group-hover:translate-x-1 transition-transform">
                      Design Campaign &rarr;
                    </span>
                  </div>
                </div>

                {/* Media Production Bento Card (Full Width Span - 12 Cols) */}
                <div
                  className="group relative md:col-span-12 flex flex-col md:flex-row items-center justify-between rounded-3xl border border-slate-200 dark:border-white/10 bg-white/60 dark:bg-[#121212]/60 p-8 shadow-lg backdrop-blur-lg transition-all duration-300 overflow-hidden cursor-not-allowed select-none"
                >
                  <div className="flex items-center gap-6">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-500 text-3xl flex-shrink-0">
                      🎨
                    </div>
                    <div>
                      <div className="flex items-center gap-3">
                        <h3 className="text-2xl font-serif text-slate-900 dark:text-white">
                          Media Production & Creative Suite
                        </h3>
                        <span className="rounded-none border border-amber-500/30 bg-amber-500/10 px-3 py-0.5 text-[10px] font-mono font-extrabold uppercase tracking-widest text-amber-400">
                          🎬 Coming Soon
                        </span>
                      </div>
                      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400 max-w-2xl">
                        Scriptwriting, high-definition video rendering, banner sizing for DOOH, and full agency production pipeline oversight.
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 md:mt-0 flex-shrink-0">
                    <span className="inline-flex items-center gap-2 rounded-lg bg-slate-100 dark:bg-slate-900 px-4 py-2.5 text-xs font-mono font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-800">
                      🔒 Module Under Development
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </section>
        ) : mainPillar === "planning" ? (
          <section id="explore" className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
            <MediaPlanner
              onBackToLanding={() => {
                setMainPillar("landing");
                pushViewState("home", null, null);
              }}
            />
          </section>
        ) : (
          <section id="explore" className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 animate-fade-in">
            {/* Back to Core Pillars navigation breadcrumb */}
            <div className="mb-6 flex items-center justify-between">
              <button
                onClick={() => {
                  setMainPillar("landing");
                  pushViewState("home", null, null);
                }}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm hover:bg-slate-50 hover:text-slate-900 dark:border-white/10 dark:bg-[#121212] dark:text-slate-300 dark:hover:bg-[#1a1a1a] dark:hover:text-white transition-all cursor-pointer animate-fade-in"
              >
                &larr; Back to Core Pillars
              </button>
            </div>

            {smartPlan ? (
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-10">
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                  Your Suggested Campaign Mix
                </h2>
                <p className="mt-2 text-slate-505 dark:text-slate-400 text-sm">
                  Optimized package fitting your ₹{smartPlan.originalBudget.toLocaleString()} budget limit.
                </p>
              </div>
              <button
                onClick={() => {
                  setBudgetInput("");
                  setSmartPlan(null);
                  setSmartPlanError("");
                }}
                className="mt-4 md:mt-0 text-sm font-semibold text-violet-600 hover:text-violet-500 dark:text-violet-400 dark:hover:text-violet-300 transition-colors"
              >
                Back to Catalog
              </button>
            </div>
          ) : (
            <>
              {currentView !== "intersection" && (
                <div className={`flex flex-col md:flex-row md:items-end justify-between mb-10 ${currentView === "categories" ? "md:items-center md:justify-center text-center" : ""}`}>
                  <div className={currentView === "categories" ? "max-w-xl mx-auto" : ""}>
                    <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                      {currentView === "categories" && "Explore Media Channels"}
                      {currentView === "subcategories" && `${selectedCategory}`}
                      {currentView === "products" && (
                        selectedSubCategory ? (
                          selectedProductSector && selectedTargetAudience ? (
                            <span className="flex flex-col sm:flex-row sm:items-center gap-2">
                              <span>{selectedSubCategory} Placements</span>
                              <span className="inline-flex items-center gap-1 text-[11px] font-black uppercase tracking-wider text-violet-600 dark:text-violet-400 bg-violet-50 dark:bg-violet-950/40 border border-violet-200/50 dark:border-violet-500/20 px-2.5 py-1 rounded-xl w-fit">
                                🎯 {selectedProductSector} &rarr; {selectedTargetAudience}
                              </span>
                            </span>
                          ) : (
                            `${selectedSubCategory} Placements`
                          )
                        ) : (
                          "Search Results"
                        )
                      )}
                    </h2>
                    <p className="mt-2 text-slate-500 dark:text-slate-400 text-sm">
                      {currentView === "categories" && "Select a top category domain from below to start discovery."}
                      {currentView === "subcategories" && `Choose from the specialized subcategories under ${selectedCategory}.`}
                      {currentView === "products" && `${filteredAssets.length} matching spaces available in India.`}
                    </p>
                  </div>
                  {(selectedCategory || selectedSubCategory || searchQuery || locationQuery) && (
                    <button
                      onClick={handleResetFilters}
                      className="mt-4 md:mt-0 text-sm font-semibold text-violet-600 hover:text-violet-500 dark:text-violet-400 dark:hover:text-violet-300 transition-colors"
                    >
                      Clear all filters & reset
                    </button>
                  )}
                </div>
              )}
            </>
          )}

          {/* Conditional Rendering: Smart Plan suggestion OR Default catalog list */}
          {smartPlan ? (
            <div className="space-y-10 animate-fade-in">
              {/* Summary Card */}
              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/60 dark:backdrop-blur-md transition-all duration-300">
                <div className="flex flex-col lg:flex-row justify-between gap-8">
                  {/* Left: breakdown list */}
                  <div className="flex-1">
                    <h3 className="text-md font-bold text-slate-900 dark:text-white mb-4 border-b border-slate-100 dark:border-slate-800 pb-2">
                      Allocation Breakdown
                    </h3>
                    <div className="space-y-3.5">
                      {smartPlan.items.map((item) => (
                        <div
                          key={item.id}
                          className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-2.5 last:border-b-0 last:pb-0"
                        >
                          <div>
                            <p className="text-sm font-bold text-slate-800 dark:text-slate-100">
                              {item.title}
                            </p>
                            <p className="text-xs text-slate-500">
                              {item.category} &bull; {item.location}
                            </p>
                          </div>
                          <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                            ₹{item.price.toLocaleString()}/day
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Right: progress bar & summary details */}
                  <div className="lg:w-80 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-slate-200 dark:border-slate-800 pt-6 lg:pt-0 lg:pl-8">
                    <div className="space-y-4">
                      {/* Cost details */}
                      <div className="flex justify-between items-baseline">
                        <span className="text-xs text-slate-500 font-medium">Plan Budget Spent</span>
                        <span className="text-lg font-black text-slate-900 dark:text-white">
                          ₹{smartPlan.totalSpent.toLocaleString()}
                          <span className="text-xs font-normal text-slate-400">
                            {" "}
                            / ₹{smartPlan.originalBudget.toLocaleString()}
                          </span>
                        </span>
                      </div>

                      {/* Progress bar */}
                      <div>
                        <div className="h-2.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-violet-500 to-indigo-500 transition-all duration-500"
                            style={{ width: `${smartPlan.utilizationPercent}%` }}
                          ></div>
                        </div>
                        <div className="flex justify-between items-center mt-1.5 text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider">
                          <span>Utilization</span>
                          <span>{smartPlan.utilizationPercent}%</span>
                        </div>
                      </div>
                    </div>

                    {/* Add Bundle button */}
                    <button
                      type="button"
                      onClick={handleAddBundle}
                      className="mt-6 w-full rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-4 py-3.5 text-sm font-bold text-white shadow-md hover:from-violet-500 hover:to-indigo-500 hover:shadow-violet-600/25 transition-all duration-300"
                    >
                      Add Entire Bundle to Bag
                    </button>
                  </div>
                </div>
              </div>

              {/* Grid showing only recommended items */}
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-405 dark:text-slate-505 mb-6">Included Advertising Slots</h3>
                <div className="grid grid-cols-1 gap-y-10 gap-x-6 sm:grid-cols-2 lg:grid-cols-3 xl:gap-x-8">
                  {smartPlan.items.map((asset) => {
                    const inBag = isInBag(asset.id);
                    return (
                      <div
                        key={asset.id}
                        className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white transition-all duration-300 hover:border-indigo-500/50 hover:shadow-xl dark:border-slate-800/90 dark:bg-[#111726]/90 dark:hover:border-indigo-500/50 dark:hover:bg-[#151c2e] hover:-translate-y-1"
                      >
                        {/* Image Container with Inner Shadow */}
                        <div
                          className="relative aspect-video w-full overflow-hidden bg-slate-100 dark:bg-[#090D16] cursor-pointer shadow-inner"
                          onClick={() => setActiveDetailAsset(asset)}
                        >
                          <img
                            src={asset.image}
                            alt={asset.title}
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                            loading="lazy"
                          />
                          {/* Category Badge */}
                          <span className="absolute top-3 left-3 rounded-full bg-slate-900/80 px-3 py-1 text-[11px] font-bold text-indigo-300 border border-indigo-500/30 backdrop-blur-md">
                            {asset.subCategory || asset.category}
                          </span>

                          {/* Micro Badges */}
                          <div className="absolute bottom-3 left-3 flex flex-wrap items-center gap-1.5 z-10">
                            <span className="rounded-full bg-emerald-500/95 px-2.5 py-0.5 text-[9px] font-extrabold uppercase tracking-wide text-white border border-emerald-400/30 backdrop-blur-sm shadow-xs select-none">
                              ✓ Verified Execution
                            </span>
                            <span className="rounded-full bg-slate-900/80 px-2 py-0.5 text-[9px] font-bold text-indigo-300 border border-indigo-500/30 backdrop-blur-sm shadow-xs select-none">
                              ⚡ Fast Fulfillment
                            </span>
                          </div>

                          {/* Compare Checkbox */}
                          <div
                            className="absolute top-3 right-3 z-10"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <label className="flex items-center space-x-1.5 rounded-full bg-slate-900/70 hover:bg-slate-900/90 px-2.5 py-1 text-[11px] font-bold text-white border border-white/20 backdrop-blur-md cursor-pointer transition-colors shadow-sm select-none">
                              <input
                                type="checkbox"
                                checked={selectedCompareAssets.some((item) => item.id === asset.id)}
                                onChange={() => toggleCompareAsset(asset)}
                                className="h-3.5 w-3.5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 accent-indigo-600 cursor-pointer"
                              />
                              <span>Compare</span>
                            </label>
                          </div>
                        </div>

                        {/* Info Container */}
                        <div className="flex flex-1 flex-col p-6">
                          <div className="flex-1">
                            {/* Location */}
                            <p className="text-xs font-medium text-indigo-600 dark:text-indigo-400 flex items-center mb-1.5">
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                strokeWidth="2"
                                stroke="currentColor"
                                className="mr-1 h-3.5 w-3.5 text-indigo-500"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"
                                />
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
                                />
                              </svg>
                              {asset.location}
                            </p>
                            {/* Title */}
                            <h3
                              className="text-base font-bold text-slate-800 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors cursor-pointer"
                              onClick={() => setActiveDetailAsset(asset)}
                            >
                              {asset.title}
                            </h3>

                            {/* Reach indicator */}
                            <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                              Est. Reach: <span className="font-semibold text-slate-700 dark:text-slate-300">{asset.reach}</span>
                            </p>
                          </div>

                          {/* Pricing and Action */}
                          <div className="mt-6 flex items-center justify-between border-t border-slate-100 dark:border-slate-800/80 pt-4">
                            <div>
                              <p className="text-xs text-slate-400 dark:text-slate-500 font-bold">Price per slot</p>
                              <p className="text-lg font-black text-slate-900 dark:text-white">
                                ₹{asset.price.toLocaleString()}
                                <span className="text-xs font-normal text-slate-500 dark:text-slate-400">/day</span>
                              </p>
                            </div>

                            {/* Add to bag button */}
                            <button
                              type="button"
                              disabled={inBag}
                              onClick={() => !inBag && addToBag(asset)}
                              className={`rounded-xl px-4 py-2 text-xs font-semibold tracking-wide transition-all duration-300 ${
                                inBag
                                  ? "bg-emerald-50 text-emerald-600 border border-emerald-200 dark:bg-emerald-950/30 dark:text-emerald-400 dark:border-emerald-800/40 cursor-not-allowed"
                                  : "bg-slate-100 text-slate-800 border border-slate-200 hover:border-indigo-500/50 hover:bg-indigo-600 hover:text-white dark:bg-slate-800/80 dark:text-slate-200 dark:border-slate-700 dark:hover:border-indigo-500/50 dark:hover:bg-indigo-600 dark:hover:text-white"
                              }`}
                            >
                              {inBag ? "Added" : "Add to Bag"}
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          ) : (
            <>
              {currentView === "categories" && (
                <div className="flex flex-wrap justify-center gap-4 animate-fade-in">
                  {Object.keys(taxonomy).map((cat) => {
                    const meta = categoryMetadata[cat];
                    const itemCount = mockAdvertisingAssets.filter(asset => asset.category === cat).length;
                    return (
                      <div
                        key={cat}
                        onClick={() => {
                          setSelectedCategory(cat);
                          setCurrentView("subcategories");
                          pushViewState("subcategories", cat, null);
                        }}
                        className="group flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 p-6 text-center shadow-sm transition-all duration-300 hover:border-indigo-500/50 hover:bg-indigo-50/20 dark:border-white/10 dark:bg-[#121212] dark:hover:border-[#D4FF00]/40 dark:hover:bg-[#D4FF00]/5 hover:-translate-y-1 cursor-pointer w-[calc(50%-8px)] sm:w-[calc(33.33%-12px)] lg:w-[calc(20%-13px)] flex-shrink-0"
                      >
                        <span className="text-3xl mb-3 transform group-hover:scale-110 transition-transform duration-300">
                          {meta.icon}
                        </span>
                        <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-800 group-hover:text-indigo-600 dark:text-white dark:group-hover:text-[#D4FF00]">
                          {cat}
                        </span>
                        <span className="text-[10px] font-mono text-slate-500 mt-1 dark:text-slate-400">
                          {itemCount} {itemCount === 1 ? 'Slot' : 'Slots'}
                        </span>
                      </div>
                    );
                  })}
                </div>
              )}

              {currentView === "subcategories" && (
                <div className="space-y-6 animate-fade-in">
                  <div className="flex items-center justify-between">
                    <button
                      onClick={() => {
                        setSelectedCategory(null);
                        setCurrentView("categories");
                        pushViewState("categories", null, null);
                      }}
                      className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-mono font-bold uppercase tracking-wider text-slate-700 shadow-sm hover:bg-slate-50 dark:border-white/10 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 transition-all cursor-pointer"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor" className="w-4 h-4 text-indigo-600 dark:text-[#D4FF00]">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 12h-15m0 0l6.75 6.75M4.5 12l6.75-6.75" />
                      </svg>
                      <span>← Back to Categories</span>
                    </button>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                    {taxonomy[selectedCategory]?.map((sub) => {
                      const subItemCount = mockAdvertisingAssets.filter(asset => asset.category === selectedCategory && asset.subCategory === sub).length;
                      const icon = subcategoryIcons[sub] || "📁";
                      return (
                        <div
                          key={sub}
                          onClick={() => {
                            setSelectedSubCategory(sub);
                            setSelectedProductSector("");
                            setSelectedTargetAudience("");
                            setCurrentView("intersection");
                            pushViewState("intersection", selectedCategory, sub);
                          }}
                          className="group flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 p-6 text-center shadow-sm transition-all duration-300 hover:border-indigo-500/50 hover:bg-indigo-50/20 dark:border-white/10 dark:bg-[#121212] dark:hover:border-[#D4FF00]/40 dark:hover:bg-[#D4FF00]/5 hover:-translate-y-1 cursor-pointer"
                        >
                          <span className="text-3xl mb-3 transform group-hover:scale-110 transition-transform duration-300">
                            {icon}
                          </span>
                          <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-800 group-hover:text-indigo-600 dark:text-white dark:group-hover:text-[#D4FF00]">
                            {sub}
                          </span>
                          <span className="text-[10px] font-mono text-slate-500 mt-1 dark:text-slate-400">
                            {subItemCount} {subItemCount === 1 ? 'Placement' : 'Placements'}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {currentView === "intersection" && (
                <div className="space-y-6 max-w-2xl mx-auto animate-fade-in">
                  <div className="flex items-center justify-between">
                    <button
                      onClick={() => {
                        setSelectedSubCategory(null);
                        setCurrentView("subcategories");
                        pushViewState("subcategories", selectedCategory, null);
                      }}
                      className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-mono font-bold uppercase tracking-wider text-slate-700 shadow-sm hover:bg-slate-50 dark:border-white/10 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 transition-all cursor-pointer"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor" className="w-4 h-4 text-indigo-600 dark:text-[#D4FF00]">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 12h-15m0 0l6.75 6.75M4.5 12l6.75-6.75" />
                      </svg>
                      <span>← Back to {selectedCategory} Subcategories</span>
                    </button>
                  </div>

                  <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-md dark:border-white/10 dark:bg-[#121212] space-y-8">
                    <div className="border-b border-slate-200 dark:border-white/10 pb-4">
                      <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-indigo-600 dark:text-[#D4FF00]">
                        <span>{subcategoryIcons[selectedSubCategory] || "📁"}</span>
                        <span>{selectedSubCategory} Campaign Matcher</span>
                      </div>
                      <h3 className="text-2xl font-serif text-slate-900 dark:text-white mt-1">
                        Configure Your Campaign Match
                      </h3>
                      <p className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mt-1">
                        Select your business vertical matrix mapping to unlock the best-fit advertisement placements.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Dropdown 1: Select Your Product Sector */}
                      <div className="space-y-3 font-mono">
                        <label htmlFor="sector-select" className="block text-xs uppercase tracking-wider font-bold text-slate-700 dark:text-slate-300">
                          Product Sector
                        </label>
                        <select
                          id="sector-select"
                          value={selectedProductSector}
                          onChange={(e) => setSelectedProductSector(e.target.value)}
                          className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-xs text-slate-800 outline-none focus:border-indigo-500 dark:focus:border-[#D4FF00] dark:border-white/10 dark:bg-[#0A0A0A] dark:text-slate-200 cursor-pointer"
                        >
                          <option value="">Select Product Sector...</option>
                          <option value="News & Infotainment">News & Infotainment</option>
                          <option value="Food & Hospitality">Food & Hospitality</option>
                          <option value="Music & Entertainment">Music & Entertainment</option>
                          <option value="Sports & Gaming">Sports & Gaming</option>
                          <option value="Wellness & Fitness">Wellness & Fitness</option>
                          <option value="Medical & Healthcare">Medical & Healthcare</option>
                          <option value="Travel & Tourism">Travel & Tourism</option>
                          <option value="Fashion & Lifestyle">Fashion & Lifestyle</option>
                          <option value="Automobiles">Automobiles</option>
                          <option value="Real Estate">Real Estate</option>
                          <option value="Education">Education</option>
                          <option value="Finance">Finance</option>
                          <option value="FMCG">FMCG</option>
                        </select>
                      </div>

                      {/* Dropdown 2: Select Target Audience Vertical */}
                      <div className="space-y-3 font-mono">
                        <label htmlFor="audience-select" className="block text-xs uppercase tracking-wider font-bold text-slate-700 dark:text-slate-300">
                          Target Audience
                        </label>
                        <select
                          id="audience-select"
                          value={selectedTargetAudience}
                          onChange={(e) => setSelectedTargetAudience(e.target.value)}
                          className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-xs text-slate-800 outline-none focus:border-indigo-500 dark:focus:border-[#D4FF00] dark:border-white/10 dark:bg-[#0A0A0A] dark:text-slate-200 cursor-pointer"
                        >
                          <option value="">Select Target Audience...</option>
                          <option value="News & Infotainment">News & Infotainment</option>
                          <option value="Food & Hospitality">Food & Hospitality</option>
                          <option value="Music & Entertainment">Music & Entertainment</option>
                          <option value="Sports & Gaming">Sports & Gaming</option>
                          <option value="Wellness & Fitness">Wellness & Fitness</option>
                          <option value="Medical & Healthcare">Medical & Healthcare</option>
                          <option value="Travel & Tourism">Travel & Tourism</option>
                          <option value="Fashion & Lifestyle">Fashion & Lifestyle</option>
                          <option value="Automobiles">Automobiles</option>
                          <option value="Real Estate">Real Estate</option>
                          <option value="Education">Education</option>
                          <option value="Finance">Finance</option>
                        </select>
                      </div>
                    </div>

                    {/* Submit / Reveal Button */}
                    <div className="pt-4 border-t border-slate-200 dark:border-white/10">
                      <button
                        type="button"
                        disabled={!selectedProductSector || !selectedTargetAudience}
                        onClick={() => {
                          setCurrentView("products");
                          pushViewState("products", selectedCategory, selectedSubCategory);
                        }}
                        className={`w-full rounded-2xl px-6 py-4 text-xs font-mono font-bold uppercase tracking-wider shadow-md transition-all cursor-pointer flex items-center justify-center gap-2 ${
                          selectedProductSector && selectedTargetAudience
                            ? "bg-indigo-600 text-white hover:bg-indigo-500 dark:bg-[#D4FF00] dark:text-black dark:hover:bg-[#c2eb00] hover:shadow-lg hover:shadow-indigo-600/30 dark:hover:shadow-[0_0_20px_rgba(212,255,0,0.4)]"
                            : "bg-slate-200 dark:bg-slate-800 text-slate-400 dark:text-slate-600 cursor-not-allowed shadow-none"
                        }`}
                      >
                        <span>🔍</span> Reveal Matching Ad Slots
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {currentView === "products" && (
                <div className="space-y-8 animate-fade-in">
                  {!searchQuery && !locationQuery && selectedCategory && (
                    <button
                      onClick={() => {
                        if (selectedProductSector && selectedTargetAudience) {
                          setCurrentView("intersection");
                          pushViewState("intersection", selectedCategory, selectedSubCategory);
                        } else {
                          setSelectedSubCategory(null);
                          setCurrentView("subcategories");
                          pushViewState("subcategories", selectedCategory, null);
                        }
                      }}
                      className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-mono font-bold uppercase tracking-wider text-slate-700 shadow-sm hover:bg-slate-50 dark:border-white/10 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 transition-all cursor-pointer"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor" className="w-4 h-4 text-indigo-600 dark:text-[#D4FF00]">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 12h-15m0 0l6.75 6.75M4.5 12l6.75-6.75" />
                      </svg>
                      <span>
                        {selectedProductSector && selectedTargetAudience
                          ? "← Back to Campaign Matcher"
                          : `← Back to ${selectedCategory} Options`}
                      </span>
                    </button>
                  )}

                  {showFallbackBanner && (
                    <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 dark:border-amber-900/50 dark:bg-amber-950/20 text-amber-800 dark:text-amber-300 text-xs font-mono uppercase tracking-wider flex items-center gap-3 animate-fade-in shadow-sm">
                      <span className="text-xl">⚠️</span>
                      <div>
                        <span className="font-bold">No exact matches</span> for this specific combination yet. Showing related alternatives in this sub-category.
                      </div>
                    </div>
                  )}

                  {filteredAssets.length === 0 ? (
                    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-slate-50 dark:border-white/10 dark:bg-[#121212] py-20 text-center px-4 font-mono">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth="1.5"
                        stroke="currentColor"
                        className="mx-auto h-12 w-12 text-slate-400 dark:text-slate-600"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
                        />
                      </svg>
                      <h3 className="mt-4 text-base font-serif font-bold text-slate-900 dark:text-white">No Advertising Slots Found</h3>
                      <p className="mt-2 text-xs text-slate-500 dark:text-slate-400 max-w-xs uppercase tracking-wider">
                        We couldn't find any listings matching your search criteria. Try modifying your keywords, location, or selected category.
                      </p>
                      <button
                        type="button"
                        onClick={handleResetFilters}
                        className="mt-6 rounded-xl bg-indigo-600 text-white dark:bg-[#D4FF00] dark:text-black px-5 py-2.5 text-xs font-mono font-bold uppercase tracking-wider shadow-md hover:bg-indigo-500 dark:hover:bg-[#c2eb00] transition-colors cursor-pointer"
                      >
                        Reset All Filters
                      </button>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 gap-y-10 gap-x-6 sm:grid-cols-2 lg:grid-cols-3 xl:gap-x-8">
                      {filteredAssets.map((asset) => {
                        const inBag = isInBag(asset.id);
                        return (
                          <div
                            key={asset.id}
                            className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all duration-300 hover:border-indigo-500/50 hover:shadow-xl dark:border-white/10 dark:bg-[#121212] dark:hover:border-[#D4FF00]/40 hover:-translate-y-1"
                          >
                            <div
                              className="relative aspect-video w-full overflow-hidden bg-slate-100 dark:bg-black cursor-pointer shadow-inner"
                              onClick={() => setActiveDetailAsset(asset)}
                            >
                              <img
                                src={asset.image}
                                alt={asset.title}
                                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                loading="lazy"
                              />
                              <span className="absolute top-3 left-3 rounded-none border border-indigo-200 bg-indigo-50 text-indigo-700 dark:border-slate-800 dark:bg-[#D4FF00]/10 dark:text-[#D4FF00] font-mono text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-1 backdrop-blur-md">
                                {asset.subCategory || asset.category}
                              </span>

                              {/* Micro Badges */}
                              <div className="absolute bottom-3 left-3 flex flex-wrap items-center gap-1.5 z-10">
                                <span className="rounded-none border border-emerald-400/40 bg-emerald-500/10 px-2 py-0.5 font-mono text-[9px] font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest backdrop-blur-sm shadow-xs select-none">
                                  ✓ Verified Spot
                                </span>
                              </div>

                              <div
                                className="absolute top-3 right-3 z-10"
                                onClick={(e) => e.stopPropagation()}
                              >
                                <label className="flex items-center space-x-1.5 rounded-xl bg-slate-900/70 hover:bg-slate-900 px-2.5 py-1 text-[10px] font-mono font-bold uppercase tracking-wider text-white border border-white/20 backdrop-blur-md cursor-pointer transition-colors shadow-sm select-none">
                                  <input
                                    type="checkbox"
                                    checked={selectedCompareAssets.some((item) => item.id === asset.id)}
                                    onChange={() => toggleCompareAsset(asset)}
                                    className="h-3.5 w-3.5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 accent-indigo-600 cursor-pointer"
                                  />
                                  <span>Compare</span>
                                </label>
                              </div>
                            </div>
                            <div className="flex flex-1 flex-col p-6">
                              <div className="flex-1">
                                <p className="text-xs font-mono font-bold text-indigo-600 dark:text-[#D4FF00] flex items-center mb-1.5 uppercase tracking-wider">
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    strokeWidth="2.5"
                                    stroke="currentColor"
                                    className="mr-1 h-3.5 w-3.5 text-indigo-600 dark:text-[#D4FF00]"
                                  >
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                                  </svg>
                                  {asset.location}
                                </p>
                                <h3
                                  className="text-xl font-serif text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-[#D4FF00] transition-colors cursor-pointer"
                                  onClick={() => setActiveDetailAsset(asset)}
                                >
                                  {asset.title}
                                </h3>
                                <p className="mt-2 text-xs font-mono text-slate-500 dark:text-slate-400">
                                  Est. Reach: <span className="font-bold text-slate-800 dark:text-slate-200">{asset.reach}</span>
                                </p>
                              </div>
                              <div className="mt-6 flex items-center justify-between border-t border-slate-200 dark:border-white/10 pt-4 font-mono">
                                <div>
                                  <p className="text-[10px] text-slate-400 uppercase tracking-wider font-bold">Price per slot</p>
                                  <p className="text-lg font-extrabold text-indigo-600 dark:text-[#D4FF00]">
                                    ₹{asset.price.toLocaleString()}
                                    <span className="text-xs font-normal text-slate-400 font-sans">/day</span>
                                  </p>
                                </div>
                                <button
                                  type="button"
                                  disabled={inBag}
                                  onClick={() => !inBag && addToBag(asset)}
                                  className={`rounded-xl px-4 py-2 text-xs font-mono font-bold uppercase tracking-wider transition-all duration-300 ${
                                    inBag
                                      ? "bg-emerald-50 text-emerald-600 border border-emerald-200 dark:bg-emerald-950/30 dark:text-emerald-400 dark:border-emerald-800/40 cursor-not-allowed"
                                      : "bg-indigo-600 text-white dark:bg-[#D4FF00] dark:text-black hover:bg-indigo-500 dark:hover:bg-[#c2eb00] hover:shadow-lg dark:hover:shadow-[0_0_20px_rgba(212,255,0,0.4)] cursor-pointer"
                                  }`}
                                >
                                  {inBag ? "Added" : "Add to Bag"}
                                </button>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}
            </>
          )}
        </section>
      )}

        {/* Sliding Sidebar Drawer */}
        <BagDrawer />

        {/* Media Detail Modal */}
        <MediaDetailModal
          asset={activeDetailAsset}
          onClose={() => setActiveDetailAsset(null)}
        />

        {/* Compare Modal */}
        <CompareModal
          selectedAssets={selectedCompareAssets}
          isOpen={isCompareModalOpen}
          onClose={() => setIsCompareModalOpen(false)}
        />

        {/* Toast Alert for Max Comparison limit */}
        {compareAlertMessage && (
          <div className="fixed top-6 left-1/2 z-50 w-full max-w-md px-4 animate-toast-slide-in no-print">
            <div className="flex items-center justify-between gap-3 bg-red-50 dark:bg-red-950/90 border border-red-200 dark:border-red-900/50 rounded-2xl p-4 shadow-xl backdrop-blur-md">
              <div className="flex items-center gap-2.5 text-red-800 dark:text-red-200 text-sm font-semibold">
                <span>⚠️</span>
                <span>{compareAlertMessage}</span>
              </div>
              <button
                onClick={() => setCompareAlertMessage("")}
                className="text-red-500 hover:text-red-800 dark:text-red-400 dark:hover:text-red-200 cursor-pointer"
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor" className="w-4 h-4">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>
        )}

        {/* Floating Comparison Action Bar */}
        {selectedCompareAssets.length > 0 && (
          <div className="fixed bottom-6 left-1/2 z-40 w-full max-w-2xl px-4 no-print animate-slide-up">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 rounded-3xl border border-slate-200/80 bg-white/95 p-4 shadow-2xl backdrop-blur-md dark:border-slate-800/80 dark:bg-slate-900/95 transition-all">
              {/* Previews and count */}
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2">
                  {selectedCompareAssets.map((asset) => (
                    <div key={asset.id} className="relative group/thumb">
                      <img
                        src={asset.image}
                        alt={asset.title}
                        className="h-10 w-10 rounded-full object-cover border-2 border-white dark:border-slate-900 shadow-md"
                      />
                      {/* Individual remove button on hover */}
                      <button
                        onClick={() => setSelectedCompareAssets(prev => prev.filter(item => item.id !== asset.id))}
                        className="absolute -top-1 -right-1 hidden group-hover/thumb:flex h-4.5 w-4.5 items-center justify-center rounded-full bg-rose-500 text-white text-[10px] shadow cursor-pointer font-bold"
                        title="Remove"
                      >
                        &times;
                      </button>
                    </div>
                  ))}
                </div>
                <div className="text-xs font-semibold text-slate-550 dark:text-slate-450">
                  <span className="font-extrabold text-slate-900 dark:text-white">
                    {selectedCompareAssets.length}
                  </span>
                  /3 Items Selected
                </div>
              </div>

              {/* Buttons */}
              <div className="flex items-center gap-2.5 w-full sm:w-auto">
                <button
                  onClick={() => setSelectedCompareAssets([])}
                  className="flex-1 sm:flex-none text-xs font-bold text-slate-550 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white px-3 py-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  Clear All
                </button>
                <button
                  onClick={() => setIsCompareModalOpen(true)}
                  className="flex-1 sm:flex-none rounded-xl bg-violet-600 hover:bg-violet-500 text-white px-5 py-2.5 text-xs font-bold shadow-lg shadow-violet-600/25 hover:shadow-violet-600/35 transition-all duration-300 whitespace-nowrap flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <span>⚖️</span> Compare Side-by-Side
                </button>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white dark:border-white/10 dark:bg-[#080808] py-8 text-center text-xs text-slate-500 dark:text-slate-400 transition-colors duration-200 no-print">
        <p>&copy; {new Date().getFullYear()} OTZ Marketplace Inc. All rights reserved.</p>
      </footer>
    </div>
  );
}
