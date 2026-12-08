export interface FestEvent {
  id: string;
  name: string;
  club: string;
  category:
    | "Flagship Events"
    | "Pro Shows"
    | "Main Events"
    | "Fun Events"
    | "Workshops and Exhibition";
  description: string;
  posterurl: string;
  rulebook?: string;
  day: "Day 1 • Feb 6" | "Day 2 • Feb 7" | "Day 3 • Feb 8";
  time: string;
  venue: string;
  prizePool?: string;
  teamSize?: string;
}

export const FLAGSHIP_EVENTS: FestEvent[] = [
  {
    id: "lalkaar",
    club: "Pantomime",
    category: "Flagship Events",
    rulebook: "https://drive.google.com/open?id=1jM7R-ZeQXgKtUbJm7B35WgZkJxtaeuM8",
    name: "Lalkaar - A Street Play Competition",
    description:
      "Nukkad Natak Competition is a socially engaging performance-based event where participants present short street plays to highlight real-life issues and social messages. The event tests creativity, teamwork, stage presence, and effective communication through powerful storytelling, expressions, and collective performance in a public setting.",
    posterurl:
      "https://res.cloudinary.com/domaovjhf/image/upload/f_webp,q_80,c_limit,w_760/v1769110734/nitrutsav-2026/hrbyj5yffjqjrd9chpmp.jpg",
    day: "Day 2 • Feb 7",
    time: "10:00 AM – 02:00 PM",
    venue: "SAC Courtyard Arena",
    prizePool: "₹35,000",
    teamSize: "8–20 Members",
  },
  {
    id: "spotlight",
    club: "RITVIC",
    category: "Flagship Events",
    rulebook: "https://drive.google.com/open?id=1deUt4UCs5s03v9IKr9hW8xEeTK3oLzUH",
    name: "SPOTLIGHT",
    description:
      "Step into the spotlight and let your story take center stage at Monoact, a celebration of raw expression, powerful narratives, and compelling performances. Organized by RITVIC, the official cultural club of NIT Rourkela, this monoact competition invites performers to command the stage alone, using voice, movement, emotion, and imagination to leave a lasting impact.",
    posterurl:
      "https://res.cloudinary.com/domaovjhf/image/upload/f_webp,q_80,c_limit,w_760/v1769110735/nitrutsav-2026/vcgifs3y0xsmolsgtmii.jpg",
    day: "Day 1 • Feb 6",
    time: "02:30 PM – 05:30 PM",
    venue: "Bhubaneswar Behera Auditorium (BBA)",
    prizePool: "₹20,000",
    teamSize: "Solo Performer",
  },
  {
    id: "breakbeats",
    club: "The Mavericks",
    category: "Flagship Events",
    rulebook: "https://drive.google.com/file/d/1SvK-powDY9DGwM44Vo_mruWecPP2DJL1/view?usp=sharing",
    name: "BREAKBEATS",
    description:
      "Nitrutsav presents BREAKBEATS, the street dance battle of NIT Rourkela. It's a full-on dance throwdown featuring 1 VS 1 (Open Style) for solo warriors ready to claim the top spot and 3 VS 3 (All Style) for crews to light up the floor. From Hip-Hop to Popping, Locking, Waacking, Breaking, Krumping, Lite-feet, and Afro, this is where the streets come alive.",
    posterurl:
      "https://res.cloudinary.com/domaovjhf/image/upload/f_webp,q_80,c_limit,w_760/v1769110736/nitrutsav-2026/ijdcvf6ygzrk4zmekdac.webp",
    day: "Day 2 • Feb 7",
    time: "03:00 PM – 07:00 PM",
    venue: "LA Lawns Amphitheatre",
    prizePool: "₹45,000",
    teamSize: "1v1 Solo / 3v3 Crew",
  },
  {
    id: "footloose",
    club: "Synergy",
    category: "Flagship Events",
    rulebook: "https://drive.google.com/open?id=1TuHGS6xOql1QWj5NAMhnwOyefjAzzU1M",
    name: "Footloose",
    description:
      "Footloose — the flagship dance event of NITR organised by the official dance club of NITR, Synergy. Where rhythm meets rebellion and passion takes the spotlight. From powerful solos and dynamic duos to electrifying crews, every style finds its space to shine in a high-energy celebration of pure dance spirit.",
    posterurl:
      "https://res.cloudinary.com/domaovjhf/image/upload/f_webp,q_80,c_limit,w_760/v1769110737/nitrutsav-2026/dyf74wjj9s2uhxh8eauw.webp",
    day: "Day 3 • Feb 8",
    time: "11:00 AM – 04:00 PM",
    venue: "Bhubaneswar Behera Auditorium (BBA)",
    prizePool: "₹50,000",
    teamSize: "Solo / Duo / Crew (6–24)",
  },
  {
    id: "fashionista",
    club: "Fusion",
    category: "Flagship Events",
    rulebook: "https://drive.google.com/open?id=15qR2v0eKBUd6nKxY3VkvbDPCh1BeZQoA",
    name: "Fashionista - Couture Carnival",
    description:
      "Witness haute couture collide with vibrant carnival theatricality at Fashionista! College fashion contingents from across India grace the grand runway flaunting avant-garde silhouettes, coordinated choreography, and bold thematic storytelling under dazzling concert lights.",
    posterurl:
      "https://res.cloudinary.com/domaovjhf/image/upload/f_webp,q_80,c_limit,w_760/v1769110711/nitrutsav-2026/jxt7zqbocrhe8ds5exze.webp",
    day: "Day 1 • Feb 6",
    time: "06:30 PM – 09:00 PM",
    venue: "Dilip Tirkey Stadium (DTS)",
    prizePool: "₹60,000",
    teamSize: "10–18 Models & Designers",
  },
  {
    id: "battle-of-bands",
    club: "Euphony & HeartBeats",
    category: "Flagship Events",
    rulebook: "https://drive.google.com/open?id=10-yAE1Oqn45CDvbIgFJxk50ZvreXx0AA",
    name: "Battle of Bands",
    description:
      "An electrifying sonic showdown where the finest college rock, prog, indie, and fusion bands across Eastern India take command of the main stage. Roaring riffs, thunderous percussion, and original compositions battle for the coveted Nitrutsav Rock Crown.",
    posterurl:
      "https://res.cloudinary.com/domaovjhf/image/upload/f_webp,q_80,c_limit,w_760/v1769110724/nitrutsav-2026/pmkdgmdevcyndagf5gkc.webp",
    day: "Day 2 • Feb 7",
    time: "04:30 PM – 08:00 PM",
    venue: "Dilip Tirkey Stadium (DTS)",
    prizePool: "₹55,000",
    teamSize: "4–8 Band Members",
  },
];

export const PRO_SHOWS: FestEvent[] = [
  {
    id: "olly-esse",
    club: "Team NITRUTSAV",
    category: "Pro Shows",
    name: "Olly Esse — EDM Headliner Night",
    description:
      "International DJ and electronic music powerhouse Olly Esse headlines NITRUTSAV 2026! Brace yourself for an earth-shaking night of big-room drops, festival anthems, pyrotechnics, CO2 cannons, and laser showers lighting up the Carnival of Colors sky.",
    posterurl:
      "https://res.cloudinary.com/dz4lwydkp/image/upload/f_webp,q_80,c_limit,w_760/v1769527792/nitrutsav-2026/krwjrjnhkdllc6s6pekq.jpg",
    day: "Day 2 • Feb 7",
    time: "08:30 PM Onwards",
    venue: "Dilip Tirkey Stadium (DTS)",
    teamSize: "All Fest Pass Holders",
  },
  {
    id: "maktub",
    club: "HeartBeats",
    category: "Pro Shows",
    rulebook: "https://drive.google.com/open?id=1MW7JKs6P3QLbeyG16vx1MrIc0aEUvlWA",
    name: "Maktub — Sufi & Fusion Night",
    description:
      "Join HeartBeats, NIT Rourkela's official fusion band, for a magical evening of soulful music under the stars. From timeless Sufi ballads and A. R. Rahman classics to soaring contemporary fusion arrangements, Maktub sets an unforgettable opening-night mood.",
    posterurl:
      "https://res.cloudinary.com/domaovjhf/image/upload/f_webp,q_80,c_limit,w_760/v1769110699/nitrutsav-2026/eifnbyggqqvs6agqpbxf.webp",
    day: "Day 1 • Feb 6",
    time: "08:00 PM Onwards",
    venue: "Dilip Tirkey Stadium (DTS)",
    teamSize: "All Fest Pass Holders",
  },
  {
    id: "dnb-unplugged-pro",
    club: "Drill N' Bass",
    category: "Pro Shows",
    rulebook: "https://drive.google.com/open?id=1cpSQtcGMCC3EDWRg0-YstHJexBgrSewr",
    name: "DnB Live & Bass Drop Night",
    description:
      "Drill N' Bass unleashes an explosive back-to-back live hip-hop, trap, and electronic showcase featuring original cyphers, beatbox solos, and high-octane festival mixes engineered to keep thousands jumping till midnight.",
    posterurl:
      "https://res.cloudinary.com/dz4lwydkp/image/upload/f_webp,q_80,c_limit,w_760/v1769527641/nitrutsav-2026/eyqrneqjhggh0kwls5np.png",
    day: "Day 1 • Feb 6",
    time: "09:30 PM Onwards",
    venue: "Dilip Tirkey Stadium (DTS)",
    teamSize: "All Fest Pass Holders",
  },
  {
    id: "kaarvaan-gala",
    club: "Kalaam",
    category: "Pro Shows",
    rulebook: "https://drive.google.com/open?id=178j8yGqA2d4SgLcVr5DqzjRIrTYKZFtY",
    name: "Kaarvaan 5.0 — Grand Mushaira & Spoken Word",
    description:
      "An intimate evening of shayari, ghazals, and contemporary spoken-word artistry in Hindi, Urdu, and English. Experience goosebump-inducing verses celebrating love, resilience, and the colors of human emotion.",
    posterurl:
      "https://res.cloudinary.com/domaovjhf/image/upload/f_webp,q_80,c_limit,w_760/v1769110702/nitrutsav-2026/zz6fsezawjd25ev7jiwg.webp",
    day: "Day 3 • Feb 8",
    time: "06:00 PM – 08:00 PM",
    venue: "Bhubaneswar Behera Auditorium (BBA)",
    teamSize: "Open Seating",
  },
  {
    id: "starlight-finale",
    club: "Team NITRUTSAV",
    category: "Pro Shows",
    name: "Grand Celebrity Concert Finale",
    description:
      "The crowning spectacle of NITRUTSAV 2026! Gather at Dilip Tirkey Stadium for the closing night Bollywood & Indie Live Concert followed by the grand Carnival of Colors fireworks salute.",
    posterurl:
      "https://res.cloudinary.com/domaovjhf/image/upload/f_webp,q_80,c_limit,w_760/v1769110707/nitrutsav-2026/ro8wyn9gl09cwtrmpbia.webp",
    day: "Day 3 • Feb 8",
    time: "08:30 PM Onwards",
    venue: "Dilip Tirkey Stadium (DTS)",
    teamSize: "All Fest Pass Holders",
  },
];

export const MAIN_EVENTS: FestEvent[] = [
  {
    id: "quest-of-chromara",
    club: "AXIOM",
    category: "Main Events",
    rulebook: "https://drive.google.com/open?id=1N4X9oEpmyVI6xvA10uCsQmO_ualjYl8y",
    name: "The Quest of Chromara",
    description:
      "The Quest of Chromara is a high-stakes campus treasure hunt where every clue leads you closer to victory! Compete solo or in teams of up to three, scan QR codes at each checkpoint, crack clever ciphers, and race across NITR landmarks.",
    posterurl:
      "https://res.cloudinary.com/domaovjhf/image/upload/f_webp,q_80,c_limit,w_760/v1769110701/nitrutsav-2026/b2iywkew9e1zgllizrbh.webp",
    day: "Day 1 • Feb 6",
    time: "10:00 AM – 01:30 PM",
    venue: "LA Lawns Starting Grid",
    prizePool: "₹15,000",
    teamSize: "1–3 Members",
  },
  {
    id: "kaarvaan-5",
    club: "Kalaam",
    category: "Main Events",
    rulebook: "https://drive.google.com/open?id=178j8yGqA2d4SgLcVr5DqzjRIrTYKZFtY",
    name: "KAARVAAN 5.0",
    description:
      "Kaarvaan 5.0 is the flagship poetry showcase of NITRUTSAV 2026, presented by Kalaam Club. Featuring a curated series of original spoken-poetry performances in Hindi, Urdu, and English across soulful themes.",
    posterurl:
      "https://res.cloudinary.com/domaovjhf/image/upload/f_webp,q_80,c_limit,w_760/v1769110702/nitrutsav-2026/zz6fsezawjd25ev7jiwg.webp",
    day: "Day 3 • Feb 8",
    time: "05:30 PM – 07:30 PM",
    venue: "BBA Auditorium",
    prizePool: "₹12,000",
    teamSize: "Solo",
  },
  {
    id: "jam",
    club: "Kalaam",
    category: "Main Events",
    rulebook: "https://drive.google.com/open?id=11FbRfaTaCv8_sjP-rhxkrL2tPAfMooXS",
    name: "Just A Minute (JAM)",
    description:
      "Just a Minute (JAM) is a razor-sharp public speaking game where participants speak on a spontaneous topic for sixty seconds without hesitation, repetition, or deviation while rivals buzz in to steal the mic!",
    posterurl:
      "https://res.cloudinary.com/domaovjhf/image/upload/f_webp,q_80,c_limit,w_760/v1769110703/nitrutsav-2026/keqoemm1hvccf9v4vry4.webp",
    day: "Day 1 • Feb 6",
    time: "11:00 AM – 01:00 PM",
    venue: "LA-204",
    prizePool: "₹8,000",
    teamSize: "Solo",
  },
  {
    id: "odia-heritage-hunt",
    club: "OSS",
    category: "Main Events",
    rulebook: "https://drive.google.com/open?id=1EVPJfMIF764kIRP0rB0eIOVGzOVNyVc0",
    name: "Odia Heritage Treasure Hunt",
    description:
      "An indoor cultural adventure across Lecture Avenue where teams explore Odisha's rich heritage—solving clues rooted in Odia history, traditions, temple art, festivals, cuisine, and legends.",
    posterurl:
      "https://res.cloudinary.com/domaovjhf/image/upload/f_webp,q_80,c_limit,w_760/v1769110705/nitrutsav-2026/uzit3nfvngopr4kdvere.webp",
    day: "Day 2 • Feb 7",
    time: "10:30 AM – 01:30 PM",
    venue: "Lecture Avenue (LA)",
    prizePool: "₹10,000",
    teamSize: "2–4 Members",
  },
  {
    id: "jhoti-fiesta",
    club: "OSS",
    category: "Main Events",
    rulebook: "https://drive.google.com/open?id=1NeatBU44cTDPIiS6CMHZpNkDTM5CsuSX",
    name: "JHOTI FIESTA",
    description:
      "Jhoti Fiesta celebrates Odisha's traditional floor and motif art, showcasing intricate patterns crafted with rice paste. Express creativity through folk motifs, symmetry, and cultural storytelling.",
    posterurl:
      "https://res.cloudinary.com/domaovjhf/image/upload/f_webp,q_80,c_limit,w_760/v1769110706/nitrutsav-2026/plnvutqbwd23eebqtky7.webp",
    day: "Day 1 • Feb 6",
    time: "02:00 PM – 04:30 PM",
    venue: "SAC Portico",
    prizePool: "₹10,000",
    teamSize: "1–2 Members",
  },
  {
    id: "midnight-masque",
    club: "Fusion",
    category: "Main Events",
    rulebook: "https://drive.google.com/open?id=1LCr3bSW4x7RLAMXsiJ37byr3vCGw9BaQ",
    name: "Midnight Masque",
    description:
      "A signature Day 1 formal masquerade ball open to all students. Step into a mystical ballroom filled with fairy lights, carnival masks, themed photo booths, couple waltzes, and high-energy DJ sets.",
    posterurl:
      "https://res.cloudinary.com/domaovjhf/image/upload/f_webp,q_80,c_limit,w_760/v1769110707/nitrutsav-2026/ro8wyn9gl09cwtrmpbia.webp",
    day: "Day 1 • Feb 6",
    time: "07:00 PM – 10:00 PM",
    venue: "Rajendra Mishra Hall",
    prizePool: "Goodies & Titles",
    teamSize: "Solo / Couple",
  },
  {
    id: "nu-journalist",
    club: "Clarion",
    category: "Main Events",
    rulebook: "https://drive.google.com/open?id=1cJzPc_UHunbrKwWBp97aUIhyWTAfmlHs",
    name: "NU Journalist",
    description:
      "You are transported to a glamorous film set where a starlet is found dead and every crew member hides a dark secret. Interrogate live suspects, piece together forensic leads, and publish an investigative front-page expose.",
    posterurl:
      "https://res.cloudinary.com/domaovjhf/image/upload/f_webp,q_80,c_limit,w_760/v1769110708/nitrutsav-2026/kqszmvopea4ewm4fmltm.webp",
    day: "Day 2 • Feb 7",
    time: "09:30 AM – 01:00 PM",
    venue: "Library Lawns",
    prizePool: "₹12,000",
    teamSize: "2–3 Reporters",
  },
  {
    id: "litalympics",
    club: "Clarion",
    category: "Main Events",
    rulebook: "https://drive.google.com/open?id=1z1aaX4o1dq_5vDH-HpvCiPqvzrvz4Fuc",
    name: "Litalympics",
    description:
      "A three-round literary decathlon judging your wit, wordplay, and presence of mind—spanning tragic heroes, world literature, pop cinema, puns, and rapid-fire verbal duels.",
    posterurl:
      "https://res.cloudinary.com/domaovjhf/image/upload/f_webp,q_80,c_limit,w_760/v1769110710/nitrutsav-2026/ommrpxtbegnjwkagylxw.webp",
    day: "Day 2 • Feb 7",
    time: "02:00 PM – 05:00 PM",
    venue: "LA-117",
    prizePool: "₹10,000",
    teamSize: "2 Members",
  },
  {
    id: "street-vogue",
    club: "Fusion",
    category: "Main Events",
    rulebook: "https://drive.google.com/open?id=15qR2v0eKBUd6nKxY3VkvbDPCh1BeZQoA",
    name: "Street Vogue",
    description:
      "A high-energy open-air street fashion and personality contest at LA Lawns. Kicking off with a flashmob, featuring spontaneous dares, styling duels, and a runway walk battle to crown Campus Diva & Campus Hunk.",
    posterurl:
      "https://res.cloudinary.com/domaovjhf/image/upload/f_webp,q_80,c_limit,w_760/v1769110711/nitrutsav-2026/jxt7zqbocrhe8ds5exze.webp",
    day: "Day 2 • Feb 7",
    time: "03:30 PM – 06:00 PM",
    venue: "LA Lawns",
    prizePool: "₹18,000",
    teamSize: "Solo",
  },
  {
    id: "colour-carnival-parade",
    club: "Rainbow Dot",
    category: "Main Events",
    rulebook: "https://drive.google.com/open?id=1mjTcPSIEVoeMzL3ia0NlKbSUx-Zcr8s4",
    name: "Colour Carnival Parade",
    description:
      "A vibrant, open-for-all celebration featuring face painting, cupcake art, journaling, and canvas murals, culminating in a joyful campus-wide carnival parade celebrating inclusivity and self-expression.",
    posterurl:
      "https://res.cloudinary.com/domaovjhf/image/upload/f_webp,q_80,c_limit,w_760/v1769110712/nitrutsav-2026/ojc1iprneel3z2flaty5.webp",
    day: "Day 3 • Feb 8",
    time: "03:30 PM – 05:30 PM",
    venue: "SAC to Main Gate Boulevard",
    teamSize: "Open For All",
  },
  {
    id: "frame-by-frame",
    club: "Third Eye",
    category: "Main Events",
    rulebook: "https://drive.google.com/open?id=1wlsYhJ-xlqMHL8DAmtEl8piKeGC1VKpC",
    name: "FRAME BY FRAME",
    description:
      "A live festival photo-story competition challenging photographers to narrate a compelling visual story through a sequence of frames captured across the 72 hours of NITRUTSAV 2026.",
    posterurl:
      "https://res.cloudinary.com/domaovjhf/image/upload/f_webp,q_80,c_limit,w_760/v1769110715/nitrutsav-2026/apswlcwgndnrxhxmguvz.webp",
    day: "Day 1 • Feb 6",
    time: "All 3 Days",
    venue: "Campus-Wide",
    prizePool: "₹15,000",
    teamSize: "Solo Photographer",
  },
  {
    id: "general-quiz",
    club: "Inquizzitive",
    category: "Main Events",
    rulebook: "https://drive.google.com/open?id=15JSad8aXsjG6kyT2to3Cda-XCZPgF7HA",
    name: "General Quiz",
    description:
      "Inquizzitive proudly presents the flagship General Quiz—testing razor-sharp quizzers across world history, science, geopolitics, business, sports, and lateral thinking.",
    posterurl:
      "https://res.cloudinary.com/domaovjhf/image/upload/f_webp,q_80,c_limit,w_760/v1769110720/nitrutsav-2026/n9ky6wivlfkn3sjjfp1j.webp",
    day: "Day 2 • Feb 7",
    time: "10:00 AM – 01:00 PM",
    venue: "TIIR Auditorium",
    prizePool: "₹15,000",
    teamSize: "1–3 Members",
  },
  {
    id: "melas-quiz",
    club: "Inquizzitive",
    category: "Main Events",
    rulebook: "https://drive.google.com/open?id=1aqK_fdvsOW0CInAluasZ9OaDmx2m-Wjq",
    name: "MELAS Quiz",
    description:
      "Dive into Music, Entertainment, Literature, Arts, and Sports! Hosted by acclaimed quizmasters, MELAS Quiz rewards pop-culture buffs and trivia connoisseurs alike.",
    posterurl:
      "https://res.cloudinary.com/domaovjhf/image/upload/f_webp,q_80,c_limit,w_760/v1769110722/nitrutsav-2026/mgg76r28hwzdhkegns3y.webp",
    day: "Day 3 • Feb 8",
    time: "10:00 AM – 01:00 PM",
    venue: "TIIR Auditorium",
    prizePool: "₹15,000",
    teamSize: "1–3 Members",
  },
  {
    id: "india-quiz",
    club: "Inquizzitive",
    category: "Main Events",
    rulebook: "https://drive.google.com/open?id=1GTb2Va_JEItk0_KzdNEv6MRO2AtgY6S6",
    name: "India Quiz",
    description:
      "Celebrate the kaleidoscopic tapestry of Bharat—spanning Indian cinema, culinary trails, architecture, politics, mythology, and forgotten folklore.",
    posterurl:
      "https://res.cloudinary.com/domaovjhf/image/upload/f_webp,q_80,c_limit,w_760/v1769110723/nitrutsav-2026/b5cjk2fo4gqpejxd7cpl.webp",
    day: "Day 1 • Feb 6",
    time: "02:00 PM – 05:00 PM",
    venue: "TIIR Auditorium",
    prizePool: "₹15,000",
    teamSize: "1–3 Members",
  },
  {
    id: "backalley-rumble",
    club: "Drill N' Bass",
    category: "Main Events",
    rulebook: "https://drive.google.com/open?id=1RES5JQjPuxgTqCu3vUCEq-TBYA3ECPRI",
    name: "Backalley Rumble (Rap Battle)",
    description:
      "Step into the cypher ring for NITRUTSAV's underground hip-hop & rap battle! Spit original bars, punchlines, and freestyle rebuttals over boomingboom-bap and drill instrumentals.",
    posterurl:
      "https://res.cloudinary.com/dz4lwydkp/image/upload/f_webp,q_80,c_limit,w_760/v1769527634/nitrutsav-2026/dbhswayzmuolwqu9dffz.png",
    day: "Day 2 • Feb 7",
    time: "04:00 PM – 06:30 PM",
    venue: "SAC Open Stage",
    prizePool: "₹18,000",
    teamSize: "Solo MC",
  },
  {
    id: "beyond-the-beats",
    club: "HeartBeats",
    category: "Main Events",
    rulebook: "https://drive.google.com/open?id=10-yAE1Oqn45CDvbIgFJxk50ZvreXx0AA",
    name: "Beyond the Beats — Solo Singing",
    description:
      "Showcase your vocal range and musical artistry in NITRUTSAV's premier solo vocal & acoustic competition across Eastern classical, Bollywood, and Western contemporary categories.",
    posterurl:
      "https://res.cloudinary.com/domaovjhf/image/upload/f_webp,q_80,c_limit,w_760/v1769110724/nitrutsav-2026/pmkdgmdevcyndagf5gkc.webp",
    day: "Day 1 • Feb 6",
    time: "11:00 AM – 03:00 PM",
    venue: "RM Hall",
    prizePool: "₹15,000",
    teamSize: "Solo Vocalist",
  },
];

export const FUN_EVENTS: FestEvent[] = [
  {
    id: "dumb-charades",
    club: "Pantomime",
    category: "Fun Events",
    rulebook: "https://drive.google.com/open?id=1Qs-6qWPPSsMvq5aJCRWruhHQc7IyN9Ja",
    name: "Dumb Charades",
    description:
      "Dumb Charades is a hilarious and fast-paced team game where participants act out cult movies, idioms, and chaotic phrases without speaking across multiple buzzer rounds.",
    posterurl:
      "https://res.cloudinary.com/domaovjhf/image/upload/f_webp,q_80,c_limit,w_760/v1769110733/nitrutsav-2026/enrksgcaoqsmuiwor4ba.webp",
    day: "Day 1 • Feb 6",
    time: "02:30 PM – 05:00 PM",
    venue: "LA-104",
    prizePool: "₹8,000",
    teamSize: "3 Members",
  },
  {
    id: "unpopular-opinion-courtroom",
    club: "Hourglass",
    category: "Fun Events",
    rulebook: "https://drive.google.com/file/d/1VtNy601m2ujxlKYj9RDsmUo2IbkVfFtn/view?usp=sharing",
    name: "Unpopular Opinion Courtroom",
    description:
      "Enter a riotous mock courtroom where you must passionately defend an outrageous, hilarious, or wildly unpopular opinion before a jury of hecklers and gavel-wielding judges!",
    posterurl:
      "https://res.cloudinary.com/domaovjhf/image/upload/f_webp,q_80,c_limit,w_760/v1769110713/nitrutsav-2026/rhtuf2a7htqspiblm0vm.webp",
    day: "Day 2 • Feb 7",
    time: "11:30 AM – 02:00 PM",
    venue: "LA-214",
    prizePool: "₹7,500",
    teamSize: "Solo / Duo",
  },
  {
    id: "masala-mix-monologue",
    club: "Hourglass",
    category: "Fun Events",
    rulebook: "https://drive.google.com/file/d/1XU7L3ocicY-AVJ_lWYPf4IDqgLRHrPef/view?usp=sharing",
    name: "Masala Mix Monologue",
    description:
      "Draw three random chits—a bizarre character, an absurd prop, and a dramatic genre—from three bowls and improvise a side-splitting monologue on the spot!",
    posterurl:
      "https://res.cloudinary.com/domaovjhf/image/upload/f_webp,q_80,c_limit,w_760/v1769110714/nitrutsav-2026/wxwai2wwhivwamjlfyx6.webp",
    day: "Day 3 • Feb 8",
    time: "11:00 AM – 01:30 PM",
    venue: "LA-214",
    prizePool: "₹7,500",
    teamSize: "Solo",
  },
  {
    id: "silent-sabotage",
    club: "SDG Campus Club",
    category: "Fun Events",
    rulebook: "https://drive.google.com/open?id=1M8Kf19LGPrsDADm0pXgT5cxj_SqmC66-",
    name: "Silent Sabotage",
    description:
      "An Among Us–inspired live social-deduction city-building game! Vote on development policies while hidden imposters work in the shadows to sabotage the metropolis.",
    posterurl:
      "https://res.cloudinary.com/domaovjhf/image/upload/f_webp,q_80,c_limit,w_760/v1769110718/nitrutsav-2026/yxqaojqsiv8roidnhkpe.webp",
    day: "Day 2 • Feb 7",
    time: "02:00 PM – 05:00 PM",
    venue: "LA-301",
    prizePool: "₹9,000",
    teamSize: "4–6 Players",
  },
  {
    id: "decryptx",
    club: "Rotaract",
    category: "Fun Events",
    rulebook: "https://drive.google.com/open?id=1HpPc5bItz9Zmue8ZzlzXM9qo6-PGXaIe",
    name: "DecryptX",
    description:
      "A checkpoint-based escape & riddle race where teams unlock ciphered mystery boxes, complete real-world carnival challenges, and sprint to the final vault.",
    posterurl:
      "https://res.cloudinary.com/domaovjhf/image/upload/f_webp,q_80,c_limit,w_760/v1769110717/nitrutsav-2026/egcfkclnnahrflnawxvg.webp",
    day: "Day 1 • Feb 6",
    time: "03:00 PM – 05:30 PM",
    venue: "SAC Lawns",
    prizePool: "₹8,500",
    teamSize: "2–4 Members",
  },
  {
    id: "sustainquest",
    club: "SDG Campus Club",
    category: "Fun Events",
    rulebook: "https://drive.google.com/open?id=1R7AXWup3iUB16Cy79zi1UMsaU0gwoaG1",
    name: "SustainQuest Gameshow",
    description:
      "A high-voltage buzzer gameshow blending memes, cinema, sports, and pop culture twists! Rapid-fire rounds, audio-visual clues, and risk-it-all wager multipliers.",
    posterurl:
      "https://res.cloudinary.com/domaovjhf/image/upload/f_webp,q_80,c_limit,w_760/v1769110719/nitrutsav-2026/vnr3rvjm58hnpy8va4os.webp",
    day: "Day 3 • Feb 8",
    time: "02:00 PM – 04:30 PM",
    venue: "LA-302",
    prizePool: "₹8,000",
    teamSize: "2–3 Members",
  },
];

export const WORKSHOPS_AND_EXHIBITION: FestEvent[] = [
  {
    id: "palette-exhibition",
    club: "Chitraang",
    category: "Workshops and Exhibition",
    rulebook: "https://drive.google.com/open?id=1t2zNQ8uBCxKJYtz4XmLWF7A4GmDihb03",
    name: "Palette — Fine Arts Exhibition & Live Studio",
    description:
      "Chitraang's iconic three-day fine arts gallery at Rajendra Mishra Hall! Explore curated canvas installations, glow-in-the-dark carnival murals, live portrait sketching, Art Date face-to-face painting, and interactive finger-dab community canvases.",
    posterurl:
      "https://res.cloudinary.com/domaovjhf/image/upload/f_webp,q_80,c_limit,w_760/v1769110725/nitrutsav-2026/mk3m1jx3hzb971idgypc.webp",
    day: "Day 1 • Feb 6",
    time: "10:00 AM – 07:00 PM (All 3 Days)",
    venue: "Rajendra Mishra (RM) Hall",
    teamSize: "Open Exhibition",
  },
  {
    id: "vivid-photo-gallery",
    club: "Third Eye",
    category: "Workshops and Exhibition",
    rulebook: "https://drive.google.com/open?id=1wlsYhJ-xlqMHL8DAmtEl8piKeGC1VKpC",
    name: "VIVID — Illuminated Photography Exhibition",
    description:
      "Step into an enchanting fairy-lit darkroom gallery curated by Third Eye, NIT Rourkela's photography club. Discover award-winning street, wildlife, astro, and conceptual visual stories plus a live light-painting booth.",
    posterurl:
      "https://res.cloudinary.com/domaovjhf/image/upload/f_webp,q_80,c_limit,w_760/v1769110715/nitrutsav-2026/apswlcwgndnrxhxmguvz.webp",
    day: "Day 1 • Feb 6",
    time: "11:00 AM – 08:00 PM (All 3 Days)",
    venue: "SAC Art Corridor",
    teamSize: "Open Exhibition",
  },
  {
    id: "pottery-clay-workshop",
    club: "AKRITI",
    category: "Workshops and Exhibition",
    name: "Terracotta & Pottery Wheel Workshop",
    description:
      "Get your hands delightfully messy at AKRITI's guided Pottery & Clay Sculpting Workshop! Learn wheel-throwing, hand-pinching, and traditional Odisha terracotta glazing from master artisans and take home your handcrafted souvenir.",
    posterurl:
      "https://res.cloudinary.com/domaovjhf/image/upload/f_webp,q_80,c_limit,w_760/v1769110706/nitrutsav-2026/plnvutqbwd23eebqtky7.webp",
    day: "Day 2 • Feb 7",
    time: "10:30 AM – 01:30 PM",
    venue: "SAC Craft Courtyard",
    teamSize: "Individual Slot",
  },
  {
    id: "hiphop-dance-workshop",
    club: "The Mavericks & Synergy",
    category: "Workshops and Exhibition",
    name: "Street Choreography & Freestyle Masterclass",
    description:
      "Train directly with international street dance battle finalists in an explosive 2-hour Hip-Hop, Grooves, and Musicality workshop! Open to beginners and seasoned dancers alike.",
    posterurl:
      "https://res.cloudinary.com/domaovjhf/image/upload/f_webp,q_80,c_limit,w_760/v1769110736/nitrutsav-2026/ijdcvf6ygzrk4zmekdac.webp",
    day: "Day 3 • Feb 8",
    time: "10:00 AM – 12:30 PM",
    venue: "SAC Dance Studio",
    teamSize: "Individual Slot",
  },
  {
    id: "lumiere-film-fest",
    club: "Cinematics",
    category: "Workshops and Exhibition",
    name: "Lumiere — Short Film Showcase & Director's Cut",
    description:
      "Cinematics presents a curated screening of acclaimed student short films, festival aftermovies, and a hands-on color-grading & cinematography breakdown session.",
    posterurl:
      "https://res.cloudinary.com/domaovjhf/image/upload/f_webp,q_80,c_limit,w_760/v1769110735/nitrutsav-2026/vcgifs3y0xsmolsgtmii.jpg",
    day: "Day 2 • Feb 7",
    time: "03:00 PM – 05:30 PM",
    venue: "PK Parija Auditorium",
    teamSize: "Open Screening",
  },
];

export const EVENT_CATEGORIES: Record<string, FestEvent[]> = {
  "Flagship Events": FLAGSHIP_EVENTS,
  "Pro Shows": PRO_SHOWS,
  "Main Events": MAIN_EVENTS,
  "Fun Events": FUN_EVENTS,
  "Workshops and Exhibition": WORKSHOPS_AND_EXHIBITION,
};

export const ALL_EVENTS: FestEvent[] = [
  ...FLAGSHIP_EVENTS,
  ...PRO_SHOWS,
  ...MAIN_EVENTS,
  ...FUN_EVENTS,
  ...WORKSHOPS_AND_EXHIBITION,
];
