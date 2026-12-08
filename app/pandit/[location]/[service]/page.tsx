import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PUJA_PRICING_DATA } from "@/lib/pujaPricing";

interface LocalityDetails {
  name: string;
  nearby: string[];
  panditCount: string;
  reachTime: string;
  popularApartments: string[];
  localSamagriNote: string;
}

const ALL_LOCALITIES: Record<string, LocalityDetails> = {
  whitefield: {
    name: "Whitefield",
    nearby: ["marathahalli", "bellandur", "kr-puram", "sarjapur-road"],
    panditCount: "14+ Certified Acharyas",
    reachTime: "Within 30–45 Mins",
    popularApartments: ["Prestige Shantiniketan", "Brigade Cosmopolis", "Godrej United", "Assetz Marq"],
    localSamagriNote: "Low-smoke Vedic hawan samidha and fire-safety approved brass hawan kunds customized for high-rise balconies.",
  },
  "hsr-layout": {
    name: "HSR Layout",
    nearby: ["koramangala", "bellandur", "btm-layout", "sarjapur-road"],
    panditCount: "11+ Certified Acharyas",
    reachTime: "Within 25–35 Mins",
    popularApartments: ["Sobha Classic", "Purva Vantage", "Salarpuria Serenity", "NCC Urban"],
    localSamagriNote: "Balcony-friendly hawan setups organized with pure organic desi cow ghee and dry mango wood.",
  },
  koramangala: {
    name: "Koramangala",
    nearby: ["hsr-layout", "indiranagar", "btm-layout", "jayanagar"],
    panditCount: "10+ Certified Acharyas",
    reachTime: "Within 20–30 Mins",
    popularApartments: ["Raheja Residency", "Adarsh Rhythm", "Prestige St. Johns", "Mantri Classic"],
    localSamagriNote: "Fresh Shodashopachara flowers and organic Bilva leaves pre-sourced directly for your ritual.",
  },
  indiranagar: {
    name: "Indiranagar",
    nearby: ["koramangala", "marathahalli", "hebbal", "malleshwaram"],
    panditCount: "8+ Certified Acharyas",
    reachTime: "Within 25–40 Mins",
    popularApartments: ["Defiance Horizon", "Prestige Acropolis", "Chaitanya Samarpan", "Gopalan Grandeur"],
    localSamagriNote: "Customized muhurat analysis performed using Yajman Nakshatra and Panchang calculations.",
  },
  "electronic-city": {
    name: "Electronic City",
    nearby: ["hsr-layout", "bannerghatta-road", "btm-layout", "sarjapur-road"],
    panditCount: "12+ Certified Acharyas",
    reachTime: "Within 35–45 Mins",
    popularApartments: ["Ajmera Infinity", "Godrej E-City", "Salarpuria Sattva Greenage", "Prestige Sunrise Park"],
    localSamagriNote: "Punctual early-morning Brahma Muhurat arrival guaranteed for IT professionals.",
  },
  marathahalli: {
    name: "Marathahalli",
    nearby: ["whitefield", "bellandur", "indiranagar", "kr-puram"],
    panditCount: "15+ Certified Acharyas",
    reachTime: "Within 20–30 Mins",
    popularApartments: ["Purva Riviera", "Rohan Viti", "Sowparnika Flamenco", "Divyasree Republic"],
    localSamagriNote: "Authentic North Indian vidhi in Maithili, Hindi, and Bhojpuri with complete samagri kit.",
  },
  "sarjapur-road": {
    name: "Sarjapur Road",
    nearby: ["bellandur", "hsr-layout", "whitefield", "electronic-city"],
    panditCount: "13+ Certified Acharyas",
    reachTime: "Within 30–40 Mins",
    popularApartments: ["Prestige Lakeside Habitat", "Assetz 63 East", "Godrej 24", "SJR Parkway Homes"],
    localSamagriNote: "Dedicated portable Hawan Kund and Ganga water arranged for villa and apartment handovers.",
  },
  bellandur: {
    name: "Bellandur",
    nearby: ["marathahalli", "sarjapur-road", "hsr-layout", "whitefield"],
    panditCount: "9+ Certified Acharyas",
    reachTime: "Within 25–35 Mins",
    popularApartments: ["Sobha Jasmine", "Adarsh Palm Retreat", "DN Oxford", "Mantri Espana"],
    localSamagriNote: "Complete samagri carried by our purohits; yajman provides only basic household utensils.",
  },
  "jp-nagar": {
    name: "JP Nagar",
    nearby: ["jayanagar", "btm-layout", "bannerghatta-road", "kanakapura-road"],
    panditCount: "9+ Certified Acharyas",
    reachTime: "Within 25–35 Mins",
    popularApartments: ["Brigade Millennium", "Purva Coronation", "Sobha Opal", "Elita Promenade"],
    localSamagriNote: "Scriptural Dosh Nivaran and Hawans performed with authentic Navagraha samidha herbs.",
  },
  jayanagar: {
    name: "Jayanagar",
    nearby: ["jp-nagar", "btm-layout", "koramangala", "rajajinagar"],
    panditCount: "8+ Certified Acharyas",
    reachTime: "Within 25–35 Mins",
    popularApartments: ["Jayanagar 4th Block Homes", "Brigade Petunia", "Prestige Botanique", "Mantri Flora"],
    localSamagriNote: "Traditional Vedic pronunciation with detailed Hindi meaning for younger family members.",
  },
  hebbal: {
    name: "Hebbal",
    nearby: ["yelahanka", "malleshwaram", "indiranagar", "kr-puram"],
    panditCount: "9+ Certified Acharyas",
    reachTime: "Within 30–40 Mins",
    popularApartments: ["Godrej Woodsman Estate", "L&T Raintree Boulevard", "Prestige Misty Waters", "Brigade Caladium"],
    localSamagriNote: "Fast transit connectivity via Bellary Road ensuring timely arrival on all auspicious tithis.",
  },
  yelahanka: {
    name: "Yelahanka",
    nearby: ["hebbal", "malleshwaram", "kr-puram", "rajajinagar"],
    panditCount: "7+ Certified Acharyas",
    reachTime: "Within 35–45 Mins",
    popularApartments: ["Prestige Garden Bay", "Purva Venezia", "NCC Urban Aster", "Godrej Avenues"],
    localSamagriNote: "Spacious villa setups and community hall yagyas conducted with full Shastric paraphernalia.",
  },
  "btm-layout": {
    name: "BTM Layout",
    nearby: ["hsr-layout", "koramangala", "jp-nagar", "jayanagar"],
    panditCount: "10+ Certified Acharyas",
    reachTime: "Within 20–30 Mins",
    popularApartments: ["Umiya Oasis", "BTM Stage 2 Residences", "Salarpuria Sattva Melody", "Mantri Terrace"],
    localSamagriNote: "Convenient same-day booking options available for urgent muhurats.",
  },
  "bannerghatta-road": {
    name: "Bannerghatta Road",
    nearby: ["jp-nagar", "btm-layout", "electronic-city", "kanakapura-road"],
    panditCount: "8+ Certified Acharyas",
    reachTime: "Within 30–40 Mins",
    popularApartments: ["Mantri Pinnacle", "Valmark Apas", "Hulimavu Lake View Homes", "Purva Panorama"],
    localSamagriNote: "Authentic Til-Tarpan and sacred herbs sourced for peace and ancestral blessings.",
  },
  malleshwaram: {
    name: "Malleshwaram",
    nearby: ["rajajinagar", "hebbal", "indiranagar", "jayanagar"],
    panditCount: "7+ Certified Acharyas",
    reachTime: "Within 25–35 Mins",
    popularApartments: ["Salarpuria Sattva Luxuria", "Brigade Gateway", "Mantri Greens", "Renaissance Temple Bells"],
    localSamagriNote: "Traditional Vedic vidhi accompanied by precise planetary peace mantras.",
  },
  rajajinagar: {
    name: "Rajajinagar",
    nearby: ["malleshwaram", "jayanagar", "hebbal", "jp-nagar"],
    panditCount: "8+ Certified Acharyas",
    reachTime: "Within 25–35 Mins",
    popularApartments: ["Phoenix One Bangalore West", "Sobha Indraprastha", "Brigade Gateway Annex", "Purva Sunflower"],
    localSamagriNote: "Complete brass and copper ritual utensils provided with verified unadulterated ghee.",
  },
  "kanakapura-road": {
    name: "Kanakapura Road",
    nearby: ["jp-nagar", "bannerghatta-road", "jayanagar", "btm-layout"],
    panditCount: "8+ Certified Acharyas",
    reachTime: "Within 35–45 Mins",
    popularApartments: ["Brigade Meadows", "Mantri Tranquil", "Godrej Eternity", "Purva Highland"],
    localSamagriNote: "Environmentally conscious hawan rituals using organic guggal, loban, and samidha.",
  },
  "kr-puram": {
    name: "KR Puram",
    nearby: ["whitefield", "marathahalli", "hebbal", "bellandur"],
    panditCount: "11+ Certified Acharyas",
    reachTime: "Within 25–35 Mins",
    popularApartments: ["Salarpuria Sattva Celesta", "Monarch Aqua", "Brigade Buena Vista", "Pashmina Waterfront"],
    localSamagriNote: "Early morning Brahma Muhurat Griha Pravesh readiness across Old Madras Road societies.",
  },
};

const SERVICE_NAMES: Record<string, string> = {
  "annaprasan-sanskar-pooja": "Annaprashan Sanskar (First Rice Feeding)",
  "antim-sanskar": "Antim Sanskar (Antyesti Last Rites)",
  "bagulamukhi-anushthan": "Bagalamukhi Anushthan & Hawan",
  "bhoomi-pooja": "Bhoomi Pooja & Foundation Consecration",
  "birthday-ayushya-hawan": "Birthday Ayushya Hawan & Blessing",
  "dhanteras-pooja": "Dhanteras & Lord Dhanvantari Puja",
  "diwali-pooja": "Diwali Maha Lakshmi-Ganesh Pujan",
  "durgasaptsati-path": "Durga Saptashati Path & Pujan",
  "ekadashi-udyapan": "Ekadashi Vrat Udyapan Ceremony",
  "engagement-pooja": "Engagement (Sagai) & Ring Ceremony",
  "gandmool-nakshatra-shanti-pooja": "Gandmool Nakshatra Shanti Pooja",
  "godh-bharai-pooja": "Godh Bharai / Seemantam Blessing",
  "griha-pravesh-puja": "Griha Pravesh & Vastu Shanti Puja",
  "grihpravesh-puja": "Griha Pravesh & Vastu Shanti Puja",
  "kaal-sarp-dosh-pooja": "Kaal Sarp Dosh Nivaran Hawan",
  "karnabhed-sanskar": "Karnavedha Sanskar (Ear Piercing)",
  "mangal-dosh-shanti": "Mangal Dosh Shanti & Hawan",
  "mangalvari-udyapan": "Mangalvari Vrat Udyapan Ceremony",
  "manglik-dosh-shanti-pooja": "Manglik Dosh Shanti Pooja",
  "marriage-pooja": "Marriage (Vedic Vivah Sanskar)",
  "mundan-sanskar": "Mundan Sanskar (Chudakarana Ceremony)",
  "murti-pranpratistha": "Murti Pranapratishtha & Temple Consecration",
  "namkaran-sanskar": "Namkaran Sanskar (Naming Ceremony)",
  "namsanskar-special": "Namkaran Sanskar Special Vidhi",
  "navchandi-hawan": "Navchandi Mahayagya & Hawan",
  "navratri-pooja": "Navratri Ghatasthapana & Devi Pujan",
  "pitra-dosh-shanti": "Pitra Dosh & Tarpan Shanti",
  "pradosh-varat-udyapan": "Pradosh Vrat Udyapan & Shiva Pujan",
  "ramayana-path": "Ramayana (Ramcharitmanas) Akhand Path",
  "rudrabhishek-pooja": "Rudrabhishek Pooja & Shiva Hawan",
  "santan-gopal-jap-and-pooja": "Santan Gopal Japa, Hawan & Pooja",
  "satyanarayan-pooja": "Satyanarayan Bhagwan Katha & Puja",
  "sudarshan-anushthan": "Sudarshan Homa & Maha Anushthan",
  "sundarkand-path": "Sundarkand Recitation & Hawan",
  "terahvin-shanti-shradh": "Terahvin (13th Day) Shanti Shradh Ceremony",
  "upnayan-sanskar": "Upanayana (Janeu) Sanskar Ceremony",
  "vahan-pooja": "Vahan Puja (Vehicle Blessing Ceremony)",
  "vastu-shanti-pooja": "Vastu Shanti & Dosha Nivaran Puja",
  "vishnu-sahasranam-path": "Vishnu Sahasranama Path & Hawan",
  "vrihaspati-udyapan": "Vrihaspati (Jupiter) Vrat Udyapan",
};

const SUPPORT_PHONE = "9449871293";

function formatServiceName(slug: string): string {
  if (SERVICE_NAMES[slug]) return SERVICE_NAMES[slug];
  return slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export async function generateStaticParams() {
  const paths: { location: string; service: string }[] = [];
  Object.keys(ALL_LOCALITIES).forEach((location) => {
    Object.keys(SERVICE_NAMES).forEach((service) => {
      paths.push({ location, service });
    });
  });
  return paths;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ location: string; service: string }>;
}): Promise<Metadata> {
  const resolvedParams = await params;
  const locKey = resolvedParams.location?.toLowerCase() || "";
  const servKey = resolvedParams.service?.toLowerCase() || "";

  const locData = ALL_LOCALITIES[locKey];
  const serviceTitle = formatServiceName(servKey);
  const pricingInfo = PUJA_PRICING_DATA[servKey];

  if (!locData) return {};

  const priceSnippet = pricingInfo
    ? ` Dakshina starts at ${pricingInfo.startingPrice} (${pricingInfo.duration}).`
    : "";

  return {
    title: `North Indian Pandit in Bengaluru for ${serviceTitle} in ${locData.name} | PurohitSetu`,
    description: `Book a North Indian Pandit in Bengaluru for ${serviceTitle} in ${locData.name}. Covers Satyanarayan Katha, Vahan Puja, Sundarkand Path, Antim Sanskar & Vivah Sanskar.${priceSnippet} Serving ${locData.popularApartments.slice(0, 3).join(", ")} with ${locData.reachTime} reach time.`,
    alternates: {
      canonical: `https://www.purohitsetu.in/pandit/${locKey}/${servKey}`,
    },
  };
}

export default async function HyperlocalServicePage({
  params,
}: {
  params: Promise<{ location: string; service: string }>;
}) {
  const resolvedParams = await params;
  const locKey = resolvedParams.location?.toLowerCase() || "";
  const servKey = resolvedParams.service?.toLowerCase() || "";

  const locData = ALL_LOCALITIES[locKey];
  if (!locData) {
    notFound();
  }

  const serviceTitle = formatServiceName(servKey);
  const pricingInfo = PUJA_PRICING_DATA[servKey];
  const bookingUrlWithParams = `/?puja=${encodeURIComponent(serviceTitle)}&area=${encodeURIComponent(locData.name)}#booking-section`;

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://www.purohitsetu.in",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: `North Indian Pandit in Bengaluru (${locData.name})`,
        item: `https://www.purohitsetu.in/pandit/${locKey}`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: `${serviceTitle} in ${locData.name}, Bengaluru`,
        item: `https://www.purohitsetu.in/pandit/${locKey}/${servKey}`,
      },
    ],
  };

  const numericLowPrice = pricingInfo?.startingPrice.replace(/[^0-9]/g, "");

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `North Indian Pandit in Bengaluru for ${serviceTitle} in ${locData.name}`,
    serviceType: serviceTitle,
    provider: { "@id": "https://www.purohitsetu.in/#organization" },
    areaServed: { "@type": "Place", name: `${locData.name}, Bengaluru, Karnataka` },
    availableLanguage: ["Hindi", "Sanskrit", "Maithili", "Bhojpuri"],
    ...(pricingInfo && numericLowPrice
      ? {
          offers: {
            "@type": "AggregateOffer",
            priceCurrency: "INR",
            lowPrice: numericLowPrice,
            offerCount: pricingInfo.tiers.length,
          },
        }
      : {}),
  };

  const faqSchema = pricingInfo
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: `What is the Dakshina or cost for ${serviceTitle} with a North Indian Pandit in Bengaluru (${locData.name})?`,
            acceptedAnswer: {
              "@type": "Answer",
              text: `${serviceTitle} in ${locData.name}, Bengaluru starts from ${pricingInfo.startingPrice} and typically takes ${pricingInfo.duration}. Options are available both without samagri and with complete puja samagri brought by our North Indian Pandit in Bengaluru. Final Dakshina can be discussed directly with our Head Acharya.`,
            },
          },
          {
            "@type": "Question",
            name: `Does the North Indian Pandit in Bengaluru bring Puja Samagri for ${serviceTitle}, Satyanarayan Katha, Vahan Puja, Sundarkand Path, Antim Sanskar, or Vivah Sanskar in ${locData.name}?`,
            acceptedAnswer: {
              "@type": "Answer",
              text: `Yes, PurohitSetu offers both 'Without Samagri' and 'With Samagri' packages in ${locData.name}, Bengaluru for ${serviceTitle}, Satyanarayan Katha, Vahan Puja, Sundarkand Path, Antim Sanskar, and Vivah Sanskar. ${locData.localSamagriNote}`,
            },
          },
        ],
      }
    : null;

  const pageSchema = {
    "@context": "https://schema.org",
    "@graph": [breadcrumbSchema, serviceSchema, ...(faqSchema ? [faqSchema] : [])],
  };

  return (
    <div className="min-h-screen bg-[#FFFDF7] text-slate-900 font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }}
      />

      {/* HEADER */}
      <header className="bg-white/95 backdrop-blur-md border-b border-amber-200 sticky top-0 z-40 px-4 py-3">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Link href="/" className="text-lg font-black text-slate-900 tracking-tight flex items-center gap-1.5">
            <span className="w-8 h-8 rounded-lg bg-orange-600 text-white flex items-center justify-center text-sm font-bold">
              ॐ
            </span>
            Purohit<span className="text-orange-700">Setu</span>
          </Link>
          <div className="flex items-center gap-2">
            <a
              href={`https://wa.me/91${SUPPORT_PHONE}?text=${encodeURIComponent(
                `Namaste, I want to book a North Indian Pandit in Bengaluru for ${serviceTitle} in ${locData.name}.`
              )}`}
              target="_blank"
              rel="noreferrer"
              className="bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold px-3 py-1.5 rounded-xl shadow transition"
            >
              💬 WhatsApp
            </a>
            <Link
              href={bookingUrlWithParams}
              className="bg-orange-700 hover:bg-orange-800 text-white text-xs font-bold px-3 py-1.5 rounded-xl shadow transition"
            >
              Book Hindi Pandit
            </Link>
          </div>
        </div>
      </header>

      {/* BREADCRUMB */}
      <nav className="max-w-6xl mx-auto px-4 py-3 text-xs text-slate-500" aria-label="Breadcrumb">
        <ol className="flex items-center gap-1.5 flex-wrap">
          <li>
            <Link href="/" className="hover:text-orange-700">Home</Link>
          </li>
          <li>/</li>
          <li>
            <Link href={`/pandit/${locKey}`} className="hover:text-orange-700">
              North Indian Pandit in Bengaluru ({locData.name})
            </Link>
          </li>
          <li>/</li>
          <li className="font-semibold text-slate-900">
            {serviceTitle} in {locData.name}, Bengaluru
          </li>
        </ol>
      </nav>

      {/* HERO SECTION WITH DYNAMIC HYPERLOCAL KEYWORDS */}
      <section className="max-w-5xl mx-auto px-4 py-8 text-center">
        <div className="flex flex-wrap items-center justify-center gap-2 mb-3">
          <span className="inline-block bg-orange-100 text-orange-950 border border-orange-300 text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">
            🚩 North Indian Pandit in Bengaluru • {locData.name}
          </span>
          <span className="inline-block bg-amber-100 text-amber-950 border border-amber-300 text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">
            👥 {locData.panditCount}
          </span>
          {pricingInfo && (
            <span className="inline-block bg-emerald-100 text-emerald-950 border border-emerald-300 text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">
              ⏱️ Duration: {pricingInfo.duration} • From {pricingInfo.startingPrice}
            </span>
          )}
        </div>

        <h1 className="text-2xl sm:text-4xl font-black text-slate-900 leading-tight mb-3">
          North Indian Pandit in Bengaluru for <span className="text-orange-700">{serviceTitle}</span> in {locData.name}
        </h1>
        <p className="text-xs sm:text-sm text-slate-700 max-w-2xl mx-auto leading-relaxed mb-6">
          Book a North Indian Pandit in Bengaluru for {serviceTitle} as well as Satyanarayan Katha, Vahan Puja, Sundarkand Path, Antim Sanskar, and Vivah Sanskar across {locData.name}, Bengaluru. 100% Shastric Vidhi, verified Hawan Samagri kit, and flexible Dakshina consultation.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            href={bookingUrlWithParams}
            className="px-5 py-2.5 rounded-xl bg-orange-700 hover:bg-orange-800 text-white font-bold text-xs shadow transition"
          >
            📅 Schedule {serviceTitle} in Bengaluru
          </Link>
          <a
            href={`tel:+91${SUPPORT_PHONE}`}
            className="px-5 py-2.5 rounded-xl bg-white border border-orange-300 text-orange-950 font-bold text-xs shadow hover:bg-orange-50 transition"
          >
            📞 Helpline: +91 {SUPPORT_PHONE}
          </a>
        </div>
      </section>

      {/* TRANSPARENT DAKSHINA, PACKAGES & WHATSAPP BARGAIN SECTION */}
      {pricingInfo && (
        <section className="max-w-5xl mx-auto px-4 mb-6">
          <div className="bg-white rounded-2xl border border-amber-300 p-5 sm:p-6 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-3 border-b border-amber-100">
              <div>
                <h2 className="text-base sm:text-lg font-black text-slate-900">
                  🪔 North Indian Pandit in Bengaluru Dakshina &amp; Packages for {serviceTitle} in {locData.name}
                </h2>
                <p className="text-[11px] text-slate-600">
                  Typical Ritual Duration: <strong>{pricingInfo.duration}</strong> • Starting Dakshina: <strong>{pricingInfo.startingPrice}</strong>
                </p>
              </div>
              <span className="text-[11px] bg-orange-100 text-orange-950 border border-orange-200 px-3 py-1 rounded-full font-bold">
                💬 Flexible Dakshina on Call/WhatsApp
              </span>
            </div>

            <div className="space-y-3">
              {pricingInfo.tiers.map((tier, idx) => {
                const whatsappMsg = encodeURIComponent(
                  `Namaste Acharya ji, I want to book a North Indian Pandit in Bengaluru for ${serviceTitle} in ${locData.name}.\nSelected Package: ${tier.name} (${tier.price}).\nPlease share muhurat availability and finalize Dakshina.`
                );
                const whatsappHref = `https://wa.me/91${SUPPORT_PHONE}?text=${whatsappMsg}`;

                return (
                  <div
                    key={idx}
                    className="rounded-xl border border-amber-200 bg-[#FFFDF7] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-orange-400 transition"
                  >
                    <div className="flex-1 space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-xs sm:text-sm font-black text-slate-900">
                          {tier.name}
                        </h3>
                        <span className="text-xs font-black bg-orange-700 text-white px-2.5 py-0.5 rounded-md">
                          {tier.price}
                        </span>
                      </div>
                      <p className="text-xs text-slate-700 leading-relaxed">
                        {tier.benefit}
                      </p>
                    </div>

                    <div className="flex flex-col sm:items-end shrink-0 gap-1">
                      <a
                        href={whatsappHref}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow transition whitespace-nowrap"
                      >
                        💬 Discuss &amp; Book on WhatsApp
                      </a>
                      <span className="text-[10px] text-slate-500 text-center sm:text-right">
                        Talk to Acharya in Bengaluru to finalize Dakshina
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-4 bg-amber-50 border border-amber-200 rounded-xl p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p className="text-[11px] text-slate-700 leading-relaxed">
                <strong>🤝 Flexible Dakshina Policy:</strong> {pricingInfo.note}
              </p>
              <a
                href={`https://wa.me/91${SUPPORT_PHONE}?text=${encodeURIComponent(
                  `Namaste Acharya ji, I want to discuss custom Dakshina and details for North Indian Pandit in Bengaluru for ${serviceTitle} in ${locData.name}.`
                )}`}
                target="_blank"
                rel="noreferrer"
                className="text-xs font-bold text-orange-800 hover:text-orange-950 underline underline-offset-2 shrink-0"
              >
                Negotiate / Ask Custom Quote →
              </a>
            </div>
          </div>
        </section>
      )}

      {/* LOCAL APARTMENTS & PROTOCOL CARD */}
      <section className="max-w-5xl mx-auto px-4 mb-4">
        <div className="bg-amber-50/70 border border-amber-200 rounded-2xl p-4 shadow-xs">
          <h2 className="text-xs font-black uppercase tracking-wider text-orange-950 mb-2">
            📍 Conducting {serviceTitle} Across {locData.name}, Bengaluru Societies:
          </h2>
          <div className="flex flex-wrap gap-1.5 mb-2">
            {locData.popularApartments.map((apt) => (
              <span key={apt} className="text-[11px] bg-white border border-amber-300 px-2 py-0.5 rounded text-slate-800 font-medium">
                🏢 {apt}
              </span>
            ))}
          </div>
          <p className="text-[11px] text-slate-600 leading-relaxed">
            <strong>Transit &amp; Protocol:</strong> {locData.localSamagriNote} North Indian Pandit in Bengaluru arrives {locData.reachTime.toLowerCase()} with fully inspected Vedic herbs.
          </p>
        </div>
      </section>

      {/* HIGHLIGHTS */}
      <section className="max-w-5xl mx-auto px-4 py-4">
        <div className="bg-white rounded-2xl border border-amber-200 p-5 shadow-sm space-y-3">
          <h3 className="text-base font-black text-slate-900">
            Key Highlights of North Indian Pandit in Bengaluru for {serviceTitle} in {locData.name}
          </h3>
          <ul className="text-xs text-slate-700 space-y-2 list-disc list-inside leading-relaxed">
            <li>Conducted strictly according to Vedic scriptures by Gurukul-trained North Indian Pandit in Bengaluru for {serviceTitle}, Satyanarayan Katha, Vahan Puja, Sundarkand Path, Antim Sanskar, and Vivah Sanskar.</li>
            <li>Customized muhurat calculation based on your family&apos;s Nakshatra and Rashi in Bengaluru.</li>
            <li>Complete Hawan wood (Mango), Gangajal, Navagraha samidha, and pure desi cow ghee provided upon request.</li>
            <li>Available exclusively in Hindi, Sanskrit, Maithili, and Bhojpuri with clear mantra explanation.</li>
          </ul>
        </div>
      </section>

      {/* CROSS-LINKING SILO: SAME SERVICE IN NEARBY LOCALITIES */}
      <section className="max-w-5xl mx-auto px-4 py-8 bg-amber-50/60 rounded-2xl border border-amber-200 my-6">
        <h3 className="text-xs font-extrabold text-orange-950 uppercase tracking-wider mb-2">
          {serviceTitle} in Nearby Bengaluru Localities:
        </h3>
        <p className="text-[11px] text-slate-600 mb-3">
          Our North Indian Pandit in Bengaluru travels across neighboring residential areas:
        </p>
        <div className="flex flex-wrap gap-2">
          {locData.nearby.map((nearSlug) => {
            const nearName = ALL_LOCALITIES[nearSlug]?.name || nearSlug;
            return (
              <Link
                key={nearSlug}
                href={`/pandit/${nearSlug}/${servKey}`}
                className="text-xs bg-white border border-amber-300 text-slate-800 hover:bg-orange-700 hover:text-white px-3 py-1.5 rounded-lg transition font-medium"
              >
                {serviceTitle} in {nearName}, Bengaluru
              </Link>
            );
          })}
        </div>
      </section>

      {/* CROSS-LINKING SILO: ALL 39 PUJAS IN SAME LOCALITY */}
      <section className="max-w-5xl mx-auto px-4 py-6">
        <h3 className="text-xs font-extrabold text-slate-800 uppercase tracking-wider mb-2">
          Other Auspicious Hindi Pujas Conducted by North Indian Pandit in Bengaluru ({locData.name}):
        </h3>
        <div className="flex flex-wrap gap-2">
          {Object.entries(SERVICE_NAMES).map(([sKey, sTitle]) => (
            <Link
              key={sKey}
              href={`/pandit/${locKey}/${sKey}`}
              className={`text-[11px] px-2.5 py-1 rounded-lg border transition ${
                sKey === servKey
                  ? "bg-orange-700 text-white border-orange-700 font-bold"
                  : "bg-white text-slate-700 border-amber-200 hover:bg-amber-100"
              }`}
            >
              {sTitle} in {locData.name}, Bengaluru
            </Link>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-gradient-to-r from-orange-800 via-amber-800 to-orange-900 text-white py-6 px-4 text-center text-xs mt-12">
        <p className="font-medium text-orange-100">
          © 2026 PurohitSetu Bengaluru • North Indian Pandit in Bengaluru for {serviceTitle} in {locData.name}
        </p>
        <div className="mt-2 flex justify-center gap-3 text-[11px] text-orange-200">
          <Link href="/" className="hover:underline">Home</Link>
          <span>•</span>
          <Link href={`/pandit/${locKey}`} className="hover:underline">All Pujas in {locData.name}, Bengaluru</Link>
          <span>•</span>
          <Link href="/privacy-policy" className="hover:underline">Privacy Policy</Link>
        </div>

        <div className="mt-3 pt-3 border-t border-orange-700/50 text-[10px] text-orange-200/90 font-medium">
          Created and Designed by <span className="font-bold text-amber-300">Prince Pandey</span> • Mob:{" "}
          <a href="tel:+917667984349" className="hover:text-white underline underline-offset-2 font-bold">
            +91 7667984349
          </a>
        </div>
      </footer>
    </div>
  );
}