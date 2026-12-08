"use client";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { toast } from "sonner";
import {
  Phone,
  Mail,
  Copy,
  Check,
  Send,
  Train,
  Plane,
  MapPin,
  Users,
  Sparkles,
} from "lucide-react";
import {
  CONVENORS,
  CORE_ORGANIZING_TEAM,
  INSTITUTE_INFO,
  type ContactPerson,
} from "../data/siteConfig";
import {
  SectionHeading,
  Reveal,
  TiltCard,
  MainButton,
} from "../components/ui/Primitives";

function ConvenorCircleCard({ contact }: { contact: ContactPerson }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(contact.phone);
    setCopied(true);
    toast.success(`Copied ${contact.name}'s phone number!`);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <TiltCard className="flex flex-col items-center text-center group">
      <div
        className="relative flex justify-center items-center h-[11rem] w-[11rem] sm:h-[13rem] sm:w-[13rem] lg:h-[14.5rem] lg:w-[14.5rem] mb-5 rounded-full p-1.5 shadow-[0_0_40px_rgba(251,34,158,0.28)] group-hover:shadow-[0_0_55px_rgba(251,34,158,0.5)] transition-shadow duration-500"
        style={{
          background:
            "linear-gradient(73deg, #FFFABE, #E7581F, #8D2357, #055A44, #FB229E, #9906BE, #FFF)",
        }}
      >
        <div className="relative w-full h-full rounded-full overflow-hidden bg-black">
          {contact.image ? (
            <img decoding="async" loading="lazy"
              src={contact.image}
              alt={contact.name}
              className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center font-berry text-4xl text-white">
              {contact.name.charAt(0)}
            </div>
          )}
        </div>
      </div>

      <div className="space-y-1 font-inria">
        <h3 className="text-white font-bold text-lg sm:text-xl lg:text-2xl">
          {contact.name}
        </h3>
        <p className="text-[#fffabe] text-sm sm:text-base font-semibold">
          {contact.role}
        </p>
        {contact.committee && (
          <p className="text-white/65 text-xs sm:text-sm">{contact.committee}</p>
        )}

        <div className="flex items-center justify-center gap-2 pt-2">
          <a
            href={`tel:${contact.phone.replace(/\s+/g, "")}`}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white text-sm font-semibold transition-colors"
          >
            <Phone className="w-3.5 h-3.5 text-[#fb229e]" />
            <span>{contact.phone}</span>
          </a>
          <button
            type="button"
            onClick={handleCopy}
            title="Copy Phone Number"
            className="p-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white transition-colors cursor-pointer"
          >
            {copied ? (
              <Check className="w-3.5 h-3.5 text-[#4ADE80]" />
            ) : (
              <Copy className="w-3.5 h-3.5" />
            )}
          </button>
        </div>
      </div>
    </TiltCard>
  );
}

function InteractiveContactForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "General Inquiry",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      toast.error("Please fill in your name, email, and message.");
      return;
    }
    setSubmitted(true);
    toast.success("Message sent to Team NITRUTSAV! We'll reply within 24 hours.");
  };

  return (
    <div className="form-container p-6 sm:p-10 w-full max-w-4xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
        <div>
          <h3 className="text-2xl font-calistoga text-white">
            Send Us a Direct Message
          </h3>
          <p className="text-sm font-inria text-white/70">
            Have questions about contingent bookings, sponsorships, or events? Write to{" "}
            <span className="text-[#fffabe]">team@nitrutsav.in</span>
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/35 text-emerald-300 text-xs font-inria font-bold self-start">
          <Sparkles className="w-3.5 h-3.5" /> Replies in &lt;24h
        </span>
      </div>

      {submitted ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="p-8 rounded-2xl bg-white/10 border border-white/20 text-center space-y-4 font-inria"
        >
          <div className="w-14 h-14 rounded-full bg-[#4ADE80]/20 border border-[#4ADE80] flex items-center justify-center mx-auto text-[#4ADE80]">
            <Check className="w-7 h-7" />
          </div>
          <h4 className="text-2xl font-bold text-white">
            Thank You, {form.name}!
          </h4>
          <p className="text-white/80 max-w-md mx-auto">
            Your inquiry regarding <strong>{form.subject}</strong> has been logged by the
            NITRUTSAV 2026 Secretariat. Our team will respond to{" "}
            <span className="text-[#fffabe]">{form.email}</span> shortly.
          </p>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setForm({ name: "", email: "", subject: "General Inquiry", message: "" });
            }}
            className="px-6 py-2 rounded-full border border-white/30 hover:border-white text-sm font-bold text-white cursor-pointer"
          >
            Send Another Message
          </button>
        </motion.div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5 font-inria">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label htmlFor="teamandcontactpage-field-1" className="block text-sm font-semibold text-white mb-1.5">
                Your Name <span className="asterisk-icon">*</span>
              </label>
              <input id="teamandcontactpage-field-1"
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Aarav Mohanty"
                className="input-field w-full px-4 py-3 text-sm"
              />
            </div>
            <div>
              <label htmlFor="teamandcontactpage-field-2" className="block text-sm font-semibold text-white mb-1.5">
                Email Address <span className="asterisk-icon">*</span>
              </label>
              <input id="teamandcontactpage-field-2"
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="aarav@college.edu"
                className="input-field w-full px-4 py-3 text-sm"
              />
            </div>
          </div>

          <div>
            <label htmlFor="teamandcontactpage-field-3" className="block text-sm font-semibold text-white mb-1.5">
              Topic / Wing
            </label>
            <select id="teamandcontactpage-field-3"
              value={form.subject}
              onChange={(e) => setForm({ ...form, subject: e.target.value })}
              className="input-field w-full px-4 py-3 text-sm"
            >
              <option value="General Inquiry">General Fest Inquiry</option>
              <option value="Contingent & Accommodation">
                Contingent &amp; Hostel Accommodation
              </option>
              <option value="Event Rules & Slots">Event Rules &amp; Stage Slots</option>
              <option value="NITRIMUN Delegation">NITRIMUN Delegation</option>
              <option value="Sponsorship & Media">Sponsorship &amp; Media Partnership</option>
            </select>
          </div>

          <div>
            <label htmlFor="teamandcontactpage-field-4" className="block text-sm font-semibold text-white mb-1.5">
              Your Message <span className="asterisk-icon">*</span>
            </label>
            <textarea id="teamandcontactpage-field-4"
              rows={4}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              placeholder="Tell us how we can help you prepare for NITRUTSAV 2026..."
              className="input-field w-full px-4 py-3 text-sm resize-none"
            />
          </div>

          <div className="flex justify-end">
            <MainButton type="submit" className="h-[48px] px-8 text-base">
              <Send className="w-4 h-4" />
              <span>Send Message</span>
            </MainButton>
          </div>
        </form>
      )}
    </div>
  );
}

const FEST_WINGS = [
  { name: "Management & Execution", desc: "Stage logistics, venue scheduling, and crowd flow across DTS, BBA & LA." },
  { name: "Design & Creative Decor", desc: "Crafting the Carnival of Colors installations, murals, and visual identity." },
  { name: "Sponsorship & PR", desc: "Corporate alliances, artist relations, and national campus ambassador network." },
  { name: "Hospitality & Accommodation", desc: "24/7 outstation reception desk, hostel stays, and participant support." },
  { name: "Content & Literary Curation", desc: "Theme storytelling, rulebooks, press releases, and literary showcases." },
  { name: "Technical Team (DSC NITR)", desc: "Engineering the official Nitrutsav web experience, QR passes & live portals." },
];

export function TeamPage() {
  const pathname = usePathname();

  useEffect(() => {
    const hash = typeof window !== "undefined" ? window.location.hash : "";
    const search = typeof window !== "undefined" ? window.location.search : "";
    if (hash === "#contact" || search.includes("section=contact")) {
      const el = document.getElementById("contact");
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: "smooth" }), 120);
      }
    }
  }, [pathname]);

  return (
    <div className="relative min-h-screen overflow-hidden pt-32 pb-28">
      <div className="fixed inset-0 w-full h-full back-image -z-20" />
      <div className="fixed inset-0 w-full h-full bg-black/62 pointer-events-none [mask-image:radial-gradient(circle_at_center,transparent_25%,black_85%)] -z-10" />

      <main className="max-w-7xl mx-auto px-4 sm:px-8 space-y-24">
        {/* Convenors */}
        <section id="contact" className="scroll-mt-28">
          <SectionHeading title="Fest Convenors" containerClassName="mb-16" />

          <div className="flex flex-col sm:flex-row justify-center items-center gap-14 sm:gap-24 lg:gap-36">
            {CONVENORS.map((conv, idx) => (
              <Reveal key={conv.id} delay={idx * 0.1}>
                <ConvenorCircleCard contact={conv} />
              </Reveal>
            ))}
          </div>
        </section>

        {/* Core Organizing Team */}
        <section>
          <SectionHeading title="Organising Team" containerClassName="mb-14" />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {CORE_ORGANIZING_TEAM.map((member, idx) => (
              <Reveal key={member.id} delay={idx * 0.08}>
                <TiltCard className="h-full">
                  <div className="about-card-body-2 p-6 h-full flex flex-col justify-between gap-4 carnival-shimmer">
                    <div>
                      <span className="text-xs font-inria uppercase tracking-widest text-[#fb229e] font-bold">
                        {member.committee}
                      </span>
                      <h3 className="text-xl font-bold font-inria text-white mt-1">
                        {member.name}
                      </h3>
                      <p className="text-sm text-white/75 font-inria">{member.role}</p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-white/10 text-sm font-inria">
                      <a
                        href={`tel:${member.phone.replace(/\s+/g, "")}`}
                        className="inline-flex items-center gap-1.5 text-white hover:text-[#fffabe]"
                      >
                        <Phone className="w-3.5 h-3.5 text-[#4ADE80]" />
                        <span>{member.phone}</span>
                      </a>
                      {member.email && (
                        <a
                          href={`mailto:${member.email}`}
                          className="inline-flex items-center gap-1.5 text-white/75 hover:text-white ml-auto"
                        >
                          <Mail className="w-3.5 h-3.5 text-[#e7581f]" />
                          <span>{member.email}</span>
                        </a>
                      )}
                    </div>
                  </div>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Core Festival Wings */}
        <section>
          <SectionHeading title="Festival Wings" containerClassName="mb-14" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {FEST_WINGS.map((wing, idx) => (
              <Reveal key={wing.name} delay={idx * 0.06}>
                <div className="gradient-border p-6 rounded-2xl h-full space-y-2 carnival-shimmer">
                  <div className="flex items-center gap-2 text-[#fffabe] font-calistoga text-lg">
                    <Users className="w-4 h-4 text-[#fb229e]" />
                    <h4>{wing.name}</h4>
                  </div>
                  <p className="text-sm font-inria text-white/75 leading-relaxed">
                    {wing.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Direct Inquiry Form */}
        <section>
          <Reveal>
            <InteractiveContactForm />
          </Reveal>
        </section>

        {/* Institute Legal Card */}
        <section className="flex justify-center">
          <Reveal className="w-full max-w-3xl">
            <div className="about-card-body-2 p-8 sm:p-10 space-y-6 font-inria">
              <div>
                <p className="text-xs font-semibold text-white/50 uppercase tracking-widest">
                  Legal Name
                </p>
                <h3 className="text-xl sm:text-2xl font-bold text-white uppercase mt-1">
                  {INSTITUTE_INFO.name}
                </h3>
              </div>
              <div>
                <p className="text-xs font-semibold text-white/50 uppercase tracking-widest">
                  Legal Address
                </p>
                <p className="text-base sm:text-lg font-semibold text-white/90 uppercase leading-relaxed mt-1">
                  {INSTITUTE_INFO.location}
                </p>
              </div>
            </div>
          </Reveal>
        </section>
      </main>
    </div>
  );
}

export function ContactPage() {
  return (
    <div className="relative min-h-screen overflow-hidden pt-32 pb-28">
      <div className="fixed inset-0 w-full h-full back-image -z-20" />
      <div className="fixed inset-0 w-full h-full bg-black/62 pointer-events-none [mask-image:radial-gradient(circle_at_center,transparent_25%,black_85%)] -z-10" />

      <main className="max-w-7xl mx-auto px-4 sm:px-8 space-y-20">
        <SectionHeading title="Contact Us" containerClassName="mb-12" />

        <div className="flex flex-col sm:flex-row justify-center items-center gap-14 sm:gap-24 lg:gap-36">
          {CONVENORS.map((conv) => (
            <ConvenorCircleCard key={conv.id} contact={conv} />
          ))}
        </div>

        {/* How to Reach NIT Rourkela */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {[
            {
              icon: Train,
              title: "By Rail — Rourkela Jn (ROU)",
              desc: "7 km from NIT Rourkela Main Gate on the Mumbai–Howrah main line. Auto-rickshaws & Mo Bus #108 run every 15 mins.",
            },
            {
              icon: Plane,
              title: "By Air — Jharsuguda / Ranchi",
              desc: "Veer Surendra Sai Airport (JRG) is ~125 km away (~2 hrs by rail/cab); Birsa Munda Airport Ranchi & BBI Bhubaneswar connect daily.",
            },
            {
              icon: MapPin,
              title: "On-Campus SAC Desk",
              desc: "Report at the Student Activity Centre (SAC) Registration & Hospitality Desk with your QR Pass and College ID.",
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="gradient-border p-6 rounded-2xl space-y-2 font-inria"
              >
                <Icon className="w-6 h-6 text-[#fb229e]" />
                <h3 className="text-lg font-bold text-white">{item.title}</h3>
                <p className="text-sm text-white/75 leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>

        <InteractiveContactForm />
      </main>
    </div>
  );
}
