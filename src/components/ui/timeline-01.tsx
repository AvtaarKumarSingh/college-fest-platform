"use client";

import Timeline, { type TimelineItemData } from "@/components/ui/timeline-01-utils/timeline";
import { Badge } from "@/components/ui/badge";

const timelineData: TimelineItemData[] = [
  {
    title: "Day 01 — Chromatic Dawn",
    date: "Feb 06, 2027",
    time: "09:30 AM – 04:00 PM",
    venue: "Rangmanch & R Block Ground",
    description:
      "Grand Carnival Inauguration & EACE 2027 Conference Opening Ceremony at Rangmanch, followed by The Quest of Chromara & Palette Fine Arts Opening at R Block Ground.",
    image: "/images/events/lalkaar-street-play.jpg",
  },
  {
    title: "Day 02 — Kaleidoscope Pulse",
    date: "Feb 07, 2027",
    time: "02:30 PM – 09:00 PM",
    venue: "Rangmanch & AA Ground",
    description:
      "SPOTLIGHT Monoact & India Quiz Finals at Rangmanch, leading into the Fashionista Runway & Midnight Masque Ball at AA Ground.",
    image: "/images/events/spotlight-monoact.jpg",
  },
  {
    title: "Day 03 — Symphony of Spectra",
    date: "Feb 08, 2027",
    time: "06:30 PM – 11:00 PM",
    venue: "AA Ground",
    description:
      "Maktub Live by HeartBeats & DnB Bass Night closing out the 3-Day Carnival under the stars at AA Ground.",
    image: "/images/events/euphony-pro-night.jpg",
  },
];

const TimelineBlock01 = () => {
  return (
    <section className="overflow-hidden py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16">
        <div className="border border-white/20 rounded-t-3xl bg-[#0d0914] px-6 py-10 md:px-10 md:py-14 lg:px-14 shadow-2xl">
          <div className="max-w-2xl space-y-4">
            <Badge
              variant="outline"
              className="rounded-full px-3.5 py-1 font-normal uppercase tracking-widest text-[#fb229e] border-[#fb229e]/40"
            >
              3-Day Carnival Lineup
            </Badge>
            <div className="space-y-3">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-calistoga tracking-tight text-white">
                Three Days of Colors &amp; Culture
              </h2>
              <p className="md:text-lg text-base text-white/95 leading-relaxed">
                From the EACE 2027 Conference opening at Rangmanch to pro-show nights at AA Ground — explore the Ignitia 2027 schedule at PSIT Kanpur.
              </p>
            </div>
          </div>
        </div>
        <div className="border-x border-b border-white/20 rounded-b-3xl bg-[#0a0710]">
          <Timeline items={timelineData} />
        </div>
      </div>
    </section>
  );
};

export default TimelineBlock01;
