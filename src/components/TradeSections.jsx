import React, { useState } from "react";
import {
  CheckCircle2, Truck, FileCheck, Globe2,
  ChevronDown, Send, Sparkles, CreditCard, ClipboardCheck,
  Layers, PhoneCall, Mail, ArrowRight
} from "lucide-react";
import { CATEGORIES, INCOTERMS, FAQS } from "../data/marketplaceData";

export default function TradeSections({
  selectedCategory, setSelectedCategory,
  compareList, onRemoveCompare,
  recentlyViewed, onSelectProduct,
  setActiveDashboard
}) {
  const [activeTradeTab, setActiveTradeTab] = useState("rfq");
  const [hsQuery, setHsQuery] = useState("");
  const [trackingId, setTrackingId] = useState("");
  const [trackingResult, setTrackingResult] = useState(null);
  const [openFaq, setOpenFaq] = useState(0);
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => setFormSubmitted(false), 3500);
  };

  return (
    <div className="space-y-12 pb-12">
      {/* All 16 Categories */}
      <section id="categories" className="max-w-7xl mx-auto px-4 pt-8">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div>
            <h2 className="text-xl md:text-2xl font-bold text-gray-900">
              Global Sourcing Categories & Industry Showcases
            </h2>
            <p className="text-sm text-gray-500">
              Browse 16 verified international export-import product verticals
            </p>
          </div>
          {selectedCategory !== "All" && (
            <button
              onClick={() => setSelectedCategory("All")}
              className="text-xs font-semibold text-neonOrange underline"
            >
              Reset Category ({selectedCategory})
            </button>
          )}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`p-3 rounded-xl border text-left transition flex flex-col justify-between h-24 ${
                selectedCategory === cat
                  ? "bg-orange-50 border-neonOrange text-neonOrange shadow-sm"
                  : "bg-white border-gray-200 hover:border-neonOrange text-gray-700"
              }`}
            >
              <Layers className="w-4 h-4 text-neonOrange mb-1" />
              <span className="text-xs font-semibold leading-snug">{cat}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Product Comparison Table & Recently Viewed */}
      {(compareList.length > 0 || recentlyViewed.length > 0) && (
        <section className="max-w-7xl mx-auto px-4 space-y-6">
          {compareList.length > 0 && (
            <div className="bg-white rounded-2xl border border-orange-200 p-5 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-gray-900">
                  Side-by-Side Product Comparison ({compareList.length}/4)
                </h3>
                <span className="text-xs text-gray-500">Compare MOQ, HS Code & Incoterms</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left border-collapse">
                  <thead>
                    <tr className="bg-orange-50 text-gray-800">
                      <th className="p-3 border">Specification</th>
                      {compareList.map((item) => (
                        <th key={item.id} className="p-3 border min-w-[200px]">
                          <div className="flex justify-between items-start gap-2">
                            <span className="font-bold text-gray-900">{item.name}</span>
                            <button
                              onClick={() => onRemoveCompare(item.id)}
                              className="text-xs text-red-500 hover:underline"
                            >
                              Remove
                            </button>
                          </div>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="p-3 border font-semibold">Indicative FOB Price</td>
                      {compareList.map((i) => (
                        <td key={i.id} className="p-3 border text-neonOrange font-bold">
                          ${i.priceRange}
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="p-3 border font-semibold">Minimum Order (MOQ)</td>
                      {compareList.map((i) => (
                        <td key={i.id} className="p-3 border">{i.moq}</td>
                      ))}
                    </tr>
                    <tr>
                      <td className="p-3 border font-semibold">HS Tariff Code</td>
                      {compareList.map((i) => (
                        <td key={i.id} className="p-3 border font-mono">{i.hsCode}</td>
                      ))}
                    </tr>
                    <tr>
                      <td className="p-3 border font-semibold">Origin & Lead Time</td>
                      {compareList.map((i) => (
                        <td key={i.id} className="p-3 border">{i.origin} • {i.leadTime}</td>
                      ))}
                    </tr>
                    <tr>
                      <td className="p-3 border font-semibold">Certifications</td>
                      {compareList.map((i) => (
                        <td key={i.id} className="p-3 border">{i.certifications.join(", ")}</td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {recentlyViewed.length > 0 && (
            <div className="bg-white rounded-xl border border-gray-200 p-4">
              <h3 className="text-sm font-bold text-gray-800 mb-3">Recently Viewed Products</h3>
              <div className="flex gap-3 overflow-x-auto pb-1">
                {recentlyViewed.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => onSelectProduct(item)}
                    className="flex items-center gap-3 border border-gray-200 hover:border-neonOrange rounded-lg p-2 min-w-[240px] text-left"
                  >
                    <img src={item.image} alt={item.name} className="w-12 h-12 rounded object-cover" />
                    <div>
                      <p className="text-xs font-bold text-gray-900 line-clamp-1">{item.name}</p>
                      <p className="text-xs text-neonOrange font-semibold">${item.priceRange}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </section>
      )}

      {/* Verified Global Suppliers */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="bg-white rounded-2xl border border-gray-200 p-6">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-neonOrange">
                Worldwide Sourcing Network
              </span>
              <h2 className="text-xl md:text-2xl font-bold text-gray-900">
                Verified Manufacturers & Country-Wise Export Hubs
              </h2>
            </div>
            <div className="flex items-center gap-2 bg-orange-50 text-neonOrange px-3 py-1.5 rounded-full text-xs font-semibold">
              <Sparkles className="w-4 h-4" /> AI Smart Supplier Matching Active
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {[
              { country: "India", specialty: "Agro, Textiles, Pharma & Chemicals", hubs: "Mumbai, Surat, Kanpur, Chennai" },
              { country: "Germany", specialty: "Precision CNC, Automotive & Robotics", hubs: "Stuttgart, Munich, Hamburg" },
              { country: "China", specialty: "Solar, Electronics & Industrial Hardware", hubs: "Shenzhen, Ningbo, Guangzhou" },
              { country: "UAE", specialty: "Re-Export Logistics, Packaging & Polymers", hubs: "Jebel Ali, Dubai, Sharjah" },
            ].map((hub) => (
              <div key={hub.country} className="border border-gray-200 rounded-xl p-4 hover:border-neonOrange transition">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-bold text-base text-gray-900">{hub.country}</span>
                  <Globe2 className="w-4 h-4 text-neonOrange" />
                </div>
                <p className="text-xs text-gray-700 font-medium mb-1">{hub.specialty}</p>
                <p className="text-[11px] text-gray-500">Key Ports: {hub.hubs}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive RFQ, Bulk Purchase, Sourcing Request & Tracker */}
      <section id="rfq-section" className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-200 p-6">
            <div className="flex flex-wrap gap-2 border-b border-gray-200 pb-4 mb-5">
              {[
                { id: "rfq", label: "Request for Quotation (RFQ)" },
                { id: "bulk", label: "Bulk Container Enquiry" },
                { id: "sourcing", label: "Custom Product Sourcing" },
              ].map((t) => (
                <button
                  key={t.id}
                  onClick={() => setActiveTradeTab(t.id)}
                  className={`px-4 py-2 rounded-lg text-xs md:text-sm font-bold transition ${
                    activeTradeTab === t.id
                      ? "bg-neonOrange text-white"
                      : "bg-gray-100 text-gray-700 hover:bg-orange-50"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {formSubmitted ? (
              <div className="bg-green-50 border border-green-200 rounded-xl p-6 text-center">
                <CheckCircle2 className="w-10 h-10 text-green-600 mx-auto mb-2" />
                <h4 className="font-bold text-green-900">Trade Request Logged!</h4>
                <p className="text-xs text-green-700 mt-1">
                  Reference ID: <strong>NEON-RFQ-8842</strong>. Verified suppliers will respond with confirmed FOB/CIF quotes.
                </p>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    Product Name / HS Code *
                  </label>
                  <input
                    required
                    type="text"
                    placeholder="e.g., 1121 Basmati Rice (1006.30.20)"
                    className="w-full border rounded-lg px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    Target Order Quantity *
                  </label>
                  <input
                    required
                    type="text"
                    placeholder="e.g., 2 x 20ft FCL Containers"
                    className="w-full border rounded-lg px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    Preferred Incoterm
                  </label>
                  <select className="w-full border rounded-lg px-3 py-2 bg-white">
                    <option>FOB (Free On Board)</option>
                    <option>CIF (Cost, Insurance & Freight)</option>
                    <option>EXW (Ex Works)</option>
                    <option>DDP (Delivered Duty Paid)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    Destination Port / Country *
                  </label>
                  <input
                    required
                    type="text"
                    placeholder="e.g., Nhava Sheva, India / Rotterdam"
                    className="w-full border rounded-lg px-3 py-2"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    Technical & Packaging Specifications
                  </label>
                  <textarea
                    rows="2"
                    placeholder="Specify grade, certifications (ISO/CE/FSSAI), and custom OEM packaging..."
                    className="w-full border rounded-lg px-3 py-2"
                  />
                </div>
                <div className="sm:col-span-2">
                  <button
                    type="submit"
                    className="bg-neonOrange hover:bg-neonDarkOrange text-white font-bold px-6 py-2.5 rounded-lg flex items-center gap-2 transition"
                  >
                    <Send className="w-4 h-4" /> Submit Trade Enquiry
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Live Enquiry & Shipment Status Tracker */}
          <div className="bg-white rounded-2xl border border-gray-200 p-6 flex flex-col justify-between">
            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-1">
                Enquiry & RFQ Status Tracker
              </h3>
              <p className="text-xs text-gray-500 mb-4">
                Track submitted quotations & customs clearance status
              </p>
              <div className="flex gap-2 mb-4">
                <input
                  type="text"
                  value={trackingId}
                  onChange={(e) => setTrackingId(e.target.value)}
                  placeholder="Enter ID (e.g. NEON-8842)"
                  className="flex-1 border rounded-lg px-3 py-2 text-xs"
                />
                <button
                  onClick={() => setTrackingResult(trackingId || "NEON-8842")}
                  className="bg-gray-900 text-white text-xs font-bold px-3 py-2 rounded-lg hover:bg-neonOrange transition"
                >
                  Track
                </button>
              </div>
              {trackingResult && (
                <div className="bg-orange-50 border border-orange-200 rounded-xl p-3 text-xs space-y-1">
                  <p className="font-bold text-neonOrange">ID: {trackingResult}</p>
                  <p className="text-gray-800">
                    Status: <strong>3 Verified Supplier Quotes Ready</strong>
                  </p>
                  <p className="text-gray-600">
                    Compliance Check: HS Code & Export License Verified
                  </p>
                </div>
              )}
            </div>

            <div className="pt-4 mt-4 border-t border-gray-100">
              <p className="text-xs font-bold text-gray-700 mb-2">Role Dashboards Preview</p>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => setActiveDashboard("buyer")}
                  className="border border-neonOrange text-neonOrange hover:bg-orange-50 text-xs font-bold py-2 rounded-lg"
                >
                  Buyer Dashboard
                </button>
                <button
                  onClick={() => setActiveDashboard("supplier")}
                  className="bg-neonOrange text-white hover:bg-neonDarkOrange text-xs font-bold py-2 rounded-lg"
                >
                  Supplier Portal
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* International Trade Compliance, HS Code Lookup, Incoterms, Logistics, Docs & Payments */}
      <section id="trade-assurance" className="max-w-7xl mx-auto px-4">
        <div className="bg-white rounded-2xl border border-gray-200 p-6 space-y-6">
          <div>
            <h2 className="text-xl md:text-2xl font-bold text-gray-900">
              International Trade Compliance, HS Codes & Incoterms® 2020
            </h2>
            <p className="text-sm text-gray-500">
              Standardized cross-border trade rules, shipping modes, and export documentation
            </p>
          </div>

          <div className="bg-orange-50/70 border border-orange-200 rounded-xl p-4 flex flex-col sm:flex-row items-center gap-3">
            <span className="text-xs font-bold text-neonOrange uppercase whitespace-nowrap">
              HS Code Classification Lookup:
            </span>
            <input
              type="text"
              value={hsQuery}
              onChange={(e) => setHsQuery(e.target.value)}
              placeholder="Type product keyword (e.g., Rice, Solar, CNC, Monitor)..."
              className="flex-1 w-full bg-white border rounded-lg px-3 py-2 text-xs"
            />
            <div className="text-xs font-mono font-bold text-gray-800 bg-white px-3 py-2 rounded-lg border">
              {hsQuery.toLowerCase().includes("rice")
                ? "HS 1006.30.20 (Basmati Rice)"
                : hsQuery.toLowerCase().includes("solar")
                ? "HS 8541.43.00 (PV Modules)"
                : hsQuery.toLowerCase().includes("cnc")
                ? "HS 8457.10.10 (Machining Centers)"
                : "HS 8479.89 / Custom Tariff Ready"}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {INCOTERMS.map((term) => (
              <div key={term.code} className="border border-gray-200 rounded-xl p-4">
                <span className="inline-block bg-neonOrange text-white text-xs font-extrabold px-2.5 py-0.5 rounded mb-2">
                  {term.code}
                </span>
                <h4 className="font-bold text-sm text-gray-900">{term.name}</h4>
                <p className="text-xs text-gray-600 mt-1">{term.desc}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
            <div className="bg-gray-50 rounded-xl p-4">
              <Truck className="w-5 h-5 text-neonOrange mb-2" />
              <h4 className="font-bold text-sm text-gray-900">Shipping & Logistics</h4>
              <p className="text-xs text-gray-600 mt-1">
                FCL/LCL Ocean Freight, Express Air Cargo, Cross-Border Rail & Bonded Warehousing.
              </p>
            </div>
            <div className="bg-gray-50 rounded-xl p-4">
              <FileCheck className="w-5 h-5 text-neonOrange mb-2" />
              <h4 className="font-bold text-sm text-gray-900">Export/Import Documents</h4>
              <p className="text-xs text-gray-600 mt-1">
                Commercial Invoice, Packing List, Bill of Lading (B/L), Certificate of Origin (CoO) & Phytosanitary.
              </p>
            </div>
            <div className="bg-gray-50 rounded-xl p-4">
              <CreditCard className="w-5 h-5 text-neonOrange mb-2" />
              <h4 className="font-bold text-sm text-gray-900">Secure Payment Terms</h4>
              <p className="text-xs text-gray-600 mt-1">
                Irrevocable Letter of Credit (L/C), T/T Bank Wire, Escrow Protection & CAD Terms.
              </p>
            </div>
            <div className="bg-gray-50 rounded-xl p-4">
              <ClipboardCheck className="w-5 h-5 text-neonOrange mb-2" />
              <h4 className="font-bold text-sm text-gray-900">Quality Inspection</h4>
              <p className="text-xs text-gray-600 mt-1">
                Pre-Shipment Inspection (PSI), SGS/Bureau Veritas Lab Testing & Container Loading Supervision.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 8-Step Trade Process & Conversion CTAs */}
      <section className="max-w-7xl mx-auto px-4 space-y-6">
        <div className="bg-white rounded-2xl border border-gray-200 p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">
            8-Step Secure International Trade Process on NEON
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2 text-center">
            {[
              "1. Search / Post RFQ",
              "2. Compare Quotes",
              "3. Verify Audit & Certs",
              "4. Sample Approval",
              "5. Escrow / L/C Setup",
              "6. Pre-Shipment Check",
              "7. Customs & Freight",
              "8. Port Delivery",
            ].map((step) => (
              <div
                key={step}
                className="bg-orange-50 border border-orange-200 rounded-xl p-3 text-xs font-bold text-gray-800"
              >
                {step}
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-neonOrange text-white rounded-2xl p-6 flex flex-col justify-between">
            <div>
              <span className="text-xs font-bold uppercase bg-white/20 px-2.5 py-1 rounded">
                For Global Importers
              </span>
              <h3 className="text-xl font-extrabold mt-3">
                Source Directly from Audited Factories
              </h3>
              <p className="text-xs text-orange-100 mt-1">
                Compare verified exporters, lock transparent Incoterms, and protect bulk payments until shipment inspection.
              </p>
            </div>
            <a
              href="#rfq-section"
              className="mt-4 inline-flex items-center gap-1.5 bg-white text-neonOrange font-bold text-xs px-4 py-2.5 rounded-lg w-fit"
            >
              Post Free Buying Request <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="bg-white border-2 border-neonOrange rounded-2xl p-6 flex flex-col justify-between">
            <div>
              <span className="text-xs font-bold uppercase bg-orange-50 text-neonOrange px-2.5 py-1 rounded">
                For Exporters & Manufacturers
              </span>
              <h3 className="text-xl font-extrabold text-gray-900 mt-3">
                Sell on NEON Global Marketplace
              </h3>
              <p className="text-xs text-gray-600 mt-1">
                Showcase export catalogs with HS codes, receive verified bulk RFQs, and expand into international markets.
              </p>
            </div>
            <button
              onClick={() => setActiveDashboard("supplier")}
              className="mt-4 inline-flex items-center gap-1.5 bg-neonOrange text-white font-bold text-xs px-4 py-2.5 rounded-lg w-fit"
            >
              Register as Verified Supplier <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section id="faq-section" className="max-w-7xl mx-auto px-4">
        <div className="bg-white rounded-2xl border border-gray-200 p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">
            Frequently Asked Questions (Global Trade & Sourcing)
          </h2>
          <div className="divide-y divide-gray-200">
            {FAQS.map((item, idx) => (
              <div key={idx} className="py-3">
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                  className="w-full flex items-center justify-between text-left text-sm font-bold text-gray-900"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-neonOrange transition ${
                      openFaq === idx ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {openFaq === idx && (
                  <p className="text-xs text-gray-600 mt-2 leading-relaxed">{item.a}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Corporate Footer */}
      <footer className="bg-gray-900 text-gray-300 pt-10 pb-8 px-4 mt-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 pb-8 border-b border-gray-800 text-xs">
          <div>
            <div className="flex items-center gap-2 text-white mb-3">
              <span className="bg-neonOrange text-white font-black px-2 py-0.5 rounded">N</span>
              <span className="text-lg font-extrabold">NEON</span>
            </div>
            <p className="text-gray-400 leading-relaxed">
              International Export & Import B2B Marketplace connecting verified manufacturers, wholesalers, and global trade buyers.
            </p>
          </div>

          <div>
            <h4 className="text-white font-bold mb-3">Export & Import Verticals</h4>
            <ul className="space-y-1.5 text-gray-400">
              <li>Industrial Machinery & CNC</li>
              <li>Agro Commodities & Spices</li>
              <li>Solar & Electrical Equipment</li>
              <li>Medical & Diagnostic Devices</li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-3">Trade Compliance & Tools</h4>
            <ul className="space-y-1.5 text-gray-400">
              <li>HS Code Tariff Lookup</li>
              <li>Incoterms® 2020 Guidelines</li>
              <li>Pre-Shipment Inspection</li>
              <li>Escrow & Letter of Credit</li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-3">Global Trade Desk</h4>
            <div className="space-y-2 text-gray-400">
              <p className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-neonOrange" /> trade-support@neonb2b.com
              </p>
              <p className="flex items-center gap-2">
                <PhoneCall className="w-3.5 h-3.5 text-neonOrange" /> 24/7 International Sourcing Desk
              </p>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto pt-6 flex flex-wrap justify-between gap-2 text-[11px] text-gray-500">
          <span>
            © {new Date().getFullYear()} NEON International Export & Import Marketplace. All rights reserved.
          </span>
          <span>Terms of Trade • Privacy Policy • Anti-Counterfeit Policy • Compliance</span>
        </div>
      </footer>
    </div>
  );
}