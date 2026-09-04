export type Education = {
  institution: string;
  degree: string;
  field: string;
  startYear: string;
  endYear: string | "Present";
  location: string;
  gpa?: string;
  finalSemesterGpa?: string;
  honor?: string;
  honorId?: string;
  description: string;
  descriptionId?: string;
  highlights: string[];
  highlightsId?: string[];
};

export const rawEducation: Education[] = [
  {
    institution: "Universitas Pamulang",
    degree: "S1 (Sarjana Komputer)",
    field: "Teknik Informatika",
    startYear: "2022",
    endYear: "2026",
    location: "Tangerang Selatan, Indonesia",
    gpa: "3.58",
    finalSemesterGpa: "4.00",
    honor: "Cum Laude",
    honorId: "Cum Laude",
    description:
      "Graduated with honors (Cum Laude) holding a Cumulative GPA of 3.58 / 4.00 with a perfect final semester GPA of 4.00 / 4.00. Majored in Informatics Engineering with a focus on software engineering, web application architecture, database design, and systems analysis.",
    descriptionId:
      "Lulus dengan predikat Cum Laude dengan IPK 3.58 / 4.00 dan meraih IPS Terakhir 4.00 (Sempurna). Menempuh studi S1 Teknik Informatika dengan fokus pada rekayasa perangkat lunak, arsitektur aplikasi web, perancangan basis data, dan analisis sistem.",
    highlights: [
      "Graduated with Cum Laude honors — Cumulative GPA 3.58 (Perfect Final Semester GPA 4.00 / 4.00)",
      "Served as Assistant Laboratory (Aslab) for the IT Faculty, mentoring student practicums",
      "Served as Technical Mentor at DevNest Program Organizer Universitas Pamulang",
      "Developed multiple full-stack web management systems and real-world capstone projects",
    ],
    highlightsId: [
      "Lulus dengan predikat kehormatan Cum Laude — IPK Kumulatif 3.58 (IPS Terakhir Sempurna 4.00 / 4.00)",
      "Menjabat sebagai Asisten Laboratorium (Aslab) Program Studi Teknik Informatika",
      "Menjabat sebagai Mentor Teknis pada program DevNest Program Organizer Universitas Pamulang",
      "Mengembangkan berbagai sistem manajemen berbasis web dan proyek akhir rekayasa perangkat lunak",
    ],
  },
];

export const education: Education[] = rawEducation;

export const getEducation = (lang: "en" | "id" = "en"): Education[] => {
  if (lang === "id") {
    return rawEducation.map((e) => ({
      ...e,
      honor: e.honorId || e.honor,
      description: e.descriptionId || e.description,
      highlights: e.highlightsId || e.highlights,
    }));
  }
  return rawEducation;
};
