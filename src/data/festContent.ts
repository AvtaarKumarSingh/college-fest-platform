export interface SponsorItem {
  name: string;
  href: string;
  logo: string;
  type: string;
}

export const SPONSORS_LIST: SponsorItem[] = [
  {
    name: "State Bank of India",
    href: "https://www.onlinesbi.sbi/",
    logo: "/images/sponsors/sbi-bank.jpg",
    type: "Banking Partner",
  },
  {
    name: "IDFC First Bank",
    href: "https://www.idfcfirstbank.com/",
    logo: "/images/sponsors/idfc-new.jpg",
    type: "Banking Partner",
  },
  {
    name: "Indian Bank",
    href: "https://www.indianbank.in/",
    logo: "/images/sponsors/indian.jpg",
    type: "Banking Partner",
  },
  {
    name: "LIC of India",
    href: "https://licindia.in/",
    logo: "/images/sponsors/lic.png",
    type: "Insurance Partner",
  },
  {
    name: "Tanishq",
    href: "https://www.tanishq.co.in/",
    logo: "/images/sponsors/tanishq-new-updated.jpg",
    type: "Lifestyle Partner",
  },
  {
    name: "Swiggy",
    href: "https://www.swiggy.com/",
    logo: "/images/sponsors/swiggy.png",
    type: "Food & Delivery Partner",
  },
  {
    name: "Kays",
    href: "#sponsors",
    logo: "/images/sponsors/kays.png",
    type: "Associate Partner",
  },
  {
    name: "Official T-Shirt Partner",
    href: "/merch",
    logo: "/images/sponsors/tshirt-sponsor.png",
    type: "Merchandise Partner",
  },
  {
    name: "Rachit",
    href: "#sponsors",
    logo: "/images/sponsors/rachit.png",
    type: "Event Partner",
  },
  {
    name: "Rahul",
    href: "#sponsors",
    logo: "/images/sponsors/rahul-new.jpg",
    type: "Event Partner",
  },
  {
    name: "Che",
    href: "#sponsors",
    logo: "/images/sponsors/food/che.jpg",
    type: "Food Partner",
  },
  {
    name: "Meera",
    href: "#sponsors",
    logo: "/images/sponsors/food/meera.jpg",
    type: "Food Partner",
  },
  {
    name: "Urban",
    href: "#sponsors",
    logo: "/images/sponsors/food/urban.jpg",
    type: "Food Partner",
  },
];

export const PAST_SPONSORS: string[] = [
  "/images/sponsors/past/sponsor(4).PNG",
  "/images/sponsors/past/sponsor(5).PNG",
  "/images/sponsors/past/sponsor(8).PNG",
  "/images/sponsors/past/sponsor(9).PNG",
  "/images/sponsors/past/sponsor(13).PNG",
  "/images/sponsors/past/sponsor(14).PNG",
  "/images/sponsors/past/sponsor(16).PNG",
  "/images/sponsors/past/sponsor(17).PNG",
  "/images/sponsors/past/sponsor(19).PNG",
  "/images/sponsors/past/sponsor(20).PNG",
  "/images/sponsors/past/sponsor(26).PNG",
  "/images/sponsors/past/sponsor(27).PNG",
  "/images/sponsors/past/sponsor(28).PNG",
  "/images/sponsors/past/sponsor(30).PNG",
  "/images/sponsors/past/sponsor(33).PNG",
  "/images/sponsors/past/sponsor(34).PNG",
  "/images/sponsors/past/sponsor(35).PNG",
  "/images/sponsors/past/sponsor(36).PNG",
  "/images/sponsors/past/sponsor(37).PNG",
  "/images/sponsors/past/sponsor(40).PNG",
  "/images/sponsors/past/sponsor(43).PNG",
  "/images/sponsors/past/sponsor(44).PNG",
];

export interface MerchProduct {
  id: number;
  name: string;
  price: string;
  numericPrice: number;
  fit: "Regular Fit" | "Oversized Fit";
  badge: string;
  description: string;
  image: string;
}

export const REGULAR_FIT_PRODUCTS: MerchProduct[] = [
  {
    id: 1,
    name: "HUE RIOT Regular Fit T-Shirt",
    price: "379/- only",
    numericPrice: 379,
    fit: "Regular Fit",
    badge: "Carnival Edition",
    description: "180 GSM bio-washed combed cotton with Carnival of Colors chromatic artwork.",
    image:
      "https://lh7-rt.googleusercontent.com/formsz/AN7BsVC4nCms5OYiljIBED13KTsQSSsrJAUSFtPv2FO3PO5ipONv30fv42D0GAAhr0Epft8G3B1mZqBRVtNz0qbHSgS-us4eV8wPD2g6NVzWaPZ9uqRJCfcm9SeyifHFYLeAEOK9snXT8RJNeS5jNLsdEK52fPwW7BUsMNdUzT-PLP5edtCyE17Jdx97KriTV3DrwUzaF-tpUisDhjM=w2560?key=Z6rkVmqxgbLbKlqcvGyakw",
  },
  {
    id: 2,
    name: "CARNIQUAD Regular Fit T-Shirt",
    price: "379/- only",
    numericPrice: 379,
    fit: "Regular Fit",
    badge: "Bestseller",
    description: "180 GSM breathable cotton featuring the signature IGNITIA '26 festival crest.",
    image:
      "https://lh7-rt.googleusercontent.com/formsz/AN7BsVA2aWr7kUptolRFfZkP4W9zL3sD1N8OAzl_HU5wJn1gO8tFlemdYL4s1hUcOeYB-Njd0jSz8Ak7TT9PdZHS3G3nxlYqdXh3AfGrOem7g0Ar7WimwF5N54KqK9a9deTzE3uSAoATLUG17W8ExCAUhx-eQxOIPPOj1EERU7bpQgC63fdb8hvS0nn254x0hJ9fosMYWMLIazIOgtdp=w2560?key=Z6rkVmqxgbLbKlqcvGyakw",
  },
];

export const OVERSIZED_PRODUCTS: MerchProduct[] = [
  {
    id: 3,
    name: "HUE RIOT Oversized T-Shirt",
    price: "449/- Only",
    numericPrice: 449,
    fit: "Oversized Fit",
    badge: "240 GSM Heavyweight",
    description: "240 GSM French-terry drop-shoulder silhouette with high-density puff & screen print.",
    image:
      "https://lh7-rt.googleusercontent.com/formsz/AN7BsVA5UN-GdlW6bN5tSPoH079R4VzAZaWoa3cwWT21FGvFuBlqXx9gnA97j83iCioSdu4mmR0z13h4WDXII9uuwPWrvlEA8qIROikUC0tsoOqwBE7ILIpo2q4pN1s8FUZcs5XQvbjGWo8w10aXCDgx-B7AIBA9It46Oier_3XfO27HimNiKv_VJplCeT1aSr36r1gAhC_j9TF2bvQ=w1600?key=Z6rkVmqxgbLbKlqcvGyakw",
  },
  {
    id: 4,
    name: "CARNIQUAD Oversized T-Shirt",
    price: "449/- Only",
    numericPrice: 449,
    fit: "Oversized Fit",
    badge: "Limited Drop",
    description: "240 GSM relaxed street-cut tee inspired by Odisha's grandest Carnival of Colors.",
    image:
      "https://lh7-rt.googleusercontent.com/formsz/AN7BsVDfYeE0qtjRAzI7wbEgMA6oDlz_Ae9UIwjX1143iEiktSpOwGnQNAhi03JjbSNYM0E4YiQTW4iBlmw5q6eaRFY1kbK2GGGxF6rK-s1PouLH2lQCZF0_XOp1PW2WR1iAcgSOeBYGWYzAwdtrYUqYvqiEiDxu2JG-doRLIpBKfhB9057HFb_JiaTUfS0TacXfzEGA337mvwRmz8Hj=w1600?key=Z6rkVmqxgbLbKlqcvGyakw",
  },
];

export const REGULAR_SIZE_CHART =
  "https://lh7-rt.googleusercontent.com/formsz/AN7BsVCE9jWzqDQceWPm4liE0dZ3GWneNK3hNcRyEpx-V72U0-uRjlapNlQCDJ2Eg7Db3wv2_E-G3QG6dB9LK2zt70pfzFkUwWnSrOgpfptwF2447hItny9_gUCD5ISngkgLJfAaAeaH1kJ-yUvxcB6EazSz5YPz5OjVwcGllN_PZeUdjQy7aBEZ1H8sfx4yfy9TMOEPRfz_4M5001aM=w720?key=Z6rkVmqxgbLbKlqcvGyakw";

export const OVERSIZED_SIZE_CHART =
  "https://lh7-rt.googleusercontent.com/formsz/AN7BsVAKBhLqoqVBPkH1mNQmyRX--kvVc4DQ1e4WR3ef-asH35EUy2GPR4VUcc5uTv9TI7hO7UdvG10dTZKWANoO5H_VaYmRGAd5kTeou6uYAeB5vl8RPNnvuUXfJM70iLLB-B41Ou7fhlLSb-uvMR-rS9I7KA1JLFoZP_XfmFkhZsxdZB_I_tBich7hQDOpUY7jjL7bMV5B5P0kobRe=w1272?key=Z6rkVmqxgbLbKlqcvGyakw";

export const ORDER_LINK =
  "https://docs.google.com/forms/d/e/1FAIpQLSdSu5Av9Cy-5u2wr53yt70fuZkbZtwEW_zNOxdslMIDnjBdKg/viewform";

export interface FAQItem {
  question: string;
  answer: string;
  category: "Registration" | "Accommodation" | "Events & Pro Shows" | "NITRIMUN";
}

export const FAQ_ITEMS: FAQItem[] = [
  {
    category: "Registration",
    question: "Are there any registration fees for participating in IGNITIA 2026 Events?",
    answer:
      "Yes, external college students pay a one-time fest registration pass fee (₹799 Base Pass or ₹999 Pass + Hostel Accommodation), which grants access to all competitions, exhibitions, workshops, and evening Pro Shows across all 3 days. Registration for NIT Rourkela students with a valid institute ID is completely free.",
  },
  {
    category: "Registration",
    question: "Can students from any college or university across India participate?",
    answer:
      "Yes! Students currently enrolled in any recognized college or university across India are welcome to register and compete. However, as per institute guidelines, students from blacklisted institutions (such as SOA University and ITER) are strictly prohibited from registering.",
  },
  {
    category: "Registration",
    question: "How do I receive my IGNITIA 2026 Fest Pass after payment?",
    answer:
      "Immediately upon completing registration and verification, your unique QR-coded Digital Fest Pass (NU26-XXXX) is generated on the confirmation screen and sent to your registered Gmail address. Present this QR code along with your physical college ID card at the SAC Registration Desk upon arrival.",
  },
  {
    category: "Accommodation",
    question: "Is on-campus hostel accommodation provided for outstation participants?",
    answer:
      "Yes! Outstation participants who opt for accommodation during registration are allotted secure separate boys' and girls' hostel facilities inside the NIT Rourkela campus, complete with mattresses, 24/7 security, and easy access to campus food courts and mess halls.",
  },
  {
    category: "Accommodation",
    question: "How do I reach the NIT Rourkela campus?",
    answer:
      "NIT Rourkela is located ~7 km from Rourkela Junction Railway Station (well connected on the Howrah–Mumbai main line). Auto-rickshaws, Mo Bus services, and fest shuttle cabs run directly from Rourkela Railway Station to the NITR Main Gate. The nearest airports are Jharsuguda (VEJH, ~125 km) and Ranchi / Bhubaneswar.",
  },
  {
    category: "Events & Pro Shows",
    question: "Does one Fest Pass cover entry to Flagship Competitions and Pro Shows?",
    answer:
      "Absolutely! Your IGNITIA 2026 Fest Pass unlocks participation across Flagship Events (Footloose, Breakbeats, Lalkaar, Spotlight, Fashionista, Battle of Bands), Main & Fun Club Events, Fine Arts & Photo Exhibitions, AND evening Pro Shows (Olly Esse EDM Night, Maktub, and the Grand Finale Concert).",
  },
  {
    category: "Events & Pro Shows",
    question: "How do team events work? Does every team member need to register?",
    answer:
      "Yes, every individual member of a performing band, dance crew, street-play troupe, or quiz team must hold an active IGNITIA 2026 individual registration pass. Team formation and slot check-in are finalized via event rulebooks and on-spot verification counters.",
  },
  {
    category: "Events & Pro Shows",
    question: "Are certificates and cash prizes awarded to winners?",
    answer:
      "Yes! IGNITIA 2026 features a combined prize pool & goodies worth ₹10,00,000+, along with official SAC NIT Rourkela merit and participation certificates for finalists and winners.",
  },
  {
    category: "NITRIMUN",
    question: "If I register for NITRIMUN, do I need a separate IGNITIA pass?",
    answer:
      "No! Registering as a delegate for NITRIMUN 2026 automatically grants you full complimentary access to IGNITIA 2026 evening Pro Shows and cultural showcases—you do not need to purchase a separate fest pass.",
  },
  {
    category: "NITRIMUN",
    question: "Are school students eligible to participate in NITRIMUN 2026?",
    answer:
      "Yes! School students (Classes 9–12) are eligible to participate in UNHRC, UNGA DISEC, ECOSOC, AIPPM, and International Press (Photographer & Journalist). Overnight Crisis Committees and Moot Court are reserved exclusively for college students.",
  },
];

export const PORTFOLIO_MATRIX_URL =
  "https://docs.google.com/spreadsheets/d/1EfXSS9iMJWb6S9b9GvOlaqz4LFIpiGVEv2qZe44EG8Q/edit?usp=drivesdk";

export interface MunCommittee {
  value: string;
  label: string;
  shortName: string;
  agenda: string;
  schoolAllowed: boolean;
  isTeam?: boolean;
  badge: string;
}

export const MUN_COMMITTEES: MunCommittee[] = [
  {
    value: "UNHRC",
    shortName: "UNHRC",
    label: "United Nations Human Rights Council",
    agenda: "Safeguarding Digital Privacy, AI Surveillance Ethics & Fundamental Rights in Conflict Zones",
    schoolAllowed: true,
    badge: "School & College",
  },
  {
    value: "UNGA_DISEC",
    shortName: "UNGA DISEC",
    label: "UN General Assembly — Disarmament & International Security",
    agenda: "Regulating Autonomous Lethal Weapon Systems and Space Militarization Treaties",
    schoolAllowed: true,
    badge: "School & College",
  },
  {
    value: "ECOSOC",
    shortName: "ECOSOC",
    label: "Economic and Social Council",
    agenda: "Sovereign Debt Restructuring and Climate Finance Mechanisms for the Global South",
    schoolAllowed: true,
    badge: "School & College",
  },
  {
    value: "AIPPM",
    shortName: "AIPPM",
    label: "All India Political Parties Meet",
    agenda: "Deliberating Delimitation, Fiscal Federalism, and Electoral Reforms in Bharat",
    schoolAllowed: true,
    badge: "Bilingual Debate",
  },
  {
    value: "IP_JOURNALIST",
    shortName: "IP — Journalist",
    label: "International Press — Journalism Corps",
    agenda: "Investigative Reporting, Op-Eds, Press Conferences & Wire Dispatches Across Councils",
    schoolAllowed: true,
    badge: "Press Corps",
  },
  {
    value: "IP_PHOTOGRAPHER",
    shortName: "IP — Photographer",
    label: "International Press — Photojournalism",
    agenda: "Capturing Diplomatic Candids, Crisis Moments & Editorial Visual Essays",
    schoolAllowed: true,
    badge: "Press Corps",
  },
  {
    value: "UNSC_OVERNIGHT_CRISIS",
    shortName: "UNSC Crisis",
    label: "UNSC — Overnight Crisis Committee",
    agenda: "Classified Real-Time Midnight Geopolitical Flashpoint Simulation",
    schoolAllowed: false,
    badge: "College Only • Overnight",
  },
  {
    value: "AIPPM_OVERNIGHT_CRISIS",
    shortName: "AIPPM Crisis",
    label: "AIPPM — Overnight Crisis Committee",
    agenda: "Emergency Midnight Cabinet & Parliamentary Coalition Simulation",
    schoolAllowed: false,
    badge: "College Only • Overnight",
  },
  {
    value: "MOOT_COURT",
    shortName: "Moot Court",
    label: "Constitutional Moot Court (3 per team: 2 Speakers + 1 Researcher)",
    agenda: "Constitutional Bench Hearing on Fundamental Rights, Federal Jurisdiction & Digital Sovereignty",
    schoolAllowed: false,
    isTeam: true,
    badge: "3-Member Team",
  },
];

export const INDIAN_COLLEGES = [
  "National Institute of Technology Rourkela",
  "Indian Institute of Technology Bhubaneswar",
  "Indian Institute of Technology Kharagpur",
  "Indian Institute of Technology Madras",
  "Indian Institute of Technology Bombay",
  "KIIT Deemed to be University, Bhubaneswar",
  "Veer Surendra Sai University of Technology (VSSUT), Burla",
  "Indira Gandhi Institute of Technology (IGIT), Sarang",
  "National Institute of Fashion Technology (NIFT), Bhubaneswar",
  "International Institute of Information Technology (IIIT), Bhubaneswar",
  "Silicon University, Bhubaneswar",
  " Ravenshaw University, Cuttack",
  "Xavier Institute of Management (XIMB), Bhubaneswar",
  "All India Institute of Medical Sciences (AIIMS), Bhubaneswar",
  "National Law University Odisha (NLUO), Cuttack",
  "Birla Institute of Technology (BIT), Mesra",
  "National Institute of Technology Jamshedpur",
  "National Institute of Technology Raipur",
  "National Institute of Technology Durgapur",
  "Jadavpur University, Kolkata",
  "BJB Autonomous College, Bhubaneswar",
  "Government Autonomous College, Rourkela",
  "Municipal College, Rourkela",
];

export const FEST_TIMELINE = [
  {
    day: "Day 01",
    date: "Feb 06, 2026",
    theme: "Chromatic Dawn",
    accent: "from-[#FFFABE] via-[#E7581F] to-[#FB229E]",
    slots: [
      { time: "09:30 AM", title: "Grand Carnival Inauguration & NITRIMUN Opening Ceremony", venue: "BBA Auditorium" },
      { time: "10:30 AM", title: "The Quest of Chromara & Palette Fine Arts Opening", venue: "LA Lawns & RM Hall" },
      { time: "02:30 PM", title: "SPOTLIGHT Monoact & India Quiz Finals", venue: "BBA & TIIR Auditorium" },
      { time: "06:30 PM", title: "Fashionista Runway & Midnight Masque Ball", venue: "DTS & RM Hall" },
      { time: "08:30 PM", title: "Maktub Live by HeartBeats & DnB Bass Night", venue: "Dilip Tirkey Stadium" },
    ],
  },
  {
    day: "Day 02",
    date: "Feb 07, 2026",
    theme: "Kaleidoscope Pulse",
    accent: "from-[#FB229E] via-[#9906BE] to-[#3E71D9]",
    slots: [
      { time: "10:00 AM", title: "Lalkaar Street Play & General Quiz Showdown", venue: "SAC Courtyard & TIIR" },
      { time: "11:00 AM", title: "Terracotta Pottery Workshop & Odia Heritage Hunt", venue: "SAC & Lecture Avenue" },
      { time: "03:00 PM", title: "BREAKBEATS 1v1 & 3v3 Street Dance Battles", venue: "LA Lawns Amphitheatre" },
      { time: "04:30 PM", title: "Battle of Bands & Backalley Rap Rumble", venue: "DTS & SAC Open Stage" },
      { time: "08:30 PM", title: "Pro Show Headliner: OLLY ESSE Live EDM Night", venue: "Dilip Tirkey Stadium" },
    ],
  },
  {
    day: "Day 03",
    date: "Feb 08, 2026",
    theme: "Symphony of Spectra",
    accent: "from-[#F3BC16] via-[#EA0B0F] to-[#FF0092]",
    slots: [
      { time: "10:00 AM", title: "MELAS Quiz & Hip-Hop Freestyle Masterclass", venue: "TIIR & SAC Studio" },
      { time: "11:00 AM", title: "Footloose Grand Dance Championship", venue: "BBA Auditorium" },
      { time: "03:30 PM", title: "Colour Carnival Parade & NITRIMUN Closing Plenary", venue: "SAC Boulevard" },
      { time: "06:00 PM", title: "Kaarvaan 5.0 Spoken Word & Mushaira Evening", venue: "BBA Auditorium" },
      { time: "08:30 PM", title: "Grand Celebrity Concert Finale & Fireworks Salute", venue: "Dilip Tirkey Stadium" },
    ],
  },
];
