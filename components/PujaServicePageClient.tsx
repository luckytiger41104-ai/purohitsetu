"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabaseClient";
import { triggerNewBookingNotification } from "@/lib/notifyPandits";
import SamagriListSection from "@/components/SamagriListSection";
import {
  BENGALURU_LOCALITIES,
  PujaItem,
  SUPPORT_EMAIL,
  SUPPORT_PHONE,
} from "@/data/pujas";

interface PujaServicePageClientProps {
  puja: PujaItem;
}

export default function PujaServicePageClient({ puja }: PujaServicePageClientProps) {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    area: "Bengaluru",
    date: "",
    language: "Hindi",
    samagri: true,
  });
  const [loading, setLoading] = useState(false);
  const [statusMsg, setStatusMsg] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const isAntimSanskar = puja.slug === "antim-sanskar";
  const isTerahvin = puja.slug === "terahvin-shanti-shradh";

  const handleWhatsApp = (customNote?: string) => {
    const msg =
      customNote ||
      `Namaste PurohitSetu Team, I need ${puja.name} in Bengaluru.\n• Area: ${formData.area}\n• Date: ${formData.date || "Urgent / Muhurat"}\n• Language: ${formData.language}\n• Samagri Kit: ${formData.samagri ? "Yes" : "No"}`;
    window.open(`https://wa.me/91${SUPPORT_PHONE}?text=${encodeURIComponent(msg)}`, "_blank");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatusMsg(null);

    try {
      const { error } = await supabase.from("bookings").insert([
        {
          name: formData.name,
          phone: formData.phone,
          puja_name: puja.name,
          language: formData.language,
          area: formData.area || "Bengaluru",
          location: formData.area || "Bengaluru",
          date: formData.date,
          samagri: formData.samagri,
          status: "available",
        },
      ]);

      if (error) throw error;
      triggerNewBookingNotification(puja.name, formData.area || "Bengaluru");
      router.push("/thank-you");
    } catch (err: any) {
      setStatusMsg({
        type: "error",
        text: err?.message || "Booking submit nahi ho payi. Kripya dubara try karein.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="max-w-5xl mx-auto px-4 py-8 space-y-8">
      <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-orange-800">
        <Link href="/" className="hover:underline">Home</Link>
        <span>/</span>
        <span className="text-slate-700">{puja.name}</span>
      </div>

      <section className="bg-white rounded-3xl border border-amber-200 p-5 sm:p-7 shadow-sm grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
        <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden bg-amber-100">
          <Image
            src={puja.img}
            alt={puja.seoKeyword}
            fill
            priority
            className="object-cover"
          />
        </div>
        <div className="space-y-3">
          <span className="inline-block text-[10px] font-extrabold uppercase tracking-wider bg-orange-100 text-orange-900 px-2.5 py-1 rounded-full">
            {puja.category} • {puja.tag}
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900">
            {puja.name} in Bengaluru
          </h1>
          <p className="text-sm text-slate-700 leading-relaxed">{puja.desc}</p>
          <p className="text-xs text-slate-600 italic bg-amber-50 border border-amber-200 rounded-xl p-3">
            &ldquo;{puja.mahatva}&rdquo;
          </p>
          <div className="flex flex-wrap gap-2 pt-1">
            <a
              href={`tel:+91${SUPPORT_PHONE}`}
              className="px-4 py-2.5 rounded-xl bg-orange-700 text-white text-xs font-extrabold"
            >
              Call +91 {SUPPORT_PHONE}
            </a>
            <button
              type="button"
              onClick={() => handleWhatsApp()}
              className="px-4 py-2.5 rounded-xl bg-emerald-700 text-white text-xs font-extrabold"
            >
              WhatsApp Booking
            </button>
          </div>
        </div>
      </section>

      {isAntimSanskar && (
        <section className="bg-amber-50 border-2 border-amber-300 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-base font-black text-slate-900">
              Terahvin Shanti Shradh Combo &amp; ₹5,000 Adjustment
            </h2>
            <p className="text-xs text-slate-700">
              Antim Sanskar ke baad 13th-day rituals ke liye hamara Terahvin Shanti Shradh page dekhein—combo offer mein ₹5,000 adjustment/refund ka rule apply hota hai.
            </p>
          </div>
          <Link
            href="/terahvin-shanti-shradh"
            className="shrink-0 px-4 py-2.5 rounded-xl bg-slate-900 text-amber-300 text-xs font-extrabold text-center"
          >
            Open Terahvin Page →
          </Link>
        </section>
      )}

      {isTerahvin && (
        <section className="bg-amber-50 border-2 border-amber-300 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-base font-black text-slate-900">
              Antim Sanskar Se Link &amp; Combo Note
            </h2>
            <p className="text-xs text-slate-700">
              Agar aapne Antim Sanskar package liya tha, toh ₹5,000 combo adjustment/refund details ke liye Antim Sanskar page aur Acharya consultation check karein.
            </p>
          </div>
          <Link
            href="/antim-sanskar"
            className="shrink-0 px-4 py-2.5 rounded-xl bg-slate-900 text-amber-300 text-xs font-extrabold text-center"
          >
            View Antim Sanskar →
          </Link>
        </section>
      )}

      <section className="bg-white rounded-3xl border border-amber-200 p-5 sm:p-7 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-black text-slate-900">Packages &amp; Dakshina</h2>
          <span className="text-xs font-extrabold bg-orange-100 text-orange-800 px-3 py-1 rounded-full">
            Starting: {puja.startingPrice} • {puja.duration}
          </span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {puja.tiers.map((tier, idx) => (
            <div key={idx} className="border border-amber-200 rounded-2xl p-4 bg-[#FFFDF7] flex flex-col justify-between gap-3">
              <div>
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-sm font-bold text-slate-900">{tier.name}</h3>
                  <span className="text-xs font-black text-orange-700 shrink-0">{tier.price}</span>
                </div>
                <p className="text-xs text-slate-600 mt-1">{tier.benefit}</p>
              </div>
              <button
                type="button"
                onClick={() =>
                  handleWhatsApp(
                    `Namaste Acharya ji, I want ${puja.name} (${tier.name} - ${tier.price}) in Bengaluru.`
                  )
                }
                className="w-full py-2 rounded-xl bg-emerald-700 text-white text-xs font-bold"
              >
                Book / Discuss on WhatsApp
              </button>
            </div>
          ))}
        </div>
        <SamagriListSection serviceSlug={puja.slug} pujaName={puja.name} locationName="Bengaluru" />
      </section>

      <section className="bg-white rounded-3xl border-2 border-orange-300 p-5 sm:p-7 space-y-4">
        <h2 className="text-xl font-black text-slate-900">Book {puja.name} in Bengaluru</h2>
        {statusMsg && (
          <div className="p-3 rounded-xl text-xs font-semibold bg-red-100 text-red-900 border border-red-300">
            {statusMsg.text}
          </div>
        )}
        <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <input
            type="text"
            required
            placeholder="Your Name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="px-3 py-2.5 rounded-xl border border-slate-300"
          />
          <input
            type="tel"
            required
            placeholder="10-digit Phone Number"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            className="px-3 py-2.5 rounded-xl border border-slate-300"
          />
          <select
            value={formData.area}
            onChange={(e) => setFormData({ ...formData, area: e.target.value })}
            className="px-3 py-2.5 rounded-xl border border-slate-300 bg-white"
          >
            <option value="Bengaluru">Bengaluru (All Areas)</option>
            {BENGALURU_LOCALITIES.map((loc) => (
              <option key={loc} value={loc}>{loc}, Bengaluru</option>
            ))}
          </select>
          <input
            type="date"
            required
            value={formData.date}
            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
            className="px-3 py-2.5 rounded-xl border border-slate-300"
          />
          <select
            value={formData.language}
            onChange={(e) => setFormData({ ...formData, language: e.target.value })}
            className="px-3 py-2.5 rounded-xl border border-slate-300 bg-white"
          >
            <option value="Hindi">Hindi</option>
            <option value="Maithili">Maithili</option>
            <option value="Bhojpuri">Bhojpuri</option>
            <option value="Sanskrit">Sanskrit</option>
          </select>
          <label className="flex items-center gap-2 px-3 py-2.5 rounded-xl border border-amber-200 bg-amber-50">
            <input
              type="checkbox"
              checked={formData.samagri}
              onChange={(e) => setFormData({ ...formData, samagri: e.target.checked })}
            />
            <span>Include Samagri Kit</span>
          </label>
          <button
            type="submit"
            disabled={loading}
            className="sm:col-span-2 py-3 rounded-xl bg-gradient-to-r from-red-600 to-orange-600 text-white font-black"
          >
            {loading ? "Submitting..." : `Confirm ${puja.name} Booking`}
          </button>
        </form>
        <p className="text-[11px] text-slate-500">
          Support: +91 {SUPPORT_PHONE} • {SUPPORT_EMAIL}
        </p>
      </section>
    </main>
  );
}