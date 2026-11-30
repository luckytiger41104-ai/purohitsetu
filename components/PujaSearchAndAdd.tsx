"use client";

import React, { useState } from "react";

interface PujaItem {
  slug: string;
  title: string;
}

interface Props {
  allPujas: PujaItem[];
}

export default function PujaSearchAndAdd({ allPujas }: Props) {
  const [query, setQuery] = useState("");
  const [showAddModal, setShowAddModal] = useState(false);
  const [customPujaName, setCustomPujaName] = useState("");

  const filteredPujas = query.trim() === "" 
    ? [] 
    : allPujas.filter((p) => p.title.toLowerCase().includes(query.toLowerCase()));

  const handleCustomPujaSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customPujaName.trim()) return;

    // Dispatch a custom event or store in localStorage so the main booking form can pick it up instantly
    const formattedName = customPujaName.trim();
    localStorage.setItem("custom_selected_puja", formattedName);

    // Close modal and scroll to booking section with custom puja param
    setShowAddModal(false);
    const targetUrl = `/?puja=${encodeURIComponent(formattedName)}#booking-section`;
    window.location.href = targetUrl;
  };

  return (
    <div className="w-full max-w-2xl mx-auto my-4 relative">
      <div className="relative">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="🔍 Search pujas: 'Satyanarayan', 'Rudrabhishek', 'Vastu Shanti'..."
          className="w-full px-4 py-3.5 pl-11 rounded-2xl border-2 border-orange-300 bg-white text-sm shadow-sm focus:outline-none focus:border-orange-600 transition font-medium text-slate-800"
        />
        <span className="absolute left-4 top-4 text-orange-600 font-bold">ॐ</span>
      </div>

      {query.trim() !== "" && (
        <div className="absolute left-0 right-0 mt-2 bg-white border border-amber-300 rounded-2xl shadow-xl z-50 max-h-60 overflow-y-auto p-2">
          {filteredPujas.length > 0 ? (
            filteredPujas.map((puja) => (
              <a
                key={puja.slug}
                href={`/pandit/whitefield/${puja.slug}`}
                className="block px-4 py-2.5 hover:bg-orange-50 rounded-xl text-xs sm:text-sm font-bold text-slate-800 transition border-b border-amber-100/60 last:border-none flex items-center justify-between"
              >
                <span>🪔 {puja.title}</span>
                <span className="text-[10px] text-orange-700 bg-orange-100 px-2 py-0.5 rounded-md">View Samagri →</span>
              </a>
            ))
          ) : (
            <div className="p-4 text-center">
              <p className="text-xs text-slate-600 mb-2">
                No matching puja found for <strong>&quot;{query}&quot;</strong>.
              </p>
              <button
                type="button"
                onClick={() => {
                  setCustomPujaName(query);
                  setShowAddModal(true);
                }}
                className="px-4 py-2 bg-orange-700 hover:bg-orange-800 text-white rounded-xl text-xs font-bold shadow transition"
              >
                ➕ Add &quot;{query}&quot; to Booking Form
              </button>
            </div>
          )}
        </div>
      )}

      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border-2 border-orange-300 p-6 max-w-md w-full shadow-2xl">
            <h3 className="text-base font-black text-slate-900 mb-1">
              Add Custom Puja / Ritual
            </h3>
            <p className="text-xs text-slate-600 mb-4">
              Your desired ritual is not currently in our standard directory. Enter the name below to proceed with booking:
            </p>

            <form onSubmit={handleCustomPujaSubmit} className="space-y-3">
              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  Puja / Ritual Name
                </label>
                <input
                  type="text"
                  value={customPujaName}
                  onChange={(e) => setCustomPujaName(e.target.value)}
                  required
                  className="w-full px-3 py-2.5 rounded-xl border border-amber-300 text-xs font-semibold text-slate-900 focus:outline-none focus:border-orange-600"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-orange-700 hover:bg-orange-800 text-white font-bold text-xs shadow"
                >
                  Proceed to Book with this Puja →
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}