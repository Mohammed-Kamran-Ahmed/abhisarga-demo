export type Department =
  | "All"
  | "Executive"
  | "Sponsorship"
  | "Technical"
  | "Cultural"
  | "Design & Media";

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  creditTitle: string;
  department: Exclude<Department, "All">;
  phone?: string;
  email?: string;
  year: string;
  favoriteFilm: string;
  initials: string;
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "tejoram",
    name: "Tejoram",
    role: "Festival Chair",
    creditTitle: "Executive Producer",
    department: "Executive",
    phone: "9381493966",
    year: "B.Tech '27",
    favoriteFilm: "Sholay (70mm Print)",
    initials: "TJ",
  },
  {
    id: "aakash-reddy",
    name: "Aakash Reddy",
    role: "General Secretary",
    creditTitle: "Director of Operations",
    department: "Executive",
    phone: "9666321400",
    year: "B.Tech '27",
    favoriteFilm: "Dilwale Dulhania Le Jayenge",
    initials: "AR",
  },
  {
    id: "anvith",
    name: "Anvith",
    role: "Sponsorship Lead",
    creditTitle: "Head of Studio Partnerships",
    department: "Sponsorship",
    phone: "9100092925",
    email: "abhisarga.sponsorship@iiits.in",
    year: "B.Tech '27",
    favoriteFilm: "Baasha (1995)",
    initials: "AN",
  },
  {
    id: "b-dileep",
    name: "B. Dileep",
    role: "Sponsorship Co-Lead",
    creditTitle: "Associate Studio Producer",
    department: "Sponsorship",
    phone: "9618535384",
    email: "abhisarga.sponsorship@iiits.in",
    year: "B.Tech '27",
    favoriteFilm: "Nayakan",
    initials: "BD",
  },
  {
    id: "tech-lead-1",
    name: "Rohan Varma",
    role: "Hackathon & Tech Lead",
    creditTitle: "Chief Projectionist",
    department: "Technical",
    year: "B.Tech CSE '27",
    favoriteFilm: "Roja",
    initials: "RV",
  },
  {
    id: "tech-lead-2",
    name: "Meghana Iyer",
    role: "Web & 3D Experience Lead",
    creditTitle: "Visual Effects Supervisor",
    department: "Technical",
    year: "B.Tech AI&DS '27",
    favoriteFilm: "Rangeela",
    initials: "MI",
  },
  {
    id: "cultural-lead-1",
    name: "Ananya Krishnan",
    role: "Cultural & Pro-Show Lead",
    creditTitle: "Stage & Choreography Director",
    department: "Cultural",
    year: "B.Tech ECE '27",
    favoriteFilm: "Bombay",
    initials: "AK",
  },
  {
    id: "cultural-lead-2",
    name: "Karthikeya Rao",
    role: "Music & Band Coordinator",
    creditTitle: "Soundtrack Maestro",
    department: "Cultural",
    year: "B.Tech CSE '28",
    favoriteFilm: "Dil Se..",
    initials: "KR",
  },
  {
    id: "design-lead-1",
    name: "Sneha Deshmukh",
    role: "Design & Poster Art Lead",
    creditTitle: "Hand-Painted Poster Artist",
    department: "Design & Media",
    year: "B.Tech CSE '27",
    favoriteFilm: "Andaz Apna Apna",
    initials: "SD",
  },
  {
    id: "media-lead-1",
    name: "Vikramaditya Nair",
    role: "Film & Photography Lead",
    creditTitle: "35mm Cinematographer",
    department: "Design & Media",
    year: "B.Tech ECE '28",
    favoriteFilm: "Thalapathi",
    initials: "VN",
  },
];
