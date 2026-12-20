import Image from "next/image";
import Link from "next/link";
import { RAW_PUJA_LIST } from "@/data/pujas";

export const metadata = {
  title: "All Vedic Pujas & Sanskars in Bengaluru | PurohitSetu",
  description:
    "Browse all 39 North Indian Vedic Pujas, Hawans, Sanskars, Dosh Nivaran, and Shradh rituals in Bengaluru with transparent dakshina.",
};

export default function AllPujasPage() {
  return (
    <main className="max-w-7xl mx-auto px-4 py-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="text-[10px] font-extrabold uppercase tracking-widest text-orange-700">
            Complete Directory ({RAW_PUJA_LIST.length} Pujas)
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 mt-0.5">
            All Puja Services in Bengaluru
          </h1>
        </div>
        <Link
          href="/emergency"
          className="px-4 py-2 rounded-xl bg-red-700 text-white text-xs font-extrabold"
        >
          24/7 Emergency Pandit →
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {RAW_PUJA_LIST.map((puja) => (
          <Link
            key={puja.id}
            href={`/pooja/${puja.slug}`}
            className="bg-white rounded-2xl border border-amber-200 overflow-hidden shadow-xs hover:shadow-md hover:border-orange-400 transition flex flex-col"
          >
            <div className="relative aspect-[16/10] w-full bg-amber-100">
              <Image
                src={puja.img}
                alt={puja.seoKeyword}
                fill
                className="object-cover"
              />
            </div>
            <div className="p-4 flex-1 flex flex-col justify-between gap-2">
              <div>
                <span className="text-[9px] font-extrabold text-orange-700 uppercase">
                  {puja.category}
                </span>
                <h2 className="text-sm font-black text-slate-900 mt-0.5">
                  {puja.name}
                </h2>
              </div>
              <div className="flex items-center justify-between text-xs pt-2 border-t border-amber-100">
                <span className="font-black text-orange-800">{puja.startingPrice}</span>
                <span className="font-bold text-slate-600">{puja.duration}</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}