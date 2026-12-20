"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabaseClient";
import { triggerNewBookingNotification } from "@/lib/notifyPandits";
import PujaSearchAndAdd from "@/components/PujaSearchAndAdd";
import {
  BENGALURU_LOCALITIES,
  RAW_PUJA_LIST,
  SUPPORT_EMAIL,
  SUPPORT_PHONE,
} from "@/data/pujas";

const EMERGENCY_SLUGS = [
  "antim-sanskar",
  "terahvin-shanti-shradh",
  "pitra-dosh-shanti",
  "rudrabhishek-pooja",
  "sundarkand-path",
];

export default function EmergencyPage() {
  const router = useRouter();

  const emergencyPujas = useMemo(() => {
    const bySlug = new Map(RAW_PUJA_LIST.map((p) => [p.slug, p]));
    return EMERGENCY_SLUGS.map((slug) => bySlug.get(slug)).filter(
      (p): p is NonNullable<typeof p> => Boolean(p)
    );
  }, []);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    pujaName: "Antim Sanskar (Antyesti Last Rites)",
    area: "Bengaluru",
    date: "",
    language: "Hindi",
    samagri: true,
    notes: "",
  });

  const [loading, setLoading] = useState(false);
  const [statusMsg, setStatusMsg] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const waUrgentMsg = encodeURIComponent(
    `URGENT: Namaste PurohitSetu Team, I need an emergency/same-day Pandit in Bengaluru.\n• Ritual: ${formData.pujaName}\n• Area: ${formData.area}\n• Date: ${formData.date || "Immediate / Today"}\n• Language: ${formData.language}`
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatusMsg(null);

    const pujaLabel = formData.notes.trim()
      ? `[EMERGENCY] ${formData.pujaName} (${formData.notes.trim()})`
      : `[EMERGENCY] ${formData.pujaName}`;

    try {
      const { error } = await supabase.from("bookings").insert([
        {
          name: formData.name,
          phone: formData.phone,
          puja_name: pujaLabel,
          language: formData.language,
          area: formData.area || "Bengaluru",
          location: formData.area || "Bengaluru",
          date: formData.date || new Date().toISOString().slice(0, 10),
          samagri: formData.samagri,
          status: "available",
        },
      ]);

      if (error) throw error;
      triggerNewBookingNotification(pujaLabel, formData.area || "Bengaluru");
      router.push("/thank-you");
    } catch (err: any) {
      setStatusMsg({
        type: "error",
        text:
          err?.message ||
          "Emergency booking submit nahi ho payi. Kripya seedha call ya WhatsApp karein.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="max-w-5xl mx-auto px-4 py-8 space-y-8">
      <div className="text-xs font-semibold text-orange-800 flex flex-wrap items-center gap-2">
        <Link href="/" className="hover:underline">
          Home
        </Link>
        <span>/</span>
        <Link href="/pooja" className="hover:underline">
          All Pujas
        </Link>
        <span>/</span>
        <span className="text-slate-700">Emergency &amp; Urgent Pandit</span>
      </div>

      {/* Hero Section */}
      <section className="bg-red-50 border-2 border-red-300 rounded-3xl p-6 sm:p-8 text-center space-y-4">
        <span className="inline-block bg-red-700 text-white text-[10px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider">
          24/7 Urgent Support • Bengaluru
        </span>
        <h1 className="text-2xl sm:text-4xl font-black text-slate-900">
          Emergency &amp; Same-Day Pandit Service
        </h1>
        <p className="text-sm text-slate-700 max-w-2xl mx-auto">
          Antim Sanskar, Terahvin Shanti, ya kisi bhi urgent puja ke liye neeche list se select karein, search karein, ya seedha 24/7 helpline par call/WhatsApp karein.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <a
            href={`tel:+91${SUPPORT_PHONE}`}
            className="px-6 py-3 rounded-xl bg-red-700 hover:bg-red-800 text-white font-black text-sm shadow"
          >
            Call Now: +91 {SUPPORT_PHONE}
          </a>
          <a
            href={`https://wa.me/91${SUPPORT_PHONE}?text=${waUrgentMsg}`}
            target="_blank"
            rel="noreferrer"
            className="px-6 py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-black text-sm shadow"
          >
            Urgent WhatsApp Chat
          </a>
        </div>
      </section>

      {/* Search + Add Missing Puja & See All Puja List */}
      <section className="bg-amber-50 border border-amber-200 rounded-3xl p-5 sm:p-6 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex-1">
            <PujaSearchAndAdd
              allPujas={RAW_PUJA_LIST.map((p) => ({ slug: p.slug, title: p.name }))}
            />
          </div>
          <Link
            href="/pooja"
            className="shrink-0 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-orange-600 via-amber-600 to-red-600 text-white font-black text-xs sm:text-sm shadow-sm hover:scale-[1.02] transition"
          >
            See All Puja List ({RAW_PUJA_LIST.length}) →
          </Link>
        </div>

        {/* Sirf 5 Main Emergency Pujas */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 pt-2">
          {emergencyPujas.map((puja) => (
            <div
              key={puja.id}
              className="bg-white border border-amber-200 rounded-2xl p-4 flex flex-col justify-between gap-3"
            >
              <div>
                <span className="text-[9px] font-extrabold uppercase text-orange-700">
                  {puja.category}
                </span>
                <h3 className="text-sm font-black text-slate-900 mt-0.5">{puja.name}</h3>
                <p className="text-xs text-slate-600 mt-1 line-clamp-2">{puja.desc}</p>
              </div>

              <div className="flex items-center justify-between gap-2 pt-2 border-t border-amber-100">
                <span className="text-xs font-black text-orange-800">
                  {puja.startingPrice}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setFormData((prev) => ({ ...prev, pujaName: puja.name }));
                      const el = document.getElementById("emergency-booking-form");
                      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
                    }}
                    className="text-[11px] font-bold px-2.5 py-1 rounded-lg bg-red-50 text-red-800 border border-red-200"
                  >
                    Select
                  </button>
                  <Link
                    href={
                      puja.slug === "antim-sanskar"
                        ? "/antim-sanskar"
                        : puja.slug === "terahvin-shanti-shradh"
                          ? "/terahvin-shanti-shradh"
                          : `/pooja/${puja.slug}`
                    }
                    className="text-[11px] font-bold px-2.5 py-1 rounded-lg bg-slate-900 text-amber-300"
                  >
                    Details
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Emergency Booking Form (Neeche) */}
      <section
        id="emergency-booking-form"
        className="bg-white border-2 border-red-300 rounded-3xl p-5 sm:p-7 shadow-sm space-y-4 scroll-mt-24"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-red-700">
              Priority Dispatch
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900">
              Emergency Booking Form
            </h2>
          </div>
          <span className="text-xs font-bold text-slate-600">
            Direct Supabase + Pandit Alert
          </span>
        </div>

        {statusMsg && (
          <div className="p-3 rounded-xl text-xs font-semibold bg-red-100 text-red-900 border border-red-300">
            {statusMsg.text}
          </div>
        )}

        <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <input
            type="text"
            required
            placeholder="Your Name *"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="px-3 py-2.5 rounded-xl border border-slate-300 text-slate-900"
          />
          <input
            type="tel"
            required
            placeholder="10-digit Mobile Number *"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            className="px-3 py-2.5 rounded-xl border border-slate-300 text-slate-900"
          />
          <select
            value={formData.pujaName}
            onChange={(e) => setFormData({ ...formData, pujaName: e.target.value })}
            className="px-3 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-900"
          >
            {emergencyPujas.map((p) => (
              <option key={p.id} value={p.name}>
                {p.name} ({p.startingPrice})
              </option>
            ))}
            {RAW_PUJA_LIST.filter((p) => !EMERGENCY_SLUGS.includes(p.slug)).map((p) => (
              <option key={p.id} value={p.name}>
                {p.name}
              </option>
            ))}
          </select>
          <select
            value={formData.area}
            onChange={(e) => setFormData({ ...formData, area: e.target.value })}
            className="px-3 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-900"
          >
            <option value="Bengaluru">Bengaluru (All Zones)</option>
            {BENGALURU_LOCALITIES.map((loc) => (
              <option key={loc} value={loc}>
                {loc}, Bengaluru
              </option>
            ))}
          </select>
          <input
            type="date"
            required
            value={formData.date}
            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
            className="px-3 py-2.5 rounded-xl border border-slate-300 text-slate-900"
          />
          <select
            value={formData.language}
            onChange={(e) => setFormData({ ...formData, language: e.target.value })}
            className="px-3 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-900"
          >
            <option value="Hindi">Hindi</option>
            <option value="Maithili">Maithili</option>
            <option value="Bhojpuri">Bhojpuri</option>
            <option value="Sanskrit">Sanskrit</option>
          </select>
          <input
            type="text"
            placeholder="Hospital / Crematorium / Apartment landmark (optional)"
            value={formData.notes}
            onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
            className="sm:col-span-2 px-3 py-2.5 rounded-xl border border-slate-300 text-slate-900"
          />
          <label className="sm:col-span-2 flex items-center gap-2 px-3 py-2.5 rounded-xl border border-amber-200 bg-amber-50 text-slate-800">
            <input
              type="checkbox"
              checked={formData.samagri}
              onChange={(e) => setFormData({ ...formData, samagri: e.target.checked })}
            />
            <span>Include Urgent Samagri Kit (where applicable)</span>
          </label>
          <button
            type="submit"
            disabled={loading}
            className="sm:col-span-2 py-3 rounded-xl bg-red-700 hover:bg-red-800 text-white font-black shadow disabled:opacity-50"
          >
            {loading ? "Dispatching Request..." : "Submit Emergency Pandit Request →"}
          </button>
        </form>
      </section>

      <section className="bg-white border border-amber-200 rounded-2xl p-5 space-y-3">
        <h2 className="text-base font-black text-slate-900">Areas Covered Across Bengaluru</h2>
        <div className="flex flex-wrap gap-1.5">
          {BENGALURU_LOCALITIES.map((loc) => (
            <span
              key={loc}
              className="text-[11px] font-semibold bg-amber-50 border border-amber-200 text-slate-800 px-2.5 py-1 rounded-lg"
            >
              {loc}
            </span>
          ))}
        </div>
        <p className="text-xs text-slate-500 pt-2">
          Support: +91 {SUPPORT_PHONE} • {SUPPORT_EMAIL}
        </p>
      </section>
    </main>
  );
}