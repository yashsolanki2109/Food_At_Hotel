"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { RoleMode } from "@/types";
import { KitchenPortal } from "@/components/views/KitchenPortal";
import { CatchWeightSimulator } from "@/components/views/CatchWeightSimulator";
import { OpsGradingFloor } from "@/components/views/OpsGradingFloor";
import { FarmerWhatsAppHub } from "@/components/views/FarmerWhatsAppHub";
import { CashflowEngine } from "@/components/views/CashflowEngine";
import { VadodaraMapIntel } from "@/components/views/VadodaraMapIntel";
import { CinematicShowcase } from "@/components/views/CinematicShowcase";
import {
  Sparkles,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  TrendingUp,
  Scale,
  Utensils,
  Truck,
  MessageCircle,
} from "lucide-react";

export default function Home() {
  const [currentRole, setCurrentRole] = useState<RoleMode>("kitchen");
  const [timePreset, setTimePreset] = useState<"evening" | "mandi" | "delivery">("evening");

  const getTimeString = () => {
    if (timePreset === "evening") return "07:35 PM (Nightly Order Cutoff)";
    if (timePreset === "mandi") return "04:15 AM (Sayajipura Sourcing)";
    return "06:24 AM (Doorstep Weight Check)";
  };

  return (
    <div className="min-h-screen flex flex-col bg-ground text-ink">
      {/* Top Interactive Navbar */}
      <Navbar
        currentRole={currentRole}
        onRoleChange={setCurrentRole}
        currentTimeStr={getTimeString()}
        timePreset={timePreset}
        onTimePresetChange={(preset) => {
          setTimePreset(preset);
          if (preset === "evening") setCurrentRole("kitchen");
          if (preset === "mandi") setCurrentRole("ops");
          if (preset === "delivery") setCurrentRole("catch-weight");
        }}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Dynamic View Loader based on active Role */}
        {currentRole === "kitchen" && <KitchenPortal />}
        {currentRole === "catch-weight" && <CatchWeightSimulator />}
        {currentRole === "ops" && <OpsGradingFloor />}
        {currentRole === "farmer-whatsapp" && <FarmerWhatsAppHub />}
        {currentRole === "cashflow" && <CashflowEngine />}
        {currentRole === "map-intel" && <VadodaraMapIntel />}
        {currentRole === "cinematic" && <CinematicShowcase />}
      </main>

      {/* Modern High-End Footer */}
      <footer className="bg-white border-t border-border mt-16 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-ink-soft">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-brand-700 text-white font-bold flex items-center justify-center font-mono">
              VD
            </div>
            <div>
              <p className="font-bold text-ink">Crate to Kitchen · The Vadodara Model</p>
              <p className="text-[11px] text-ink-faint font-mono">
                Interactive B2B Fresh Produce Distribution Prototype (Next.js 14)
              </p>
            </div>
          </div>

          <div className="flex items-center gap-6 font-mono text-[11px]">
            <span>📍 Sayajipura APMC + Padra Farmgate</span>
            <span>⚖️ Legal Metrology Stamped</span>
            <span>📄 Gujarat 2020 APMC Reform Compliant</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
