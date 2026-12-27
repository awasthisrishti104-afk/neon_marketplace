import React, { useState, useMemo } from "react";
import {
  Filter, Heart, GitCompare, ShieldCheck, CheckCircle,
  Download, X
} from "lucide-react";
import { PRODUCTS } from "./data/marketplaceData";
import NavbarAndHero from "./components/NavbarAndHero";
import TradeSections from "./components/TradeSections";

export default function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const [currency, setCurrency] = useState("USD");
  const [language, setLanguage] = useState("EN");
  const [activeSearchTab, setActiveSearchTab] = useState("Products");

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [feedTab, setFeedTab] = useState("All");
  const [originFilter, setOriginFilter] = useState("All");
  const [verifiedOnly, setVerifiedOnly] = useState(false);

  const [wishlist, setWishlist] = useState([]);
  const [compareList, setCompareList] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [recentlyViewed, setRecentlyViewed] = useState([]);
  const [activeDashboard, setActiveDashboard] = useState(null);

  const [calcQty, setCalcQty] = useState(10);
  const [chatSupplier, setChatSupplier] = useState(null);
  const [chatInput, setChatInput] = useState("");
  const [chatMessages, setChatMessages] = useState([]);

  const currencySymbol = currency === "INR" ? "₹" : currency === "EUR" ? "€" : "$";

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((p) => {
      const matchesQuery =
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.hsCode.includes(searchQuery) ||
        p.origin.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.supplier.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCat = selectedCategory === "All" || p.category === selectedCategory;
      const matchesOrigin = originFilter === "All" || p.origin === originFilter;
      const matchesVerified = !verifiedOnly || p.verified;
      const matchesFeed =
        feedTab === "All" ||
        p.tag === feedTab ||
        p.tradeType === feedTab;

      return matchesQuery && matchesCat && matchesOrigin && matchesVerified && matchesFeed;
    });
  }, [searchQuery, selectedCategory, originFilter, verifiedOnly, feedTab]);

  const toggleWishlist = (product) => {
    setWishlist((prev) =>
      prev.some((i) => i.id === product.id)
        ? prev.filter((i) => i.id !== product.id)
        : [...prev, product]
    );
  };

  const toggleCompare = (product) => {
    setCompareList((prev) => {
      if (prev.some((i) => i.id === product.id)) {
        return prev.filter((i) => i.id !== product.id);
      }
      if (prev.length >= 4) return prev;
      return [...prev, product];
    });
  };

  const openQuickView = (product) => {
    setCalcQty(10);
    setSelectedProduct(product);
    setRecentlyViewed((prev) => {
      const filtered = prev.filter((i) => i.id !== product.id);
      return [product, ...filtered].slice(0, 5);
    });
  };

  const openSupplierChat = (product) => {
    setChatSupplier(product);
    setChatMessages([
      {
        sender: "supplier",
        text: `Hello! Welcome to ${product.supplier}. Asking about ${product.name} (MOQ: ${product.moq})? Ask us for FOB/CIF quotes or samples.`
      }
    ]);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <NavbarAndHero
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        currency={currency}
        setCurrency={setCurrency}
        language={language}
        setLanguage={setLanguage}
        activeSearchTab={activeSearchTab}
        setActiveSearchTab={setActiveSearchTab}
        wishlistCount={wishlist.length}
        compareCount={compareList.length}
        onOpenDashboard={setActiveDashboard}
      />

      <main id="featured" className="max-w-7xl w-full mx-auto px-4 pt-8">
        <div className="flex flex-col lg:flex-row gap-6">
          <aside className="w-full lg:w-64 shrink-0 bg-white rounded-2xl border border-gray-200 p-5 h-fit">
            <div className="flex items-center gap-2 font-bold text-gray-900 pb-3 mb-4 border-b">
              <Filter className="w-4 h-4 text-neonOrange" />
              <span>Advanced Trade Filters</span>
            </div>

            <div className="space-y-5 text-xs">
              <div>
                <label className="font-bold text-gray-700 block mb-2">Supplier Verification</label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={verifiedOnly}
                    onChange={(e) => setVerifiedOnly(e.target.checked)}
                    className="accent-neonOrange w-4 h-4"
                  />
                  <span className="font-medium text-gray-800 flex items-center gap-1">
                    <ShieldCheck className="w-4 h-4 text-neonOrange" /> Verified Suppliers Only
                  </span>
                </label>
              </div>

              <div>
                <label className="font-bold text-gray-700 block mb-2">Country / Region of Origin</label>
                <select
                  value={originFilter}
                  onChange={(e) => setOriginFilter(e.target.value)}
                  className="w-full border rounded-lg p-2 bg-white font-medium"
                >
                  <option value="All">All Exporting Countries</option>
                  <option value="India">India</option>
                  <option value="Germany">Germany</option>
                  <option value="China">China</option>
                  <option value="Japan">Japan</option>
                  <option value="South Korea">South Korea</option>
                  <option value="UAE">UAE</option>
                </select>
              </div>

              <div>
                <label className="font-bold text-gray-700 block mb-2">Trade Direction</label>
                <div className="flex flex-wrap gap-1.5">
                  {["All", "Export", "Import"].map((type) => (
                    <button
                      key={type}
                      onClick={() => setFeedTab(type)}
                      className={`px-3 py-1.5 rounded-lg font-semibold border ${feedTab === type
                          ? "bg-neonOrange text-white border-neonOrange"
                          : "bg-gray-50 text-gray-700 border-gray-200"
                        }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={() => {
                  setSelectedCategory("All");
                  setOriginFilter("All");
                  setVerifiedOnly(false);
                  setFeedTab("All");
                  setSearchQuery("");
                }}
                className="w-full py-2 rounded-lg border border-gray-300 font-bold text-gray-700 hover:border-neonOrange hover:text-neonOrange transition"
              >
                Clear All Filters
              </button>
            </div>
          </aside>
          <div className="flex-1">
            <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-3 rounded-xl border border-gray-200 mb-5">
              <div className="flex flex-wrap gap-1.5">
                {["All", "Featured", "Popular", "Trending", "New Arrival", "Recommended"].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setFeedTab(tab)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${feedTab === tab
                        ? "bg-neonOrange text-white"
                        : "text-gray-600 hover:bg-orange-50"
                      }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
              <span className="text-xs text-gray-500 font-medium">
                Showing <strong>{filteredProducts.length}</strong> global listings
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
              {filteredProducts.map((product) => {
                const isWished = wishlist.some((i) => i.id === product.id);
                const isCompared = compareList.some((i) => i.id === product.id);

                return (
                  <div
                    key={product.id}
                    className="bg-white rounded-2xl border border-gray-200 hover:border-neonOrange hover:shadow-md transition overflow-hidden flex flex-col justify-between"
                  >
                    <div>
                      <div className="relative h-44 bg-gray-100">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover"
                        />
                        <span className="absolute top-2.5 left-2.5 bg-neonOrange text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full">
                          {product.tag} • {product.tradeType}
                        </span>
                        <button
                          onClick={() => toggleWishlist(product)}
                          className={`absolute top-2.5 right-2.5 p-1.5 rounded-full bg-white shadow ${isWished ? "text-red-500" : "text-gray-500"
                            }`}
                          title="Save to Wishlist"
                        >
                          <Heart className="w-4 h-4 fill-current" />
                        </button>
                      </div>

                      <div className="p-4">
                        <div className="flex items-center justify-between text-[11px] text-gray-500 mb-1">
                          <span className="font-mono">HS: {product.hsCode}</span>
                          <span>Origin: <strong>{product.origin}</strong></span>
                        </div>

                        <h3
                          onClick={() => openQuickView(product)}
                          className="font-bold text-sm text-gray-900 hover:text-neonOrange cursor-pointer line-clamp-2 mb-2"
                        >
                          {product.name}
                        </h3>

                        <p className="text-base font-extrabold text-neonOrange">
                          {currencySymbol}{product.priceRange}{" "}
                          <span className="text-[11px] font-medium text-gray-500">(Indicative FOB)</span>
                        </p>
                        <p className="text-xs text-gray-600 mt-0.5">
                          MOQ: <strong>{product.moq}</strong> • Terms: {product.incoterms.join(", ")}
                        </p>

                        <div className="mt-3 pt-3 border-t border-gray-100 space-y-1 text-[11px]">
                          <div className="flex items-center justify-between">
                            <span className="text-gray-800 font-semibold truncate max-w-[160px]">
                              {product.supplier}
                            </span>
                            {product.verified && (
                              <span className="flex items-center gap-0.5 text-green-700 font-bold bg-green-50 px-2 py-0.5 rounded">
                                <CheckCircle className="w-3 h-3" /> Verified ({product.years}Y)
                              </span>
                            )}
                          </div>
                          <p className="text-[10px] text-gray-500">
                            Trade Assurance • <strong>{product.onTimeRate}</strong> On-time • Response <strong>{product.responseTime}</strong>
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="px-4 pb-4 flex items-center gap-1.5">
                      <button
                        onClick={() => openQuickView(product)}
                        className="flex-1 bg-neonOrange hover:bg-neonDarkOrange text-white text-xs font-bold py-2 rounded-lg transition"
                      >
                        Specs & Tiers
                      </button>
                      <button
                        onClick={() => openSupplierChat(product)}
                        className="px-2.5 py-2 rounded-lg border border-neonOrange text-neonOrange hover:bg-orange-50 text-xs font-bold transition"
                      >
                        Chat
                      </button>
                      <button
                        onClick={() => toggleCompare(product)}
                        className={`px-2.5 py-2 rounded-lg border text-xs font-bold transition ${isCompared
                            ? "bg-orange-50 border-neonOrange text-neonOrange"
                            : "border-gray-300 text-gray-700 hover:border-neonOrange"
                          }`}
                        title="Compare Product"
                      >
                        <GitCompare className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </main>

      <TradeSections
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        compareList={compareList}
        onRemoveCompare={(id) => setCompareList((prev) => prev.filter((i) => i.id !== id))}
        recentlyViewed={recentlyViewed}
        onSelectProduct={openQuickView}
        activeDashboard={activeDashboard}
        setActiveDashboard={setActiveDashboard}
      />

      {selectedProduct && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 shadow-xl">
            <div className="flex items-start justify-between gap-4 pb-4 border-b">
              <div>
                <span className="text-xs font-mono text-neonOrange font-bold">
                  {selectedProduct.id} • HS Code {selectedProduct.hsCode}
                </span>
                <h3 className="text-lg font-extrabold text-gray-900 mt-0.5">
                  {selectedProduct.name}
                </h3>
              </div>
              <button onClick={() => setSelectedProduct(null)} className="p-1.5 rounded-lg hover:bg-gray-100">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-4">
              <img src={selectedProduct.image} alt={selectedProduct.name} className="w-full h-48 object-cover rounded-xl" />
              <div className="space-y-2 text-xs">
                <p className="text-xl font-extrabold text-neonOrange">
                  {currencySymbol}{selectedProduct.priceRange}{" "}
                  <span className="text-xs font-normal text-gray-500">(Indicative FOB)</span>
                </p>
                <p><strong>MOQ:</strong> {selectedProduct.moq}</p>
                <p><strong>Availability:</strong> <span className="text-green-700 font-semibold">{selectedProduct.availability}</span></p>
                <p><strong>Lead Time:</strong> {selectedProduct.leadTime}</p>
                <p><strong>Incoterms:</strong> {selectedProduct.incoterms.join(", ")}</p>
                <p><strong>Packaging:</strong> {selectedProduct.packaging}</p>
                <div className="flex flex-wrap gap-1 pt-1">
                  {selectedProduct.certifications.map((c) => (
                    <span key={c} className="bg-orange-50 text-neonOrange font-bold px-2 py-0.5 rounded">
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-orange-50/70 border border-orange-200 rounded-xl p-3.5 mb-4 text-xs">
              <p className="font-bold text-gray-900 mb-2">Volume Tiered Pricing (FOB)</p>
              <div className="grid grid-cols-3 gap-2 mb-3">
                {selectedProduct.tiers.map((t) => (
                  <div key={t.qty} className="bg-white border border-orange-200 rounded-lg p-2 text-center">
                    <p className="text-[11px] text-gray-500">{t.qty}</p>
                    <p className="text-sm font-extrabold text-neonOrange">{currencySymbol}{t.price}</p>
                  </div>
                ))}
              </div>
              <div className="flex items-center justify-between gap-3 pt-2 border-t border-orange-200">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-gray-700">Estimate Qty:</span>
                  <input
                    type="number"
                    min="1"
                    value={calcQty}
                    onChange={(e) => setCalcQty(Math.max(1, Number(e.target.value)))}
                    className="w-20 bg-white border rounded px-2 py-1 font-bold text-gray-900"
                  />
                </div>
                <p className="text-gray-800">
                  Est. Total:{" "}
                  <strong className="text-sm text-neonOrange">
                    {currencySymbol}{(calcQty * selectedProduct.unitPrice).toLocaleString()}
                  </strong>
                </p>
              </div>
            </div>

            <div className="bg-gray-50 rounded-xl p-4 mb-4">
              <h4 className="text-xs font-bold text-gray-800 uppercase mb-2">
                Technical Specifications
              </h4>
              <div className="grid grid-cols-2 gap-2 text-xs">
                {Object.entries(selectedProduct.specs).map(([k, v]) => (
                  <div key={k} className="flex justify-between bg-white p-2 rounded border">
                    <span className="text-gray-500">{k}:</span>
                    <strong>{v}</strong>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <a
                href={`data:text/plain;charset=utf-8,${encodeURIComponent(
                  `NEON PRODUCT SPECIFICATION SHEET\nProduct: ${selectedProduct.name}\nHS Code: ${selectedProduct.hsCode}\nSupplier: ${selectedProduct.supplier}\nMOQ: ${selectedProduct.moq}\nIndicative Price: $${selectedProduct.priceRange}`
                )}`}
                download={`${selectedProduct.id}-SpecSheet.txt`}
                className="flex items-center gap-1.5 border border-gray-300 hover:border-neonOrange text-xs font-bold px-4 py-2.5 rounded-lg"
              >
                <Download className="w-4 h-4 text-neonOrange" /> Download Spec Sheet
              </a>

              <a
                href="#rfq-section"
                onClick={() => setSelectedProduct(null)}
                className="bg-neonOrange hover:bg-neonDarkOrange text-white text-xs font-bold px-5 py-2.5 rounded-lg"
              >
                Request Confirmed Quotation (RFQ)
              </a>
            </div>
          </div>
        </div>
      )}

      {activeDashboard && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-xl">
            <div className="flex items-center justify-between pb-3 border-b mb-4">
              <h3 className="font-extrabold text-gray-900">
                {activeDashboard === "buyer"
                  ? "NEON Buyer Sourcing Dashboard"
                  : "NEON Verified Supplier Portal"}
              </h3>
              <button onClick={() => setActiveDashboard(null)}>
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="grid grid-cols-3 gap-3 text-center mb-4">
              <div className="bg-orange-50 p-3 rounded-xl">
                <p className="text-lg font-extrabold text-neonOrange">{wishlist.length}</p>
                <p className="text-[11px] text-gray-600">Saved Products</p>
              </div>
              <div className="bg-orange-50 p-3 rounded-xl">
                <p className="text-lg font-extrabold text-neonOrange">{compareList.length}</p>
                <p className="text-[11px] text-gray-600">In Comparison</p>
              </div>
              <div className="bg-orange-50 p-3 rounded-xl">
                <p className="text-lg font-extrabold text-neonOrange">3</p>
                <p className="text-[11px] text-gray-600">Active RFQs</p>
              </div>
            </div>
            <p className="text-xs text-gray-600 mb-4 leading-relaxed">
              {activeDashboard === "buyer"
                ? "Manage your bulk purchase quotations, compare FOB/CIF landed costs, and track pre-shipment inspection reports."
                : "Upload export catalogs with HS codes, respond to global buyer RFQs, and manage verified factory audit badges."}
            </p>
            <button
              onClick={() => setActiveDashboard(null)}
              className="w-full bg-neonOrange text-white font-bold text-xs py-2.5 rounded-lg"
            >
              Close Preview
            </button>
          </div>
        </div>
      )}

      {chatSupplier && (
        <div className="fixed bottom-4 right-4 w-80 bg-white rounded-2xl shadow-2xl border border-orange-200 z-50 overflow-hidden">
          <div className="bg-neonOrange text-white px-4 py-3 flex items-center justify-between">
            <div>
              <p className="text-xs font-bold truncate max-w-[200px]">{chatSupplier.supplier}</p>
              <p className="text-[10px] text-orange-100">
                ● Online • Avg response {chatSupplier.responseTime}
              </p>
            </div>
            <button onClick={() => setChatSupplier(null)}>
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="p-3 h-48 overflow-y-auto space-y-2 bg-gray-50 text-xs">
            {chatMessages.map((m, idx) => (
              <div
                key={idx}
                className={`p-2.5 rounded-xl max-w-[85%] ${m.sender === "user"
                    ? "bg-neonOrange text-white ml-auto"
                    : "bg-white border border-gray-200 text-gray-800"
                  }`}
              >
                {m.text}
              </div>
            ))}
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!chatInput.trim()) return;
              setChatMessages((prev) => [
                ...prev,
                { sender: "user", text: chatInput },
                {
                  sender: "supplier",
                  text: "Thank you! Our export manager is preparing your custom Proforma Invoice."
                }
              ]);
              setChatInput("");
            }}
            className="p-2 border-t flex gap-1.5 bg-white"
          >
            <input
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              placeholder="Ask about MOQ, CIF, or samples..."
              className="flex-1 text-xs border rounded-lg px-2.5 py-1.5 focus:outline-neonOrange"
            />
            <button
              type="submit"
              className="bg-neonOrange text-white text-xs font-bold px-3 py-1.5 rounded-lg"
            >
              Send
            </button>
          </form>
        </div>
      )}
    </div>
  );
}