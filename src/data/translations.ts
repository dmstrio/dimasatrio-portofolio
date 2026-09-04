export type TranslationKey =
  // Nav
  | "nav.home"
  | "nav.about"
  | "nav.experience"
  | "nav.projects"
  | "nav.contact"
  | "nav.allProjects"
  | "nav.menu"
  | "nav.close"
  | "nav.navigation"
  | "nav.socials"
  // Hero
  | "hero.available"
  | "hero.location"
  | "hero.greeting"
  | "hero.role"
  | "hero.bio"
  | "hero.viewProjects"
  | "hero.resume"
  | "hero.explore"
  | "hero.getInTouch"
  | "hero.scroll"
  | "hero.scrollDown"
  // About
  | "about.statement"
  | "about.perspective"
  | "about.p1.title"
  | "about.p1.text"
  | "about.p2.title"
  | "about.p2.text"
  | "about.p3.title"
  | "about.p3.text"
  // Technologies
  | "tech.label"
  | "tech.heading"
  | "tech.title"
  | "tech.subtitle"
  | "tech.core"
  | "tech.cat.backend"
  | "tech.cat.frontendMobile"
  | "tech.cat.database"
  | "tech.cat.toolsDevops"
  | "tech.desc.backend"
  | "tech.desc.frontendMobile"
  | "tech.desc.database"
  | "tech.desc.toolsDevops"
  // Experience
  | "exp.label"
  | "exp.heading"
  | "exp.title"
  | "exp.subtitle"
  | "exp.present"
  | "exp.liveOutput"
  // Education
  | "edu.label"
  | "edu.heading"
  | "edu.title"
  | "edu.subtitle"
  | "edu.degree"
  | "edu.university"
  | "edu.gpa"
  | "edu.thesis"
  | "edu.highlights"
  // Projects
  | "proj.label"
  | "proj.heading"
  | "proj.subtitle"
  | "proj.featured"
  | "proj.caseStudy"
  | "proj.viewAll"
  | "proj.backAll"
  | "proj.liveDemo"
  | "proj.github"
  | "proj.overview"
  | "proj.problem"
  | "proj.solution"
  | "proj.features"
  | "proj.techStack"
  | "proj.challenges"
  | "proj.details"
  | "proj.year"
  | "proj.roleLabel"
  | "proj.statusLabel"
  | "proj.statusCompleted"
  | "proj.externalLinks"
  | "projects.label"
  | "projects.title"
  | "projects.subtitle"
  | "projects.featured"
  | "projects.caseStudy"
  | "projects.viewAll"
  // Footer / CTA
  | "footer.badge"
  | "footer.label"
  | "footer.heading"
  | "footer.title"
  | "footer.text"
  | "footer.subtitle"
  | "footer.sendEmail"
  | "footer.emailBtn"
  | "footer.linkedin"
  | "footer.rights";

export const translations: Record<"en" | "id", Record<TranslationKey, string>> = {
  en: {
    // Nav
    "nav.home": "Home",
    "nav.about": "About",
    "nav.experience": "Experience",
    "nav.projects": "Projects",
    "nav.contact": "Contact",
    "nav.allProjects": "All projects",
    "nav.menu": "Menu",
    "nav.close": "Close",
    "nav.navigation": "Navigation",
    "nav.socials": "Socials",

    // Hero
    "hero.available": "Available for work",
    "hero.location": "Tangerang Selatan, Indonesia",
    "hero.greeting": "Hi, I'm",
    "hero.role": "Web Developer & Systems Engineer",
    "hero.bio":
      "Designing and developing robust, reliable web applications and operational management systems using Laravel, PHP, and clean data architectures.",
    "hero.viewProjects": "View Projects",
    "hero.resume": "Resume",
    "hero.explore": "View Projects",
    "hero.getInTouch": "Get In Touch",
    "hero.scroll": "Scroll to explore",
    "hero.scrollDown": "Scroll Down",

    // About
    "about.statement": "I develop web applications that solve real business problems.",
    "about.perspective": "Perspective",
    "about.p1.title": "01 / Perspective",
    "about.p1.text":
      "I'm an Information Technology graduate from Universitas Pamulang with hands-on experience building web-based systems for real operational environments.",
    "about.p2.title": "02 / Perspective",
    "about.p2.text":
      "My work focuses on the full development cycle — understanding business logic, designing normalized database schemas, crafting maintainable backend architectures, and delivering reliable software that people rely on daily.",
    "about.p3.title": "03 / Perspective",
    "about.p3.text":
      "I work primarily with Laravel and PHP on the backend, complemented by modern JavaScript, MySQL, and clean styling frameworks. I place high importance on clean code, system stability, and data integrity.",

    // Technologies
    "tech.label": "Technical skills",
    "tech.heading": "Technologies",
    "tech.title": "Technologies",
    "tech.subtitle": "The core stack and tools I use to build practical web, mobile, and software solutions",
    "tech.core": "Core",
    "tech.cat.backend": "Backend",
    "tech.cat.frontendMobile": "Frontend & Mobile",
    "tech.cat.database": "Database",
    "tech.cat.toolsDevops": "Tools & DevOps",
    "tech.desc.backend": "Server-side logic, APIs, and application architecture",
    "tech.desc.frontendMobile": "Web & mobile interfaces, responsive layouts, and Flutter apps",
    "tech.desc.database": "Data modeling, relational schemas, and query optimization",
    "tech.desc.toolsDevops": "Version control, collaboration, and environment tooling",

    // Experience
    "exp.label": "Career archive",
    "exp.heading": "Experience",
    "exp.title": "Experience",
    "exp.subtitle": "Roles, operational environments, and engineering responsibilities",
    "exp.present": "Present",
    "exp.liveOutput": "Live Output",

    // Education
    "edu.label": "Academic background",
    "edu.heading": "Education",
    "edu.title": "Education",
    "edu.subtitle": "Foundational training in computer science and information technology",
    "edu.degree": "Bachelor of Computer Science (S.Kom)",
    "edu.university": "Universitas Pamulang · Informatics Engineering",
    "edu.gpa": "GPA",
    "edu.thesis": "Thesis / Final Project",
    "edu.highlights": "Key Courses & Competencies",

    // Projects
    "proj.label": "Selected work",
    "proj.heading": "Projects",
    "proj.subtitle": "Real systems built for real operational needs",
    "proj.featured": "Featured",
    "proj.caseStudy": "Case Study",
    "proj.viewAll": "View all projects",
    "proj.backAll": "All projects",
    "proj.liveDemo": "Live Demo",
    "proj.github": "GitHub",
    "proj.overview": "Overview",
    "proj.problem": "Problem & Challenge",
    "proj.solution": "Engineering Approach",
    "proj.features": "Key Features & Capabilities",
    "proj.techStack": "Technology Stack",
    "proj.challenges": "Technical Challenges & Solutions",
    "proj.details": "Project Details",
    "proj.year": "Year",
    "proj.roleLabel": "Role",
    "proj.statusLabel": "Status",
    "proj.statusCompleted": "Completed",
    "proj.externalLinks": "External Links",
    "projects.label": "Selected work",
    "projects.title": "Projects",
    "projects.subtitle": "Real systems built for real operational needs",
    "projects.featured": "Featured",
    "projects.caseStudy": "Case Study",
    "projects.viewAll": "View all projects",

    // Footer / CTA
    "footer.badge": "Let's work together",
    "footer.label": "Let's work together",
    "footer.heading": "Let's build something useful.",
    "footer.title": "Let's build something useful.",
    "footer.text":
      "I'm open to discussing new projects, full-time roles, or freelance opportunities. If you have a real-world problem that needs a practical web solution, I'd love to hear about it.",
    "footer.subtitle":
      "I'm open to discussing new projects, full-time roles, or freelance opportunities. If you have a real-world problem that needs a practical web solution, I'd love to hear about it.",
    "footer.sendEmail": "Send an Email",
    "footer.emailBtn": "Send an Email",
    "footer.linkedin": "LinkedIn",
    "footer.rights": "All rights reserved",
  },

  id: {
    // Nav
    "nav.home": "Beranda",
    "nav.about": "Tentang",
    "nav.experience": "Pengalaman",
    "nav.projects": "Proyek",
    "nav.contact": "Kontak",
    "nav.allProjects": "Semua proyek",
    "nav.menu": "Menu",
    "nav.close": "Tutup",
    "nav.navigation": "Navigasi",
    "nav.socials": "Sosial Media",

    // Hero
    "hero.available": "Tersedia untuk bekerja",
    "hero.location": "Tangerang Selatan, Indonesia",
    "hero.greeting": "Halo, Saya",
    "hero.role": "Web Developer & Systems Engineer",
    "hero.bio":
      "Merancang dan mengembangkan aplikasi web yang andal serta sistem manajemen operasional menggunakan Laravel, PHP, dan arsitektur data yang bersih.",
    "hero.viewProjects": "Lihat Proyek",
    "hero.resume": "Resume",
    "hero.explore": "Lihat Proyek",
    "hero.getInTouch": "Hubungi Saya",
    "hero.scroll": "Gulir untuk eksplorasi",
    "hero.scrollDown": "Gulir ke Bawah",

    // About
    "about.statement": "Saya mengembangkan aplikasi web yang menyelesaikan masalah bisnis nyata.",
    "about.perspective": "Perspektif",
    "about.p1.title": "01 / Perspektif",
    "about.p1.text":
      "Saya lulusan Teknik Informatika dari Universitas Pamulang dengan pengalaman langsung membangun sistem berbasis web untuk lingkungan operasional nyata.",
    "about.p2.title": "02 / Perspektif",
    "about.p2.text":
      "Fokus pekerjaan saya mencakup siklus pengembangan menyeluruh — memahami logika bisnis, merancang skema database ternormalisasi, membangun arsitektur backend yang mudah dirawat, dan menghadirkan aplikasi andal yang digunakan setiap hari.",
    "about.p3.title": "03 / Perspektif",
    "about.p3.text":
      "Saya utamanya bekerja dengan Laravel dan PHP di sisi backend, didukung JavaScript modern, MySQL, dan framework styling yang bersih. Saya sangat mengutamakan clean code, stabilitas sistem, dan integritas data.",

    // Technologies
    "tech.label": "Keahlian teknis",
    "tech.heading": "Teknologi",
    "tech.title": "Teknologi",
    "tech.subtitle": "Stack utama dan tools yang saya gunakan untuk membangun solusi web, mobile, dan software praktis",
    "tech.core": "Utama",
    "tech.cat.backend": "Backend",
    "tech.cat.frontendMobile": "Frontend & Mobile",
    "tech.cat.database": "Basis Data",
    "tech.cat.toolsDevops": "Tools & DevOps",
    "tech.desc.backend": "Logika sisi server, RESTful API, dan arsitektur aplikasi",
    "tech.desc.frontendMobile": "Antarmuka web & mobile, layout responsif, dan aplikasi Flutter",
    "tech.desc.database": "Pemodelan data, skema relasional, dan optimasi kueri",
    "tech.desc.toolsDevops": "Kontrol versi Git, kolaborasi, dan tooling lingkungan pengembangan",

    // Experience
    "exp.label": "Arsip karir",
    "exp.heading": "Pengalaman",
    "exp.title": "Pengalaman",
    "exp.subtitle": "Peran, lingkungan operasional, dan tanggung jawab rekayasa perangkat lunak",
    "exp.present": "Sekarang",
    "exp.liveOutput": "Output Web",

    // Education
    "edu.label": "Latar belakang akademik",
    "edu.heading": "Pendidikan",
    "edu.title": "Pendidikan",
    "edu.subtitle": "Fondasi akademik di bidang ilmu komputer dan teknologi informasi",
    "edu.degree": "Sarjana Komputer (S.Kom)",
    "edu.university": "Universitas Pamulang · Teknik Informatika",
    "edu.gpa": "IPK",
    "edu.thesis": "Skripsi / Tugas Akhir",
    "edu.highlights": "Mata Kuliah Utama & Kompetensi",

    // Projects
    "proj.label": "Karya pilihan",
    "proj.heading": "Proyek",
    "proj.subtitle": "Sistem nyata yang dibangun untuk kebutuhan operasional nyata",
    "proj.featured": "Unggulan",
    "proj.caseStudy": "Studi Kasus",
    "proj.viewAll": "Lihat semua proyek",
    "proj.backAll": "Semua proyek",
    "proj.liveDemo": "Demo Langsung",
    "proj.github": "GitHub",
    "proj.overview": "Gambaran Umum",
    "proj.problem": "Masalah & Tantangan",
    "proj.solution": "Pendekatan Teknis",
    "proj.features": "Fitur Utama & Kemampuan",
    "proj.techStack": "Teknologi yang Digunakan",
    "proj.challenges": "Tantangan Teknis & Solusi",
    "proj.details": "Detail Proyek",
    "proj.year": "Tahun",
    "proj.roleLabel": "Peran",
    "proj.statusLabel": "Status",
    "proj.statusCompleted": "Selesai",
    "proj.externalLinks": "Tautan Luar",
    "projects.label": "Karya pilihan",
    "projects.title": "Proyek",
    "projects.subtitle": "Sistem nyata yang dibangun untuk kebutuhan operasional nyata",
    "projects.featured": "Unggulan",
    "projects.caseStudy": "Studi Kasus",
    "projects.viewAll": "Lihat semua proyek",

    // Footer / CTA
    "footer.badge": "Mari bekerja sama",
    "footer.label": "Mari bekerja sama",
    "footer.heading": "Mari bangun sesuatu yang bermanfaat.",
    "footer.title": "Mari bangun sesuatu yang bermanfaat.",
    "footer.text":
      "Saya terbuka untuk mendiskusikan proyek baru, posisi full-time, maupun peluang freelance. Jika Anda memiliki kebutuhan bisnis nyata yang membutuhkan solusi web praktis, saya siap berdiskusi.",
    "footer.subtitle":
      "Saya terbuka untuk mendiskusikan proyek baru, posisi full-time, maupun peluang freelance. Jika Anda memiliki kebutuhan bisnis nyata yang membutuhkan solusi web praktis, saya siap berdiskusi.",
    "footer.sendEmail": "Kirim Email",
    "footer.emailBtn": "Kirim Email",
    "footer.linkedin": "LinkedIn",
    "footer.rights": "Hak cipta dilindungi undang-undang",
  },
};
