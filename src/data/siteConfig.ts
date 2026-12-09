export const BROCHURE_URL =
  "https://drive.google.com/drive/folders/1mhJPIqkhvivsAPsKli1a7xEq2tXqdt91";

export const HERO_IMAGES = {
  mainBackground:
    "https://res.cloudinary.com/domaovjhf/image/upload/v1767961255/nitrutsav-2026/pmlogcv1tcfjwujylf19.webp",
  girl: "/images/mata.png",
  background:
    "/images/hero-scene.webp",
  backgroundMobile:
    "/images/hero-scene-mobile.webp",
  owlLeft:
    "/images/hero-feathers.webp",
  owlRight:
    "/images/hero-owl.webp",
  peacockLeft:
    "/images/hero-peacock.webp",
  logo: "/images/hero.svg",
  editionLogo:
    "https://res.cloudinary.com/domaovjhf/image/upload/v1767961238/Edition_Logo_jjz1jx.svg",
} as const;

export const PARALLAX_MOUSE = {
  background: { x: 0.35, y: 0.18 },
  girl: { x: 2.1, y: 0.95 },
  owls: { x: 1.55, y: 0.85 },
  peacockFeathers: { x: 1.3, y: 0.65 },
  owlRight: { x: 1.15, y: 0.55 },
  logo: { x: 0.65, y: 0.32 },
} as const;

export const PARALLAX_SCROLL = {
  background: 0.1,
  girl: 0.35,
  owls: 0.2,
  logo: 0.25,
} as const;

export const TRANSITIONS = {
  background: 0.16,
  girl: 0.16,
  owls: 0.16,
  logo: 0.2,
} as const;

export const NAVBAR_IMAGES = {
  mobileLogo:
    "/images/splash-icon.png",
  categoryIcon:
    "https://res.cloudinary.com/domaovjhf/image/upload/v1767961284/nitrutsav-2026/fiygqmrv2lnxvth7yetd.webp",
};

export interface NavItem {
  label: string;
  href: string;
  external?: boolean;
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Events", href: "/events" },
  { label: "Gallery", href: "/gallery" },
  { label: "Team", href: "/team" },
  { label: "Merch", href: "/merch" },
  { label: "Sponsors", href: "/sponsors" },
  { label: "FAQs", href: "/faqs" },
];

export const FOOTER_IMAGES = {
  illustration:
    "/images/footer-mandala.webp",
  background:
    "https://res.cloudinary.com/domaovjhf/image/upload/v1767961269/nitrutsav-2026/fnbnrf0nstqqbw1peoaq.webp",
  logo: "/images/hero.svg",
};

export const FOOTER_LINKS = {
  quickLinks: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Events", href: "/events" },
  { label: "Gallery", href: "/gallery" },
    { label: "Merch", href: "/merch" },
    { label: "Sponsors", href: "/sponsors" },
    { label: "Register", href: "/register" },
    { label: "FAQs", href: "/faqs" },
    { label: "Contact", href: "/contact" },
  ],
  legalLinks: [
    { label: "Terms & Conditions", href: "/terms-and-conditions" },
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Refund Policy", href: "/refund-policy" },
    { label: "Code of Conduct", href: "/code-of-conduct" },
    { label: "Contact", href: "/team?section=contact" },
  ],
  socialLinks: [
    {
      label: "Instagram",
      href: "https://instagram.com/pranjal__.31",
    },
    {
      label: "WhatsApp",
      href: "https://wa.me/919219920362",
    },
  ],
  contact: {
    email: "yapranjal31@gmail.com",
  },
  credits: {
    team: "Team Braynix",
    teamLink: "https://braynix.in",
    copyright: "© 2026 Ignitia. All rights reserved.",
  },
};

export const SPECIAL_IMAGES = {
  comingSoonBg:
    "https://res.cloudinary.com/domaovjhf/image/upload/v1767961276/nitrutsav-2026/vlgfmtlgph7ltfjtzv3s.webp",
  comingSoonLogo:
    "https://res.cloudinary.com/domaovjhf/image/upload/v1767961277/nitrutsav-2026/jtlvsiviwun3qa6gp23i.webp",
  balloon:
    "https://res.cloudinary.com/domaovjhf/image/upload/v1767961279/nitrutsav-2026/ejsih2yhvzq2jaemzeju.webp",
  notFound:
    "https://res.cloudinary.com/domaovjhf/image/upload/v1767961280/nitrutsav-2026/l5dcuo4dh0pvtzcctcn2.webp",
  sponsorsBg:
    "/images/sponsors-texture.webp",
  eventsBg:
    "/images/carnival-texture.webp",
};

export interface Official {
  name: string;
  title: string;
  department?: string;
  designation?: string;
  email?: string;
  society?: string;
}

export const INSTITUTE_OFFICIALS: Official[] = [
  {
    name: "Shri Pranveer Singh",
    title: "Chairman",
    designation: "Patron, Ignitia 2026",
    email: "info@psit.ac.in",
  },
  {
    name: "Prof. (Dr.) A. P. Singh",
    title: "Director",
    designation: "Pranveer Singh Institute of Technology",
    email: "director@psit.ac.in",
  },
  {
    name: "Dean Student Welfare",
    title: "Dean (Student Welfare)",
    designation: "PSIT Kanpur",
    email: "dsw@psit.ac.in",
  },
];

export interface ContactPerson {
  id: string;
  name: string;
  role: string;
  committee?: string;
  phone: string;
  email?: string;
  image?: string;
  bio?: string;
  highlights?: string[];
}

export const CONVENORS: ContactPerson[] = [
  {
    id: "shiba",
    name: "Shiba Nanda Sethy",
    role: "(Convenor - IGNITIA)",
    committee: "Overall Fest Execution & Operations",
    phone: "+91 9219920362",
    email: "yapranjal31@gmail.com",
    image:
      "https://res.cloudinary.com/domaovjhf/image/upload/v1767961273/nitrutsav-2026/ovwfvrsrhkkw4iigcdzk.jpg",
  },
  {
    id: "sidheshwar",
    name: "Sidheshwar Mahananda",
    role: "(Convenor - IGNITIA)",
    committee: "Cultural Affairs & Strategic Relations",
    phone: "+91-63718 72187",
    email: "team@ignitia.in",
    image:
      "https://res.cloudinary.com/domaovjhf/image/upload/v1767961274/nitrutsav-2026/eo2bsfu5xno4fe0dqrse.jpg",
  },
];

export const CORE_ORGANIZING_TEAM: ContactPerson[] = [
  {
    id: "pranjal",
    name: "Pranjal Yadav",
    role: "(Tech Team & Core Team - 2k26 Ignitia)",
    committee: "Ignitia Tech Team · Lead Developer & Architecture",
    phone: "+91 9219920362",
    email: "yapranjal31@gmail.com",
    image: "/images/pranjal.png",
    bio: "Full-stack architect in the Ignitia Tech Team behind the web platform, QR ticketing engine, Razorpay live checkout, and Cloudflare Workers edge deployment.",
    highlights: ["Ignitia Tech Team", "Next.js & WebGL", "github.com/pranjal2410719"],
  },
  {
    id: "avtaar",
    name: "Avtaar Kumar Singh",
    role: "(Tech Team & Core Team - 2k26 Ignitia)",
    committee: "Ignitia Tech Team · Platform & Event Operations",
    phone: "+91 7091995168",
    email: "2k24.cs1g.2412849@gmail.com",
    image: "/images/avtaar.png",
    bio: "Ignitia Tech Team engineer supporting registration systems, QR check-in workflows, venue scheduling, and on-ground technical operations at PSIT Kanpur.",
    highlights: ["Ignitia Tech Team", "QR & Check-in Ops", "Schedule & Logistics"],
  },
  {
    id: "aviral",
    name: "Aviral Bajpai",
    role: "(Tech Team & Core Team - 2k26 Ignitia)",
    committee: "Ignitia Tech Team · Web Systems & Outreach",
    phone: "+91 6263114179",
    email: "2k24.cs1g.2413729@gmail.com",
    image: "/images/aviral.png",
    bio: "Ignitia Tech Team contributor handling platform content, sponsor & delegate portals, campus outreach, and participant onboarding.",
    highlights: ["Ignitia Tech Team", "Web & Content", "Delegate Relations"],
  },
];

export const INSTITUTE_INFO = {
  name: "Pranveer Singh Institute of Technology (PSIT)",
  location: "PSIT Kanpur, Bhauti Pratappur, Kanpur, Uttar Pradesh, India",
};
