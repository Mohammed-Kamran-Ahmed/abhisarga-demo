export interface HackathonEdition {
  id: string;
  name: string;
  tagline: string;
  prizePool: string;
  participants: string;
  duration: string;
  domains: string[];
  description: string;
  status2027: string;
  highlights: string[];
}

export const FLAGSHIP_HACKATHONS: HackathonEdition[] = [
  {
    id: "agentica",
    name: "Agentica 2.0 → 3.0",
    tagline: "National-Level AI & Autonomous Agents Hackathon",
    prizePool: "₹2,00,000/-",
    participants: "250+ Finalists",
    duration: "60-Hour Grand Finale",
    domains: ["Autonomous Agents", "NLP & LLMs", "Computer Vision", "Multimodal AI"],
    description:
      "Agentica is Abhisarga's flagship national-level AI hackathon bringing together 250+ participants to architect real-world AI solutions across NLP, computer vision, and multimodal AI — culminating in an intense 60-hour on-campus finale at IIIT Sri City.",
    status2027: "Registrations Opening Soon for Abhisarga '27",
    highlights: [
      "60-hour non-stop AI sprint with GPU mentor hours",
      "Industry jury panels & fast-track internship interviews",
      "₹2,00,000/- prize pool + cloud credits & dev kits",
    ],
  },
  {
    id: "ideaverse",
    name: "IdeaVerse",
    tagline: "Startup Pitch & Digital Transformation Challenge",
    prizePool: "₹1,80,000/-",
    participants: "70+ Founders & Teams",
    duration: "2-Stage Pitch + Prototype",
    domains: ["Sustainability", "FinTech", "Digital Transformation", "Social Impact"],
    description:
      "IdeaVerse brings together 70+ student innovators to pitch bold, venture-ready solutions to real-world challenges — blending creativity, business viability, mentorship, and networking.",
    status2027: "Track Submissions Opening Soon",
    highlights: [
      "Direct pitch mentorship from startup studio founders",
      "Cross-disciplinary tracks across sustainability & tech",
      "₹1,80,000/- prize pool & incubation pathway",
    ],
  },
  {
    id: "cosmix",
    name: "Cosmix",
    tagline: "Space-Tech & Advanced Computing Sprint",
    prizePool: "₹50,000/-",
    participants: "80+ Builders",
    duration: "36-Hour Sprint",
    domains: ["Space-Tech", "Satellite Telemetry", "Edge Computing", "Embedded Systems"],
    description:
      "Cosmix gathers 80+ builders for a 36-hour hackathon focused on space-tech and advanced computing — inspired by IIIT Sri City's corridor proximity to ISRO SHAR Sriharikota.",
    status2027: "Mission Briefing Coming Soon",
    highlights: [
      "36-hour mission-mode engineering marathon",
      "Hardware + simulation friendly tracks",
      "₹50,000/- prize pool + exclusive space-tech mentorship",
    ],
  },
];

export const HACKATHON_TIMELINE = [
  {
    phase: "Reel 01 • Online Prelims",
    window: "Jan 15 – Feb 18, 2027",
    detail: "Team formation, problem statement selection, and initial architecture / pitch deck submission.",
  },
  {
    phase: "Reel 02 • Shortlist Premiere",
    window: "Feb 25, 2027",
    detail: "Top 60+ teams nationwide receive Golden Cinema Pass invitations to IIIT Sri City.",
  },
  {
    phase: "Reel 03 • Campus Finale",
    window: "Mar 11 – Mar 13, 2027",
    detail: "60-hour Agentica & 36-hour Cosmix marathons, midnight mentor reviews, and live Demo Day.",
  },
];
