"use client";

import React, { useState } from "react";
import { MOCK_GRN_RECORDS } from "@/data/mockData";
import { formatINR, cn } from "@/lib/utils";
import {
  Scale,
  Camera,
  CheckCircle2,
  AlertTriangle,
  FileCheck,
  ShieldAlert,
  ArrowRight,
  Sparkles,
  RefreshCw,
  Info,
} from "lucide-react";
import confetti from "canvas-confetti";

export const CatchWeightSimulator: React.FC = () => {
  const [orderedKg, setOrderedKg] = useState<number>(10.0);
  const [actualKg, setActualKg] = useState<number>(9.6);
  const [unitRate, setUnitRate] = useState<number>(40.0);
  const [cameraFlashed, setCameraFlashed] = useState<boolean>(false);
  const [photoCaptured, setPhotoCaptured] = useState<boolean>(true);

  const varianceKg = actualKg - orderedKg;
  const variancePct = (varianceKg / orderedKg) * 100;
  const absVariancePct = Math.abs(variancePct);

  const orderedTotal = orderedKg * unitRate;
  const actualTotal = actualKg * unitRate;

  // Tolerance status: ±5%
  const isWithinTolerance = absVariancePct <= 5.0;

  const handleCapturePhoto = () => {
    setCameraFlashed(true);
    setTimeout(() => setCameraFlashed(false), 250);
    setPhotoCaptured(true);
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.75 },
    });
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-slate-900 text-white p-6 sm:p-8 rounded-3xl shadow-md flex flex-col md:flex-row md:items-center justify-between gap-6 border border-slate-800">
        <div>
          <div className="flex items-center gap-2 font-mono text-xs text-amber-400 font-semibold uppercase tracking-wider mb-2">
            <Scale className="w-4 h-4" />
            <span>Finding 07 Differentiator · The 6:00 AM Delivery Gate</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-bold font-sans tracking-tight">
            Catch-Weight Digital Scale Verification
          </h1>
          <p className="text-sm text-slate-300 mt-1 max-w-2xl font-sans">
            Ordered 10.0 kg, delivered 9.60 kg. You always bill <strong className="text-white">actual delivered weight</strong> with photo proof — never the estimated order quantity.
          </p>
        </div>

        <div className="bg-slate-800/80 backdrop-blur-md px-4 py-3 rounded-2xl border border-slate-700 text-xs font-mono shrink-0">
          <span className="text-amber-300 block font-bold">Hyperpure Weakness Solved</span>
          <span className="text-slate-300">Automated GRN sync · Zero doorstep haggling</span>
        </div>
      </div>

      {/* Interactive Simulator Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Side: Doorstep Scale & Digital Camera */}
        <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-7 shadow-sm space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h2 className="font-bold text-base text-slate-900 flex items-center gap-2 font-sans">
              <Scale className="w-5 h-5 text-brand-700" />
              <span>Doorstep Scale &amp; Verification</span>
            </h2>
            <span className="text-xs font-mono bg-slate-100 text-slate-700 px-3 py-1 rounded-full">
              Simulated 06:15 AM
            </span>
          </div>

          {/* Interactive Weight Sliders */}
          <div className="space-y-4 bg-slate-50 p-5 rounded-2xl border border-slate-200/80">
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-semibold text-slate-900 font-sans">
                <span>Ordered Billing Intent:</span>
                <span className="font-mono bg-white px-2.5 py-0.5 rounded-md border border-slate-200 text-slate-900 font-bold">
                  {orderedKg.toFixed(1)} kg
                </span>
              </div>
              <input
                type="range"
                min="5"
                max="50"
                step="1"
                value={orderedKg}
                onChange={(e) => setOrderedKg(Number(e.target.value))}
                className="w-full"
              />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-xs font-semibold text-slate-900 font-sans">
                <span>Actual Delivered Weight on Digital Scale:</span>
                <span className="font-mono bg-brand-50 px-2.5 py-0.5 rounded-md border border-brand-200 text-brand-800 font-bold">
                  {actualKg.toFixed(2)} kg
                </span>
              </div>
              <input
                type="range"
                min={orderedKg * 0.8}
                max={orderedKg * 1.1}
                step="0.1"
                value={actualKg}
                onChange={(e) => setActualKg(Number(e.target.value))}
                className="w-full"
              />
            </div>
          </div>

          {/* Digital Scale Display (Hardware Emulation) */}
          <div className="relative overflow-hidden bg-slate-950 text-white rounded-3xl p-6 sm:p-8 border-4 border-slate-800 shadow-2xl flex flex-col items-center justify-center min-h-[220px]">
            {cameraFlashed && (
              <div className="absolute inset-0 bg-white z-20 animate-out fade-out duration-300 pointer-events-none" />
            )}

            <div className="w-full flex justify-between items-center text-[10px] font-mono text-slate-400 mb-4 border-b border-slate-800 pb-2">
              <span>LEGAL METROLOGY STAMPED · GUJARAT APMC</span>
              <span>DEV-ID: VAD-SCL-04</span>
            </div>

            {/* LCD Glow Unit */}
            <div className="bg-black/90 px-8 py-4 rounded-2xl border border-slate-800 text-center shadow-inner my-2">
              <div className="font-mono text-4xl sm:text-5xl font-extrabold tracking-wider text-emerald-400 drop-shadow-[0_0_15px_rgba(52,211,153,0.35)] font-mono-num">
                {actualKg.toFixed(2)}{" "}
                <span className="text-xl sm:text-2xl text-emerald-600 font-sans font-normal">kg</span>
              </div>
              <div className="text-[10px] font-mono text-slate-500 uppercase tracking-widest mt-1">
                Net Tared Weight
              </div>
            </div>

            {/* Snap Button */}
            <div className="mt-4 flex items-center gap-3">
              <button
                onClick={handleCapturePhoto}
                className="flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white text-xs font-mono font-semibold px-4 py-2 rounded-xl transition-all border border-white/20 active:scale-95 shadow-sm"
              >
                <Camera className="w-4 h-4 text-amber-300" />
                <span>Capture Photo Evidence</span>
              </button>
              {photoCaptured && (
                <span className="text-[11px] font-mono text-emerald-400 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Photo #IMG-8821 Attached
                </span>
              )}
            </div>
          </div>

          {/* Tolerance Decision Engine Callout */}
          <div
            className={cn(
              "p-4 sm:p-5 rounded-2xl border transition-all space-y-2",
              isWithinTolerance
                ? "bg-emerald-50/90 border-emerald-200 text-emerald-950"
                : "bg-amber-50 border-amber-200 text-amber-950"
            )}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 font-bold text-sm font-sans">
                {isWithinTolerance ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                ) : (
                  <AlertTriangle className="w-5 h-5 text-amber-600" />
                )}
                <span>
                  {isWithinTolerance
                    ? `Within ±5% Tolerance (${variancePct.toFixed(1)}%) · Auto-Settle Mode`
                    : `Outside ±5% Tolerance (${variancePct.toFixed(1)}%) · Buyer Prompt Window`}
                </span>
              </div>
              <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded-full bg-white/80 border border-current">
                {isWithinTolerance ? "Auto-Resolved" : "Dispute Triage"}
              </span>
            </div>
            <p className="text-xs leading-relaxed text-slate-600 font-sans">
              {isWithinTolerance
                ? "The discrepancy is within the permissible moisture/grading band. The invoice automatically adjusts to the delivered weight. No chef or purchase manager is disturbed at 6 AM."
                : "Variance exceeds the 5% threshold. A digital prompt with scale photo is sent to the purchase manager via WhatsApp with a 2-hour auto-accept timer."}
            </p>
          </div>
        </div>

        {/* Right Side: Instant Real-Time Invoice Adjustment & DB Schema */}
        <div className="lg:col-span-5 space-y-6">
          {/* Invoice Adjustment Box */}
          <div className="bg-white rounded-3xl border border-slate-200/90 p-6 shadow-sm space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-bold text-sm text-slate-900 flex items-center gap-2 font-sans">
                <FileCheck className="w-4 h-4 text-brand-700" />
                <span>Real-Time GST Goods Receipt (GRN)</span>
              </h3>
              <span className="text-[10px] font-mono bg-purple-50 text-brand-800 font-semibold px-2.5 py-0.5 rounded-full border border-purple-200/60">
                AUDITED
              </span>
            </div>

            {/* Price Line Strike-Through Visualizer */}
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200/80 space-y-3 font-mono text-xs">
              <div className="flex justify-between items-center text-slate-400">
                <span>Ordered Billing Intent:</span>
                <span className="line-through">{formatINR(orderedTotal)} ({orderedKg.toFixed(1)} kg)</span>
              </div>
              <div className="flex justify-between items-center text-base font-bold text-slate-900 border-t border-slate-200/70 pt-2">
                <span className="text-xs text-emerald-700 uppercase tracking-wider font-sans font-semibold">
                  Delivered Invoice Fact:
                </span>
                <span className="text-emerald-700 text-xl font-extrabold font-mono-num">
                  {formatINR(actualTotal)} ({actualKg.toFixed(2)} kg)
                </span>
              </div>
              <div className="text-[11px] text-slate-500 pt-1 font-sans">
                Variance Savings to Kitchen:{" "}
                <strong className="text-emerald-700 font-mono">{formatINR(orderedTotal - actualTotal)}</strong>
              </div>
            </div>

            {/* System Audit Rule */}
            <div className="space-y-2 text-xs font-sans">
              <div className="font-bold text-slate-900 text-xs uppercase tracking-wider font-mono">
                System Audit Rule (Database Schema):
              </div>
              <div className="p-3 bg-slate-50 rounded-xl text-slate-600 space-y-1 font-mono text-[11px] border border-slate-200/70">
                <p>
                  <code>GRNLine.qty_delivered: {actualKg.toFixed(2)} kg</code>
                </p>
                <p>
                  <code>OrderLine.unit_price_agreed: {formatINR(unitRate)}/kg</code>
                </p>
                <p className="text-brand-800 font-semibold">
                  <code>InvoiceLine = qty_accepted × unit_price_agreed</code>
                </p>
              </div>
            </div>
          </div>

          {/* Differentiator Callout */}
          <div className="bg-white rounded-3xl border border-slate-200/90 p-5 shadow-sm space-y-3">
            <h4 className="font-bold text-xs uppercase font-mono tracking-wider text-slate-400">
              Why This Beats Incumbent Platforms
            </h4>
            <div className="space-y-2.5 text-xs font-sans">
              <div className="p-3 rounded-xl bg-red-50/70 border border-red-200/70 text-red-950 flex items-start gap-2.5">
                <ShieldAlert className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                <div>
                  <strong>Standard Platform Norm:</strong> No digital scale photo. Disputes must be flagged on doorstep delivery or forfeited.
                </div>
              </div>
              <div className="p-3 rounded-xl bg-emerald-50/70 border border-emerald-200/70 text-emerald-950 flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <strong>The Vadodara Model:</strong> Scale photo is timestamped. Invoices automatically match delivered weight.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Delivery Confirmations Log */}
      <div className="bg-white rounded-3xl border border-slate-200/90 p-6 shadow-sm space-y-4">
        <h3 className="font-bold text-base text-slate-900 font-sans">
          Recent 6:00 AM Delivery Weight Confirmations
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-sans">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/80 font-mono text-slate-500 uppercase text-[10px]">
                <th className="py-3 px-3 rounded-l-lg">Order ID</th>
                <th className="py-3 px-3">Kitchen Account</th>
                <th className="py-3 px-3">Item SKU</th>
                <th className="py-3 px-3">Ordered</th>
                <th className="py-3 px-3">Delivered</th>
                <th className="py-3 px-3">Variance</th>
                <th className="py-3 px-3">Status</th>
                <th className="py-3 px-3 text-right rounded-r-lg">Adjusted Bill</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-mono">
              {MOCK_GRN_RECORDS.map((grn) => (
                <tr key={grn.orderId} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-3.5 px-3 font-bold text-brand-700">{grn.orderId}</td>
                  <td className="py-3.5 px-3 font-sans font-medium text-slate-900">{grn.kitchenName}</td>
                  <td className="py-3.5 px-3 text-slate-600 font-sans">{grn.sku}</td>
                  <td className="py-3.5 px-3 text-slate-500">{grn.orderedWeightKg.toFixed(1)} kg</td>
                  <td className="py-3.5 px-3 font-bold text-slate-900">{grn.actualDeliveredKg.toFixed(1)} kg</td>
                  <td className="py-3.5 px-3">
                    <span className={cn(grn.toleranceVariancePct < 0 ? "text-red-600" : "text-emerald-600")}>
                      {grn.toleranceVariancePct > 0 ? "+" : ""}
                      {grn.toleranceVariancePct.toFixed(1)}%
                    </span>
                  </td>
                  <td className="py-3.5 px-3">
                    <span
                      className={cn(
                        "text-[10px] uppercase font-bold px-2.5 py-0.5 rounded-full font-mono",
                        grn.status === "auto-settled"
                          ? "bg-emerald-100 text-emerald-800"
                          : "bg-amber-100 text-amber-800"
                      )}
                    >
                      {grn.status}
                    </span>
                  </td>
                  <td className="py-3.5 px-3 text-right font-bold text-slate-900 font-mono-num">
                    {formatINR(grn.finalAdjustedAmount)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
