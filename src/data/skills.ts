export type Skill = {
  name: string;
  category: "Backend" | "Frontend & Mobile" | "Database" | "Tools & DevOps";
  primary: boolean; // show in marquee / prominent display
};

export const skills: Skill[] = [
  // Backend
  { name: "PHP", category: "Backend", primary: true },
  { name: "Laravel", category: "Backend", primary: true },
  { name: "WordPress", category: "Backend", primary: true },
  { name: "Java", category: "Backend", primary: false },
  { name: "REST API", category: "Backend", primary: true },

  // Frontend & Mobile
  { name: "JavaScript", category: "Frontend & Mobile", primary: true },
  { name: "Flutter", category: "Frontend & Mobile", primary: true },
  { name: "Dart", category: "Frontend & Mobile", primary: false },
  { name: "HTML5", category: "Frontend & Mobile", primary: true },
  { name: "CSS3", category: "Frontend & Mobile", primary: true },
  { name: "Bootstrap", category: "Frontend & Mobile", primary: false },
  { name: "Tailwind CSS", category: "Frontend & Mobile", primary: false },

  // Database
  { name: "MySQL", category: "Database", primary: true },
  { name: "PostgreSQL", category: "Database", primary: false },

  // Tools & DevOps
  { name: "Git", category: "Tools & DevOps", primary: true },
  { name: "GitHub", category: "Tools & DevOps", primary: true },
];

export const getSkillsByCategory = (
  category: Skill["category"]
): Skill[] => skills.filter((s) => s.category === category);

export const getPrimarySkills = (): Skill[] =>
  skills.filter((s) => s.primary);

export const getMarqueeSkills = (): string[] =>
  skills.filter((s) => s.primary).map((s) => s.name);

export const categories: Skill["category"][] = [
  "Backend",
  "Frontend & Mobile",
  "Database",
  "Tools & DevOps",
];
