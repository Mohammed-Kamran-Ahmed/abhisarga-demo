export type EventCategory = "Tech" | "Non-Tech";
export type FestDay = "Day 1 • Mar 11" | "Day 2 • Mar 12" | "Day 3 • Mar 13";

export interface FestEvent {
  id: string;
  title: string;
  cinemaSubtitle: string;
  category: EventCategory;
  day: FestDay;
  showType: "Matinee Show" | "First Show" | "Second Show" | "Midnight Reel";
  time: string;
  venue: string;
  prizePool: string;
  teamSize: string;
  description: string;
  featured?: boolean;
}

export const FEST_EVENTS: FestEvent[] = [
  // TECH EVENTS
  {
    id: "agentica-3",
    title: "Agentica 3.0",
    cinemaSubtitle: "A 60-Hour AI Blockbuster",
    category: "Tech",
    day: "Day 1 • Mar 11",
    showType: "Matinee Show",
    time: "10:00 AM Onwards",
    venue: "Academic Block Auditorium & AI Labs",
    prizePool: "₹2,00,000+",
    teamSize: "2–4 Members",
    description:
      "National-level AI hackathon building autonomous agents across NLP, computer vision, and multimodal workflows. Built on the legacy of 250+ participants in '26.",
    featured: true,
  },
  {
    id: "ideaverse-27",
    title: "IdeaVerse '27",
    cinemaSubtitle: "Pitch Perfect — The Startup Talkies",
    category: "Tech",
    day: "Day 1 • Mar 11",
    showType: "First Show",
    time: "02:30 PM – 06:00 PM",
    venue: "Seminar Hall 1",
    prizePool: "₹1,80,000+",
    teamSize: "1–4 Members",
    description:
      "Entrepreneurial innovation challenge where founders pitch scalable ventures in sustainability, fintech, and digital transformation to industry mentors.",
    featured: true,
  },
  {
    id: "cosmix-27",
    title: "Cosmix",
    cinemaSubtitle: "36 Hours Into Deep Space",
    category: "Tech",
    day: "Day 2 • Mar 12",
    showType: "Matinee Show",
    time: "09:00 AM Onwards",
    venue: "Innovation Studio & ECE Wing",
    prizePool: "₹50,000+",
    teamSize: "2–4 Members",
    description:
      "36-hour space-tech & advanced computing sprint inspired by our proximity to SHAR Sriharikota — satellite telemetry, orbital simulations, and edge computing.",
    featured: true,
  },
  {
    id: "retro-code-clash",
    title: "90s Terminal Clash",
    cinemaSubtitle: "Speed Coding on the Silver Screen",
    category: "Tech",
    day: "Day 2 • Mar 12",
    showType: "First Show",
    time: "02:00 PM – 05:00 PM",
    venue: "CSE Lab Complex",
    prizePool: "₹35,000",
    teamSize: "Individual / Duo",
    description:
      "Two-round competitive programming thriller featuring algorithmic puzzles themed around classic Indian cinema plotlines and live leaderboard projection.",
  },
  {
    id: "robodangal",
    title: "RoboDangal",
    cinemaSubtitle: "Heavy Metal Showdown",
    category: "Tech",
    day: "Day 3 • Mar 13",
    showType: "Matinee Show",
    time: "10:30 AM – 03:30 PM",
    venue: "Central Quad Arena",
    prizePool: "₹60,000",
    teamSize: "3–5 Members",
    description:
      "Autonomous line-followers and manual combat bots clash in a high-octane arena built with vintage circus-talkie spotlights.",
  },
  {
    id: "pixel-parda",
    title: "Pixel Parda UI/UX",
    cinemaSubtitle: "Designing the 90s Digital Poster",
    category: "Tech",
    day: "Day 3 • Mar 13",
    showType: "First Show",
    time: "01:30 PM – 04:30 PM",
    venue: "Design & Media Lab",
    prizePool: "₹25,000",
    teamSize: "1–2 Members",
    description:
      "Rapid UI/UX designathon challenging creators to reimagine modern digital apps with nostalgic 90s typography and tactile cinema aesthetics.",
  },

  // NON-TECH EVENTS
  {
    id: "sur-sangam",
    title: "Sur Sangam — Battle of Bands",
    cinemaSubtitle: "90s Unplugged & Indie Rock",
    category: "Non-Tech",
    day: "Day 1 • Mar 11",
    showType: "Second Show",
    time: "06:30 PM – 09:30 PM",
    venue: "Main Open-Air Amphitheatre",
    prizePool: "₹75,000",
    teamSize: "4–8 Members",
    description:
      "College bands battle under tungsten stage lights, blending iconic 90s Rahman/Ilaiyaraaja/indie classics with original arrangements.",
    featured: true,
  },
  {
    id: "noor-natya",
    title: "Noor-e-Natya",
    cinemaSubtitle: "Classical & Retro Filmy Dance",
    category: "Non-Tech",
    day: "Day 2 • Mar 12",
    showType: "Second Show",
    time: "06:00 PM – 09:00 PM",
    venue: "Main Stage Theatre",
    prizePool: "₹65,000",
    teamSize: "5–14 Members",
    description:
      "Group choreography showdown celebrating Indian classical heritage and explosive 90s cinema dance numbers on the grand stage.",
    featured: true,
  },
  {
    id: "cinema-quiz",
    title: "Filmy Chakkar Quiz",
    cinemaSubtitle: "Trivia from the Golden Reels",
    category: "Non-Tech",
    day: "Day 1 • Mar 11",
    showType: "First Show",
    time: "03:00 PM – 05:30 PM",
    venue: "Auditorium Balcony Hall",
    prizePool: "₹20,000",
    teamSize: "2–3 Members",
    description:
      "Audio-visual trivia across Hindi, Telugu, Tamil, and Malayalam cinema classics, iconic dialogues, soundtracks, and retro trivia.",
  },
  {
    id: "nukkad-talkies",
    title: "Nukkad Talkies",
    cinemaSubtitle: "Street Play & Mono-Acting",
    category: "Non-Tech",
    day: "Day 2 • Mar 12",
    showType: "First Show",
    time: "03:30 PM – 05:45 PM",
    venue: "Banyan Courtyard",
    prizePool: "₹35,000",
    teamSize: "6–15 Members",
    description:
      "High-energy street theatre and dramatic monologues capturing social themes with classic Indian cinema flair.",
  },
  {
    id: "short-film-reel",
    title: "35mm Frame — Short Film Fest",
    cinemaSubtitle: "Student Directors' Cut",
    category: "Non-Tech",
    day: "Day 3 • Mar 13",
    showType: "First Show",
    time: "02:30 PM – 05:00 PM",
    venue: "Preview Theatre (Seminar Hall 2)",
    prizePool: "₹30,000",
    teamSize: "1–6 Members",
    description:
      "Screening and jury critique of campus-shot short films, retro trailers, and documentary reels.",
  },
  {
    id: "grand-pro-night",
    title: "Abhisarga Grand Pro-Show",
    cinemaSubtitle: "The Climax Premiere",
    category: "Non-Tech",
    day: "Day 3 • Mar 13",
    showType: "Midnight Reel",
    time: "07:30 PM – 10:30 PM",
    venue: "Main Concert Ground",
    prizePool: "Headliner Live",
    teamSize: "All Fest Pass Holders",
    description:
      "The grand finale concert uniting 3000+ students under fireworks, retro cinema visuals, and live celebrity performances.",
    featured: true,
  },
];
