import React, { useState } from "react";
import {
  ShoppingCart, Globe, User, Camera, FileText, Search,
  Sparkles, Menu, ShieldCheck, Headphones, HelpCircle
} from "lucide-react";

export default function NavbarAndHero({
  searchQuery, setSearchQuery, currency, setCurrency,
  language, setLanguage, activeSearchTab, setActiveSearchTab,
  wishlistCount, compareCount, onOpenDashboard
}) {
  const [aiMode, setAiMode] = useState(true);

  return (
    <header className="w-full shadow-sm">
      {/* Top Orange Header Bar */}
      <div className="bg-neonOrange text-white px-4 md:px-10 py-3">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="bg-white text-neonOrange font-black text-xl px-2.5 py-1 rounded">
              N
            </div>
            <div>
              <span className="text-2xl font-extrabold tracking-tight">NEON</span>
              <span className="hidden sm:inline-block text-xs ml-2 bg-white/20 px-2 py-0.5 rounded">
                Global B2B Trade
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3 md:gap-5 text-xs md:text-sm font-medium">
            <div className="hidden lg:flex flex-col leading-tight">
              <span className="text-orange-100 text-[11px]">Deliver to:</span>
              <span className="font-bold flex items-center gap-1">IN (India)</span>
            </div>

            <div className="flex items-center gap-1.5 bg-white/15 px-2.5 py-1.5 rounded">
              <Globe className="w-4 h-4" />
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="bg-transparent text-white font-semibold focus:outline-none cursor-pointer"
              >
                <option value="EN" className="text-gray-900">English</option>
                <option value="HI" className="text-gray-900">Hindi</option>
                <option value="DE" className="text-gray-900">Deutsch</option>
                <option value="AR" className="text-gray-900">Arabic</option>
              </select>
              <span>-</span>
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                className="bg-transparent text-white font-semibold focus:outline-none cursor-pointer"
              >
                <option value="USD" className="text-gray-900">USD ($)</option>
                <option value="INR" className="text-gray-900">INR (₹)</option>
                <option value="EUR" className="text-gray-900">EUR (€)</option>
              </select>
            </div>

            <button
              onClick={() => onOpenDashboard("buyer")}
              className="relative flex items-center gap-1 hover:text-orange-100"
            >
              <ShoppingCart className="w-5 h-5" />
              <span className="hidden sm:inline">Wishlist/Compare</span>
              <span className="bg-white text-neonOrange text-xs font-bold px-1.5 rounded-full">
                {wishlistCount + compareCount}
              </span>
            </button>

            <button
              onClick={() => onOpenDashboard("buyer")}
              className="flex items-center gap-1 hover:underline"
            >
              <User className="w-4 h-4" />
              <span>Sign In</span>
            </button>

            <button
              onClick={() => onOpenDashboard("supplier")}
              className="bg-white text-neonOrange font-bold px-3.5 py-1.5 rounded-full hover:bg-orange-50 transition"
            >
              Create account
            </button>
          </div>
        </div>
      </div>

      {/* White Sub-Navbar */}
      <div className="bg-white border-b border-gray-200 px-4 md:px-10 py-2.5 text-sm">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-6 font-medium text-gray-700">
            <a href="#categories" className="flex items-center gap-1.5 font-semibold text-gray-900 hover:text-neonOrange">
              <Menu className="w-4 h-4 text-neonOrange" /> All categories
            </a>
            <a href="#featured" className="hover:text-neonOrange">Featured selections</a>
            <a href="#trade-assurance" className="flex items-center gap-1 hover:text-neonOrange">
              <ShieldCheck className="w-4 h-4 text-neonOrange" /> Order protections
            </a>
          </div>
          <div className="flex items-center gap-5 text-gray-600 text-xs md:text-sm">
            <a href="#rfq-section" className="hover:text-neonOrange">Buyer Central (RFQ)</a>
            <a href="#faq-section" className="flex items-center gap-1 hover:text-neonOrange">
              <HelpCircle className="w-4 h-4" /> Help Center
            </a>
            <button
              onClick={() => onOpenDashboard("supplier")}
              className="text-neonOrange font-semibold hover:underline"
            >
              Become a supplier
            </button>
          </div>
        </div>
      </div>

      {/* Hero Section with Dotted World Map & AI Search Bar */}
      <div
        className="relative bg-white border-b border-gray-200 py-10 md:py-14 px-4"
        style={{
          backgroundImage:
            "radial-gradient(#CBD5E1 1.25px, transparent 1.25px), radial-gradient(#FFEDD5 1.25px, #FFFFFF 1.25px)",
          backgroundSize: "24px 24px",
          backgroundPosition: "0 0, 12px 12px",
        }}
      >
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-orange-50 border border-orange-200 text-neonOrange text-xs font-semibold px-3 py-1 rounded-full mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            NEON International Export & Import Marketplace
          </div>
          <h1 className="text-2xl md:text-4xl font-extrabold text-gray-900 mb-6">
            Source Direct Global Products, Verified Manufacturers & Bulk Exports
          </h1>

          {/* Tabs: AI Mode | Products | Manufacturers | Worldwide */}
          <div className="flex flex-wrap items-center justify-center gap-4 md:gap-6 mb-4 text-sm md:text-base font-semibold">
            <button
              onClick={() => setAiMode(!aiMode)}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-full border transition ${aiMode
                  ? "bg-orange-50 border-neonOrange text-neonOrange"
                  : "bg-white border-gray-300 text-gray-600"
                }`}
            >
              <Sparkles className="w-4 h-4" /> AI Mode: {aiMode ? "ON" : "OFF"}
            </button>

            {["Products", "Manufacturers", "Worldwide"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveSearchTab(tab)}
                className={`pb-1 border-b-2 transition ${activeSearchTab === tab
                    ? "border-neonOrange text-neonOrange"
                    : "border-transparent text-gray-600 hover:text-gray-900"
                  }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Search Input Box */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center bg-white border-2 border-neonOrange rounded-2xl sm:rounded-full p-1.5 shadow-md">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={`Search ${activeSearchTab.toLowerCase()} by name, HS Code, or country (e.g., CNC, Basmati, Solar)...`}
              className="flex-1 px-4 py-2.5 text-sm md:text-base text-gray-800 focus:outline-none rounded-full"
            />
            <div className="flex items-center justify-end gap-2 px-2 py-1 sm:py-0">
              <label className="flex items-center gap-1 text-xs font-medium text-gray-600 hover:text-neonOrange cursor-pointer bg-gray-100 px-2.5 py-1.5 rounded-full">
                <Camera className="w-4 h-4 text-neonOrange" />
                <span>Image Search</span>
                <input type="file" accept="image/*" className="hidden" />
              </label>

              <label className="flex items-center gap-1 text-xs font-medium text-gray-600 hover:text-neonOrange cursor-pointer bg-gray-100 px-2.5 py-1.5 rounded-full">
                <FileText className="w-4 h-4 text-neonOrange" />
                <span>Search with File</span>
                <input type="file" accept=".pdf,.csv,.xlsx" className="hidden" />
              </label>

              <button className="bg-neonOrange hover:bg-neonDarkOrange text-white font-bold px-6 py-2.5 rounded-full flex items-center gap-1.5 transition">
                <Search className="w-4 h-4" /> Search
              </button>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap justify-center gap-4 text-xs text-gray-600">
            <span>Popular: <strong>8457.10 CNC</strong></span>
            <span>•</span>
            <span><strong>1006.30 Basmati Rice</strong></span>
            <span>•</span>
            <a href="#rfq-section" className="text-neonOrange font-semibold flex items-center gap-1 hover:underline">
              <Headphones className="w-3.5 h-3.5" /> 24/7 Trade Desk Support
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}