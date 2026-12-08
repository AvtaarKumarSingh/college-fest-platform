'use client';

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Mail, MapPin, ArrowUpRight, Heart } from "lucide-react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import { FOOTER_IMAGES, FOOTER_LINKS } from "@/data/siteConfig";
import { InstagramIcon, WhatsAppIcon } from "@/components/ui/Primitives";
import { cn } from "@/utils/cn";

export function Footer() {
  const ref = useRef<HTMLElement>(null);
  const visible = useInView(ref, { margin: "80px" });
  const reduced = useReducedMotion();
  const pathname = usePathname() ?? "/";
  const isTransparent = pathname === "/" || pathname === "/about";

  return (
    <footer
      ref={ref}
      className={cn(
        "relative w-full font-inria overflow-hidden z-[90]",
        isTransparent ? "bg-transparent" : "bg-black"
      )}
    >
      <div className="relative bg-[#08060d] rounded-t-[32px] md:rounded-t-[56px] border-t border-white/20 overflow-hidden">
        {/* Symmetrical Carnival Mandala Illustrations */}
        <div className="pointer-events-none absolute inset-0 flex justify-between items-center overflow-hidden opacity-75">
          <motion.div
            animate={{ rotate: visible && !reduced ? 360 : 0 }}
            transition={{ duration: visible && !reduced ? 160 : 0, repeat: visible && !reduced ? Infinity : 0, ease: "linear" }}
            className="relative -ml-44 md:-ml-36 w-[320px] h-[320px] md:w-[480px] md:h-[480px] flex-shrink-0"
          >
            <img
              src={FOOTER_IMAGES.illustration}
              loading="lazy" decoding="async"
              alt=""
              className="w-full h-full object-contain"
            />
          </motion.div>

          <motion.div
            animate={{ rotate: visible && !reduced ? -360 : 0 }}
            transition={{ duration: visible && !reduced ? 160 : 0, repeat: visible && !reduced ? Infinity : 0, ease: "linear" }}
            className="relative -mr-44 md:-mr-36 w-[320px] h-[320px] md:w-[480px] md:h-[480px] flex-shrink-0"
          >
            <img
              src={FOOTER_IMAGES.illustration}
              loading="lazy" decoding="async"
              alt=""
              className="w-full h-full object-contain rotate-180"
            />
          </motion.div>
        </div>

        <div className="relative z-10 container mx-auto px-4 sm:px-6 py-10 md:py-14">
          {/* Social Links & Direct Email */}
          <div className="flex flex-wrap justify-center items-center gap-6 md:gap-10 mb-6">
            {FOOTER_LINKS.socialLinks.map((social) => (
              <motion.a
                key={social.label}
                whileHover={{ scale: 1.06, y: -2 }}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-white hover:text-[#fffabe] transition-colors text-sm md:text-lg font-bold uppercase tracking-wider px-4 py-2 rounded-full bg-white/5 border border-white/15 hover:border-white/40"
              >
                {social.label === "Instagram" ? (
                  <InstagramIcon className="w-5 h-5 text-[#fb229e]" />
                ) : (
                  <WhatsAppIcon className="w-5 h-5 text-[#4ADE80]" />
                )}
                <span>{social.label}</span>
                <ArrowUpRight className="w-4 h-4 opacity-60" />
              </motion.a>
            ))}

            <motion.a
              whileHover={{ scale: 1.06, y: -2 }}
              href={`mailto:${FOOTER_LINKS.contact.email}`}
              className="flex items-center gap-2.5 text-white hover:text-[#fffabe] transition-colors text-sm md:text-lg font-bold tracking-wide px-4 py-2 rounded-full bg-white/5 border border-white/15 hover:border-white/40"
            >
              <Mail className="w-5 h-5 text-[#e7581f]" />
              <span>{FOOTER_LINKS.contact.email}</span>
            </motion.a>
          </div>

          {/* Center Giant Ignitia 2026 Logo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex justify-center items-center my-6 md:my-10"
          >
            <Link href="/" className="block w-full max-w-2xl group">
              <img
                src={FOOTER_IMAGES.logo}
                loading="lazy" decoding="async"
                alt="Ignitia 2026 Logo"
                className="object-contain w-full h-44 sm:h-56 md:h-72 mx-auto transition-transform duration-500 group-hover:scale-[1.03] drop-shadow-[0_0_25px_rgba(255,255,255,0.18)]"
              />
            </Link>
          </motion.div>

          {/* Quick Navigation Row */}
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 mb-8 text-sm md:text-base text-white/75 max-w-4xl mx-auto">
            {FOOTER_LINKS.quickLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="hover:text-white transition-colors uppercase tracking-wider text-xs md:text-sm font-semibold"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/tickets/recover"
              className="hover:text-[#fb229e] text-[#fffabe] transition-colors uppercase tracking-wider text-xs md:text-sm font-semibold"
            >
              Recover Ticket
            </Link>
          </div>

          {/* Location Pill */}
          <div className="flex justify-center mb-8">
            <div className="inline-flex items-center gap-2 text-xs md:text-sm text-white/60 bg-white/5 px-4 py-2 rounded-full border border-white/10 text-center">
              <MapPin className="w-4 h-4 text-[#fb229e] flex-shrink-0" />
              <span>PSIT Kanpur, Bhauti Pratappur, Kanpur</span>
            </div>
          </div>

          {/* Divider */}
          <div className="h-px w-full max-w-[90rem] mx-auto bg-gradient-to-r from-transparent via-white/20 to-transparent mb-6" />

          {/* Bottom Row: Legal Links & Team Ignitia Attribution */}
          <div className="flex flex-col 2xl:flex-row justify-between items-center gap-5 text-white text-xs max-w-[90rem] mx-auto px-2">
            <div className="flex flex-wrap justify-center md:justify-start gap-4 md:gap-6">
              {FOOTER_LINKS.legalLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="text-white/80 hover:text-white hover:underline underline-offset-4 transition-all"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/staff/login"
                className="text-white/35 hover:text-white/80 transition-colors"
              >
                Staff Login
              </Link>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-5 text-white/85">
              <span className="text-white/55 text-xs text-center">
                {FOOTER_LINKS.credits.copyright}
              </span>
              <p className="flex items-center justify-center gap-1.5">
                Crafted with{" "}
                <Heart size={12} className="text-[#e3a1b2]" fill="currentColor" aria-label="love" />{" "}
                by{" "}
                <a
                  href={FOOTER_LINKS.credits.teamLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-white hover:text-[#fffabe] hover:underline underline-offset-4 transition-colors"
                >
                  {FOOTER_LINKS.credits.team}
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
