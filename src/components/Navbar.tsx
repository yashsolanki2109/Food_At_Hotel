"use client";

import React from "react";
import { RoleMode } from "@/types";
import {
  UtensilsCrossed,
  Scale,
  Truck,
  MessageSquareText,
  TrendingUp,
  Map,
  Play,
  Clock,
  Sparkles,
  ChevronRight,
  ShieldCheck,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface NavbarProps {
  currentRole: RoleMode;
  onRoleChange: (role: RoleMode) => void;
  currentTimeStr: string;
  onTimePresetChange: (preset: "evening" | "mandi" | "delivery") => void;
  timePreset: "evening" | "mandi" | "delivery";
}

export const Navbar: React.FC<NavbarProps> = ({
  currentRole,
  onRoleChange,
  currentTimeStr,
  onTimePresetChange,
  timePreset,
}) => {
  const navigationTabs: {
    id: RoleMode;
    label: string;
    description: string;
    icon: React.ComponentType<{ className?: string }>;
    tag?: string;
  }[] = [
    {
      id: "kitchen",
      label: "Kitchen Portal",
      description: "1-Tap Reorder & Daily Menu",
      icon: UtensilsCrossed,
    },
    {
      id: "catch-weight",
      label: "6 AM Catch-Weight",
      description: "Doorstep Scale & GRN",
      icon: Scale,
      tag: "Live",
    },
    {
      id: "ops",
      label: "Sourcing & Ops Hub",
      description: "Sayajipura Mandi Floor",
      icon: Truck,
    },
    {
      id: "farmer-whatsapp",
      label: "Farmer WhatsApp",
      description: "Padra & Savli Sourcing",
      icon: MessageSquareText,
    },
    {
      id: "cashflow",
      label: "Cashflow & P&L",
      description: "Working Capital Engine",
      icon: TrendingUp,
      tag: "Math",
    },
    {
      id: "map-intel",
      label: "Vadodara Ground Map",
      description: "GIDC, APMC & Dark Stores",
      icon: Map,
    },
    {
      id: "cinematic",
      label: "Story Mode",
      description: "9-Scene Interactive Model",
      icon: Play,
      tag: "Walkthrough",
    },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-xl border-b border-slate-200/80 shadow-[0_2px_10px_-4px_rgba(0,0,0,0.04)]">
      {/* Utility Context Strip */}
      <div className="bg-slate-900 text-slate-300 text-xs px-4 sm:px-8 py-1.5 flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 font-sans">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="font-semibold text-white tracking-wide">VADODARA B2B PILOT</span>
          </div>
          <span className="text-slate-600 hidden sm:inline">•</span>
          <span className="text-slate-400 hidden sm:inline">Sayajipura APMC + Padra Farmgate Direct</span>
        </div>

        {/* Time Simulator Pill Controls */}
        <div className="flex items-center gap-2 font-mono text-[11px]">
          <span className="text-slate-400 hidden md:inline">Simulated Clock:</span>
          <span className="bg-slate-800 text-amber-300 font-semibold px-2 py-0.5 rounded border border-slate-700 font-mono-num">
            {currentTimeStr}
          </span>
          <div className="flex items-center bg-slate-800/80 p-0.5 rounded-md border border-slate-700/80 ml-1">
            <button
              onClick={() => onTimePresetChange("evening")}
              className={cn(
                "px-2 py-0.5 rounded text-[10px] font-sans font-medium transition-all",
                timePreset === "evening"
                  ? "bg-brand-700 text-white font-semibold shadow-xs"
                  : "text-slate-400 hover:text-white"
              )}
            >
              7:30 PM (Order Cutoff)
            </button>
            <button
              onClick={() => onTimePresetChange("mandi")}
              className={cn(
                "px-2 py-0.5 rounded text-[10px] font-sans font-medium transition-all",
                timePreset === "mandi"
                  ? "bg-brand-700 text-white font-semibold shadow-xs"
                  : "text-slate-400 hover:text-white"
              )}
            >
              4:15 AM (Sayajipura Mandi)
            </button>
            <button
              onClick={() => onTimePresetChange("delivery")}
              className={cn(
                "px-2 py-0.5 rounded text-[10px] font-sans font-medium transition-all",
                timePreset === "delivery"
                  ? "bg-brand-700 text-white font-semibold shadow-xs"
                  : "text-slate-400 hover:text-white"
              )}
            >
              6:30 AM (Doorstep Weighing)
            </button>
          </div>
        </div>
      </div>

      {/* Main App Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          {/* Brand Identity */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => onRoleChange("kitchen")}>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-800 via-brand-700 to-purple-600 flex items-center justify-center text-white shadow-md shadow-brand-700/20">
              <Sparkles className="w-5 h-5 text-amber-300" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-base sm:text-lg tracking-tight text-slate-900 font-sans">
                  CRATE TO KITCHEN
                </span>
                <span className="text-[10px] font-mono uppercase bg-purple-50 text-brand-700 font-bold px-2 py-0.5 rounded-full border border-purple-200/60">
                  Vadodara Model
                </span>
              </div>
              <p className="text-[11px] text-slate-500 hidden sm:block">
                Managed farmgate-to-hotel produce pipeline
              </p>
            </div>
          </div>

          {/* Quick Stats & Guarantees */}
          <div className="hidden lg:flex items-center gap-3 text-xs">
            <div className="flex items-center gap-1.5 bg-emerald-50 text-emerald-800 border border-emerald-200/80 px-3 py-1.5 rounded-full font-medium">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>Gujarat APMC Direct Buy Permitted</span>
            </div>
            <div className="bg-slate-100 text-slate-700 border border-slate-200 px-3 py-1.5 rounded-full font-mono text-[11px]">
              GST: <strong className="text-slate-900">0% Raw / 5% Prepped</strong>
            </div>
          </div>
        </div>

        {/* Segmented Role Navigation Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto py-2.5 no-scrollbar border-t border-slate-100">
          {navigationTabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = currentRole === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => onRoleChange(tab.id)}
                className={cn(
                  "group flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-sans font-medium whitespace-nowrap transition-all duration-200 shrink-0",
                  isActive
                    ? "bg-slate-900 text-white font-semibold shadow-sm"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                )}
              >
                <Icon
                  className={cn(
                    "w-4 h-4 transition-colors",
                    isActive ? "text-amber-400" : "text-slate-400 group-hover:text-slate-700"
                  )}
                />
                <span>{tab.label}</span>
                {tab.tag && (
                  <span
                    className={cn(
                      "text-[9px] font-mono px-1.5 py-0.2 rounded font-bold uppercase",
                      isActive
                        ? "bg-white/20 text-white"
                        : "bg-slate-100 text-slate-500 border border-slate-200"
                    )}
                  >
                    {tab.tag}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
};
