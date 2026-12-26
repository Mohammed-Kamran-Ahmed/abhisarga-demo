export interface StatMetric {
  id: string;
  value: string;
  label: string;
  subtitle: string;
  icon: "ticket" | "crowd" | "campus" | "trophy" | "reel";
}

export interface GuestSpeaker {
  id: string;
  name: string;
  role: string;
  edition: string;
  topic: string;
  image: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: "General" | "Events & Hackathons" | "Hospitality" | "Sponsorship";
}

export const FEST_INFO = {
  name: "ABHISARGA 2027",
  shortName: "ABHISARGA '27",
  theme: "Retro & Indian Cinema",
  tagline: "Lights. Camera. Innovation. — First Day, First Show!",
  dates: "March 11th – 13th, 2027",
  dateRangeShort: "MAR 11–13, 2027",
  institute: "Indian Institute Of Information Technology Sri City",
  instituteShort: "IIIT Sri City",
  instituteNote: "An Institute of National Importance under an Act of Parliament",
  location: "Sri City, Andhra Pradesh (50 km north of Chennai)",
  programs: "B.Tech in CSE, ECE & AI&DS",
  crewCount: "180+",
  previousEdition: {
    name: "Abhisarga '26",
    dates: "March 26th – 28th, 2026",
    summary:
      "Abhisarga'26, the annual techno-cultural fest of IIIT Sri City, brought together participants from across India for three unforgettable days of technology, culture, and entertainment — powered by 180+ student organizers behind the scenes.",
  },
  aboutInstitute:
    "The Indian Institute of Information Technology Sri City (IIIT Sri City), an Institute of National Importance established under an Act of Parliament, is located in Sri City, Andhra Pradesh, about 50 km north of Chennai. Offering undergraduate programs in Computer Science and Engineering (CSE), Electronics and Communication Engineering (ECE), and Artificial Intelligence and Data Science (AI&DS), the institute champions technical education, innovation, and research.",
  aboutFest:
    "For 2027, Abhisarga rolls back the 35mm reel to the golden era of Retro & Indian Cinema — blending the soul of early 90s single-screen talkies, hand-painted lobby posters, and classic melodies with national-level AI hackathons, robotics showdowns, and electrifying pro-shows.",
  contact: {
    email: "abhisarga.sponsorship@iiits.in",
    instagram: "https://instagram.com/abhisarga",
    instagramHandle: "@abhisarga",
    x: "https://x.com/abhisarga_iiits",
    xHandle: "@abhisarga_iiits",
    linkedin: "https://linkedin.com/company/abhisarga-iiits",
    linkedinHandle: "Abhisarga_IIITS",
    leads: [
      { name: "Anvith", role: "Sponsorship Lead", phone: "9100092925" },
      { name: "B. Dileep", role: "Co-Lead", phone: "9618535384" },
      { name: "Tejoram", role: "Chair", phone: "9381493966" },
      { name: "Aakash Reddy", role: "Secretary", phone: "9666321400" },
    ],
  },
} as const;

export const IMPACT_STATS: StatMetric[] = [
  {
    id: "registrations",
    value: "3500+",
    label: "Registrations",
    subtitle: "Across India",
    icon: "ticket",
  },
  {
    id: "footfalls",
    value: "3000+",
    label: "Footfalls",
    subtitle: "3-Day Turnout",
    icon: "crowd",
  },
  {
    id: "institutes",
    value: "70+",
    label: "Institutes",
    subtitle: "Pan-India Campus Reach",
    icon: "campus",
  },
  {
    id: "prizes",
    value: "8+ Lakhs",
    label: "Worth Prizes",
    subtitle: "Tech & Cultural Pools",
    icon: "trophy",
  },
  {
    id: "impressions",
    value: "2,50,000+",
    label: "Impressions",
    subtitle: "Digital & Campus Buzz",
    icon: "reel",
  },
];

export const GUEST_SPEAKERS: GuestSpeaker[] = [
  {
    id: "santanu-bhattacharya",
    name: "Santanu Bhattacharya",
    role: "IISER Tirupati Director",
    edition: "Abhisarga '26 Guest Talk",
    topic: "Frontiers of Scientific Discovery & Research",
    image: "/images/speakers/santanu-bhattacharya.jpg",
  },
  {
    id: "padmakumar-es",
    name: "Padmakumar E.S.",
    role: "SHAR Director",
    edition: "Abhisarga '26 Guest Talk",
    topic: "Space Missions & Launch Systems from Sriharikota",
    image: "/images/speakers/padmakumar-es.jpg",
  },
  {
    id: "gajendra-purohit",
    name: "Gajendra Purohit",
    role: "Mathematician, Educator & Motivational Speaker",
    edition: "Abhisarga '26 Guest Talk",
    topic: "Mathematics, Grit & Building a Career You Love",
    image: "/images/speakers/gajendra-purohit.jpg",
  },
  {
    id: "dheenanath",
    name: "DheenaNath",
    role: "Building Station S, The Startup Studio",
    edition: "Abhisarga '26 Guest Talk",
    topic: "Zero-to-One Venture Building from Campus",
    image: "/images/speakers/dheenanath.jpg",
  },
  {
    id: "karthik-ramesh",
    name: "Dr. Karthik Ramesh",
    role: "CEO, Middle East & Group CGO, Tabhi Middle East",
    edition: "Abhisarga '26 Guest Talk",
    topic: "Scaling Global Tech Enterprises & Leadership",
    image: "/images/speakers/karthik-ramesh.jpg",
  },
];

export const FEST_FAQS: FaqItem[] = [
  {
    id: "faq-1",
    category: "General",
    question: "When and where is Abhisarga 2027 taking place?",
    answer:
      "Abhisarga 2027 will be held from March 11th to 13th, 2027 at the IIIT Sri City campus in Sri City, Andhra Pradesh (approximately 50 km north of Chennai, well-connected via NH-16 and Tada railway station).",
  },
  {
    id: "faq-2",
    category: "General",
    question: "What is the theme of Abhisarga 2027?",
    answer:
      "Our 2027 edition celebrates 'Retro & Indian Cinema' — evoking the magic of early 1990s single-screen talkies, hand-painted movie posters, 35mm film reels, and evergreen melodies merged with cutting-edge tech events.",
  },
  {
    id: "faq-3",
    category: "Events & Hackathons",
    question: "Who can participate in the hackathons and technical events?",
    answer:
      "Students from any recognized college or university across India can participate! Flagship hackathons like Agentica, IdeaVerse, and Cosmix welcome teams across AI/ML, Space-Tech, and Product Innovation.",
  },
  {
    id: "faq-4",
    category: "Events & Hackathons",
    question: "Can I register for both Tech and Non-Tech (Cultural) shows?",
    answer:
      "Yes! Our 3-day showtime schedule is split across morning/afternoon Matinee tech sprints and evening First/Second Show cultural showcases so you can experience both worlds without missing the action.",
  },
  {
    id: "faq-5",
    category: "Hospitality",
    question: "Is on-campus accommodation provided for outstation participants?",
    answer:
      "Yes, on-campus hostel accommodation and shuttle connectivity from Tada / Chennai corridors are arranged for registered outstation teams and hackathon finalists. Hospitality passes open alongside event registrations.",
  },
  {
    id: "faq-6",
    category: "Sponsorship",
    question: "How can brands sponsor or partner with Abhisarga 2027?",
    answer:
      "Visit our Call for Sponsors page to explore Title (₹25L) through Bronze (₹3L) tiers and ₹1L Partner modalities, or reach out directly to abhisarga.sponsorship@iiits.in and our Sponsorship Lead Anvith (9100092925).",
  },
];
