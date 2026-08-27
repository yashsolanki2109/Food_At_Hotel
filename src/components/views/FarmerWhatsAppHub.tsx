"use client";

import React, { useState } from "react";
import { MOCK_WHATSAPP_FEED } from "@/data/mockData";
import { FarmerWhatsAppMessage } from "@/types";
import { formatINR, cn } from "@/lib/utils";
import {
  MessageSquareText,
  Send,
  Mic,
  Image as ImageIcon,
  CheckCheck,
  User,
  Zap,
  Play,
  Pause,
  AlertOctagon,
  Sparkles,
  PhoneCall,
} from "lucide-react";
import confetti from "canvas-confetti";

export const FarmerWhatsAppHub: React.FC = () => {
  const [messages, setMessages] = useState<FarmerWhatsAppMessage[]>(MOCK_WHATSAPP_FEED);
  const [inputText, setInputText] = useState("");
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

  const handleSendMessage = () => {
    if (!inputText.trim()) return;
    const newMsg: FarmerWhatsAppMessage = {
      id: `msg-${Date.now()}`,
      sender: "agent",
      senderName: "Nirav (Field Agent)",
      village: "Central Ops Sayajipura",
      timestamp: "Just now",
      text: inputText,
    };
    setMessages((prev) => [...prev, newMsg]);
    setInputText("");
  };

  const handleQuickAgreed = (askedPrice: number, crop: string, qty: number) => {
    const agreedRate = askedPrice;
    const newMsg: FarmerWhatsAppMessage = {
      id: `msg-${Date.now()}`,
      sender: "agent",
      senderName: "Nirav (Field Agent)",
      village: "Central Ops Sayajipura",
      timestamp: "Just now",
      text: `✅ હા રમેશભાઈ, ₹${agreedRate}/કિલો મંજૂર છે. કાલ સવારે ૪:૩૦ વાગે અમારો ટેમ્પો તમારી વાડીએ પહોંચશે. કુલ ${qty} કિલો માલ તૈયાર રાખજો.`,
    };
    setMessages((prev) => [...prev, newMsg]);
  };

  const handleInstantPayout = () => {
    const systemMsg: FarmerWhatsAppMessage = {
      id: `msg-${Date.now()}`,
      sender: "system",
      senderName: "CrateToKitchen UPI Instant Payout",
      village: "HDFC Settlement Gate",
      timestamp: "Just now",
      text: `⚡ Payout of ₹19,500 successfully transferred via IMPS/UPI to Rameshbhai Patel for 300 kg Surti Papdi. Reference: UTR ${Math.floor(
        1000000000 + Math.random() * 9000000000
      )}.`,
    };
    setMessages((prev) => [...prev, systemMsg]);
    confetti({
      particleCount: 70,
      spread: 60,
      origin: { y: 0.7 },
    });
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-emerald-950 text-white p-6 sm:p-8 rounded-3xl shadow-md border border-emerald-800/80 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 font-mono text-xs text-emerald-400 font-semibold uppercase tracking-wider mb-2">
            <MessageSquareText className="w-4 h-4" />
            <span>Finding 06 Correction · Rural Sourcing Reality</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-bold font-sans tracking-tight">
            Farmer WhatsApp + Field Agent Hub (No Native App)
          </h1>
          <p className="text-sm text-emerald-200 mt-1 max-w-2xl font-sans">
            Farmers do not install photo-listing apps. Every surviving player (DeHaat, Ninjacart, Bijak) converged on <strong className="text-white">WhatsApp voice/photos backed by a local human agent</strong> and instant morning UPI settlement.
          </p>
        </div>

        <div className="bg-white/10 px-4 py-3 rounded-2xl border border-white/20 text-xs font-mono shrink-0">
          <span className="text-emerald-300 block font-bold">100% Gujarati Conversational Flow</span>
          <span className="text-emerald-100/80">Padra &amp; Savli Smallholder Farmers</span>
        </div>
      </div>

      {/* Main Grid: WhatsApp Interface + Agritech Reality Check */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* WhatsApp Chat Simulator */}
        <div className="lg:col-span-8 bg-white rounded-3xl border border-slate-200/90 overflow-hidden shadow-sm flex flex-col h-[640px]">
          {/* Chat Top Bar */}
          <div className="bg-[#075E54] text-white p-4 flex items-center justify-between shadow-xs">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-emerald-700 flex items-center justify-center text-white font-bold border border-emerald-500/80">
                <User className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-sm leading-none font-sans">
                  Rameshbhai Patel (Padra Farmer #4)
                </h3>
                <span className="text-[11px] text-emerald-200 font-sans mt-0.5 block">
                  Latiwada, Padra Taluka · +91 98251 44012
                </span>
              </div>
            </div>

            <button
              onClick={handleInstantPayout}
              className="bg-amber-400 hover:bg-amber-500 text-slate-950 font-sans text-xs font-bold px-3.5 py-1.5 rounded-xl flex items-center gap-1.5 shadow-xs transition-all active:scale-95"
            >
              <Zap className="w-3.5 h-3.5 fill-current" />
              <span>Instant UPI Payout</span>
            </button>
          </div>

          {/* Messages Stream */}
          <div
            className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-4 bg-[#EFEAE2]/80"
            style={{
              backgroundImage: "radial-gradient(#d5cdc4 1px, transparent 1px)",
              backgroundSize: "20px 20px",
            }}
          >
            {messages.map((msg) => {
              const isAgent = msg.sender === "agent";
              const isSystem = msg.sender === "system";

              if (isSystem) {
                return (
                  <div key={msg.id} className="flex justify-center my-3">
                    <div className="bg-emerald-100 border border-emerald-300 text-emerald-950 px-4 py-2.5 rounded-2xl text-xs font-mono max-w-lg text-center shadow-xs flex items-center gap-2">
                      <Zap className="w-4 h-4 text-emerald-700 shrink-0" />
                      <span>{msg.text}</span>
                    </div>
                  </div>
                );
              }

              return (
                <div
                  key={msg.id}
                  className={cn(
                    "flex flex-col max-w-[85%] sm:max-w-[75%]",
                    isAgent ? "ml-auto items-end" : "mr-auto items-start"
                  )}
                >
                  <div
                    className={cn(
                      "rounded-2xl p-4 text-xs shadow-xs space-y-2 relative font-sans",
                      isAgent
                        ? "bg-[#D9FDD3] text-slate-900 rounded-tr-none border border-emerald-200"
                        : "bg-white text-slate-900 rounded-tl-none border border-slate-200"
                    )}
                  >
                    <div className="flex items-center justify-between gap-4 text-[10px] font-mono text-slate-500 font-semibold border-b border-black/5 pb-1">
                      <span>{msg.senderName}</span>
                      <span>{msg.timestamp}</span>
                    </div>

                    {msg.text && <p className="text-xs leading-relaxed">{msg.text}</p>}

                    {/* Audio Note Preview */}
                    {msg.audioDuration && (
                      <div className="bg-black/5 p-2.5 rounded-xl flex items-center gap-3">
                        <button
                          onClick={() => setIsPlayingAudio(!isPlayingAudio)}
                          className="w-8 h-8 rounded-full bg-emerald-700 text-white flex items-center justify-center shrink-0"
                        >
                          {isPlayingAudio ? (
                            <Pause className="w-4 h-4" />
                          ) : (
                            <Play className="w-4 h-4 ml-0.5" />
                          )}
                        </button>
                        <div className="flex-1">
                          <div className="h-1.5 bg-slate-300 rounded-full overflow-hidden">
                            <div
                              className={cn(
                                "h-full bg-emerald-700 transition-all",
                                isPlayingAudio ? "w-3/4 animate-pulse" : "w-1/4"
                              )}
                            />
                          </div>
                          <span className="text-[10px] font-mono text-slate-500 mt-1 block">
                            Gujarati Voice Note ({msg.audioDuration})
                          </span>
                        </div>
                      </div>
                    )}

                    {/* Photo Preview */}
                    {msg.imageUrl && (
                      <div className="rounded-xl overflow-hidden border border-black/10 mt-2 bg-black/5">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={msg.imageUrl}
                          alt="Farm produce"
                          className="w-full h-44 object-cover"
                        />
                        <div className="p-2.5 bg-slate-900 text-white flex items-center justify-between text-[11px] font-mono">
                          <span className="text-amber-300 font-bold">Grade A Quality Verified</span>
                          <span className="text-slate-300">Surti Katargam Papdi</span>
                        </div>
                      </div>
                    )}

                    {/* Offer Summary Box */}
                    {msg.produceOffer && (
                      <div className="bg-white/90 p-3 rounded-xl border border-emerald-300 text-xs space-y-1.5 mt-2">
                        <div className="font-bold text-slate-900 font-sans">
                          {msg.produceOffer.qtyKg} kg {msg.produceOffer.crop}
                        </div>
                        <div className="flex justify-between font-mono text-[11px]">
                          <span className="text-slate-500">Farmer Asked Rate:</span>
                          <strong className="text-slate-900">
                            {formatINR(msg.produceOffer.askedRatePerKg)}/kg
                          </strong>
                        </div>
                        <div className="flex justify-between font-mono text-[11px] text-emerald-800 font-bold">
                          <span>Our Offered Rate:</span>
                          <span>{formatINR(msg.produceOffer.offeredRatePerKg)}/kg</span>
                        </div>

                        {msg.produceOffer.status === "agreed" ? (
                          <div className="bg-emerald-100 text-emerald-900 text-[10px] font-mono font-bold p-1.5 rounded-lg text-center">
                            ✅ Agreed &amp; Scheduled for 04:30 AM Pickup
                          </div>
                        ) : (
                          <button
                            onClick={() =>
                              handleQuickAgreed(
                                msg.produceOffer!.askedRatePerKg,
                                msg.produceOffer!.crop,
                                msg.produceOffer!.qtyKg
                              )
                            }
                            className="w-full py-1.5 bg-emerald-700 text-white text-[11px] font-bold rounded-lg hover:bg-emerald-800 transition-all"
                          >
                            Accept ₹{msg.produceOffer.offeredRatePerKg}/kg &amp; Schedule Pickup
                          </button>
                        )}
                      </div>
                    )}

                    <div className="flex justify-end items-center gap-1 text-[10px] text-slate-400">
                      <span>{msg.timestamp}</span>
                      {isAgent && <CheckCheck className="w-3.5 h-3.5 text-blue-600" />}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Input Bar */}
          <div className="p-3 bg-slate-100 border-t border-slate-200 flex items-center gap-2">
            <div className="flex items-center gap-1 text-slate-500">
              <button className="p-2 hover:bg-white rounded-full transition-all">
                <ImageIcon className="w-5 h-5 text-slate-600" />
              </button>
              <button className="p-2 hover:bg-white rounded-full transition-all">
                <Mic className="w-5 h-5 text-slate-600" />
              </button>
            </div>
            <input
              type="text"
              placeholder="Type message in Gujarati or English..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
              className="flex-1 bg-white border border-slate-300 rounded-xl px-4 py-2 text-xs focus:ring-2 focus:ring-emerald-600 focus:outline-none"
            />
            <button
              onClick={handleSendMessage}
              className="p-2.5 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl shadow-xs transition-all"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Agritech Graveyard & Reality Sidebar */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-7 shadow-sm space-y-4">
            <div className="flex items-center gap-2 text-red-600 font-bold text-xs uppercase font-mono tracking-wider">
              <AlertOctagon className="w-4 h-4" />
              <span>Why &quot;Farmer Apps&quot; Failed in India</span>
            </div>

            <div className="space-y-3 text-xs leading-relaxed text-slate-600 font-sans">
              <p>
                <strong>Kisan Network</strong> (VC-backed direct farmer app) saw revenue drop over 99% (₹10.1L down to ₹9,500). <strong>BharatAgri</strong> shut down in 2025.
              </p>
              <p>
                Budget ₹8,000 Android phones lack storage for heavy apps. Mobile data is kept switched off to save prepaid balance.
              </p>
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 text-[11px] font-mono space-y-1.5">
                <div className="text-slate-900 font-bold">What Survives:</div>
                <div className="text-emerald-700 font-medium">✓ WhatsApp Voice + Photo uploads</div>
                <div className="text-emerald-700 font-medium">✓ Human Field Agent does data entry</div>
                <div className="text-emerald-700 font-medium">✓ Instant UPI/IMPS payment on weigh-in</div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-brand-900 to-slate-950 text-white p-6 sm:p-7 rounded-3xl shadow-md border border-brand-800 space-y-3">
            <div className="flex items-center gap-2 font-mono text-xs text-amber-300 uppercase">
              <Sparkles className="w-4 h-4" />
              <span>The Operational Rule</span>
            </div>
            <p className="text-sm font-sans font-semibold leading-snug">
              &quot;A photo sells the crate. A physical weighing scale and a pair of eyes at Sayajipura price it.&quot;
            </p>
            <p className="text-xs text-slate-300 font-sans">
              No untrusted AI grading from phone cameras. Visual triage by humans protects margins.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
