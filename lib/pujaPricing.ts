export interface PujaTier {
  name: string;
  price: string;
  benefit: string;
}

export interface PujaPricingInfo {
  title: string;
  duration: string;
  startingPrice: string;
  tiers: PujaTier[];
  note: string;
}

const DEFAULT_CONSULTATION_NOTE =
  "Transparent & Flexible Dakshina: Final Dakshina is mutually finalized after a direct call or WhatsApp chat with our Head Acharya—tailored to your family traditions, auspicious muhurat, and exact ritual requirements.";

const ANNAPRASHAN_TIERS: PujaTier[] = [
  {
    name: "Essential Blessing (1 Pandit • Without Samagri)",
    price: "₹2,500",
    benefit:
      "Complete Vedic Sankalp, Ganesh-Gauri Pujan, and sacred blessings in pure Hindi/Sanskrit—clear samagri checklist shared beforehand.",
  },
  {
    name: "Most Popular: All-Inclusive Kit (1 Pandit • With Samagri)",
    price: "₹3,500",
    benefit:
      "Zero market run-around—our Gurukul-trained Acharya brings 100% pure hawan herbs, kalash items, and puja samagri directly to your doorstep.",
  },
  {
    name: "Grand Family Celebration (2 Pandits • Full Vedic Vidhi)",
    price: "₹4,500",
    benefit:
      "Dual Acharyas chanting auspicious Vedic Suktas with an elaborate Havan—ideal for milestone family gatherings and apartment clubhouse events.",
  },
];

const BAGALAMUKHI_STYLE_TIERS = (ritualFocus: string): PujaTier[] => [
  {
    name: "Focused Shanti & Nivaran Anushthan (Base Package)",
    price: "Starting ₹5,000",
    benefit: `${ritualFocus} performed with authentic Vedic & Tantrokta mantra japa and sacred hawan by specialized Kashi/Varanasi-trained Acharyas.`,
  },
  {
    name: "Maha Sankalp Multi-Pandit Anushthan",
    price: "Custom Quote",
    benefit:
      "High-intensity japa count and number of Acharyas customized after reviewing your sankalp and horoscope requirements.",
  },
];

export const PUJA_PRICING_DATA: Record<string, PujaPricingInfo> = {
  "annaprasan-sanskar-pooja": {
    title: "Annaprashan Sanskar (First Rice Feeding)",
    duration: "1.5 – 2 Hours",
    startingPrice: "₹2,500",
    tiers: ANNAPRASHAN_TIERS,
    note: DEFAULT_CONSULTATION_NOTE,
  },
  "antim-sanskar": {
    title: "Antim Sanskar (Antyesti Last Rites)",
    duration: "2 – 3 Hours",
    startingPrice: "₹1,100 (with Shradh Combo) / ₹6,100",
    tiers: [
      {
        name: "Dignified Complete Antyesti Vidhi",
        price: "₹6,100",
        benefit:
          "Compassionate, step-by-step guidance from home departure to crematorium rituals as per Garuda Purana and your native North Indian family tradition.",
      },
      {
        name: "Family Support Combo (Antim Sanskar + Shradh / Terahvin)",
        price: "₹1,100 Net",
        benefit:
          "Pay ₹6,100 during Antim Sanskar; ₹5,000 is instantly adjusted or refunded when you book 10th-day / Terahvin Shradh rituals with PurohitSetu.",
      },
    ],
    note: DEFAULT_CONSULTATION_NOTE,
  },
  "bagulamukhi-anushthan": {
    title: "Bagalamukhi Anushthan & Hawan",
    duration: "3 – 5 Hours",
    startingPrice: "₹5,000",
    tiers: BAGALAMUKHI_STYLE_TIERS(
      "Maa Bagalamukhi mantra japa with turmeric & yellow mustard hawan for victory over legal hurdles, career obstacles, and negative energies"
    ),
    note: DEFAULT_CONSULTATION_NOTE,
  },
  "bhoomi-pooja": {
    title: "Bhoomi Pooja & Foundation Consecration",
    duration: "2 – 2.5 Hours",
    startingPrice: "₹3,500",
    tiers: [
      {
        name: "Essential Plot Blessing (1 Pandit • Without Samagri)",
        price: "₹3,500",
        benefit:
          "Auspicious Vastu Purush, Sheshnag, and Bhumi Devi worship to ensure obstacle-free construction and lasting prosperity on your land.",
      },
      {
        name: "Most Chosen: Complete Site Setup (1 Pandit • With Samagri)",
        price: "₹4,100",
        benefit:
          "We bring pure hawan samagri, Pancharatna/Kalash essentials, and consecration items straight to your plot so construction starts right on muhurat.",
      },
      {
        name: "Grand Commercial / Villa Foundation (2 Pandits)",
        price: "₹5,100",
        benefit:
          "Two senior Acharyas performing synchronized Vastu Shanti and Navagraha Havan for residential villas, layouts, and commercial sites.",
      },
    ],
    note: DEFAULT_CONSULTATION_NOTE,
  },
  "birthday-ayushya-hawan": {
    title: "Birthday Ayushya Hawan & Blessing",
    duration: "1.5 – 2 Hours",
    startingPrice: "₹3,100",
    tiers: [
      {
        name: "Sacred Birthday Sankalp (1 Pandit • Without Samagri)",
        price: "₹3,100",
        benefit:
          "Janma Nakshatra shanti, Ayushya Sukta recitation, and protective tilak blessings for good health, longevity, and a successful year ahead.",
      },
      {
        name: "All-Inclusive Home Hawan (1 Pandit • With Samagri)",
        price: "₹4,100",
        benefit:
          "Stress-free celebration—Acharya arrives with pure ghee, medicinal hawan herbs, and full puja kit while you focus on your family.",
      },
      {
        name: "Grand Milestone Birthday Puja (2 Pandits)",
        price: "₹5,100",
        benefit:
          "Elaborate Vedic chanting and Navagraha Havan—specially recommended for 1st, 25th, 50th, or 60th milestone birthdays.",
      },
    ],
    note: DEFAULT_CONSULTATION_NOTE,
  },
  "dhanteras-pooja": {
    title: "Dhanteras & Lord Dhanvantari Puja",
    duration: "1.5 – 2 Hours",
    startingPrice: "₹4,500",
    tiers: [
      {
        name: "Traditional Home / Shop Puja (1 Pandit • Without Samagri)",
        price: "₹4,500",
        benefit:
          "Shubh Muhurat worship of Lord Dhanvantari, Kuber, and Maa Lakshmi for family health, debt relief, and steady financial growth.",
      },
      {
        name: "Complete Festive Kit (1 Pandit • With Samagri)",
        price: "₹6,100",
        benefit:
          "Skip festive traffic—our Acharya brings authentic Lakshmi-Kuber puja samagri, lotus items, and hawan herbs on time.",
      },
      {
        name: "Grand Business & Villa Puja (2 Pandits)",
        price: "₹7,100",
        benefit:
          "Dual Gurukul Acharyas chanting Sri Suktam and Kanakadhara Stotram for maximum business abundance and household prosperity.",
      },
    ],
    note: DEFAULT_CONSULTATION_NOTE,
  },
  "diwali-pooja": {
    title: "Diwali Maha Lakshmi-Ganesh Pujan",
    duration: "2 – 2.5 Hours",
    startingPrice: "₹4,500",
    tiers: [
      {
        name: "Authentic North Indian Puja (1 Pandit • Without Samagri)",
        price: "₹4,500",
        benefit:
          "Exact Pradosh/Nishita Muhurat Lakshmi-Ganesh, Kuber, and Bahi-Khata pujan in pure Hindi/Sanskrit tradition.",
      },
      {
        name: "Most Popular: Zero-Hassle Diwali Kit (1 Pandit • With Samagri)",
        price: "₹6,100",
        benefit:
          "Complete Diwali samagri including Kamal Gatta, Gomti Chakra, Kodi, and pure hawan herbs delivered and performed by our Acharya.",
      },
      {
        name: "Grand Office / Home Maha Pujan (2 Pandits)",
        price: "₹7,100",
        benefit:
          "Majestic Vedic Sri Suktam recitation and Maha Havan by two Acharyas to invite year-round wealth and positive energy.",
      },
    ],
    note: DEFAULT_CONSULTATION_NOTE,
  },
  "durgasaptsati-path": {
    title: "Durga Saptashati Path & Pujan",
    duration: "3 – 6 Hours (1-Day or 9-Day)",
    startingPrice: "Custom (As per Sankalp)",
    tiers: [
      {
        name: "Sampurna / Samputit Chandi Path & Dashansh Havan",
        price: "Custom Quote",
        benefit:
          "All 13 sacred chapters of Shri Durga Saptashati with Kavach, Argala, Kilak, and Havan—customized to Yajman's preferred number of Pandits, days, and samagri arrangement.",
      },
    ],
    note: DEFAULT_CONSULTATION_NOTE,
  },
  "ekadashi-udyapan": {
    title: "Ekadashi Vrat Udyapan Ceremony",
    duration: "2 – 2.5 Hours",
    startingPrice: "₹2,500",
    tiers: ANNAPRASHAN_TIERS,
    note: DEFAULT_CONSULTATION_NOTE,
  },
  "engagement-pooja": {
    title: "Engagement (Sagai) & Ring Ceremony",
    duration: "1.5 – 2.5 Hours",
    startingPrice: "₹5,100",
    tiers: [
      {
        name: "Complete Sagai Rituals (1 Pandit • With Samagri)",
        price: "₹5,100",
        benefit:
          "Auspicious Ganesh-Gauri Puja, Tilak, Roka, and sacred Ring Exchange blessings with full puja samagri brought by our Acharya.",
      },
      {
        name: "Grand Dual-Family Ceremony (2 Pandits • With Samagri)",
        price: "₹7,000",
        benefit:
          "Two experienced Acharyas smoothly coordinating both bride and groom side rituals with rich Vedic mantras and zero delays.",
      },
    ],
    note: DEFAULT_CONSULTATION_NOTE,
  },
  "gandmool-nakshatra-shanti-pooja": {
    title: "Gandmool Nakshatra Shanti Pooja",
    duration: "3 – 4 Hours",
    startingPrice: "₹6,100",
    tiers: [
      {
        name: "Authentic Shanti Vidhi (1 Pandit • Without Samagri)",
        price: "₹6,100",
        benefit:
          "Traditional 27-source water & leaf ritual, Nakshatra Devta japa, and Navagraha Havan to neutralize Gandmool dosha for your child's bright future.",
      },
      {
        name: "Complete Herbal & Vedic Kit (1 Pandit • With Samagri)",
        price: "₹7,100",
        benefit:
          "Includes rare Saptamrittika, Sarvaushadhi herbs, specific navagraha samidha woods, and full hawan samagri.",
      },
      {
        name: "Maha Shanti Anushthan (2 Pandits)",
        price: "₹8,100",
        benefit:
          "Two Vedic Acharyas performing faster, synchronized Nakshatra mantra japa and grand Havan so your baby stays comfortable.",
      },
    ],
    note: DEFAULT_CONSULTATION_NOTE,
  },
  "godh-bharai-pooja": {
    title: "Godh Bharai / Seemantam Blessing",
    duration: "1.5 – 2 Hours",
    startingPrice: "₹2,500",
    tiers: ANNAPRASHAN_TIERS,
    note: DEFAULT_CONSULTATION_NOTE,
  },
  "griha-pravesh-puja": {
    title: "Griha Pravesh & Vastu Shanti Puja",
    duration: "3 – 4 Hours",
    startingPrice: "₹6,100",
    tiers: [
      {
        name: "Essential New Home Puja (1 Pandit • Without Samagri)",
        price: "₹6,100",
        benefit:
          "Complete Dwar Puja, Kalash Sthapana, Navagraha, Vastu Shanti, and Satyanarayan/Hawan vidhi in authentic North Indian style.",
      },
      {
        name: "Most Booked: Complete Griha Pravesh Kit (1 Pandit • With Samagri)",
        price: "₹7,100",
        benefit:
          "Zero shifting stress—our Acharya brings all hawan herbs, navagraha woods, kalash items, and puja samagri right to your new flat or villa.",
      },
      {
        name: "Royal Villa / Duplex Maha Puja (2 Pandits)",
        price: "₹9,100",
        benefit:
          "Two Gurukul Acharyas performing Vastu Havan and Satyanarayan Katha in parallel—creating a deeply divine atmosphere for your guests.",
      },
    ],
    note: DEFAULT_CONSULTATION_NOTE,
  },
  "grihpravesh-puja": {
    title: "Griha Pravesh & Vastu Shanti Puja",
    duration: "3 – 4 Hours",
    startingPrice: "₹6,100",
    tiers: [
      {
        name: "Essential New Home Puja (1 Pandit • Without Samagri)",
        price: "₹6,100",
        benefit:
          "Complete Dwar Puja, Kalash Sthapana, Navagraha, Vastu Shanti, and Satyanarayan/Hawan vidhi in authentic North Indian style.",
      },
      {
        name: "Most Booked: Complete Griha Pravesh Kit (1 Pandit • With Samagri)",
        price: "₹7,100",
        benefit:
          "Zero shifting stress—our Acharya brings all hawan herbs, navagraha woods, kalash items, and puja samagri right to your new flat or villa.",
      },
      {
        name: "Royal Villa / Duplex Maha Puja (2 Pandits)",
        price: "₹9,100",
        benefit:
          "Two Gurukul Acharyas performing Vastu Havan and Satyanarayan Katha in parallel—creating a deeply divine atmosphere for your guests.",
      },
    ],
    note: DEFAULT_CONSULTATION_NOTE,
  },
  "kaal-sarp-dosh-pooja": {
    title: "Kaal Sarp Dosh Nivaran Hawan",
    duration: "3 – 4 Hours",
    startingPrice: "₹5,000",
    tiers: BAGALAMUKHI_STYLE_TIERS(
      "Vedic Rahu-Ketu shanti, Nag Devta pujan, and Navagraha Havan to unlock stalled career, marriage, and financial growth"
    ),
    note: DEFAULT_CONSULTATION_NOTE,
  },
  "karnabhed-sanskar": {
    title: "Karnavedha Sanskar (Ear Piercing)",
    duration: "1 – 1.5 Hours",
    startingPrice: "₹2,500",
    tiers: ANNAPRASHAN_TIERS,
    note: DEFAULT_CONSULTATION_NOTE,
  },
  "mangal-dosh-shanti": {
    title: "Mangal Dosh Shanti & Hawan",
    duration: "2.5 – 3.5 Hours",
    startingPrice: "₹5,000",
    tiers: BAGALAMUKHI_STYLE_TIERS(
      "Bhauma / Mangal Chandika mantra japa and red-sandalwood hawan to remove marriage delays and bring marital harmony"
    ),
    note: DEFAULT_CONSULTATION_NOTE,
  },
  "mangalvari-udyapan": {
    title: "Mangalvari Vrat Udyapan Ceremony",
    duration: "2 – 2.5 Hours",
    startingPrice: "₹2,500",
    tiers: ANNAPRASHAN_TIERS,
    note: DEFAULT_CONSULTATION_NOTE,
  },
  "manglik-dosh-shanti-pooja": {
    title: "Manglik Dosh Shanti Pooja",
    duration: "2.5 – 3.5 Hours",
    startingPrice: "₹5,000",
    tiers: BAGALAMUKHI_STYLE_TIERS(
      "Authentic Vedic pacification of Mars affliction prior to marriage for a peaceful and prosperous married life"
    ),
    note: DEFAULT_CONSULTATION_NOTE,
  },
  "marriage-pooja": {
    title: "Marriage (Vedic Vivah Sanskar)",
    duration: "3 – 5 Hours",
    startingPrice: "₹11,000",
    tiers: [
      {
        name: "Complete North Indian Vedic Vivah (Starting Package)",
        price: "Starting ₹11,000",
        benefit:
          "Jaimala, Kanyadaan, Gathbandhan, Saptapadi (7 Pheras), and Sindoor Daan performed with clear Hindi explanations so every guest understands the sacred vows.",
      },
      {
        name: "Full Multi-Day Wedding Acharya Team",
        price: "Custom Quote",
        benefit:
          "Dedicated senior Acharyas for Haldi, Mehendi, Mandap Sthapana, and Grand Vivah tailored to UP, Bihar, MP, Rajasthan, or Delhi traditions.",
      },
    ],
    note: DEFAULT_CONSULTATION_NOTE,
  },
  "mundan-sanskar": {
    title: "Mundan Sanskar (Chudakarana Ceremony)",
    duration: "1.5 – 2 Hours",
    startingPrice: "₹2,500",
    tiers: ANNAPRASHAN_TIERS,
    note: DEFAULT_CONSULTATION_NOTE,
  },
  "murti-pranpratistha": {
    title: "Murti Pranapratishtha & Temple Consecration",
    duration: "4 Hours – 3 Days",
    startingPrice: "Custom (As per Deity & Scale)",
    tiers: [
      {
        name: "Home Mandir / Apartment Temple Consecration",
        price: "Custom Quote",
        benefit:
          "Complete Jaladhivas, Dhanyadhivas, Nyasa, Netronmeelan, and Vedic Pranapratishtha conducted by senior Gurukul Acharyas as per idol size and Yajman's sankalp.",
      },
    ],
    note: DEFAULT_CONSULTATION_NOTE,
  },
  "namkaran-sanskar": {
    title: "Namkaran Sanskar (Naming Ceremony)",
    duration: "1.5 – 2 Hours",
    startingPrice: "₹2,500",
    tiers: ANNAPRASHAN_TIERS,
    note: DEFAULT_CONSULTATION_NOTE,
  },
  "namsanskar-special": {
    title: "Namkaran Sanskar Special Vidhi",
    duration: "2 – 2.5 Hours",
    startingPrice: "₹3,100",
    tiers: [
      {
        name: "Nakshatra & Navagraha Special (1 Pandit • Without Samagri)",
        price: "₹3,100",
        benefit:
          "Includes Janma Nakshatra shanti, Navagraha pujan, and formal Vedic naming ceremony for maximum planetary positivity.",
      },
      {
        name: "Complete Special Kit (1 Pandit • With Samagri)",
        price: "₹4,100",
        benefit:
          "Full special-vidhi puja samagri and medicinal hawan herbs arranged by our Acharya.",
      },
      {
        name: "Grand Special Anushthan (2 Pandits • With Samagri)",
        price: "₹5,100",
        benefit:
          "Dual Gurukul Acharyas performing parallel Vedic recitation and grand Ayushya Havan with complete samagri.",
      },
    ],
    note: DEFAULT_CONSULTATION_NOTE,
  },
  "navchandi-hawan": {
    title: "Navchandi Mahayagya & Hawan",
    duration: "4 – 6 Hours",
    startingPrice: "₹6,100",
    tiers: [
      {
        name: "Sacred Navchandi Vidhi (1 Pandit • With Samagri)",
        price: "₹6,100",
        benefit:
          "Complete Devi invocation, Durga Saptashati recitation, and powerful Navchandi Havan with full yagya samagri included.",
      },
      {
        name: "Grand Dual-Acharya Mahayagya (2 Pandits • With Samagri)",
        price: "₹7,100",
        benefit:
          "Two senior Acharyas chanting in unison with elaborate hawan offerings for family protection, health, and prosperity.",
      },
    ],
    note: DEFAULT_CONSULTATION_NOTE,
  },
  "navratri-pooja": {
    title: "Navratri Ghatasthapana & Devi Pujan",
    duration: "1.5 – 2 Hours",
    startingPrice: "₹4,100",
    tiers: [
      {
        name: "Shubh Muhurat Ghatasthapana Package",
        price: "₹4,100",
        benefit:
          "Exact Muhurat Kalash Sthapana, Akhand Jyoti sankalp, and Maa Durga invocation. Core puja samagri is brought by Pandit ji; fresh home items (kalash, barley/jowar, flowers, fruits) are arranged by Yajman.",
      },
    ],
    note: DEFAULT_CONSULTATION_NOTE,
  },
  "pitra-dosh-shanti": {
    title: "Pitra Dosh & Tarpan Shanti",
    duration: "2.5 – 3.5 Hours",
    startingPrice: "₹4,100",
    tiers: [
      {
        name: "Complete Pitra Shanti Vidhi (1 Pandit • With Samagri)",
        price: "₹4,100",
        benefit:
          "Authentic Pind Daan, Til Tarpan, and Pitra Gayatri hawan with complete samagri included for ancestral peace and family blessings.",
      },
      {
        name: "Maha Pitra Dosh Nivaran (3 Pandits • With Samagri)",
        price: "₹6,100",
        benefit:
          "Three Vedic Acharyas performing comprehensive Pitra Sukta recitation, Tarpan, and Shanti Havan with full samagri.",
      },
    ],
    note: DEFAULT_CONSULTATION_NOTE,
  },
  "pradosh-varat-udyapan": {
    title: "Pradosh Vrat Udyapan & Shiva Pujan",
    duration: "2 – 2.5 Hours",
    startingPrice: "₹2,500",
    tiers: ANNAPRASHAN_TIERS,
    note: DEFAULT_CONSULTATION_NOTE,
  },
  "ramayana-path": {
    title: "Ramayana (Ramcharitmanas) Akhand Path",
    duration: "24 Hours (Non-Stop)",
    startingPrice: "Custom (As per Team & Setup)",
    tiers: [
      {
        name: "24-Hour Non-Stop Akhand Ramayan",
        price: "Custom Quote",
        benefit:
          "Continuous, soulful recitation of Shri Ramcharitmanas by rotational Hindi/Awadhi Acharyas concluding with Grand Hawan & Aarti—customized to your home or society setup.",
      },
    ],
    note: DEFAULT_CONSULTATION_NOTE,
  },
  "rudrabhishek-pooja": {
    title: "Rudrabhishek Pooja & Shiva Hawan",
    duration: "2 – 3 Hours",
    startingPrice: "₹5,100",
    tiers: [
      {
        name: "Authentic Shuklayajurvediya Rudrabhishek (With Puja Samagri)",
        price: "Starting ₹5,100",
        benefit:
          "Powerful Rudrashtadhyayi chanting and Shiva Hawan with core puja samagri brought by our Acharya. Fresh Abhishek offerings (milk, curd, honey, ghee, sugarcane juice, belpatra) are arranged by Yajman.",
      },
    ],
    note: DEFAULT_CONSULTATION_NOTE,
  },
  "santan-gopal-jap-and-pooja": {
    title: "Santan Gopal Japa, Hawan & Pooja",
    duration: "3 – 5 Hours",
    startingPrice: "₹6,100",
    tiers: [
      {
        name: "Sacred Santan Gopal Puja (Base Package)",
        price: "Starting ₹6,100",
        benefit:
          "Devotional Laddoo Gopal pujan, Santan Gopal mantra japa, and Havan seeking Lord Krishna's blessings for healthy childbirth.",
      },
      {
        name: "Sawa Lakh / Multi-Pandit Japa Anushthan",
        price: "Custom Quote",
        benefit:
          "Customized japa sankhya and team of Acharyas tailored to your family's sankalp.",
      },
    ],
    note: DEFAULT_CONSULTATION_NOTE,
  },
  "satyanarayan-pooja": {
    title: "Satyanarayan Bhagwan Katha & Puja",
    duration: "2 – 2.5 Hours",
    startingPrice: "₹3,100",
    tiers: [
      {
        name: "Traditional Home Katha (1 Pandit • Without Samagri)",
        price: "₹3,100",
        benefit:
          "Complete 5-chapter Shri Satyanarayan Katha explained clearly in Hindi, Kalash Sthapana, and Havan for family peace and gratitude.",
      },
      {
        name: "Most Popular: Complete Kit (1 Pandit • With Samagri)",
        price: "₹4,100",
        benefit:
          "Hassle-free doorstep setup—our Acharya brings all puja and hawan samagri (family only prepares fresh panchamrit and sheera/prasad).",
      },
      {
        name: "Grand Celebration Katha (2 Pandits)",
        price: "₹5,100",
        benefit:
          "Two Gurukul Acharyas for anniversaries, housewarmings, or large family gatherings with rich Vedic chanting.",
      },
    ],
    note: DEFAULT_CONSULTATION_NOTE,
  },
  "sudarshan-anushthan": {
    title: "Sudarshan Homa & Maha Anushthan",
    duration: "3 – 4 Hours",
    startingPrice: "₹6,100",
    tiers: [
      {
        name: "Protective Sudarshan Homa (Base Package)",
        price: "Starting ₹6,100",
        benefit:
          "Sacred Lord Sudarshan mantra homa to clear negative influences, support faster health recovery, and protect business ventures.",
      },
      {
        name: "Multi-Pandit Maha Anushthan",
        price: "Custom Quote",
        benefit:
          "Final Dakshina and samagri finalized after discussing your specific sankalp with our Head Acharya.",
      },
    ],
    note: DEFAULT_CONSULTATION_NOTE,
  },
  "sundarkand-path": {
    title: "Sundarkand Recitation & Hawan",
    duration: "2.5 – 3.5 Hours",
    startingPrice: "₹5,100",
    tiers: [
      {
        name: "Devotional Sundarkand & Hawan (Base Package)",
        price: "Starting ₹5,100",
        benefit:
          "Soulful Sundarkand recitation, Hanuman Chalisa, Sankatmochan path, and concluding Havan to fill your home with courage and positivity.",
      },
      {
        name: "Musical / Multi-Acharya Group Sundarkand",
        price: "Custom Quote",
        benefit:
          "Tailored team of Acharyas and musical accompanists finalized on call based on your event scale.",
      },
    ],
    note: DEFAULT_CONSULTATION_NOTE,
  },
  "terahvin-shanti-shradh": {
    title: "Terahvin (13th Day) Shanti Shradh Ceremony",
    duration: "3 – 4 Hours",
    startingPrice: "Custom (On Consultation)",
    tiers: [
      {
        name: "Complete 10th to 13th Day / Terahvin Shradh Vidhi",
        price: "Custom Quote",
        benefit:
          "Respectful Pind Daan, Shayya Daan, Brahma Bhoj sankalp, and Peace Havan performed strictly according to your family's regional customs (includes ₹5,000 combo discount if Antim Sanskar was booked with us).",
      },
    ],
    note: DEFAULT_CONSULTATION_NOTE,
  },
  "upnayan-sanskar": {
    title: "Upanayana (Janeu) Sanskar Ceremony",
    duration: "3 – 4 Hours",
    startingPrice: "₹6,100",
    tiers: [
      {
        name: "Complete Sacred Thread Vidhi (1 Pandit • With Puja Samagri)",
        price: "₹6,100",
        benefit:
          "Authentic Yagnopavit ceremony, Gayatri Mantra Diksha, Bhiksha ritual, and Vedic Havan with full puja samagri included.",
      },
      {
        name: "Grand Dual-Acharya Sanskar (2 Pandits • With Samagri)",
        price: "₹7,100",
        benefit:
          "Two experienced Gurukul Acharyas guiding father and son smoothly through every sacred step with complete samagri.",
      },
    ],
    note: DEFAULT_CONSULTATION_NOTE,
  },
  "vahan-pooja": {
    title: "Vahan Puja (Vehicle Blessing Ceremony)",
    duration: "45 – 60 Mins",
    startingPrice: "₹2,100",
    tiers: [
      {
        name: "Doorstep / Showroom Blessing (1 Pandit • With Puja Samagri)",
        price: "₹2,100",
        benefit:
          "Punctual arrival at your home or car showroom with complete puja samagri—Swastik tilak, wheel protection mantras, and safe-journey blessings.",
      },
    ],
    note: DEFAULT_CONSULTATION_NOTE,
  },
  "vastu-shanti-pooja": {
    title: "Vastu Shanti & Dosha Nivaran Puja",
    duration: "2.5 – 3.5 Hours",
    startingPrice: "₹5,100",
    tiers: [
      {
        name: "Complete Home / Office Vastu Shanti (1 Pandit • With Samagri)",
        price: "₹5,100",
        benefit:
          "Vastu Purush Mandal pujan, Navagraha shanti, and directional energy-balancing Havan with full samagri—no structural demolition needed.",
      },
      {
        name: "Grand Villa / Commercial Vastu Havan (2 Pandits • With Samagri)",
        price: "₹6,100",
        benefit:
          "Two Vedic Acharyas performing comprehensive Vastu Dosha Nivaran Havan with complete samagri included.",
      },
    ],
    note: DEFAULT_CONSULTATION_NOTE,
  },
  "vishnu-sahasranam-path": {
    title: "Vishnu Sahasranama Path & Hawan",
    duration: "2 – 3 Hours",
    startingPrice: "Custom (As per Sankalp)",
    tiers: [
      {
        name: "Sacred 1,000 Names Recitation & Tulsi Hawan",
        price: "Custom Quote",
        benefit:
          "Pure Sanskrit chanting of Shri Vishnu Sahasranama with Tulsi archana and Havan for mental peace, health, and family harmony—customized to your sankalp.",
      },
    ],
    note: DEFAULT_CONSULTATION_NOTE,
  },
  "vrihaspati-udyapan": {
    title: "Vrihaspati (Jupiter) Vrat Udyapan",
    duration: "2 – 2.5 Hours",
    startingPrice: "₹2,500",
    tiers: ANNAPRASHAN_TIERS,
    note: DEFAULT_CONSULTATION_NOTE,
  },
};