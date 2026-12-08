"use client";

import { useId, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Search, MessageCircleQuestion } from "lucide-react";
import { FAQ_ITEMS, type FAQItem } from "../data/festContent";
import { SectionHeading, PaintButton, Reveal } from "../components/ui/Primitives";

const CATEGORIES = [
  "All",
  "Registration",
  "Accommodation",
  "Events & Pro Shows",
  "EACE 2027",
] as const;

function AccordionCard({
  item,
  isExpanded,
  onClick,
}: {
  item: FAQItem;
  isExpanded: boolean;
  onClick: () => void;
}) {
  const id = useId();
  const reduced = useReducedMotion();
  return (
    <div
      className={`relative w-full rounded-[14px] border transition-colors duration-200 px-5 py-5 md:px-7 md:py-6 ${
        isExpanded
          ? "bg-[#211728] border-[#e9d8b566]"
          : "bg-[#15101fe6] border-white/15 hover:border-white/35"
      }`}
    >
      <h3>
      <button type="button" id={`${id}-question`} aria-expanded={isExpanded} aria-controls={`${id}-answer`} onClick={onClick} className="flex w-full items-start justify-between gap-4 text-left">
        <span className="flex-1 min-w-0">
          <span className="text-[11px] font-inria uppercase tracking-widest text-[#fffabe] font-bold block mb-1">
            {item.category}
          </span>
          <span className="block text-white font-inria text-base sm:text-lg md:text-xl font-bold leading-snug">
            {item.question}
          </span>
        </span>

        {/* Morphing + / - Indicator */}
        <span aria-hidden="true" className="flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-full bg-white/5 relative mt-1">
          <span className="absolute w-4 h-px bg-white rounded-sm" />
          <span
            className={`absolute w-0.5 h-4 bg-white rounded-sm transition-all duration-300 ${
              isExpanded ? "scale-y-0 opacity-0 rotate-90" : "scale-y-100 opacity-100"
            }`}
          />
        </span>
      </button>
      </h3>

      <AnimatePresence initial={false}>
        {isExpanded && (
          <motion.div
            id={`${id}-answer`} role="region" aria-labelledby={`${id}-question`}
            initial={{ height: 0, opacity: 0, marginTop: 0 }}
            animate={{ height: "auto", opacity: 1, marginTop: 16 }}
            exit={{ height: 0, opacity: 0, marginTop: 0 }}
            transition={{ duration: reduced ? 0 : 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p className="text-white/90 font-inria text-sm sm:text-base md:text-lg leading-relaxed pt-3 border-t border-white/15">
              {item.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQsPage() {
  const [expanded, setExpanded] = useState<Set<string>>(new Set([FAQ_ITEMS[0]!.question]));
  const [activeCat, setActiveCat] = useState<string>("All");
  const [query, setQuery] = useState("");

  const filtered = FAQ_ITEMS.filter((f) => {
    const matchCat = activeCat === "All" || f.category === activeCat;
    const matchQuery =
      !query.trim() ||
      f.question.toLowerCase().includes(query.toLowerCase()) ||
      f.answer.toLowerCase().includes(query.toLowerCase());
    return matchCat && matchQuery;
  });

  const toggleQuestion = (question: string) => {
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(question)) next.delete(question);
      else next.add(question);
      return next;
    });
  };

  return (
    <main className="relative min-h-screen reg-bg-image pt-32 pb-28 px-4 sm:px-6 md:px-10 overflow-hidden">
      <div className="fixed inset-0 bg-black/62 pointer-events-none [mask-image:radial-gradient(circle_at_center,transparent_25%,black_85%)]" />

      <div className="relative z-10 max-w-5xl mx-auto space-y-12">
        <SectionHeading title="FAQ'S" textClassName="text-2xl md:text-4xl" />

        {/* Search & Category Pills */}
        <div className="form-container p-4 sm:p-6 space-y-4">
          <div className="relative">
            <Search className="w-4 h-4 text-white/60 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              aria-label="Search frequently asked questions"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search registration fees, hostel stay, Pro Shows, EACE 2027..."
              className="input-field w-full pl-11 pr-4 py-3 text-sm font-inria"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setActiveCat(c)}
                className={`px-4 py-1.5 rounded-full text-xs font-inria font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  activeCat === c
                    ? "bg-gradient-to-r from-[#e7581f] to-[#fb229e] text-white shadow"
                    : "bg-white/10 text-white/75 hover:text-white"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {/* Accordion List */}
        <div className="flex flex-col gap-4">
          {filtered.length === 0 && <p className="py-12 text-center text-white/70" role="status">No answers found. Try another search or contact our team below.</p>}
          {filtered.map((item, idx) => (
            <Reveal key={item.question} delay={idx * 0.04}>
              <AccordionCard
                item={item}
                isExpanded={expanded.has(item.question)}
                onClick={() => toggleQuestion(item.question)}
              />
            </Reveal>
          ))}
        </div>

        {/* Still Have Questions Banner */}
        <div className="about-card-body-2 p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 font-inria">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#fb229e]/20 border border-[#fb229e]/40 flex items-center justify-center flex-shrink-0">
              <MessageCircleQuestion className="w-6 h-6 text-[#fffabe]" />
            </div>
            <div>
              <h4 className="text-xl font-bold text-white">Still have a question?</h4>
              <p className="text-sm text-white/75">
                Reach out to our Convenors &amp; Hospitality Desk directly.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <PaintButton to="/contact" className="h-[52px] w-[190px]" textClassName="text-base">
                Contact Desk
              </PaintButton>
          </div>
        </div>
      </div>
    </main>
  );
}
