"use client";
import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Shield, FileText, Scale, HeartHandshake, ArrowLeft } from "lucide-react";
import { SPECIAL_IMAGES } from "../data/siteConfig";
import { FireworksCanvas, PaintButton, SectionHeading } from "../components/ui/Primitives";

const LEGAL_TABS = [
  { label: "Terms & Conditions", href: "/terms-and-conditions", icon: FileText },
  { label: "Privacy Policy", href: "/privacy-policy", icon: Shield },
  { label: "Refund Policy", href: "/refund-policy", icon: Scale },
  { label: "Code of Conduct", href: "/code-of-conduct", icon: HeartHandshake },
];

function LegalShell({
  title,
  updated = "Last updated: 15th December, 2025",
  children,
}: {
  title: string;
  updated?: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname() ?? "/";

  return (
    <div className="relative min-h-screen reg-bg-image pt-32 pb-28 px-4 sm:px-6 font-inria">
      <div className="fixed inset-0 bg-black/75 pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto space-y-8">
        <SectionHeading title={title} />

        {/* Policy Switcher */}
        <div className="flex flex-wrap justify-center gap-2">
          {LEGAL_TABS.map((t) => {
            const Icon = t.icon;
            const active = pathname === t.href;
            return (
              <Link
                key={t.href}
                href={t.href}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all border ${
                  active
                    ? "bg-gradient-to-r from-[#e7581f] to-[#fb229e] text-white border-transparent shadow-lg"
                    : "bg-white/8 text-white/75 border-white/15 hover:text-white hover:border-white/35"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{t.label}</span>
              </Link>
            );
          })}
        </div>

        <motion.article
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="form-container p-6 sm:p-10 space-y-6 text-white/88 leading-relaxed"
        >
          <div className="pb-4 border-b border-white/15 flex flex-wrap items-center justify-between gap-2">
            <h1 className="text-2xl sm:text-3xl font-calistoga text-white">{title}</h1>
            <span className="text-xs uppercase tracking-widest text-[#fffabe] bg-white/10 px-3 py-1 rounded-full">
              {updated}
            </span>
          </div>

          {children}
        </motion.article>
      </div>
    </div>
  );
}

export function TermsAndConditionsPage() {
  return (
    <LegalShell title="Terms & Conditions">
      <h2 className="text-xl font-bold text-white">Welcome to Nitrutsav 2026!</h2>
      <p>
        These Terms and Conditions outline the rules, protocols, and regulations for the use of
        Nitrutsav 2026&apos;s official website (<code className="text-[#fffabe]">nitrutsav.in</code>)
        and participation in the fest hosted at the National Institute of Technology Rourkela. By
        accessing this website and registering, we assume you accept these terms and conditions in
        full.
      </p>

      <h2 className="text-xl font-bold text-white pt-2">Intellectual Property Rights</h2>
      <p>
        Unless otherwise stated, Nitrutsav and/or its licensors own the intellectual property rights
        for all material on Nitrutsav 2026. All intellectual property rights are reserved. You may
        access this from Nitrutsav 2026 for your personal use subject to restrictions set in these
        terms and conditions. You must not:
      </p>
      <ul className="list-disc pl-6 space-y-1.5 text-white/85">
        <li>Copy or republish material from Nitrutsav 2026 without attribution</li>
        <li>Sell, rent, or sub-license material or fest passes from Nitrutsav 2026</li>
        <li>Reproduce, duplicate, or counterfeit digital QR passes</li>
        <li>Redistribute commercial content from Nitrutsav 2026</li>
      </ul>

      <h2 className="text-xl font-bold text-white pt-2">Participant Eligibility</h2>
      <p>
        Students from recognized educational institutions across India are eligible to participate
        in Nitrutsav 2026 upon presenting a valid physical college identity card. However, students
        from blacklisted institutions (e.g., Siksha O Anusandhan (SOA) University, including all its
        affiliated colleges, and Institute of Technical Education and Research (ITER)) are strictly
        prohibited from registering or participating in the fest.
      </p>

      <div className="p-4 rounded-xl bg-amber-500/15 border-l-4 border-amber-400 text-amber-100 text-sm">
        <strong className="block mb-1 text-amber-300">Important Note:</strong>
        If a student from a banned institution registers, their registration will be canceled
        immediately upon verification, and no refund will be provided.
      </div>

      <h2 className="text-xl font-bold text-white pt-2">Disclaimer &amp; Liability</h2>
      <p>
        To the maximum extent permitted by applicable law, we exclude all representations,
        warranties, and conditions relating to our website and the use of this website. Nothing in
        this disclaimer will limit or exclude our or your liability for fraud, fraudulent
        misrepresentation, or any liability that may not be excluded under applicable Indian law.
      </p>

      <p className="pt-2 text-sm text-white/75">
        If you have any questions about these Terms and Conditions, please contact us at{" "}
        <a href="mailto:team@nitrutsav.in" className="text-[#fffabe] underline font-semibold">
          team@nitrutsav.in
        </a>
        .
      </p>
    </LegalShell>
  );
}

export function PrivacyPolicyPage() {
  return (
    <LegalShell title="Privacy Policy">
      <p>
        This Privacy Policy describes our policies and procedures on the collection, use, and
        disclosure of your information when you use the Nitrutsav 2026 Service and tells you about
        your privacy rights and how the law protects you.
      </p>

      <h2 className="text-xl font-bold text-white pt-2">Types of Data Collected</h2>
      <p>
        While registering for Nitrutsav 2026 or NITRIMUN, we may ask you to provide certain
        personally identifiable information used to verify your student status, issue digital QR
        passes, and allocate campus accommodation:
      </p>
      <ul className="list-disc pl-6 space-y-1.5 text-white/85">
        <li>Full Name and Gmail address (via Google Authentication)</li>
        <li>Phone / WhatsApp number and emergency contact details</li>
        <li>Educational institution name, roll number, and uploaded College ID proof</li>
        <li>Transaction reference identifiers from our payment gateway partner (PayU / SBI)</li>
      </ul>

      <h2 className="text-xl font-bold text-white pt-2">Use of Your Personal Data</h2>
      <ul className="list-disc pl-6 space-y-1.5 text-white/85">
        <li>To manage your registration, event check-ins, and campus gate security clearance</li>
        <li>To allot hostel accommodation and communicate critical schedule updates</li>
        <li>To generate participation and merit certificates post-festival</li>
        <li>To prevent duplicate or fraudulent pass usage</li>
      </ul>

      <h2 className="text-xl font-bold text-white pt-2">Security &amp; Retention</h2>
      <p>
        The security of your Personal Data is paramount to us. All registration records are stored
        on encrypted cloud infrastructure managed by DSC NIT Rourkela and the Student Activity
        Centre (SAC) and are never sold to third-party advertisers.
      </p>

      <p className="pt-2 text-sm text-white/75">
        For data inquiries or corrections, write to{" "}
        <a href="mailto:team@nitrutsav.in" className="text-[#fffabe] underline font-semibold">
          team@nitrutsav.in
        </a>
        .
      </p>
    </LegalShell>
  );
}

export function RefundPolicyPage() {
  return (
    <LegalShell title="Refund Policy">
      <p>
        At Nitrutsav 2026, we are committed to providing an enriching experience for all
        participants. Please review our registration fee and refund policy carefully:
      </p>

      <h2 className="text-xl font-bold text-white pt-2">Pricing</h2>
      <p>
        The registration fees for Nitrutsav 2026 apply to all students from outside NIT Rourkela.
        This fee grants access to events, workshops, exhibitions, and Pro Shows during the fest. For
        students of NIT Rourkela with a valid institute identity card, registration is completely
        free.
      </p>

      <h2 className="text-xl font-bold text-white pt-2">
        No Refunds on Registrations and Payments
      </h2>
      <p>
        Once registration or payment is completed, refunds will not be issued under any
        circumstances. This applies to all ticket types, event passes, NITRIMUN delegate fees, and
        official merchandise purchases made through our website.
      </p>

      <div className="p-4 rounded-xl bg-white/10 border-l-4 border-[#fb229e] text-white text-sm">
        <strong>Important:</strong> We highly recommend double-checking your academic schedule,
        eligibility, and travel availability before confirming your registration.
      </div>

      <h2 className="text-xl font-bold text-white pt-2">Event Cancellation by Organizers</h2>
      <p>
        Refunds will only be issued if Nitrutsav 2026 is officially canceled in its entirety by the
        organizers. In such a case, all registered external participants will receive a full refund
        through the original payment method, processed within 14 business days of the official
        announcement.
      </p>

      <h2 className="text-xl font-bold text-white pt-2">Force Majeure</h2>
      <p>
        In the event of unforeseen circumstances such as natural disasters, government directives,
        or force majeure events beyond institutional control, organizers will make every effort to
        reschedule.
      </p>

      <p className="pt-2 text-sm text-white/75">
        Need payment verification support? Contact{" "}
        <a href="mailto:team@nitrutsav.in" className="text-[#fffabe] underline font-semibold">
          team@nitrutsav.in
        </a>{" "}
        (response within 24–48 hours).
      </p>
    </LegalShell>
  );
}

export function CodeOfConductPage() {
  return (
    <LegalShell title="Code of Conduct">
      <p>
        This Code of Conduct outlines our expectations for all participants, performers, delegates,
        and visitors at Nitrutsav 2026. We are committed to providing a welcoming, safe, and
        inclusive environment for everyone at NIT Rourkela.
      </p>

      <h2 className="text-xl font-bold text-white pt-2">Expected Behavior</h2>
      <ul className="list-disc pl-6 space-y-1.5 text-white/85">
        <li>Be respectful, courteous, and considerate toward fellow participants and campus staff</li>
        <li>Carry your NITRUTSAV 2026 QR Pass and valid College ID Card at all times</li>
        <li>Respect personal boundaries, hostel curfews, and venue safety rules</li>
        <li>Honor the artistic and cultural performances on stage without disruption</li>
        <li>Alert organizers or campus security immediately if you notice violations</li>
      </ul>

      <h2 className="text-xl font-bold text-white pt-2">Unacceptable Behavior</h2>
      <ul className="list-disc pl-6 space-y-1.5 text-white/85">
        <li>Harassment, intimidation, ragging, or discrimination in any form</li>
        <li>Physical or verbal abuse, or unwelcome advances</li>
        <li>Possession or consumption of alcohol, tobacco, or illegal substances on NITR campus</li>
        <li>Damage to auditoriums, hostel rooms, stage equipment, or campus property</li>
        <li>Unauthorized commercial recording without prior organizer clearance</li>
      </ul>

      <h2 className="text-xl font-bold text-white pt-2">Enforcement &amp; Reporting</h2>
      <p>
        Participants engaging in unacceptable behavior face immediate expulsion from the NIT
        Rourkela campus without refund, reporting to institutional/local authorities, and permanent
        debarment from future fests. Report any concern immediately to:
      </p>

      <div className="p-5 rounded-2xl bg-black/45 border border-white/15 space-y-2 text-sm">
        <p>
          <strong className="text-[#fffabe]">Email:</strong>{" "}
          <a href="mailto:team@nitrutsav.in" className="underline">
            team@nitrutsav.in
          </a>
        </p>
        <p>
          <strong className="text-[#fffabe]">Convenors:</strong> Shiba Nanda Sethy (+91-76828 66577)
          • Sidheshwar Mahananda (+91-63718 72187)
        </p>
        <p>
          <strong className="text-[#fffabe]">Organizing Team:</strong> Debadutta Nayak (+91-78550
          34580) • Shrinmaya Mallick (+91-72052 73401)
        </p>
      </div>
    </LegalShell>
  );
}

export function ComingSoonPage() {
  return (
    <section className="relative w-full min-h-screen bg-black overflow-hidden flex flex-col items-center justify-center px-4">
      <FireworksCanvas />

      <img decoding="async" loading="lazy"
        src={SPECIAL_IMAGES.comingSoonBg}
        alt="Carnival Background"
        className="absolute inset-0 w-full h-full object-cover opacity-75"
      />
      <div className="absolute inset-0 bg-black/50" />

      <div className="relative z-20 flex flex-col items-center text-center gap-8 max-w-3xl pt-16">
        <img decoding="async" loading="lazy"
          src={SPECIAL_IMAGES.balloon}
          alt="Carnival Balloon"
          className="w-28 sm:w-36 h-auto animate-float drop-shadow-2xl"
        />

        <img decoding="async" loading="lazy"
          src={SPECIAL_IMAGES.comingSoonLogo}
          alt="NITRUTSAV 2026"
          className="w-[85%] max-w-[620px] h-auto drop-shadow-[0_0_30px_rgba(255,215,0,0.35)]"
        />

        <p className="font-berlins text-xl sm:text-2xl text-[#fffabe] tracking-wider uppercase">
          More Enchanting Surprises Unfolding at the Carnival of Colors!
        </p>

        <div className="flex flex-wrap justify-center gap-4">
          <PaintButton href="/" className="h-[58px] w-[220px]">Back to Home</PaintButton>
          <PaintButton href="/events" className="h-[58px] w-[220px]">Explore Events</PaintButton>
        </div>
      </div>
    </section>
  );
}

export function NotFoundPage() {
  return (
    <section className="relative w-full min-h-screen bg-black overflow-hidden flex items-center justify-center">
      <FireworksCanvas />

      <img decoding="async" loading="lazy"
        src={SPECIAL_IMAGES.comingSoonBg}
        alt="Carnival Background"
        className="absolute inset-0 w-full h-full object-cover opacity-70"
      />
      <div className="absolute inset-0 bg-black/55" />

      {/* Background Watermark Logos (Original nitrutsav.in Not-Found Design) */}
      <div className="absolute inset-0 flex flex-col items-center justify-around pointer-events-none opacity-25 px-6">
        <img decoding="async" loading="lazy"
          src={SPECIAL_IMAGES.comingSoonLogo}
          alt=""
          className="w-[70%] max-w-[460px] hidden md:block"
        />
        <img decoding="async" loading="lazy"
          src={SPECIAL_IMAGES.comingSoonLogo}
          alt=""
          className="w-[80%] max-w-[740px]"
        />
        <img decoding="async" loading="lazy"
          src={SPECIAL_IMAGES.comingSoonLogo}
          alt=""
          className="w-[70%] max-w-[460px] hidden md:block"
        />
      </div>

      {/* Floating 404 Artwork + Return CTA */}
      <div className="relative z-30 flex flex-col items-center gap-6 px-4 text-center pt-12">
        <img decoding="async" loading="lazy"
          src={SPECIAL_IMAGES.notFound}
          alt="404 Page Not Found"
          className="w-[clamp(220px,55vw,380px)] h-auto animate-float drop-shadow-[0_20px_50px_rgba(0,0,0,0.85)]"
        />
        <p className="font-inria text-lg text-white/85">
          Looks like you wandered off the Carnival parade route!
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-gradient-to-r from-[#e7581f] via-[#fb229e] to-[#9906be] text-white font-inria font-bold uppercase tracking-wider shadow-xl hover:scale-105 transition-transform"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to Carnival</span>
        </Link>
      </div>
    </section>
  );
}
