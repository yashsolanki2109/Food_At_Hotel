"use client";

import React, { useState } from "react";
import { MOCK_PRODUCE, MOCK_ACCOUNTS } from "@/data/mockData";
import { ProduceItem, CartItem, KitchenAccount } from "@/types";
import { formatINR, cn } from "@/lib/utils";
import {
  ShoppingBag,
  Zap,
  Sparkles,
  ShieldCheck,
  Clock,
  Plus,
  Minus,
  Check,
  ChefHat,
  ArrowRight,
  Flame,
  Search,
  CheckCircle2,
  Trash2,
} from "lucide-react";
import confetti from "canvas-confetti";

export const KitchenPortal: React.FC = () => {
  const [selectedAccountId, setSelectedAccountId] = useState<string>("sayaji-hotel");
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [cart, setCart] = useState<CartItem[]>([
    { item: MOCK_PRODUCE[0], quantityKg: 25, isPrepped: true },
    { item: MOCK_PRODUCE[4], quantityKg: 40, isPrepped: true },
    { item: MOCK_PRODUCE[5], quantityKg: 30, isPrepped: false },
  ]);
  const [showCheckoutModal, setShowCheckoutModal] = useState<boolean>(false);

  const selectedAccount =
    MOCK_ACCOUNTS.find((a) => a.id === selectedAccountId) || MOCK_ACCOUNTS[0];

  const filteredItems = MOCK_PRODUCE.filter((item) => {
    const matchesCategory =
      activeCategory === "all"
        ? true
        : activeCategory === "undhiyu"
        ? item.isSeasonalUndhiyu
        : item.category === activeCategory;

    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.gujaratiName.includes(searchQuery);

    return matchesCategory && matchesSearch;
  });

  const handleAddToCart = (item: ProduceItem, prepped: boolean = false) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.item.id === item.id && c.isPrepped === prepped);
      if (existing) {
        return prev.map((c) =>
          c.item.id === item.id && c.isPrepped === prepped
            ? { ...c, quantityKg: c.quantityKg + 5 }
            : c
        );
      }
      return [...prev, { item, quantityKg: 10, isPrepped: prepped }];
    });
  };

  const handleUpdateQuantity = (itemId: string, isPrepped: boolean, delta: number) => {
    setCart((prev) =>
      prev
        .map((c) => {
          if (c.item.id === itemId && c.isPrepped === isPrepped) {
            const newQty = c.quantityKg + delta;
            return newQty > 0 ? { ...c, quantityKg: newQty } : null;
          }
          return c;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const handleRemoveItem = (itemId: string, isPrepped: boolean) => {
    setCart((prev) => prev.filter((c) => !(c.item.id === itemId && c.isPrepped === isPrepped)));
  };

  const handleOneTapReorder = () => {
    const newCart: CartItem[] = [];
    selectedAccount.defaultDailyBasket.forEach((basket) => {
      const item = MOCK_PRODUCE.find((p) => p.id === basket.itemId);
      if (item) {
        newCart.push({
          item,
          quantityKg: basket.qty,
          isPrepped: basket.isPrepped,
        });
      }
    });
    setCart(newCart);
    confetti({
      particleCount: 70,
      spread: 60,
      origin: { y: 0.7 },
    });
  };

  const handleConfirmOrder = () => {
    setShowCheckoutModal(true);
    confetti({
      particleCount: 100,
      spread: 80,
      origin: { y: 0.6 },
    });
  };

  // Calculations
  const freshSubtotal = cart
    .filter((c) => !c.isPrepped)
    .reduce((acc, c) => acc + c.item.ourSellingPrice * c.quantityKg, 0);

  const preppedSubtotal = cart
    .filter((c) => c.isPrepped)
    .reduce(
      (acc, c) =>
        acc + (c.item.prepOption?.pricePerKg || c.item.ourSellingPrice) * c.quantityKg,
      0
    );

  const totalKg = cart.reduce((acc, c) => acc + c.quantityKg, 0);
  const gstAmount = preppedSubtotal * 0.05;
  const totalAmount = freshSubtotal + preppedSubtotal + gstAmount;

  const creditUsagePct = Math.round(
    (selectedAccount.currentOutstanding / selectedAccount.creditLimit) * 100
  );
  const availableCredit = selectedAccount.creditLimit - selectedAccount.currentOutstanding;

  return (
    <div className="space-y-6">
      {/* Account Switcher & Financial Health Card */}
      <div className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200/80 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="flex items-start sm:items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-brand-50 border border-brand-200/80 flex items-center justify-center text-brand-700 shrink-0 shadow-xs">
            <ChefHat className="w-6 h-6" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-mono font-medium text-slate-500 uppercase tracking-wider">
                Ordering Account:
              </span>
              <select
                value={selectedAccountId}
                onChange={(e) => setSelectedAccountId(e.target.value)}
                className="font-bold text-sm sm:text-base text-slate-900 bg-slate-50 border border-slate-300 rounded-lg px-3 py-1 focus:ring-2 focus:ring-brand-700 focus:outline-none"
              >
                {MOCK_ACCOUNTS.map((acc) => (
                  <option key={acc.id} value={acc.id}>
                    {acc.name} ({acc.type})
                  </option>
                ))}
              </select>
            </div>
            <p className="text-xs text-slate-500 mt-1 font-sans">
              {selectedAccount.location} · GSTIN:{" "}
              <span className="font-mono text-slate-700">{selectedAccount.gstin}</span>
            </p>
          </div>
        </div>

        {/* Credit & Terms Card */}
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex flex-wrap items-center gap-6 text-xs font-sans">
          <div>
            <div className="flex items-center justify-between gap-4 text-slate-600 mb-1">
              <span>Available Credit:</span>
              <span className="font-mono font-bold text-emerald-700">
                {formatINR(availableCredit)}
              </span>
            </div>
            <div className="w-44 sm:w-52 h-2 bg-slate-200 rounded-full overflow-hidden">
              <div
                className={cn(
                  "h-full rounded-full transition-all",
                  creditUsagePct > 80 ? "bg-red-500" : creditUsagePct > 50 ? "bg-amber-500" : "bg-emerald-600"
                )}
                style={{ width: `${Math.min(creditUsagePct, 100)}%` }}
              />
            </div>
            <div className="flex justify-between text-[10px] text-slate-400 mt-1 font-mono">
              <span>Used: {formatINR(selectedAccount.currentOutstanding)}</span>
              <span>Limit: {formatINR(selectedAccount.creditLimit)}</span>
            </div>
          </div>

          <div className="border-l border-slate-200 pl-4">
            <span className="text-slate-400 block font-mono text-[10px] uppercase">Terms</span>
            <span className="font-bold text-sm text-brand-800 font-mono-num">
              {selectedAccount.paymentTermsDays} Days
            </span>
          </div>

          <button
            onClick={handleOneTapReorder}
            className="flex items-center gap-1.5 bg-brand-700 hover:bg-brand-800 text-white font-sans text-xs font-semibold px-4 py-2.5 rounded-xl shadow-xs transition-all active:scale-95"
          >
            <Zap className="w-4 h-4 text-amber-300 fill-amber-300" />
            <span>1-Tap Reorder</span>
          </button>
        </div>
      </div>

      {/* Main Order Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Search, Filters & Catalog */}
        <div className="lg:col-span-8 space-y-5">
          {/* Search & Category Filter Bar */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            {/* Search Input */}
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search produce (e.g., Surti Papdi, Onion, Tomato)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-700/20 focus:border-brand-700 shadow-2xs"
              />
            </div>

            {/* Delivery Cutoff Badge */}
            <div className="flex items-center gap-1.5 bg-amber-50 text-amber-900 border border-amber-200/80 px-3 py-2 rounded-xl text-xs font-medium shrink-0">
              <Clock className="w-3.5 h-3.5 text-amber-600" />
              <span>Evening Cutoff: <strong className="font-mono">8:00 PM</strong></span>
            </div>
          </div>

          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
            {[
              { id: "all", label: "All Fresh Produce" },
              { id: "undhiyu", label: "🔥 Undhiyu & Gujarati Season", special: true },
              { id: "staples", label: "Daily Staples" },
              { id: "greens", label: "Hydro-Washed Greens" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveCategory(tab.id)}
                className={cn(
                  "px-3.5 py-1.5 rounded-xl text-xs font-sans font-medium whitespace-nowrap transition-all border",
                  activeCategory === tab.id
                    ? tab.special
                      ? "bg-amber-600 text-white border-amber-700 font-semibold shadow-xs"
                      : "bg-brand-700 text-white border-brand-800 font-semibold shadow-xs"
                    : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50 hover:text-slate-900"
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Product Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {filteredItems.map((item) => {
              const inCartRaw = cart.find((c) => c.item.id === item.id && !c.isPrepped);
              const inCartPrepped = cart.find((c) => c.item.id === item.id && c.isPrepped);

              return (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl border border-slate-200/90 hover:border-brand-300 transition-all p-4 flex flex-col justify-between shadow-sm hover:shadow-md group"
                >
                  <div>
                    {/* Visual Card Media */}
                    <div className="relative h-40 rounded-xl overflow-hidden mb-3 bg-slate-100">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      {item.isSeasonalUndhiyu && (
                        <div className="absolute top-2.5 left-2.5 bg-red-600 text-white font-sans text-[10px] font-bold px-2 py-0.5 rounded-md shadow-xs flex items-center gap-1">
                          <Flame className="w-3 h-3" /> Undhiyu Special
                        </div>
                      )}
                      <div className="absolute bottom-2.5 left-2.5 bg-slate-900/80 backdrop-blur-xs text-white font-mono text-[10px] px-2 py-0.5 rounded-md">
                        {item.sourceOrigin}
                      </div>
                      <div className="absolute top-2.5 right-2.5 bg-white/95 text-slate-800 font-mono text-[10px] font-semibold px-2 py-0.5 rounded-md shadow-xs">
                        {item.grade}
                      </div>
                    </div>

                    {/* Title & Regional Name */}
                    <h3 className="font-bold text-sm text-slate-900 group-hover:text-brand-700 transition-colors">
                      {item.name}
                    </h3>
                    <p className="text-xs text-brand-700 font-medium mb-3">{item.gujaratiName}</p>

                    {/* Price Comparison Matrix */}
                    <div className="bg-slate-50 rounded-xl p-2.5 border border-slate-200/80 mb-3 grid grid-cols-3 text-center gap-1 text-[11px]">
                      <div>
                        <span className="text-slate-400 block font-mono text-[9px] uppercase">Sayajipura</span>
                        <span className="font-mono text-slate-700 font-medium">
                          {formatINR(item.mandiRateSayajipura)}/kg
                        </span>
                      </div>
                      <div className="bg-brand-50 border border-brand-200/80 rounded-lg py-0.5">
                        <span className="text-brand-700 block font-mono text-[9px] font-bold uppercase">
                          Our Rate
                        </span>
                        <span className="font-mono font-bold text-brand-800">
                          {formatINR(item.ourSellingPrice)}/kg
                        </span>
                      </div>
                      <div>
                        <span className="text-slate-400 block font-mono text-[9px] uppercase">Hyperpure</span>
                        <span className="font-mono text-red-600 line-through">
                          {formatINR(item.hyperpureRefRate)}/kg
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Ordering Action Buttons */}
                  <div className="space-y-2 pt-2 border-t border-slate-100">
                    {/* Raw Item Row */}
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-600">Fresh Raw (0% GST):</span>
                      {inCartRaw ? (
                        <div className="flex items-center gap-2 bg-slate-100 border border-slate-300 rounded-lg px-2 py-1">
                          <button
                            onClick={() => handleUpdateQuantity(item.id, false, -5)}
                            className="text-slate-600 hover:text-slate-900"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="font-mono font-bold text-slate-900 min-w-[3rem] text-center">
                            {inCartRaw.quantityKg} kg
                          </span>
                          <button
                            onClick={() => handleUpdateQuantity(item.id, false, 5)}
                            className="text-slate-600 hover:text-slate-900"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => handleAddToCart(item, false)}
                          className="bg-white hover:bg-slate-50 border border-slate-300 text-slate-800 text-xs font-semibold px-3 py-1.5 rounded-lg transition-all shadow-2xs"
                        >
                          + Add {formatINR(item.ourSellingPrice)}/kg
                        </button>
                      )}
                    </div>

                    {/* Prepped / Pre-cut Option */}
                    {item.prepOption && (
                      <div className="bg-amber-50/80 border border-amber-200/80 rounded-xl p-2 flex items-center justify-between text-[11px] gap-2">
                        <div className="flex items-center gap-1.5 text-amber-900">
                          <Sparkles className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                          <span className="line-clamp-1">{item.prepOption.name}</span>
                        </div>
                        {inCartPrepped ? (
                          <div className="flex items-center gap-2 bg-amber-100 border border-amber-300 rounded-lg px-2 py-0.5">
                            <button
                              onClick={() => handleUpdateQuantity(item.id, true, -5)}
                              className="text-amber-800 hover:text-amber-950"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="font-mono font-bold text-amber-950 min-w-[2.5rem] text-center">
                              {inCartPrepped.quantityKg} kg
                            </span>
                            <button
                              onClick={() => handleUpdateQuantity(item.id, true, 5)}
                              className="text-amber-800 hover:text-amber-950"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() => handleAddToCart(item, true)}
                            className="bg-amber-600 hover:bg-amber-700 text-white font-semibold px-2.5 py-1 rounded-lg shrink-0 shadow-2xs transition-all"
                          >
                            + Prep ({formatINR(item.prepOption.pricePerKg)}/kg)
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Sticky Nightly Order Basket */}
        <div className="lg:col-span-4 bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-6 shadow-sm sticky top-24 space-y-5">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-brand-700" />
              <h2 className="font-bold text-base text-slate-900 font-sans">Nightly Basket</h2>
            </div>
            <span className="text-xs font-mono bg-slate-100 text-slate-700 font-semibold px-2.5 py-0.5 rounded-full">
              {totalKg} kg total
            </span>
          </div>

          {cart.length === 0 ? (
            <div className="py-12 text-center text-slate-400 text-xs font-sans">
              Basket is empty. Select fresh produce or tap &quot;1-Tap Reorder&quot;.
            </div>
          ) : (
            <div className="space-y-2.5 max-h-72 overflow-y-auto pr-1">
              {cart.map((c) => {
                const price =
                  c.isPrepped && c.item.prepOption
                    ? c.item.prepOption.pricePerKg
                    : c.item.ourSellingPrice;
                const lineTotal = price * c.quantityKg;
                return (
                  <div
                    key={`${c.item.id}-${c.isPrepped}`}
                    className="flex items-center justify-between text-xs bg-slate-50/80 p-3 rounded-xl border border-slate-200/70"
                  >
                    <div className="space-y-0.5">
                      <span className="font-semibold text-slate-900 block">{c.item.name}</span>
                      <span className="text-[10px] text-brand-700 font-medium">
                        {c.isPrepped ? `✨ ${c.item.prepOption?.name}` : "Standard Farm-Grade Whole"}
                      </span>
                      <div className="text-[10px] font-mono text-slate-400">
                        {c.quantityKg} kg × {formatINR(price)}
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-mono font-bold text-slate-900">{formatINR(lineTotal)}</span>
                      <button
                        onClick={() => handleRemoveItem(c.item.id, c.isPrepped)}
                        className="text-slate-400 hover:text-red-600 transition-colors p-1"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Pricing & GST Breakdown */}
          <div className="space-y-2 pt-3 border-t border-slate-100 text-xs font-sans">
            <div className="flex justify-between text-slate-600">
              <span>Fresh Produce (0% GST):</span>
              <span className="font-mono">{formatINR(freshSubtotal)}</span>
            </div>
            <div className="flex justify-between text-slate-600">
              <span>Value-Added Pre-cut (5% GST):</span>
              <span className="font-mono">{formatINR(preppedSubtotal)}</span>
            </div>
            <div className="flex justify-between text-slate-600">
              <span>GST on Value-Add (5%):</span>
              <span className="font-mono">{formatINR(gstAmount)}</span>
            </div>
            <div className="flex justify-between text-slate-600">
              <span>Doorstep Delivery (Before 7 AM):</span>
              <span className="font-mono text-emerald-700 font-semibold">FREE (Bundled)</span>
            </div>

            <div className="flex justify-between text-sm font-bold text-slate-900 pt-2 border-t border-slate-100">
              <span>Total Estimated Invoice:</span>
              <span className="font-mono text-brand-800 text-lg font-extrabold">
                {formatINR(totalAmount)}
              </span>
            </div>
          </div>

          {/* Catch-Weight Reassurance */}
          <div className="bg-emerald-50 border border-emerald-200/80 rounded-xl p-3 text-[11px] text-emerald-950 flex items-start gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
            <div>
              <strong>Catch-Weight Rule:</strong> Invoiced on actual scale weight at your gate at 6 AM.
            </div>
          </div>

          {/* Checkout Button */}
          <button
            onClick={handleConfirmOrder}
            disabled={cart.length === 0}
            className="w-full py-3.5 bg-slate-900 hover:bg-slate-800 disabled:opacity-50 text-white font-sans font-bold text-sm rounded-xl shadow-md transition-all flex items-center justify-center gap-2 active:scale-98"
          >
            <span>Confirm Order for Tomorrow 6 AM</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Modern Checkout Confirmation Modal */}
      {showCheckoutModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200 space-y-6 animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div className="flex items-center gap-2.5 text-emerald-800 font-bold">
                <CheckCircle2 className="w-6 h-6 text-emerald-600" />
                <span className="text-base sm:text-lg">Order Scheduled for Tomorrow</span>
              </div>
              <button
                onClick={() => setShowCheckoutModal(false)}
                className="text-slate-400 hover:text-slate-700 text-sm font-mono"
              >
                ✕
              </button>
            </div>

            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200/80 text-xs space-y-2 font-mono">
              <div className="flex justify-between border-b border-slate-200 pb-2">
                <span className="font-bold text-slate-900">
                  ORD-VD-{Math.floor(1000 + Math.random() * 9000)}
                </span>
                <span className="text-emerald-700 font-semibold">EST. ARRIVAL: 06:15 AM</span>
              </div>
              <div className="text-slate-600">
                Buyer: <strong className="text-slate-900">{selectedAccount.name}</strong>
              </div>
              <div className="text-slate-600">
                Location: <strong>{selectedAccount.location}</strong>
              </div>
              <div className="text-slate-600">
                Ledger Debit: <strong>{selectedAccount.paymentTermsDays} Days Term Applied</strong>
              </div>
            </div>

            <div className="text-xs text-slate-600 space-y-1.5 font-sans">
              <p className="font-semibold text-slate-900">Next Steps on Ground:</p>
              <ul className="list-disc list-inside space-y-1 text-slate-500">
                <li>08:00 PM: Consolidated into Sayajipura Mandi morning buy list.</li>
                <li>04:15 AM: Fresh procurement, grading & crating.</li>
                <li>06:15 AM: Doorstep weigh-in with photo GRN receipt.</li>
              </ul>
            </div>

            <button
              onClick={() => setShowCheckoutModal(false)}
              className="w-full py-3 bg-brand-700 text-white font-bold text-xs rounded-xl hover:bg-brand-800 transition-all shadow-sm"
            >
              Done & Return to Kitchen Dashboard
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
