"use client";

import React, { useState } from "react";
import { MOCK_PRODUCE } from "@/data/mockData";
import { formatINR, cn } from "@/lib/utils";
import {
  Truck,
  CheckCircle2,
  Package,
  Boxes,
  MapPin,
  Clock,
  Layers,
  Sparkles,
  ArrowRight,
  TrendingUp,
  ShieldCheck,
} from "lucide-react";

export const OpsGradingFloor: React.FC = () => {
  const [selectedHub, setSelectedHub] = useState<"sayajipura" | "padra">("sayajipura");

  const sayajipuraItems = MOCK_PRODUCE.filter((p) => p.sourceOrigin.includes("Sayajipura"));
  const padraItems = MOCK_PRODUCE.filter(
    (p) => p.sourceOrigin.includes("Padra") || p.sourceOrigin.includes("Savli")
  );

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/90 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 font-mono text-xs text-brand-700 font-semibold uppercase tracking-wider mb-2">
            <Truck className="w-4 h-4" />
            <span>04:15 AM Operations · Sayajipura Mandi &amp; Padra Farmgate</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-bold font-sans tracking-tight text-slate-900">
            Procurement &amp; Grading Floor Console
          </h1>
          <p className="text-sm text-slate-500 mt-1 max-w-2xl font-sans">
            Nightly orders aggregated at 8:00 PM cutoff. Zero speculative inventory — you only buy what is already confirmed and sold to kitchens.
          </p>
        </div>

        <div className="flex items-center gap-3 bg-slate-50 p-4 rounded-2xl border border-slate-200 text-xs font-mono">
          <div>
            <span className="text-slate-400 block text-[10px] uppercase">Sayajipura APMC Contact</span>
            <span className="font-bold text-slate-900">Secretary K.K. Jani (9727761171)</span>
          </div>
        </div>
      </div>

      {/* Sourcing Hub Selector */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => setSelectedHub("sayajipura")}
          className={cn(
            "flex items-center gap-2.5 px-5 py-3 rounded-2xl font-sans text-xs font-semibold transition-all border shadow-2xs",
            selectedHub === "sayajipura"
              ? "bg-slate-900 text-white border-slate-900 shadow-sm"
              : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50 hover:text-slate-900"
          )}
        >
          <Boxes className="w-4 h-4 text-amber-400" />
          <span>Sayajipura Market Yard (Wholesale Staples)</span>
          <span className="bg-white/20 text-white font-mono text-[10px] px-2 py-0.5 rounded-full font-bold">
            {sayajipuraItems.length} SKUs
          </span>
        </button>

        <button
          onClick={() => setSelectedHub("padra")}
          className={cn(
            "flex items-center gap-2.5 px-5 py-3 rounded-2xl font-sans text-xs font-semibold transition-all border shadow-2xs",
            selectedHub === "padra"
              ? "bg-slate-900 text-white border-slate-900 shadow-sm"
              : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50 hover:text-slate-900"
          )}
        >
          <MapPin className="w-4 h-4 text-emerald-400" />
          <span>Padra &amp; Savli Farmgate Direct (Undhiyu &amp; Greens)</span>
          <span className="bg-white/20 text-white font-mono text-[10px] px-2 py-0.5 rounded-full font-bold">
            {padraItems.length} SKUs
          </span>
        </button>
      </div>

      {/* Procurement Items Grid */}
      <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-7 shadow-sm space-y-5">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <h2 className="font-bold text-base text-slate-900 font-sans">
            {selectedHub === "sayajipura"
              ? "Sayajipura APMC Morning Intake Manifest (04:00 AM – 05:00 AM)"
              : "Padra & Savli Direct Farmgate Collections (04:30 AM – 05:30 AM)"}
          </h2>
          <span className="text-xs font-mono text-emerald-800 bg-emerald-50 border border-emerald-200/70 font-semibold px-3 py-1 rounded-full">
            Gujarat 2020 APMC Exemption Active
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {(selectedHub === "sayajipura" ? sayajipuraItems : padraItems).map((item) => (
            <div
              key={item.id}
              className="bg-slate-50/80 p-5 rounded-2xl border border-slate-200/80 flex flex-col justify-between space-y-4 hover:border-slate-300 transition-all"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-brand-800 font-bold uppercase">
                    {item.grade}
                  </span>
                  <span className="text-[10px] font-mono bg-white px-2.5 py-0.5 rounded-md border border-slate-200 text-slate-600">
                    {item.sourceOrigin}
                  </span>
                </div>
                <h3 className="font-bold text-sm text-slate-900 mt-2">{item.name}</h3>
                <p className="text-xs text-brand-700 font-medium">{item.gujaratiName}</p>
              </div>

              <div className="bg-white p-3 rounded-xl border border-slate-200/70 text-xs space-y-1.5 font-mono">
                <div className="flex justify-between">
                  <span className="text-slate-400">Procurement Floor:</span>
                  <strong className="text-slate-900">{formatINR(item.mandiRateSayajipura)}/kg</strong>
                </div>
                <div className="flex justify-between text-emerald-700 font-bold">
                  <span>Delivered Sale Price:</span>
                  <span>{formatINR(item.ourSellingPrice)}/kg</span>
                </div>
                <div className="flex justify-between text-brand-800 font-bold border-t border-slate-100 pt-1.5">
                  <span>Gross Spread:</span>
                  <span>
                    {formatINR(item.ourSellingPrice - item.mandiRateSayajipura)}/kg (
                    {Math.round(
                      ((item.ourSellingPrice - item.mandiRateSayajipura) / item.ourSellingPrice) * 100
                    )}
                    %)
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs pt-1 font-sans">
                <span className="text-slate-500">Confirmed Demand:</span>
                <span className="font-mono font-bold text-slate-900 bg-white px-2.5 py-0.5 rounded-md border border-slate-200">
                  {item.stockAvailableKg} kg
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Tempo Dispatch & Density Corridor Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-7 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-base text-slate-900 flex items-center gap-2 font-sans">
              <Truck className="w-5 h-5 text-brand-700" />
              <span>Route #1: Alkapuri &amp; Sayajigunj Dining Corridor</span>
            </h3>
            <span className="text-xs font-mono bg-emerald-50 text-emerald-800 font-bold px-2.5 py-0.5 rounded-full border border-emerald-200">
              High Density
            </span>
          </div>

          <div className="space-y-2.5 text-xs font-sans">
            <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200/70 flex justify-between">
              <span className="text-slate-600">Drops in Corridor:</span>
              <strong className="font-mono text-slate-900">14 Hotel Kitchens (Sayaji, Mercure, Vivanta)</strong>
            </div>
            <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200/70 flex justify-between">
              <span className="text-slate-600">Total Distance / Radius:</span>
              <strong className="font-mono text-slate-900">11.4 km (Under 4.5 km radius)</strong>
            </div>
            <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200/70 flex justify-between">
              <span className="text-slate-600">Tempo Lease &amp; Fuel Cost:</span>
              <strong className="font-mono text-emerald-700">₹850 / morning (₹60.70 per drop)</strong>
            </div>
          </div>

          <div className="bg-emerald-50/80 border border-emerald-200/80 rounded-2xl p-4 text-xs text-emerald-950 leading-relaxed font-sans">
            💡 <strong>Route Density Moat:</strong> Keeping 14 accounts in a 4 km radius ensures drop cost stays below ₹70. Scattered deliveries across Vadodara destroy margins.
          </div>
        </div>

        <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-7 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-base text-slate-900 flex items-center gap-2 font-sans">
              <Package className="w-5 h-5 text-brand-700" />
              <span>Route #2: Nandesari &amp; Savli GIDC Industrial Belt</span>
            </h3>
            <span className="text-xs font-mono bg-amber-50 text-amber-900 font-bold px-2.5 py-0.5 rounded-full border border-amber-200">
              Bulk Volume
            </span>
          </div>

          <div className="space-y-2.5 text-xs font-sans">
            <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200/70 flex justify-between">
              <span className="text-slate-600">Canteen Accounts:</span>
              <strong className="font-mono text-slate-900">4 Industrial Canteens (GACL, Deepak Nitrite, Alstom)</strong>
            </div>
            <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200/70 flex justify-between">
              <span className="text-slate-600">Average Order Volume:</span>
              <strong className="font-mono text-slate-900">280 kg / drop (Heavy Staples)</strong>
            </div>
            <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200/70 flex justify-between">
              <span className="text-slate-600">Invoicing Type:</span>
              <strong className="font-mono text-slate-900">Monthly Audited GST Invoicing</strong>
            </div>
          </div>

          <div className="bg-amber-50/80 border border-amber-200/80 rounded-2xl p-4 text-xs text-amber-950 leading-relaxed font-sans">
            🏭 <strong>The Unglamorous Wedge:</strong> No venture-funded app targets GIDC factory canteens. Contracts are annual, volumes are massive, and payment is processed on GST invoices.
          </div>
        </div>
      </div>
    </div>
  );
};
