"use client";

import React, { useState } from "react";
import { SAMAGRI_DATABASE } from "@/lib/samagriData";

interface SamagriProps {
  serviceSlug: string;
  pujaName: string;
  locationName: string;
}

const SUPPORT_PHONE = "9449871293";

export default function SamagriListSection({
  serviceSlug,
  pujaName,
  locationName,
}: SamagriProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const normalizedSlug =
    serviceSlug === "grihpravesh-puja" ? "griha-pravesh-puja" : serviceSlug;
  const samagriData = SAMAGRI_DATABASE[normalizedSlug];

  if (!samagriData) {
    return null;
  }

  const formatShareText = () => {
    const pdfFileName = normalizedSlug === "griha-pravesh-puja" 
      ? "griha-pravesh-samagri.pdf" 
      : "satyanarayan-pooja-samagri.pdf";
    const pdfLink = `https://www.purohitsetu.in/${pdfFileName}`;

    return `*🏛️ PUROHITSETU.IN - BENGALURU*\n*📋 ${samagriData.title}*\n\n📄 *Download Official Samagri PDF List:* \n${pdfLink}\n\n*Book Verified North Indian Hindi Pandit in ${locationName} (With/Without Samagri):*\n🌐 Web: https://www.purohitsetu.in\n📞 Call / WhatsApp: +91 ${SUPPORT_PHONE}`;
  };

  const handleWhatsAppShare = () => {
    const text = formatShareText();
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank");
  };

  const handleCopyList = async () => {
    try {
      await navigator.clipboard.writeText(formatShareText());
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      alert("Unable to copy.");
    }
  };

  const handleDownloadPDF = () => {
    if (normalizedSlug === "satyanarayan-pooja") {
      window.open("/satyanarayan-pooja-samagri.pdf", "_blank");
    } else if (normalizedSlug === "griha-pravesh-puja") {
      window.open("/griha-pravesh-samagri.pdf", "_blank");
    } else {
      window.print();
    }
  };

  const bookWithSamagriUrl = `https://wa.me/91${SUPPORT_PHONE}?text=${encodeURIComponent(
    `Namaste PurohitSetu Team, I want to book a North Indian Hindi Pandit for ${pujaName} in ${locationName} WITH COMPLETE SAMAGRI KIT. Please share details.`
  )}`;

  const bookWithoutSamagriUrl = `https://wa.me/91${SUPPORT_PHONE}?text=${encodeURIComponent(
    `Namaste PurohitSetu Team, I want to book a North Indian Hindi Pandit for ${pujaName} in ${locationName} WITHOUT SAMAGRI (Ritual Guidance Only). Please confirm.`
  )}`;

  return (
    <section className="my-6 bg-white border-2 border-orange-300 rounded-2xl shadow-md overflow-hidden">
      {/* Clickable Toggle Header: See Puja Samagri List */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full bg-gradient-to-r from-orange-800 via-red-800 to-amber-800 text-white px-5 py-4 flex items-center justify-between text-left transition hover:brightness-105"
      >
        <div className="flex items-center gap-3">
          <span className="text-2xl">📜</span>
          <div>
            <h3 className="text-sm sm:text-base font-black tracking-wide">
              {isOpen ? "Hide Puja Samagri List" : "See Puja Samagri List (Verified Checklist)"}
            </h3>
            <p className="text-[11px] text-amber-200 font-medium">
              Click to view item quantities, PDF download, and WhatsApp share options
            </p>
          </div>
        </div>
        <span className="text-xl font-bold bg-white/20 w-8 h-8 rounded-full flex items-center justify-center shrink-0">
          {isOpen ? "▲" : "▼"}
        </span>
      </button>

      {/* Collapsible Content Area */}
      {isOpen && (
        <div className="p-4 sm:p-6 bg-[#FFFDF7] border-t border-amber-200">
          {/* Action Toolbar */}
          <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 mb-4 flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-700">
              Official PurohitSetu Checklist:
            </span>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleWhatsAppShare}
                className="px-3 py-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs flex items-center gap-1 transition"
              >
                <span>📤</span> Share WhatsApp
              </button>
              <button
                type="button"
                onClick={handleCopyList}
                className="px-3 py-1.5 rounded-lg bg-white hover:bg-orange-50 text-slate-800 border border-amber-300 font-bold text-xs transition"
              >
                {copied ? "✅ Copied!" : "📋 Copy List"}
              </button>
              <button
                type="button"
                onClick={handleDownloadPDF}
                className="px-3.5 py-1.5 rounded-lg bg-orange-700 hover:bg-orange-800 text-white font-bold text-xs flex items-center gap-1.5 transition shadow-xs"
              >
                <span>📥</span> Download PDF List
              </button>
            </div>
          </div>

          {/* Watermarked Table */}
          <div className="relative p-4 sm:p-6 bg-white rounded-xl border border-amber-300 shadow-inner">
            {/* Watermark Logo */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center opacity-[0.05] select-none overflow-hidden"
            >
              <span className="text-4xl sm:text-6xl font-black tracking-widest text-orange-950 uppercase">
                PUROHITSETU.IN
              </span>
              <span className="text-xs sm:text-sm font-bold tracking-[0.35em] text-slate-900 uppercase mt-1">
                PANDIT PARTNER
              </span>
            </div>

            <div className="relative z-10 text-center mb-4">
              <h4 className="text-xs sm:text-sm font-black bg-red-700 text-white px-3 py-1 rounded-lg uppercase inline-block">
                {samagriData.title}
              </h4>
              <p className="text-[11px] text-slate-600 font-semibold mt-1">
                {samagriData.subtitle}
              </p>
            </div>

            {/* Grid Table */}
            <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-1">
              {samagriData.items.map((row, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between px-3 py-2 border-b border-amber-100 text-xs hover:bg-amber-50/60 rounded"
                >
                  <span className="font-bold text-slate-900 pr-2">
                    {index + 1}. {row.item}
                  </span>
                  <span className="font-extrabold text-orange-900 bg-amber-100 px-2 py-0.5 rounded shrink-0">
                    {row.qty}
                  </span>
                </div>
              ))}
            </div>

            {samagriData.note && (
              <div className="relative z-10 mt-4 bg-amber-50 border border-amber-300 rounded-lg p-3 text-xs text-slate-800 font-medium">
                <strong className="text-orange-900">Note:</strong> {samagriData.note}
              </div>
            )}
          </div>

          {/* Booking CTAs */}
          <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <a
              href={bookWithSamagriUrl}
              target="_blank"
              rel="noreferrer"
              className="p-3 rounded-xl bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 text-white text-center shadow transition"
            >
              <span className="text-xs font-black block">🪔 Book Pandit WITH Samagri Kit</span>
              <span className="text-[10px] text-orange-100">Complete doorstep samagri delivery in Bengaluru</span>
            </a>
            <a
              href={bookWithoutSamagriUrl}
              target="_blank"
              rel="noreferrer"
              className="p-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-center shadow transition"
            >
              <span className="text-xs font-black block">📿 Book Pandit WITHOUT Samagri</span>
              <span className="text-[10px] text-emerald-100">You arrange items • Pandit ji guides rituals</span>
            </a>
          </div>
        </div>
      )}
    </section>
  );
}