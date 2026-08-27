"use client";

import React, { useState, useEffect } from "react";
import { formatINR, formatLakh, cn } from "@/lib/utils";
import {
  Play,
  Pause,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Camera,
  CheckCircle2,
  AlertTriangle,
  Scale,
  Clock,
  TrendingUp,
  ShieldCheck,
} from "lucide-react";

export const CinematicShowcase: React.FC = () => {
  const [activeScene, setActiveScene] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [scaleKg, setScaleKg] = useState<number>(10.0);
  const [shutterFlash, setShutterFlash] = useState<boolean>(false);

  const scenes = [
    {
      id: 1,
      tag: "VADODARA · GUJARAT",
      title: "Crate to kitchen, before the kitchen opens.",
      subtitle:
        "How fresh produce gets from a farm in Padra & Sayajipura to a hotel in Alkapuri — and where the money really is.",
      type: "hero",
    },
    {
      id: 2,
      tag: "01 · THE CHAIN TODAY",
      title: "Four handovers between the field and the pan",
      subtitle:
        "Every handover adds a margin — and a day of handling. About 30% of Indian produce is wasted on the way.",
      type: "chain-traditional",
    },
    {
      id: 3,
      tag: "02 · THE MODEL",
      title: "Take out the middle. Split the saving.",
      subtitle:
        "You buy it, you own it, you invoice it. The buy-sell spread is the business — not an unenforceable listing commission.",
      type: "chain-direct",
    },
    {
      id: 4,
      tag: "03 · ONE DAY",
      title: "The clock is the product",
      subtitle:
        "Miss the 6:00–8:00 AM window and the kitchen has already bought from a cash trader. The cutoff makes procurement possible.",
      type: "timeline",
    },
    {
      id: 5,
      tag: "04 · THREE SIDES",
      title: "Who touches what",
      subtitle:
        "Farmer WhatsApp + Field Agent (no native app) → You (Aggregate, grade, crate) → Kitchen (1-tap web PWA).",
      type: "actors",
    },
    {
      id: 6,
      tag: "05 · THE 6:00 AM MOMENT",
      title: "Ordered ten kilos. Nine point six arrived.",
      subtitle:
        "Timestamped photo of the digital scale. Variance within ±5% auto-settles silently. You always bill delivered weight.",
      type: "catch-weight-moment",
    },
    {
      id: 7,
      tag: "06 · THE MONEY",
      title: "Twenty kitchens, and the number that surprises you",
      subtitle:
        "Growth consumes cash here — it doesn't generate it. Pay farmers on Day 0 in cash; receive payment on Day 21.",
      type: "money-truth",
    },
    {
      id: 8,
      tag: "07 · WHERE YOU WIN",
      title: "Never on price. On the three things a cash trader can't do.",
      subtitle:
        "Weddings & Banquets · Industrial GIDC Canteens · Local Undhiyu Seasonal Range · Audited GST Invoicing.",
      type: "wedges",
    },
    {
      id: 9,
      tag: "THE MODEL IN FOUR LINES",
      title: "Buy well. Waste little. Prep what pays. Collect on time.",
      subtitle:
        "Everything else is a distraction until account fifty. Bootstrapped, profitable, single-city execution.",
      type: "conclusion",
    },
  ];

  // Auto-play timer
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isPlaying) {
      timer = setInterval(() => {
        setActiveScene((prev) => (prev < scenes.length - 1 ? prev + 1 : 0));
      }, 7000);
    }
    return () => clearInterval(timer);
  }, [isPlaying, scenes.length]);

  // Scale animation trigger when on scene 6
  useEffect(() => {
    if (activeScene === 5) {
      setScaleKg(10.0);
      const t1 = setTimeout(() => setScaleKg(9.6), 1200);
      const t2 = setTimeout(() => {
        setShutterFlash(true);
        setTimeout(() => setShutterFlash(false), 200);
      }, 2200);
      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
      };
    }
  }, [activeScene]);

  const current = scenes[activeScene];

  return (
    <div className="space-y-6">
      {/* Cinematic Showcase Frame */}
      <div className="relative bg-white rounded-3xl border border-slate-200/90 shadow-md overflow-hidden min-h-[560px] flex flex-col justify-between p-8 sm:p-12 transition-all">
        {/* Shutter Flash for Scene 6 */}
        {shutterFlash && (
          <div className="absolute inset-0 bg-white z-30 animate-out fade-out duration-300 pointer-events-none" />
        )}

        {/* Top Tag & Stepper */}
        <div className="flex items-center justify-between">
          <span className="font-mono text-xs font-bold text-brand-800 tracking-widest uppercase bg-purple-50 border border-purple-200/80 px-3.5 py-1.5 rounded-full">
            {current.tag}
          </span>
          <span className="font-mono text-xs text-slate-400">
            Scene {activeScene + 1} / {scenes.length}
          </span>
        </div>

        {/* Scene Center Content */}
        <div className="my-auto py-6 text-center max-w-4xl mx-auto space-y-6">
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 font-sans tracking-tight leading-tight">
            {current.title}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed font-sans">
            {current.subtitle}
          </p>

          {/* Dynamic Visualizers per Scene */}
          {current.type === "chain-traditional" && (
            <div className="pt-6 grid grid-cols-5 gap-3 max-w-3xl mx-auto items-end h-44 font-mono text-xs">
              {[
                { who: "Farmer", where: "Farmgate", price: 14, color: "bg-emerald-600", height: "h-[35%]" },
                { who: "Arhatiya", where: "Mandi Agent", price: 19, color: "bg-emerald-800", height: "h-[45%]" },
                { who: "Wholesaler", where: "Breaks Bulk", price: 26, color: "bg-amber-600", height: "h-[62%]" },
                { who: "Sub-Wholesaler", where: "Supplies Hotel", price: 35, color: "bg-orange-600", height: "h-[85%]" },
                { who: "Hotel Kitchen", where: "Pays Today", price: 41, color: "bg-red-600", height: "h-full" },
              ].map((step, idx) => (
                <div key={idx} className="flex flex-col items-center justify-end h-full">
                  <span className="font-bold text-slate-900 mb-1">₹{step.price}</span>
                  <div className={cn("w-full rounded-t-xl transition-all duration-700 shadow-xs", step.color, step.height)} />
                  <span className="font-sans font-bold text-slate-900 text-[11px] mt-2 block">{step.who}</span>
                  <span className="text-[9px] text-slate-400">{step.where}</span>
                </div>
              ))}
            </div>
          )}

          {current.type === "chain-direct" && (
            <div className="pt-6 grid grid-cols-3 gap-6 max-w-xl mx-auto items-end h-44 font-mono text-xs">
              <div className="flex flex-col items-center justify-end h-full">
                <span className="font-bold text-emerald-700 mb-1 text-sm">₹17 (Gets More)</span>
                <div className="w-full bg-emerald-600 h-[48%] rounded-t-xl shadow-xs" />
                <span className="font-sans font-bold text-slate-900 text-xs mt-2">Farmer</span>
                <span className="text-[10px] text-slate-400">Padra / Savli Farmgate</span>
              </div>
              <div className="flex flex-col items-center justify-end h-full">
                <span className="font-bold text-brand-800 mb-1 text-sm">₹7 Kept (Spread)</span>
                <div className="w-full bg-brand-700 h-[22%] rounded-t-xl shadow-md" />
                <span className="font-sans font-bold text-brand-900 text-xs mt-2">You</span>
                <span className="text-[10px] text-brand-700 font-semibold">Grade · Pack · Invoicing</span>
              </div>
              <div className="flex flex-col items-center justify-end h-full">
                <span className="font-bold text-emerald-700 mb-1 text-sm">₹34 (Pays Less)</span>
                <div className="w-full bg-emerald-700 h-[80%] rounded-t-xl shadow-xs" />
                <span className="font-sans font-bold text-slate-900 text-xs mt-2">Hotel Kitchen</span>
                <span className="text-[10px] text-slate-400">Prompt 6 AM Arrival</span>
              </div>
            </div>
          )}

          {current.type === "timeline" && (
            <div className="pt-8 max-w-3xl mx-auto">
              <div className="relative border-t-2 border-slate-200 flex justify-between items-center text-xs font-mono">
                {[
                  { time: "4–8 PM", text: "Kitchen Orders" },
                  { time: "8 PM", text: "Hard Cutoff" },
                  { time: "10 PM", text: "Farmers Confirmed" },
                  { time: "4 AM", text: "Sayajipura Buy" },
                  { time: "5 AM", text: "Grade & Crate" },
                  { time: "6–9 AM", text: "Doorstep Drops" },
                  { time: "10 AM", text: "GST Invoice" },
                ].map((s, idx) => (
                  <div key={idx} className="flex flex-col items-center -mt-2">
                    <div className="w-4 h-4 rounded-full bg-slate-900 border-2 border-white shadow-xs" />
                    <span className="font-bold text-slate-900 mt-2 text-[11px]">{s.time}</span>
                    <span className="text-[10px] text-slate-500 whitespace-nowrap">{s.text}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {current.type === "catch-weight-moment" && (
            <div className="pt-6 max-w-md mx-auto space-y-4">
              <div className="bg-slate-950 text-emerald-400 p-6 rounded-3xl border border-slate-800 font-mono shadow-2xl">
                <div className="text-4xl font-extrabold">{scaleKg.toFixed(2)} kg</div>
                <div className="text-[11px] text-slate-400 mt-1 uppercase tracking-wider">
                  Digital Scale at Kitchen Door (06:15 AM)
                </div>
              </div>
              <div className="flex justify-center items-center gap-4 text-xs font-mono">
                <span className="text-slate-400 line-through text-base">₹400.00 (Ordered)</span>
                <span className="text-emerald-700 font-extrabold text-xl font-mono-num">
                  ₹384.00 (Delivered Fact)
                </span>
              </div>
            </div>
          )}

          {current.type === "money-truth" && (
            <div className="pt-6 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto font-mono text-xs">
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200">
                <div className="text-2xl font-bold text-slate-900">20</div>
                <div className="text-slate-500 text-[11px] mt-1 font-sans">Kitchen Accounts</div>
              </div>
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200">
                <div className="text-2xl font-bold text-brand-700">₹18.2 L</div>
                <div className="text-slate-500 text-[11px] mt-1 font-sans">Monthly GMV</div>
              </div>
              <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-200">
                <div className="text-2xl font-bold text-emerald-700">₹32,000</div>
                <div className="text-emerald-900 text-[11px] mt-1 font-sans font-semibold">Net Profit / Month</div>
              </div>
              <div className="p-4 bg-red-50 rounded-2xl border border-red-200">
                <div className="text-2xl font-bold text-red-600">₹14.0 L</div>
                <div className="text-red-950 text-[11px] mt-1 font-sans font-semibold">Locked in Receivables</div>
              </div>
            </div>
          )}

          {current.type === "wedges" && (
            <div className="pt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto text-left">
              <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-sm space-y-1.5">
                <div className="font-mono text-xs text-brand-700 font-bold">01</div>
                <h4 className="font-bold text-sm text-slate-900 font-sans">Weddings &amp; Banquets</h4>
                <p className="text-xs text-slate-500 font-sans">Large, planned weeks ahead, wildly variable. National apps fail here.</p>
              </div>
              <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-sm space-y-1.5">
                <div className="font-mono text-xs text-brand-700 font-bold">02</div>
                <h4 className="font-bold text-sm text-slate-900 font-sans">Industrial GIDC Canteens</h4>
                <p className="text-xs text-slate-500 font-sans">Nandesari &amp; Savli. Annual contracts, procurement teams, GST invoices.</p>
              </div>
              <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-sm space-y-1.5">
                <div className="font-mono text-xs text-brand-700 font-bold">03</div>
                <h4 className="font-bold text-sm text-slate-900 font-sans">Undhiyu Seasonal SKUs</h4>
                <p className="text-xs text-slate-500 font-sans">Surti papdi, tuver lilva, ratalu. Deep regional supply central apps lack.</p>
              </div>
            </div>
          )}

          {current.type === "conclusion" && (
            <div className="pt-4 space-y-2 font-sans font-bold text-2xl text-brand-900">
              <div>Buy well.</div>
              <div>Waste little.</div>
              <div>Prep what pays.</div>
              <div>Collect on time.</div>
            </div>
          )}
        </div>

        {/* Playback Controls */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-slate-100">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-sans text-xs font-semibold px-4 py-2 rounded-xl transition-all shadow-xs"
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              <span>{isPlaying ? "Pause Story" : "Play Story"}</span>
            </button>
            <button
              onClick={() => setActiveScene(0)}
              className="p-2 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-all"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>

          {/* Stepper Dots */}
          <div className="flex items-center gap-1.5 overflow-x-auto">
            {scenes.map((s, idx) => (
              <button
                key={s.id}
                onClick={() => setActiveScene(idx)}
                className={cn(
                  "w-7 h-7 rounded-lg text-xs font-mono transition-all",
                  activeScene === idx
                    ? "bg-slate-900 text-white font-bold shadow-xs scale-105"
                    : "bg-slate-100 text-slate-400 hover:text-slate-900 border border-slate-200"
                )}
              >
                0{s.id}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              disabled={activeScene === 0}
              onClick={() => setActiveScene((p) => Math.max(p - 1, 0))}
              className="p-2 rounded-xl border border-slate-200 text-slate-600 hover:text-slate-900 disabled:opacity-30"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              disabled={activeScene === scenes.length - 1}
              onClick={() => setActiveScene((p) => Math.min(p + 1, scenes.length - 1))}
              className="p-2 rounded-xl border border-slate-200 text-slate-600 hover:text-slate-900 disabled:opacity-30"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
