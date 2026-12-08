"use client";

import { useState } from "react";
import { toast } from "sonner";
import { ExternalLink, Handshake, Check } from "lucide-react";
import { SPONSORS_LIST, PAST_SPONSORS } from "../data/festContent";
import { SPECIAL_IMAGES, BROCHURE_URL } from "../data/siteConfig";
import {
  SectionHeading,
  Reveal,
  TiltCard,
  MainButton,
} from "../components/ui/Primitives";

import { Dialog } from "../components/ui/Dialog";

export default function SponsorsPage() {
  const [showSponsorModal, setShowSponsorModal] = useState(false);
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [tier, setTier] = useState("Title / Major Sponsor");
  const [sent, setSent] = useState(false);

  const sponsorTiers = [...new Set(SPONSORS_LIST.map((s) => s.type))];

  const grouped = SPONSORS_LIST.reduce(
    (acc, sp) => {
      if (!acc[sp.type]) acc[sp.type] = [];
      acc[sp.type]!.push(sp);
      return acc;
    },
    {} as Record<string, typeof SPONSORS_LIST>
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!company.trim() || !email.trim()) {
      toast.error("Please enter company name and work email.");
      return;
    }
    setSent(true);
    toast.success("Sponsorship proposal request sent to IGNITIA Corporate Team!");
  };

  return (
    <div className="bg-[#010005] w-full relative text-white min-h-screen flex flex-col items-center pb-28 overflow-hidden">
      <img decoding="async" loading="lazy"
        className="back-image-spons opacity-80 -z-0"
        alt="Carnival Sponsors Background"
        src={SPECIAL_IMAGES.sponsorsBg}
      />
      <div className="fixed inset-0 bg-black/55 pointer-events-none z-0" />

      <div className="w-full max-w-[1440px] px-4 md:px-10 pt-32 z-10 flex flex-col items-center gap-16">
        <div className="text-center space-y-5 max-w-3xl">
          <SectionHeading title="Our Sponsors" />
          <p className="font-inria text-base sm:text-lg text-white/80">
            Powering Eastern India&apos;s grandest Literary &amp; Cultural Carnival at NIT Rourkela.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => {
                setSent(false);
                setShowSponsorModal(true);
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full gradient-border-btn font-inria font-bold text-sm uppercase tracking-wider text-white hover:scale-105 transition-transform cursor-pointer"
            >
              <Handshake className="w-4 h-4 text-[#fffabe]" />
              <span>Partner With Us</span>
            </button>

            <a
              href={BROCHURE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/25 hover:border-white font-inria font-semibold text-sm text-white/90 hover:text-white transition-colors"
            >
              <span>Sponsorship Brochure ↗</span>
            </a>
          </div>
        </div>

        {/* Sponsor Tiers */}
        <div className="flex flex-col items-center w-full gap-20 md:gap-24 mt-4">
          {sponsorTiers.map((tierName) => {
            const list = grouped[tierName] || [];
            return (
              <div key={tierName} className="flex flex-col items-center gap-10 w-full">
                <Reveal>
                  <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-berkshire tracking-wider text-white drop-shadow-[0_0_18px_rgba(251,34,158,0.45)] text-center">
                    {tierName}
                  </h2>
                </Reveal>

                <div className="flex flex-wrap justify-center gap-8 md:gap-12 w-full px-2">
                  {list.map((sp, idx) => (
                    <Reveal key={sp.name} delay={idx * 0.07}>
                      <TiltCard className="flex flex-col items-center gap-3.5 group">
                        <a
                          href={sp.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="relative w-[min(260px,100%)] h-[190px] sm:w-[330px] sm:h-[215px] rounded-2xl bg-white/92 hover:bg-white backdrop-blur-md border-2 border-white/25 hover:border-[#fb229e] transition-all duration-300 flex items-center justify-center p-6 shadow-[0_14px_40px_rgba(0,0,0,0.45)] carnival-shimmer"
                        >
                          <img decoding="async" loading="lazy"
                            src={sp.logo}
                            alt={`${sp.name} logo`}
                            className="max-w-[82%] max-h-[78%] object-contain group-hover:scale-106 transition-transform duration-300"
                          />
                          <span className="absolute top-3 right-3 p-1.5 rounded-full bg-black/10 text-black/60 opacity-0 group-hover:opacity-100 transition-opacity">
                            <ExternalLink className="w-3.5 h-3.5" />
                          </span>
                        </a>

                        <span className="text-base sm:text-lg font-bold font-inria text-white uppercase tracking-wider text-center max-w-[300px]">
                          {sp.name}
                        </span>
                      </TiltCard>
                    </Reveal>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Past Sponsors */}
        <div className="flex flex-col items-center gap-10 w-full mt-4">
          <Reveal>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-berkshire tracking-wider text-white drop-shadow-[0_0_18px_rgba(251,34,158,0.45)] text-center">
              Past Sponsors
            </h2>
          </Reveal>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 sm:gap-6 w-full px-2">
            {PAST_SPONSORS.map((logo, idx) => (
              <Reveal key={logo} delay={(idx % 6) * 0.04}>
                <div className="h-[100px] sm:h-[115px] rounded-xl bg-white/90 hover:bg-white border border-white/20 hover:border-[#fb229e] transition-all duration-300 flex items-center justify-center p-4 shadow-[0_8px_24px_rgba(0,0,0,0.35)]">
                  <img
                    decoding="async"
                    loading="lazy"
                    src={logo}
                    alt={`Past sponsor ${idx + 1}`}
                    className="max-w-[85%] max-h-[80%] object-contain"
                  />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      {/* Partner With Us Modal */}
      <Dialog open={showSponsorModal} onClose={() => setShowSponsorModal(false)} title="Sponsorship inquiry" className="max-w-lg p-6 sm:p-8 space-y-5 font-inria">
                <h3 className="text-2xl font-calistoga text-white pr-10">
                  Collaborate With IGNITIA
                </h3>

                {sent ? (
                  <div className="p-6 rounded-2xl bg-white/10 border border-white/20 text-center space-y-3">
                    <Check className="w-10 h-10 text-[#4ADE80] mx-auto" />
                    <h4 className="text-xl font-bold text-white">
                      Deck Sent to {company}!
                    </h4>
                    <p className="text-sm text-white/80">
                      Our Sponsorship Coordinators (+91-72052 73401) will reach out to{" "}
                      <strong>{email}</strong> shortly.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label htmlFor="sponsorspage-field-1" className="block text-xs uppercase tracking-wider text-white/75 mb-1.5">
                        Brand / Organization Name *
                      </label>
                      <input id="sponsorspage-field-1"
                        type="text"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="Acme Corp"
                        className="input-field w-full px-4 py-2.5 text-sm"
                      />
                    </div>
                    <div>
                      <label htmlFor="sponsorspage-field-2" className="block text-xs uppercase tracking-wider text-white/75 mb-1.5">
                        Corporate Email *
                      </label>
                      <input id="sponsorspage-field-2"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="partnerships@company.com"
                        className="input-field w-full px-4 py-2.5 text-sm"
                      />
                    </div>
                    <div>
                      <label htmlFor="sponsorspage-field-3" className="block text-xs uppercase tracking-wider text-white/75 mb-1.5">
                        Interested Tier
                      </label>
                      <select id="sponsorspage-field-3"
                        value={tier}
                        onChange={(e) => setTier(e.target.value)}
                        className="input-field w-full px-4 py-2.5 text-sm"
                      >
                        <option>Title / Major Sponsor</option>
                        <option>Platinum Sponsor</option>
                        <option>Gold / Associate Sponsor</option>
                        <option>Food &amp; Beverage Stall Partner</option>
                        <option>Media &amp; Youth Partner</option>
                      </select>
                    </div>
                    <div className="flex justify-end pt-2">
                      <MainButton type="submit" className="h-[46px] px-7 text-sm">
                        Request Callback
                      </MainButton>
                    </div>
                  </form>
                )}
      </Dialog>
    </div>
  );
}
