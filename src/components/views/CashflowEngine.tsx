"use client";

import React, { useState } from "react";
import { formatINR, formatLakh, cn } from "@/lib/utils";
import {
  TrendingUp,
  AlertTriangle,
  Lock,
  Wallet,
  Calendar,
  Building2,
  Percent,
  CheckCircle2,
  XCircle,
  HelpCircle,
  Clock,
  ArrowRight,
} from "lucide-react";

export const CashflowEngine: React.FC = () => {
  // Simulator Inputs
  const [hotels, setHotels] = useState<number>(20);
  const [aov, setAov] = useState<number>(3500);
  const [grossMarginPct, setGrossMarginPct] = useState<number>(18);
  const [wastagePct, setWastagePct] = useState<number>(10);
  const [dropCost, setDropCost] = useState<number>(120);
  const [fixedCostsK, setFixedCostsK] = useState<number>(85);
  const [paymentTermsDays, setPaymentTermsDays] = useState<number>(21);

  // Financial Calculations
  const days = 26; // Delivery days per month
  const monthlyGmv = hotels * aov * days;
  const cogs = monthlyGmv * (1 - grossMarginPct / 100);
  const grossProfit = monthlyGmv - cogs;
  const wastageCost = cogs * (wastagePct / 100);
  const deliveryCost = hotels * days * dropCost;
  const contribution = grossProfit - wastageCost - deliveryCost;
  const fixedOverhead = fixedCostsK * 1000;
  const netProfit = contribution - fixedOverhead;
  const netMarginPct = monthlyGmv > 0 ? (netProfit / monthlyGmv) * 100 : 0;

  const perHotelMonthlyContribution =
    aov * days * (grossMarginPct / 100) -
    aov * days * (1 - grossMarginPct / 100) * (wastagePct / 100) -
    days * dropCost;

  const breakEvenHotels =
    perHotelMonthlyContribution > 0 ? Math.ceil(fixedOverhead / perHotelMonthlyContribution) : Infinity;

  // Working Capital: (Daily GMV * Payment Terms) + 2 days stock buffer
  const workingCapitalLocked = (monthlyGmv / 30) * (paymentTermsDays + 2);

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/90 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 font-mono text-xs text-brand-700 font-semibold uppercase tracking-wider mb-2">
            <TrendingUp className="w-4 h-4" />
            <span>Interactive Financial Engine · Finding 05</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-bold font-sans tracking-tight text-slate-900">
            Unit Economics &amp; The Working Capital Trap
          </h1>
          <p className="text-sm text-slate-500 mt-1 max-w-2xl font-sans">
            You pay farmers in cash at 4 AM on Day 0. Hotels pay you in 21 days.{" "}
            <strong className="text-red-600">Growth consumes cash before it generates profit.</strong>
          </p>
        </div>

        <div className="bg-red-50/80 border border-red-200 p-4 sm:p-5 rounded-2xl text-xs font-mono text-red-950 shrink-0">
          <div className="flex items-center gap-2 font-bold text-red-700 font-sans">
            <Lock className="w-4 h-4" />
            <span>Working Capital Locked:</span>
          </div>
          <div className="text-2xl font-extrabold text-red-700 font-mono-num mt-1">
            {formatLakh(workingCapitalLocked)}
          </div>
          <span className="text-[10px] text-red-800/80 font-sans mt-0.5 block">
            Unpaid invoices + stock buffer
          </span>
        </div>
      </div>

      {/* Simulator Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Interactive Range Sliders */}
        <div className="lg:col-span-6 bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-7 shadow-sm space-y-6">
          <h2 className="font-bold text-base text-slate-900 flex items-center justify-between border-b border-slate-100 pb-3 font-sans">
            <span>Operating Levers</span>
            <span className="text-xs font-mono text-slate-400 font-normal">Adjust to model break-even</span>
          </h2>

          {/* Slider 1: Hotels */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-semibold text-slate-900 font-sans">
              <span className="flex items-center gap-1.5">
                <Building2 className="w-4 h-4 text-brand-700" />
                <span>Hotel / Canteen Accounts:</span>
              </span>
              <span className="font-mono bg-purple-50 text-brand-800 px-2.5 py-0.5 rounded-md border border-purple-200 font-bold">
                {hotels} Kitchens
              </span>
            </div>
            <input
              type="range"
              min="5"
              max="60"
              step="1"
              value={hotels}
              onChange={(e) => setHotels(Number(e.target.value))}
              className="w-full"
            />
            <span className="text-[11px] text-slate-400 block font-sans">
              Solo bootstrap ceiling is 30–40 accounts before adding a 2nd tempo and packer.
            </span>
          </div>

          {/* Slider 2: AOV */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-semibold text-slate-900 font-sans">
              <span>Daily Order per Kitchen:</span>
              <span className="font-mono bg-purple-50 text-brand-800 px-2.5 py-0.5 rounded-md border border-purple-200 font-bold">
                {formatINR(aov)} / day
              </span>
            </div>
            <input
              type="range"
              min="1000"
              max="10000"
              step="250"
              value={aov}
              onChange={(e) => setAov(Number(e.target.value))}
              className="w-full"
            />
            <span className="text-[11px] text-slate-400 block font-sans">
              Small cafe: ₹1,500–₹2,500; 3-Star / Industrial Canteen: ₹4,000–₹8,000.
            </span>
          </div>

          {/* Slider 3: Gross Margin */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-semibold text-slate-900 font-sans">
              <span>Gross Margin Spread:</span>
              <span className="font-mono bg-purple-50 text-brand-800 px-2.5 py-0.5 rounded-md border border-purple-200 font-bold">
                {grossMarginPct}%
              </span>
            </div>
            <input
              type="range"
              min="5"
              max="35"
              step="1"
              value={grossMarginPct}
              onChange={(e) => setGrossMarginPct(Number(e.target.value))}
              className="w-full"
            />
            <span className="text-[11px] text-slate-400 block font-sans">
              Ninjacart reports 12–15%; &gt;20% requires high-margin prepped/cut vegetables.
            </span>
          </div>

          {/* Slider 4: Wastage */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-semibold text-slate-900 font-sans">
              <span>Wastage &amp; Rejection Rate:</span>
              <span className="font-mono bg-amber-50 text-amber-900 px-2.5 py-0.5 rounded-md border border-amber-200 font-bold">
                {wastagePct}%
              </span>
            </div>
            <input
              type="range"
              min="2"
              max="25"
              step="1"
              value={wastagePct}
              onChange={(e) => setWastagePct(Number(e.target.value))}
              className="w-full"
            />
            <span className="text-[11px] text-slate-400 block font-sans">
              Indian sector baseline is ~30%. Nightly pre-order model keeps it at 8–12%.
            </span>
          </div>

          {/* Slider 5: Payment Terms */}
          <div className="space-y-2 bg-red-50/60 p-4 rounded-2xl border border-red-200">
            <div className="flex justify-between text-xs font-semibold text-red-950 font-sans">
              <span className="flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-red-600" />
                <span>Hotel Payment Terms (Credit Window):</span>
              </span>
              <span className="font-mono bg-white text-red-700 px-2.5 py-0.5 rounded-md border border-red-300 font-bold">
                {paymentTermsDays} Days
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="45"
              step="1"
              value={paymentTermsDays}
              onChange={(e) => setPaymentTermsDays(Number(e.target.value))}
              className="w-full"
            />
            <span className="text-[11px] text-red-900 font-medium block font-sans">
              ⚠️ Watch working capital surge as credit expands beyond 14 days!
            </span>
          </div>

          {/* Slider 6: Fixed Overhead */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-semibold text-slate-900 font-sans">
              <span>Fixed Monthly Operating Overhead:</span>
              <span className="font-mono bg-slate-100 text-slate-900 px-2.5 py-0.5 rounded-md border border-slate-200 font-bold">
                {formatINR(fixedOverhead)}
              </span>
            </div>
            <input
              type="range"
              min="30"
              max="200"
              step="5"
              value={fixedCostsK}
              onChange={(e) => setFixedCostsK(Number(e.target.value))}
              className="w-full"
            />
            <span className="text-[11px] text-slate-400 block font-sans">
              Sayajipura shed rent (₹25k) + Tempo lease (₹25k) + 1 Packer (₹18k) + Tech stack (₹7k).
            </span>
          </div>
        </div>

        {/* Right Column: Simulated P&L & Cash Cycle Diagram */}
        <div className="lg:col-span-6 space-y-6">
          {/* P&L Statement */}
          <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-7 shadow-sm space-y-5">
            <h3 className="font-bold text-base text-slate-900 border-b border-slate-100 pb-3 flex items-center justify-between font-sans">
              <span>Simulated Monthly P&amp;L Statement</span>
              <span className="text-xs font-mono bg-slate-100 text-slate-700 px-2.5 py-0.5 rounded-full">
                26 Delivery Days
              </span>
            </h3>

            <div className="space-y-2.5 text-xs font-mono">
              <div className="flex justify-between py-1 border-b border-slate-100">
                <span className="text-slate-600 font-sans">Monthly Gross Revenue (GMV):</span>
                <strong className="text-slate-900 font-bold">{formatLakh(monthlyGmv)}</strong>
              </div>

              <div className="flex justify-between py-1 border-b border-slate-100">
                <span className="text-slate-600 font-sans">Gross Profit ({grossMarginPct}%):</span>
                <strong className="text-slate-900">{formatLakh(grossProfit)}</strong>
              </div>

              <div className="flex justify-between py-1 text-red-600 border-b border-slate-100 font-sans">
                <span>Less: Wastage &amp; Rejections ({wastagePct}%):</span>
                <span className="font-mono">−{formatLakh(wastageCost)}</span>
              </div>

              <div className="flex justify-between py-1 text-red-600 border-b border-slate-100 font-sans">
                <span>Less: Delivery Tempo Logistics (₹{dropCost}/drop):</span>
                <span className="font-mono">−{formatLakh(deliveryCost)}</span>
              </div>

              <div className="flex justify-between py-2 font-bold text-slate-900 bg-slate-50 px-3 rounded-xl">
                <span className="font-sans">Total Contribution Margin:</span>
                <span>{formatLakh(contribution)}</span>
              </div>

              <div className="flex justify-between py-1 text-slate-600 border-b border-slate-100 font-sans">
                <span>Less: Fixed Operating Overhead:</span>
                <span className="font-mono">−{formatLakh(fixedOverhead)}</span>
              </div>

              {/* Net Profit Line */}
              <div className="flex justify-between items-center py-3 border-t-2 border-slate-900 text-sm font-sans font-bold">
                <div>
                  <span className="text-slate-900 block">Net Monthly Profit:</span>
                  <span className="text-[11px] font-mono text-slate-400 font-normal">
                    Net Margin: {netMarginPct.toFixed(1)}% on GMV
                  </span>
                </div>
                <span
                  className={cn(
                    "font-mono text-2xl font-extrabold",
                    netProfit >= 0 ? "text-emerald-700" : "text-red-600"
                  )}
                >
                  {netProfit >= 0 ? "" : "−"}
                  {formatINR(Math.abs(netProfit))}
                </span>
              </div>
            </div>

            {/* Health Verdict Callout */}
            <div
              className={cn(
                "p-4 rounded-2xl border text-xs leading-relaxed space-y-1.5 font-sans",
                perHotelMonthlyContribution <= 0
                  ? "bg-red-50 border-red-200 text-red-950"
                  : netProfit < 0
                  ? "bg-amber-50 border-amber-200 text-amber-950"
                  : "bg-emerald-50 border-emerald-200 text-emerald-950"
              )}
            >
              <div className="flex items-center gap-2 font-bold">
                {perHotelMonthlyContribution <= 0 ? (
                  <XCircle className="w-4 h-4 text-red-600" />
                ) : netProfit < 0 ? (
                  <AlertTriangle className="w-4 h-4 text-amber-600" />
                ) : (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                )}
                <span>
                  {perHotelMonthlyContribution <= 0
                    ? "Unit Broken (Wastage & Delivery exceed spread)"
                    : netProfit < 0
                    ? `Unit Works · Scale Deficit (Need ${breakEvenHotels} hotels to break even)`
                    : `Profitable Model (${hotels} accounts exceed break-even of ${breakEvenHotels})`}
                </span>
              </div>
              <p className="text-[11px] text-slate-600">
                Each hotel adds <strong className="font-mono text-slate-900">{formatINR(perHotelMonthlyContribution)}</strong> net contribution/month. Maintain a minimum cash buffer of <strong className="font-mono text-slate-900">{formatLakh(workingCapitalLocked)}</strong> to survive receivables delay.
              </p>
            </div>
          </div>

          {/* Cashflow Timeline Diagram */}
          <div className="bg-white rounded-3xl border border-slate-200/90 p-6 shadow-sm space-y-4">
            <h4 className="font-bold text-xs uppercase font-mono tracking-wider text-slate-400">
              The Cash Cycle (Day 0 to Day {paymentTermsDays})
            </h4>

            <div className="relative pt-6 pb-2">
              <div className="h-1.5 bg-slate-200 w-full rounded-full relative">
                {/* Day 0 Point */}
                <div className="absolute left-0 -top-2 flex flex-col items-center">
                  <div className="w-5 h-5 rounded-full bg-red-600 text-white flex items-center justify-center font-bold text-[10px]">
                    0
                  </div>
                  <span className="text-[10px] font-mono text-red-600 font-bold mt-2 text-center whitespace-nowrap">
                    Day 0: Cash Out (Pay Farmer)
                  </span>
                </div>

                {/* Day 21 Point */}
                <div className="absolute right-0 -top-2 flex flex-col items-center">
                  <div className="w-5 h-5 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold text-[10px]">
                    {paymentTermsDays}
                  </div>
                  <span className="text-[10px] font-mono text-emerald-700 font-bold mt-2 text-center whitespace-nowrap">
                    Day {paymentTermsDays}: Cash In (Hotel Clears)
                  </span>
                </div>
              </div>

              {/* Shaded Working Capital Gap */}
              <div className="mt-14 p-4 bg-purple-50/70 border border-dashed border-brand-300 rounded-2xl text-center font-sans">
                <span className="text-xs font-bold text-brand-900 block">
                  {paymentTermsDays}-Day Working Capital Funding Gap
                </span>
                <span className="text-[11px] font-mono text-brand-800">
                  ≈ {formatLakh(workingCapitalLocked)} of your own cash sitting in accounts receivable
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
