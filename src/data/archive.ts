export type ArchiveCategory = "All" | "Cultural" | "Hackathons" | "Guest Talks" | "Campus";

export interface ArchivePhoto {
  id: string;
  frameCode: string;
  title: string;
  caption: string;
  edition: string;
  category: Exclude<ArchiveCategory, "All">;
  image: string;
  aspect: "wide" | "tall" | "square";
}

export const ARCHIVE_PHOTOS: ArchivePhoto[] = [
  {
    id: "band-raag",
    frameCode: "REEL 26 • FR 01",
    title: "Band Raag Live Under Stage Spotlights",
    caption:
      "Electrifying pro-night performance at Abhisarga '26 with 3000+ students singing in unison.",
    edition: "Abhisarga '26",
    category: "Cultural",
    image: "/images/archive/real-band-raag.jpg",
    aspect: "wide",
  },
  {
    id: "classical-dance",
    frameCode: "REEL 26 • FR 04",
    title: "Tandava & Classical Fusion Showcase",
    caption:
      "Dramatic stage lighting and expressive classical choreography lighting up the Main Theatre.",
    edition: "Abhisarga '26",
    category: "Cultural",
    image: "/images/archive/real-classical-dance.jpg",
    aspect: "tall",
  },
  {
    id: "agentica-winners",
    frameCode: "REEL 26 • FR 09",
    title: "Agentica 2.0 Grand Finale Felicitation",
    caption:
      "Winners receiving the ₹2,00,000/- AI Hackathon cheque after a grueling 60-hour sprint.",
    edition: "Abhisarga '26",
    category: "Hackathons",
    image: "/images/archive/real-agentica-winners.jpg",
    aspect: "wide",
  },
  {
    id: "solo-violin",
    frameCode: "REEL 26 • FR 12",
    title: "Midnight Acoustic & Violin Recital",
    caption:
      "Soulful instrumental fusion echoing classic 90s Indian cinema soundtracks.",
    edition: "Abhisarga '26",
    category: "Cultural",
    image: "/images/archive/real-violin-stage.jpg",
    aspect: "square",
  },
  {
    id: "campus-iiits",
    frameCode: "REEL 26 • FR 17",
    title: "IIIT Sri City Academic Block",
    caption:
      "Home to 70+ visiting institutes and 180+ dedicated student organizers during the 3-day fest.",
    edition: "Abhisarga '26",
    category: "Campus",
    image: "/images/iiit-sricity-real.jpg",
    aspect: "wide",
  },
  {
    id: "lab-sprint",
    frameCode: "REEL 26 • FR 21",
    title: "Cosmix & IdeaVerse 36-Hour Lab Sprint",
    caption:
      "Late-night hardware debugging, drone telemetry rigs, and pitch deck refinements in Lab 108.",
    edition: "Abhisarga '26",
    category: "Hackathons",
    image: "/images/archive/real-lab-sprint.jpg",
    aspect: "square",
  },
  {
    id: "pro-night-crowd",
    frameCode: "REEL 26 • FR 25",
    title: "3000+ Footfalls at Pro-Show Ground",
    caption:
      "Electric midnight energy as students from 70+ institutes pack the open-air arena.",
    edition: "Abhisarga '26",
    category: "Cultural",
    image: "/images/archive/real-crowd.jpg",
    aspect: "wide",
  },
  {
    id: "hackathon-hall",
    frameCode: "REEL 26 • FR 28",
    title: "Agentica 2.0 National Coding Arena",
    caption:
      "250+ finalists coding across NLP, computer vision, and multimodal AI inside the lecture theatre.",
    edition: "Abhisarga '26",
    category: "Hackathons",
    image: "/images/archive/real-hackathon-hall.jpg",
    aspect: "wide",
  },
  {
    id: "drums-live",
    frameCode: "REEL 26 • FR 31",
    title: "Sur Sangam Percussion & Bass",
    caption:
      "Live acoustic drums and basslines echoing across the Sri City courtyard under crimson lights.",
    edition: "Abhisarga '26",
    category: "Cultural",
    image: "/images/archive/real-drums.jpg",
    aspect: "square",
  },
];
