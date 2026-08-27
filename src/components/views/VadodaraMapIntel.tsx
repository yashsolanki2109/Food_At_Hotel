"use client";

import React, { useState } from "react";
import { VADODARA_INTEL_NODES } from "@/data/mockData";
import { formatINR, cn } from "@/lib/utils";
import {
  MapPin,
  Building,
  Factory,
  Store,
  Compass,
  CheckCircle2,
  AlertTriangle,
  Info,
  ShieldCheck,
  Phone,
  FileCheck,
} from "lucide-react";

export const VadodaraMapIntel: React.FC = () => {
  const [selectedNodeId, setSelectedNodeId] = useState<string>("sayajipura-mandi");

  const selectedNode =
    VADODARA_INTEL_NODES.find((n) => n.id === selectedNodeId) || VADODARA_INTEL_NODES[0];

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/90 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 font-mono text-xs text-brand-700 font-semibold uppercase tracking-wider mb-2">
            <Compass className="w-4 h-4" />
            <span>Vadodara Ground Truth Intelligence &amp; Sourcing Geography</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-bold font-sans tracking-tight text-slate-900">
            Sourcing Floors, Industrial Canteens &amp; Competitor Scan
          </h1>
          <p className="text-sm text-slate-500 mt-1 max-w-2xl font-sans">
            Vadodara has 8 APMC market committees, but only <strong className="text-brand-700">Sayajipura</strong> (vegetables) and <strong className="text-brand-700">Padra</strong> (vegetables/fruit) matter.
          </p>
        </div>

        <div className="bg-emerald-50 border border-emerald-200/80 px-5 py-4 rounded-2xl text-xs font-mono text-emerald-950 shrink-0">
          <div className="flex items-center gap-2 font-bold text-emerald-700 font-sans">
            <ShieldCheck className="w-4 h-4" />
            <span>Gujarat APMC Reform 2020</span>
          </div>
          <span className="text-[11px] text-emerald-800 mt-1 block font-sans">
            Direct farmgate buying legally protected in Gujarat.
          </span>
        </div>
      </div>

      {/* Main Grid: Interactive Map Nodes + Detail Intel Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Strategic Nodes */}
        <div className="lg:col-span-5 space-y-3">
          <h2 className="font-bold text-xs uppercase font-mono tracking-wider text-slate-400 px-1">
            Strategic City Hubs &amp; Clusters
          </h2>
          {VADODARA_INTEL_NODES.map((node) => {
            const isSelected = node.id === selectedNodeId;
            return (
              <div
                key={node.id}
                onClick={() => setSelectedNodeId(node.id)}
                className={cn(
                  "p-4 sm:p-5 rounded-2xl border cursor-pointer transition-all space-y-2 font-sans",
                  isSelected
                    ? "bg-purple-50/70 border-brand-500 shadow-sm ring-1 ring-brand-500"
                    : "bg-white border-slate-200/90 hover:border-slate-300 hover:bg-slate-50"
                )}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {node.type === "sourcing-hub" && <Store className="w-4 h-4 text-brand-700" />}
                    {node.type === "farmgate-belt" && <Compass className="w-4 h-4 text-emerald-600" />}
                    {node.type === "demand-dense" && <Building className="w-4 h-4 text-amber-600" />}
                    {node.type === "industrial-canteen" && <Factory className="w-4 h-4 text-purple-700" />}
                    {node.type === "competitor-unit" && <AlertTriangle className="w-4 h-4 text-red-600" />}
                    <h3 className="font-bold text-sm text-slate-900">{node.title}</h3>
                  </div>
                  <span
                    className={cn(
                      "text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full uppercase",
                      isSelected ? "bg-brand-700 text-white" : "bg-slate-100 text-slate-600"
                    )}
                  >
                    {node.badge}
                  </span>
                </div>

                <div className="flex items-center justify-between text-xs text-slate-500 font-mono">
                  <span>{node.locationDesc}</span>
                  <span className="text-[10px] text-slate-400">{node.coords}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Column: Deep Intel Card */}
        <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div>
              <span className="text-xs font-mono font-bold text-brand-700 uppercase tracking-wider">
                Ground Intelligence
              </span>
              <h3 className="text-xl font-bold text-slate-900 mt-1 font-sans">{selectedNode.title}</h3>
              <p className="text-xs text-slate-500 font-mono mt-0.5">{selectedNode.locationDesc}</p>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-brand-50 border border-brand-200/80 flex items-center justify-center text-brand-700 font-bold shrink-0">
              <MapPin className="w-6 h-6" />
            </div>
          </div>

          {/* Deep Insight Box */}
          <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200/80 space-y-2">
            <h4 className="font-bold text-xs uppercase font-mono tracking-wider text-slate-400">
              Operational Takeaway
            </h4>
            <p className="text-sm leading-relaxed text-slate-700 font-sans">{selectedNode.keyInsight}</p>
          </div>

          {/* Special Context for Sayajipura */}
          {selectedNode.id === "sayajipura-mandi" && (
            <div className="p-5 rounded-2xl bg-amber-50/80 border border-amber-200 text-xs space-y-2.5 text-amber-950 font-sans">
              <div className="font-bold flex items-center gap-1.5 text-amber-900">
                <Phone className="w-4 h-4" />
                <span>Ground Verification Checklist:</span>
              </div>
              <ul className="list-disc list-inside space-y-1 text-amber-900/90 font-mono text-[11px]">
                <li>Contact Secretary K.K. Jani (9727761171) for morning trading gates (03:30 AM).</li>
                <li>Verify wholesale price spreads vs Agmarknet published data.</li>
                <li>Acquire unified trading license valid statewide under Gujarat 2015 amendments.</li>
              </ul>
            </div>
          )}

          {/* Special Context for Hyperpure Dark Stores */}
          {selectedNode.id === "hyperpure-darkstores" && (
            <div className="p-5 rounded-2xl bg-red-50/80 border border-red-200 text-xs space-y-2.5 text-red-950 font-sans">
              <div className="font-bold flex items-center gap-1.5 text-red-700">
                <AlertTriangle className="w-4 h-4" />
                <span>The Hyperpure Vadodara Reality:</span>
              </div>
              <p className="text-xs leading-relaxed text-red-900/90 font-sans">
                Hyperpure&apos;s 6 GST-registered units in Subhanpura, Tandalja, Gotri, Atladra, and Bhayli are <strong>small residential dark-store supply units supporting Blinkit quick commerce</strong>, not a dedicated HoReCa warehouse (their main Gujarat hub is in Sanand).
              </p>
              <div className="bg-white p-3 rounded-xl border border-red-200 font-mono text-[11px] text-red-900">
                🎯 <strong>Opportunity:</strong> Vadodara hotel kitchens are completely underserved by dedicated 6:00 AM fresh produce distributors.
              </div>
            </div>
          )}

          {/* Legal Compliance Roadmap */}
          <div className="border-t border-slate-100 pt-5 space-y-3 font-sans">
            <h4 className="font-bold text-xs uppercase font-mono tracking-wider text-slate-400">
              Gujarat State Regulatory Roadmap
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1">
                <div className="font-bold text-slate-900">1. VMC Shops &amp; Establishment</div>
                <div className="text-slate-500 text-[11px]">
                  Apply via VMC portal / Digital Gujarat. (Note: &quot;Gumasta&quot; is Maharashtra term; not used in Gujarat).
                </div>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1">
                <div className="font-bold text-slate-900">2. FSSAI State License</div>
                <div className="text-slate-500 text-[11px]">
                  FoSCoS portal registration under Wholesale/Distributor category.
                </div>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1">
                <div className="font-bold text-slate-900">3. Legal Metrology Stamping</div>
                <div className="text-slate-500 text-[11px]">
                  Doorstep digital scales must be stamped annually by Vadodara Weights &amp; Measures inspector.
                </div>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1">
                <div className="font-bold text-slate-900">4. Udyam MSME Registration</div>
                <div className="text-slate-500 text-[11px]">
                  Legal protection against customer payment defaults under MSMED Act Section 15-16.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
