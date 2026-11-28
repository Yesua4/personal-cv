// All CV content lives here. Edit this file to update the site.

export const profile = {
  name: "Joshua M. Molid",
  initials: "JM",
  title: "Full-Stack Developer & Fourth-Year BSIT Student",
  // "{count}" is replaced with the number of projects below.
  intro:
    "I build complete web systems, from the database to the interface. I co-founded DuoVision, a web development studio, and have shipped {count} projects for clients, my school, and my community.",
  objective:
    "to join a development team as an intern, learn from real production work, and grow into a software engineer who ships secure, useful systems.",
  photo: "/assets/profile.png",
  location: "Panabo, Davao del Norte, Philippines",
  email: "molidjoshua@gmail.com",
  phone: { label: "+63 998 192 4097", href: "tel:+639981924097" },
  interests: "Full-stack web systems, AI and NLP, cybersecurity, UI design",
  github: "https://github.com/Yesua4",
  facebook: "https://web.facebook.com/joshua.molid.4J",
  about:
    "I'm a Fourth-year Bachelor of Science in Information Technology student at Davao del Norte State College. I enjoy turning real problems into working software: booking systems, registration tools, and AI-assisted learning platforms. My work covers interface design, backend logic, databases, and deployment.",
};

export const heroCode = `const joshua = {
  role: "Full-Stack Developer",
  stack: ["Laravel", "React", "Next.js", "FastAPI"],
  studio: "DuoVision",
  location: "Panabo, Davao del Norte",
  openTo: ["internship", "freelance"],
};`;

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#education", label: "Education" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#achievements", label: "Achievements" },
  { href: "#contact", label: "Contact" },
];

/** Icon names, mapped to Lucide icons in src/components/Icon.tsx. */
export type IconKey =
  | "graduation" | "school" | "book"
  | "rocket" | "users" | "heart";

type TimelineItem = { icon: IconKey; title: string; meta: string; text?: string };

export const education: TimelineItem[] = [
  {
    icon: "graduation",
    title: "Bachelor of Science in Information Technology",
    meta: "Davao del Norte State College · Fourth year (current)",
    text: "Second Honors in the 1st semester of 3rd year, then First Honors in the 2nd semester. Coursework includes Information Assurance and Security, where I built a Flask-based secure login system.",
  },
  {
    icon: "school",
    title: "Senior High School, ICT Strand",
    meta: "Panabo City National High School · Graduated 2023",
    text: "Graduated With Honors.",
  },
  { icon: "book", title: "Junior High School", meta: "Graduated With Honors" },
];

// Skill Levels card: animated bars (values from the original CV).
export const skillLevels: { label: string; value: number; color: string }[] = [
  { label: "HTML & CSS", value: 90, color: "#1e4fd8" },
  { label: "JavaScript / React", value: 85, color: "#0ea5e9" },
  { label: "Laravel / PHP", value: 80, color: "#e3a72f" },
  { label: "SQL (MySQL, PostgreSQL)", value: 75, color: "#14b8a6" },
  { label: "Node.js / Express", value: 70, color: "#8b5cf6" },
  { label: "Next.js / TypeScript", value: 65, color: "#f43f5e" },
];

// Tech Stack card: other tools and platforms, grouped.
export const techStack: { group: string; items: string[] }[] = [
  { group: "Frontend", items: ["Tailwind CSS", "Inertia.js", "Vite", "Responsive design"] },
  { group: "Backend & data", items: ["Python / FastAPI", "Flask", "MongoDB", "Supabase", "REST APIs"] },
  { group: "AI & data", items: ["Gemini API", "SBERT / NLP similarity", "Chart.js"] },
  { group: "Ship & collaborate", items: ["Git", "GitHub", "Vercel", "Render", "Railway", "Netlify"] },
];

export const professionalSkills = [
  "Problem solving",
  "Teamwork",
  "Team leadership",
  "Client communication",
  "UI design",
  "Technical documentation",
];

export type ProjectCategory = "client" | "school" | "church";

export type Project = {
  name: string;
  badge: string;
  image: string;
  type: string;
  description: string;
  tags: string[];
  category: ProjectCategory;
  live: string;
  repo?: string;
};

export const projectFilters: { key: "all" | ProjectCategory; label: string }[] = [
  { key: "all", label: "All" },
  { key: "client", label: "Client work" },
  { key: "school", label: "Academic" },
  { key: "church", label: "Church & community" },
];

export const projects: Project[] = [
  {
    name: "BookEasy",
    badge: "B",
    image: "/assets/projects/bookeasy.jpg",
    type: "Booking SaaS",
    description:
      "Booking platform for service businesses: appointments, service catalog, staff schedules, subscriptions, GCash payments, and analytics.",
    tags: ["Laravel", "PostgreSQL", "Tailwind", "Railway"],
    category: "client",
    live: "https://bookeasy-production-fbbf.up.railway.app/",
  },
  {
    name: "Zion-Raah",
    badge: "Z",
    image: "/assets/projects/zionraah.jpg",
    type: "Tutoring Management",
    description:
      "Tutoring center app with session logging, automatic payroll splits, teacher payouts, availability, and a public QR booking page.",
    tags: ["Next.js", "TypeScript", "Supabase", "Vercel"],
    category: "client",
    live: "https://zion-raah-rho.vercel.app/",
  },
  {
    name: "ThesisGuard (CapGuard)",
    badge: "T(",
    image: "/assets/projects/thesisguard.jpg",
    type: "Capstone System",
    description:
      "Role-based thesis and capstone monitoring with NLP similarity detection, contribution analytics, document versions, and defense scheduling.",
    tags: ["React", "Laravel", "FastAPI", "SBERT"],
    category: "school",
    live: "https://thesguard.vercel.app/",
  },
  {
    name: "TeacherHub",
    badge: "T",
    image: "/assets/projects/teacherhub.jpg",
    type: "AI Education Platform",
    description:
      "AI teaching companion for DepEd teachers: generates lesson plans, quizzes, and worksheets with Gemini, plus live multiplayer classroom games.",
    tags: ["Laravel", "Inertia.js", "React", "Gemini AI"],
    category: "school",
    live: "https://teacherhub-dv.onrender.com/",
  },
  {
    name: "Student Budget Tracker",
    badge: "SB",
    image: "/assets/projects/budget.jpg",
    type: "Finance Tool",
    description:
      "Personal finance tool for students to track income, expenses, and savings goals, with categories, history, and visual reports.",
    tags: ["React", "Node.js", "MongoDB", "Chart.js"],
    category: "school",
    live: "https://yesua4.github.io/Student-Budget-Tracker-Management-System/",
    repo: "https://github.com/Yesua4/Student-Budget-Tracker-Management-System",
  },
  {
    name: "HHFC Youth Camp",
    badge: "HY",
    image: "/assets/projects/youthcamp.jpg",
    type: "Event Registration",
    description:
      "Registration and check-in system for a church youth camp with QR ID tags, on-site scanning, participant lookup, and an admin dashboard.",
    tags: ["React", "Express", "PostgreSQL", "QR Code"],
    category: "church",
    live: "https://youthcamp-eta.vercel.app/",
  },
  {
    name: "Blast Attendance",
    badge: "BA",
    image: "/assets/projects/blast.jpg",
    type: "QR Attendance",
    description:
      "QR-based attendance for church groups with live camera scanning, member and group management, and real-time dashboards.",
    tags: ["React", "QR Scanner", "Camera API", "Netlify"],
    category: "church",
    live: "https://blastattendancemanagement.netlify.app/",
  },
  {
    name: "10 Commandments Puzzle",
    badge: "1C",
    image: "/assets/projects/commandments.jpg",
    type: "Puzzle Game",
    description:
      "Interactive memory puzzle game with drag-and-drop mechanics and scripture-based challenges for church youth groups.",
    tags: ["React", "Drag & Drop", "Game logic", "Netlify"],
    category: "church",
    live: "https://10commandmentsgame.netlify.app/",
  },
];

export const experience: TimelineItem[] = [
  {
    icon: "rocket",
    title: "Co-founder, DuoVision",
    meta: "Web development studio · Freelance and client work",
    text: "Design, build, and deploy custom web systems for local clients, including BookEasy, Zion-Raah, and the HHFC Youth Camp system. I also manage the studio's hosting and deployments.",
  },
  {
    icon: "users",
    title: "Team Lead, AcadVance",
    meta: "Student capstone team",
    text: "Lead system design, documentation, and development of ThesisGuard, our capstone project.",
  },
  {
    icon: "heart",
    title: "Church and community tech projects",
    meta: "Volunteer development",
    text: "Built attendance, registration, and learning tools for church groups and youth events.",
  },
];

export const achievements = [
  "First Honors, 2nd semester of 3rd year, BSIT.",
  "Second Honors, 1st semester of 3rd year, BSIT.",
  "Graduated With Honors from Senior High School (2023) and Junior High School.",
  // Count updates automatically from the projects list above.
  `Co-founded DuoVision and delivered ${numberWord(projects.length)} live web projects.`,
];

export const projectCountWord = numberWord(projects.length);

function numberWord(n: number): string {
  const words = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"];
  return words[n] ?? String(n);
}
