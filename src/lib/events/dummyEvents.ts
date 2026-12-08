import type { SupabaseClient } from '@supabase/supabase-js';

export interface DummyEventSeed {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  venue: string;
  start_time: string;
  end_time: string;
  fee_paise: number;
  currency: string;
  capacity: number;
  is_team_event: boolean;
  min_team_size: number;
  max_team_size: number;
  require_phone: boolean;
  description: string;
  rules: string;
  status: 'published';
}

export const DUMMY_EVENTS: DummyEventSeed[] = [
  {
    slug: 'lalkaar-street-play',
    title: 'Lalkaar — Street Play Championship',
    subtitle: 'High-impact Nukkad Natak stories performed live in the open courtyard.',
    category: 'Flagship Events',
    venue: 'AA Ground',
    start_time: '2026-02-07T10:00:00+05:30',
    end_time: '2026-02-07T14:00:00+05:30',
    fee_paise: 5000,
    currency: 'INR',
    capacity: 150,
    is_team_event: true,
    min_team_size: 8,
    max_team_size: 20,
    require_phone: true,
    description:
      'Lalkaar is the flagship street play competition where teams bring socially relevant narratives to life without microphones or stage props—relying purely on voice projection, rhythm, formations, and raw theatrical energy.',
    rules:
      '• Performance duration: 12–18 minutes including setup.\n• Only acoustic instruments (dholak, tambourine, flute) are permitted.\n• No pre-recorded audio or electronic amplification.\n• Teams must report 30 minutes prior to their slot.',
    status: 'published',
  },
  {
    slug: 'breakbeats-dance-battle',
    title: 'Breakbeats — All-Style Street Dance',
    subtitle: '1v1 & 3v3 cyphers featuring Hip-Hop, Popping, Locking, and Krump.',
    category: 'Flagship Events',
    venue: 'R Block Ground',
    start_time: '2026-02-07T15:00:00+05:30',
    end_time: '2026-02-07T19:00:00+05:30',
    fee_paise: 5000,
    currency: 'INR',
    capacity: 120,
    is_team_event: false,
    min_team_size: 1,
    max_team_size: 3,
    require_phone: true,
    description:
      'Step into the cypher at Breakbeats, the ultimate street dance throwdown. Dancers battle head-to-head to live DJ breaks across Hip-Hop, Popping, Locking, Waacking, and Breaking.',
    rules:
      '• Prelims: 60-second showcase per participant.\n• Knockout rounds: 2 rounds of 45 seconds each.\n• Footwear must be non-marking sneakers.\n• Judges’ decision is final and binding.',
    status: 'published',
  },
  {
    slug: 'euphony-pro-night',
    title: 'Euphony Live — Pro Show Night',
    subtitle: 'An electrifying concert evening under the stars with live bands & DJ.',
    category: 'Pro Shows',
    venue: 'Rangmanch',
    start_time: '2026-02-08T19:00:00+05:30',
    end_time: '2026-02-08T22:30:00+05:30',
    fee_paise: 5000,
    currency: 'INR',
    capacity: 500,
    is_team_event: false,
    min_team_size: 1,
    max_team_size: 1,
    require_phone: true,
    description:
      'Experience the biggest musical night of the fest! Featuring headline indie-rock performances, synchronized light shows, and a high-energy EDM closing set.',
    rules:
      '• Valid PDF e-ticket with QR code is mandatory for entry.\n• Gates open at 6:15 PM; entry closes at 8:00 PM.\n• Outside food, beverages, and professional cameras are not permitted.',
    status: 'published',
  },
  {
    slug: 'spotlight-monoact',
    title: 'Spotlight — Solo Monoact',
    subtitle: 'Command the stage alone with voice, emotion, and dramatic storytelling.',
    category: 'Main Events',
    venue: 'PSIT Auditorium',
    start_time: '2026-02-06T14:30:00+05:30',
    end_time: '2026-02-06T17:30:00+05:30',
    fee_paise: 100,
    currency: 'INR',
    capacity: 80,
    is_team_event: false,
    min_team_size: 1,
    max_team_size: 1,
    require_phone: false,
    description:
      'Spotlight celebrates raw solo performance. Craft a compelling narrative, switch seamlessly between characters, and captivate the auditorium.',
    rules:
      '• Time limit: 5–8 minutes.\n• Languages permitted: English, Hindi, or Odia.\n• Minimal hand props allowed; no hazardous materials.',
    status: 'published',
  },
  {
    slug: 'neon-treasure-hunt',
    title: 'Neon Nexus — Campus Treasure Hunt',
    subtitle: 'Decode cryptic clues across campus landmarks in a race against time.',
    category: 'Fun Events',
    venue: 'AA Ground',
    start_time: '2026-02-06T16:00:00+05:30',
    end_time: '2026-02-06T18:30:00+05:30',
    fee_paise: 5000,
    currency: 'INR',
    capacity: 100,
    is_team_event: true,
    min_team_size: 2,
    max_team_size: 4,
    require_phone: true,
    description:
      'Grab your squad and race across campus solving riddles, QR checkpoints, and physical mini-challenges to unlock the final treasure.',
    rules:
      '• Teams of 2–4 members.\n• Use of motorized vehicles is strictly prohibited.\n• Tampering with other teams’ clues leads to immediate disqualification.',
    status: 'published',
  },
  {
    slug: 'ai-robotics-expo',
    title: 'FutureCraft — AI & Robotics Workshop',
    subtitle: 'Hands-on session building autonomous bots and computer-vision demos.',
    category: 'Workshops and Exhibition',
    venue: 'CSIT Seminar Hall',
    start_time: '2026-02-08T10:30:00+05:30',
    end_time: '2026-02-08T13:30:00+05:30',
    fee_paise: 5000,
    currency: 'INR',
    capacity: 90,
    is_team_event: false,
    min_team_size: 1,
    max_team_size: 1,
    require_phone: false,
    description:
      'Dive into practical robotics and edge AI. Learn sensor fusion, real-time object tracking, and take home a certificate of participation.',
    rules:
      '• Bring your own laptop (charged) for the hands-on lab.\n• All hardware kits will be provided at the venue for the session.\n• E-certificates will be emailed after attendance verification.',
    status: 'published',
  },
];

export const EVENT_IMAGE_MAP: Record<string, string> = {
  'lalkaar-street-play': '/images/events/lalkaar-street-play.jpg',
  'breakbeats-dance-battle': '/images/events/breakbeats-dance-battle.jpg',
  'euphony-pro-night': '/images/events/euphony-pro-night.jpg',
  'spotlight-monoact': '/images/events/spotlight-monoact.jpg',
  'neon-treasure-hunt': '/images/events/neon-treasure-hunt.jpg',
  'ai-robotics-expo': '/images/events/ai-robotics-expo.jpg',
};

export const EVENT_ORGANIZER_MAP: Record<string, string> = {
  'lalkaar-street-play': 'Navrang Club',
  'breakbeats-dance-battle': 'Disha Club',
  'euphony-pro-night': 'Prayas Club',
  'spotlight-monoact': 'Baston Club',
  'neon-treasure-hunt': 'Energy Club',
  'ai-robotics-expo': 'Algo Club',
};

export function getEventOrganizer(slug: string, explicitOrganizer?: string | null): string {
  if (explicitOrganizer) return explicitOrganizer;
  return EVENT_ORGANIZER_MAP[slug] || 'Disha Club';
}

export function getEventImage(slug: string, explicitUrl?: string | null): string {
  if (explicitUrl) return explicitUrl;
  return EVENT_IMAGE_MAP[slug] || '/images/events/euphony-pro-night.jpg';
}

export async function ensureDummyEventsSeeded(supabase: SupabaseClient): Promise<void> {
  const { count, error } = await supabase
    .from('events')
    .select('id', { count: 'exact', head: true })
    .eq('status', 'published');

  if (error || (count ?? 0) > 0) return;

  await supabase.from('events').upsert(DUMMY_EVENTS, {
    onConflict: 'slug',
    ignoreDuplicates: true,
  });
}
