'use client';

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ArrowUpRight, ChevronDown, Menu, Ticket, Volume2, VolumeX } from "lucide-react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { NAV_ITEMS } from "@/data/siteConfig";
import { useAudio, useEventCategory, useRegistrationState } from "@/contexts/AppContexts";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { Dialog } from "@/components/ui/Dialog";

function SoundToggle() {
  const { isPlaying, toggle } = useAudio();
  return (
    <button type="button" onClick={toggle} aria-label={isPlaying ? "Pause Carnival music" : "Play Carnival music"} aria-pressed={isPlaying} className="nav-sound">
      {isPlaying ? <Volume2 size={17} /> : <VolumeX size={17} />}
      <span className="sr-only">Carnival soundtrack</span>
    </button>
  );
}

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [eventsOpen, setEventsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname() ?? "/";
  const router = useRouter();
  const desktop = useMediaQuery("(min-width: 1024px)");
  const { scrollY } = useScroll();
  const { activeCategory, setActiveCategory, categories } = useEventCategory();
  const { passRecord } = useRegistrationState();

  useMotionValueEvent(scrollY, "change", (value) => {
    setScrolled((current) => current === (value > 28) ? current : value > 28);
  });

  useEffect(() => {
    setMenuOpen(false);
    setEventsOpen(false);
  }, [pathname]);

  useEffect(() => { if (desktop) setMenuOpen(false); }, [desktop]);

  const isActive = (href: string) => href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <header className={`site-nav ${scrolled ? "site-nav--scrolled" : ""}`}>
        <div className="nav-inner">
          <Link href="/" className="nav-brand flex items-center gap-3" aria-label="Ignitia home">
            <img src="/images/splash-icon.png" alt="Ignitia" className="h-14 sm:h-16 w-auto object-contain" />
            <span className="font-berry text-2xl sm:text-3xl tracking-wide text-white">Ignitia</span>
          </Link>

          <nav className="desktop-nav" aria-label="Main navigation">
            {NAV_ITEMS.map((item) => item.external ? (
              <a key={item.label} href={item.href} target="_blank" rel="noopener noreferrer" className="nav-link">{item.label}<ArrowUpRight size={10} /></a>
            ) : (
              <Link key={item.label} href={item.href} className={`nav-link ${isActive(item.href) ? "is-active" : ""}`} aria-current={isActive(item.href) ? "page" : undefined}>
                {item.label}
                {isActive(item.href) && <motion.span layoutId="nav-underline" className="nav-underline" transition={{ type: "spring", stiffness: 380, damping: 34 }} />}
              </Link>
            ))}
          </nav>

          <div className="nav-actions">
            <SoundToggle />
            <Link href={passRecord ? "/success" : "/register"} className="nav-register">
              <Ticket size={14} /><span>{passRecord ? "My Pass" : "Register"}</span><ArrowUpRight size={13} />
            </Link>
            <button type="button" aria-label="Open navigation menu" aria-expanded={menuOpen} aria-haspopup="dialog" onClick={() => setMenuOpen(true)} className="nav-menu-toggle"><Menu size={22} /></button>
          </div>
        </div>
      </header>

      <Dialog open={menuOpen && !desktop} onClose={() => setMenuOpen(false)} title="Navigation" variant="menu">
        <div className="mobile-menu-content">
          <p className="mobile-menu-eyebrow">IGNITIA 2026</p>
          <nav aria-label="Mobile navigation" className="mobile-menu-links">
            {NAV_ITEMS.map((item, index) => (
              <div key={item.label} className="mobile-menu-item">
                <div className="mobile-menu-row">
                  <span className="mobile-menu-number">{String(index + 1).padStart(2, "0")}</span>
                  {item.external ? (
                    <a href={item.href} target="_blank" rel="noopener noreferrer" onClick={() => setMenuOpen(false)}>{item.label}<ArrowUpRight size={18} /></a>
                  ) : (
                    <Link href={item.href} aria-current={isActive(item.href) ? "page" : undefined} onClick={() => setMenuOpen(false)}>{item.label}</Link>
                  )}
                  {item.label === "Events" && (
                    <button type="button" aria-label="Toggle event categories" aria-expanded={eventsOpen} onClick={() => setEventsOpen((open) => !open)} className="mobile-category-toggle">
                      <ChevronDown size={18} className={eventsOpen ? "rotate-180" : ""} />
                    </button>
                  )}
                </div>
                {item.label === "Events" && <AnimatePresence initial={false}>{eventsOpen && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                    <div className="mobile-menu-categories">
                      {categories.map((category) => (
                        <button key={category} type="button" aria-pressed={activeCategory === category} onClick={() => {
                          setActiveCategory(category);
                          setMenuOpen(false);
                          router.push("/events");
                        }}>{category}<ArrowUpRight size={12} /></button>
                      ))}
                    </div>
                  </motion.div>
                )}</AnimatePresence>}
              </div>
            ))}
          </nav>
          <Link href={passRecord ? "/success" : "/register"} onClick={() => setMenuOpen(false)} className="mobile-menu-cta">
            {passRecord ? "Your digital pass" : "Join the Carnival"}<ArrowUpRight size={17} />
          </Link>
          <a className="mobile-menu-contact" href="mailto:yapranjal31@gmail.com">yapranjal31@gmail.com</a>
        </div>
      </Dialog>
    </>
  );
}

export default Navbar;
