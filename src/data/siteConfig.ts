export const BROCHURE_URL =
  "https://drive.google.com/drive/folders/1mhJPIqkhvivsAPsKli1a7xEq2tXqdt91";

export const HERO_IMAGES = {
  mainBackground:
    "https://res.cloudinary.com/domaovjhf/image/upload/v1767961255/nitrutsav-2026/pmlogcv1tcfjwujylf19.webp",
  girl: "/images/hero-performer.webp",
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
  logo: "/images/hero-wordmark.webp",
  editionLogo:
    "https://res.cloudinary.com/domaovjhf/image/upload/v1767961238/Edition_Logo_jjz1jx.svg",
} as const;

export const LOADER_IMAGES = {
  background:
    "/images/intro-paper.webp",
  inkSplash:
    "https://res.cloudinary.com/domaovjhf/image/upload/v1767961265/ink-spread-5_bges7b.gif",
  filledSvg: "/f1.svg",
  outlineSvg: "/o1.svg",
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
    "/images/nav-mark.webp",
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
  { label: "Brochure", href: BROCHURE_URL, external: true },
  { label: "Events", href: "/events" },
  { label: "Team", href: "/team" },
  { label: "Merch", href: "/merch" },
  { label: "Sponsors", href: "/sponsors" },
  { label: "MUN", href: "/register/mun" },
  { label: "FAQs", href: "/faqs" },
];

export const FOOTER_IMAGES = {
  illustration:
    "/images/footer-mandala.webp",
  background:
    "https://res.cloudinary.com/domaovjhf/image/upload/v1767961269/nitrutsav-2026/fnbnrf0nstqqbw1peoaq.webp",
  logo: "https://res.cloudinary.com/domaovjhf/image/upload/v1767961270/nitrutsav-2026/fd86fetpf7gqajn0pb43.svg",
};

export const FOOTER_LINKS = {
  quickLinks: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Events", href: "/events" },
    { label: "MUN", href: "/register/mun" },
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
      href: "https://www.instagram.com/nitrutsav_nitr?igsh=dTZvbWUzeGRvMmRw",
    },
    {
      label: "WhatsApp",
      href: "https://whatsapp.com/channel/0029Vb7VdBI4Crfn867OO73q",
    },
  ],
  contact: {
    email: "team@nitrutsav.in",
  },
  credits: {
    team: "DSC NIT Rourkela",
    teamLink: "https://gdsc-nitr.netlify.app",
    copyright: "© 2026 Nitrutsav, NIT Rourkela. All rights reserved.",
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
    name: "Prof. K. Umamaheshwar Rao",
    title: "Director",
    designation: "Patron, NITRUTSAV 2026",
    email: "director@nitrkl.ac.in",
  },
  {
    name: "Prof. Niranjan Panda",
    title: "Dean (Student Welfare)",
    designation: "Professor",
    email: "dean-sw@nitrkl.ac.in",
  },
  {
    name: "Prof. Rajeev Kumar Panda",
    title: "President, SAC",
    designation: "Professor",
    email: "rkpanda@nitrkl.ac.in",
  },
  {
    name: "Prof. Prateek Khatri",
    title: "Vice President",
    society: "Literary & Cultural Society, SAC",
    designation: "Assistant Professor, Chemical Engineering",
    email: "khatrip@nitrkl.ac.in",
  },
  {
    name: "Prof. Adyasha Swayamsiddha Amanta",
    title: "Vice President",
    society: "Literary & Cultural Society, SAC",
    designation: "Assistant Professor, Civil Engineering",
    email: "amantaa@nitrkl.ac.in",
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
}

export const CONVENORS: ContactPerson[] = [
  {
    id: "shiba",
    name: "Shiba Nanda Sethy",
    role: "(Convenor - NITRUTSAV)",
    committee: "Overall Fest Execution & Operations",
    phone: "+91-76828 66577",
    email: "team@nitrutsav.in",
    image:
      "https://res.cloudinary.com/domaovjhf/image/upload/v1767961273/nitrutsav-2026/ovwfvrsrhkkw4iigcdzk.jpg",
  },
  {
    id: "sidheshwar",
    name: "Sidheshwar Mahananda",
    role: "(Convenor - NITRUTSAV)",
    committee: "Cultural Affairs & Strategic Relations",
    phone: "+91-63718 72187",
    email: "team@nitrutsav.in",
    image:
      "https://res.cloudinary.com/domaovjhf/image/upload/v1767961274/nitrutsav-2026/eo2bsfu5xno4fe0dqrse.jpg",
  },
];

export const CORE_ORGANIZING_TEAM: ContactPerson[] = [
  {
    id: "debadutta",
    name: "Debadutta Nayak",
    role: "(Organizing Team - NITRUTSAV)",
    committee: "Events & Stage Management",
    phone: "+91-78550 34580",
    email: "events@nitrutsav.in",
  },
  {
    id: "shrinmaya",
    name: "Shrinmaya Mallick",
    role: "(Organizing Team - NITRUTSAV)",
    committee: "Sponsorship & Public Relations",
    phone: "+91-72052 73401",
    email: "sponsors@nitrutsav.in",
  },
  {
    id: "hospitality",
    name: "Hospitality & Accommodation Desk",
    role: "(Participant Relations - SAC)",
    committee: "Guest Reception & Campus Stay",
    phone: "+91-76828 66577",
    email: "team@nitrutsav.in",
  },
  {
    id: "tech",
    name: "DSC NIT Rourkela",
    role: "(Official Technical Partner)",
    committee: "Web Platform, Registrations & Passes",
    phone: "+91-63718 72187",
    email: "team@dscnitrourkela.org",
  },
];

export const INSTITUTE_INFO = {
  name: "NATIONAL INSTITUTE OF TECHNOLOGY ROURKELA",
  location:
    "SRICCE OFFICE NIT ROURKELA, NATIONAL INSTITUTE OF TECHNOLOGY, ROURKELA, SECTOR-02, ROURKELA, Sundargarh, Odisha, 769008",
};
