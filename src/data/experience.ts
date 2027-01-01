export type Experience = {
  id: string;
  role: string;
  roleId?: string;
  company: string;
  type: string; // "Full-time" | "Part-time" | "Contract" | "Internship" | "Freelance" | "Other"
  typeId?: string;
  location: string;
  locationId?: string;
  startDate: string; // "Month YYYY" or "YYYY"
  endDate: string | "Present";
  current: boolean;
  summary: string;
  summaryId?: string;
  responsibilities: string[];
  responsibilitiesId?: string[];
  technologies: string[];
  website?: string;
};

export const rawExperiences: Experience[] = [
  {
    id: "it-administrator-ashley-hotel-group",
    role: "IT Administrator",
    roleId: "IT Administrator",
    company: "Ashley Hotel Group",
    type: "Full-time",
    typeId: "Penuh Waktu",
    location: "Jakarta, Indonesia",
    locationId: "Jakarta, Indonesia",
    startDate: "2026",
    endDate: "Present",
    current: true,
    summary:
      "Serving as IT Administrator at Ashley Hotel Group, managing and supporting IT infrastructure, systems, and daily technical operations across 12 Ashley hotel properties throughout Indonesia to ensure high availability, security, and seamless hospitality service.",
    summaryId:
      "Menjabat sebagai IT Administrator di Ashley Hotel Group, mengelola dan mendukung infrastruktur IT, sistem operasional, serta kebutuhan teknis harian untuk 12 properti hotel Ashley di seluruh Indonesia guna memastikan ketersediaan tinggi, keamanan, dan kelancaran layanan perhotelan.",
    responsibilities: [
      "Manage and monitor IT infrastructure, networks, and daily technical operations across 12 Ashley hotel properties in Indonesia",
      "Administer user accounts, system access, hardware/software assets, and hospitality operational applications",
      "Troubleshoot escalated network, server, workstation, and property system issues promptly to minimize downtime",
      "Coordinate with property teams and vendors on IT maintenance, security standards, and infrastructure upgrades",
    ],
    responsibilitiesId: [
      "Mengelola dan memantau infrastruktur IT, jaringan, serta operasional teknis harian di 12 properti hotel Ashley di Indonesia",
      "Mengadministrasikan akun pengguna, hak akses sistem, aset perangkat keras/lunak, serta aplikasi operasional hotel",
      "Menangani troubleshooting eskalasi masalah jaringan, server, workstation, dan sistem properti secara cepat untuk meminimalkan downtime",
      "Berkoordinasi dengan tim properti dan vendor terkait pemeliharaan IT, standar keamanan, dan peningkatan infrastruktur",
    ],
    technologies: ["IT Infrastructure", "Networking", "System Administration", "Helpdesk", "Security", "Multi-Property Support"],
  },
  {
    id: "freelance-web-mobile-developer",
    role: "Freelance Web & Mobile Developer",
    roleId: "Freelance Web & Mobile Developer",
    company: "Self-Employed / Freelance",
    type: "Freelance",
    typeId: "Lepas (Freelance)",
    location: "Remote / Tangerang Selatan, Indonesia",
    locationId: "Remote / Tangerang Selatan, Indonesia",
    startDate: "2023",
    endDate: "Present",
    current: true,
    summary:
      "Independent developer designing and delivering bespoke web applications, enterprise management systems, and mobile solutions for clients and MSMEs (UMKM). Specializing in full-cycle software development from business requirement analysis and normalized database design to API integration and multi-platform interfaces.",
    summaryId:
      "Pengembang independen yang merancang dan membangun aplikasi web kustom, sistem informasi manajemen, dan aplikasi mobile untuk berbagai klien serta UMKM. Berfokus pada siklus pengembangan perangkat lunak menyeluruh mulai dari analisis kebutuhan bisnis, perancangan basis data ternormalisasi, integrasi API, hingga antarmuka multi-platform yang responsif dan andal.",
    responsibilities: [
      "Developed end-to-end web applications and management systems using Laravel, PHP, MySQL, and Tailwind CSS",
      "Engineered cross-platform mobile application interfaces and workflows using Flutter, Dart, and RESTful API integrations",
      "Collaborated directly with clients to translate operational workflows into normalized database schemas and clean system architectures",
      "Implemented role-based access control (RBAC), automated calculations, real-time validations, and PDF report exports",
      "Conducted full deployment, server configurations, database migrations, and ongoing maintenance support",
    ],
    responsibilitiesId: [
      "Mengembangkan aplikasi web dan sistem manajemen operasional end-to-end menggunakan Laravel, PHP, MySQL, dan Tailwind CSS",
      "Merancang dan membangun aplikasi mobile lintas platform dengan Flutter, Dart, dan integrasi RESTful API",
      "Berkomunikasi langsung dengan klien untuk menerjemahkan alur operasional ke dalam skema database ternormalisasi dan arsitektur sistem yang aman",
      "Mengimplementasikan kontrol hak akses berbasis peran (RBAC), kalkulasi otomatis, validasi real-time, dan ekspor laporan PDF",
      "Melakukan proses deployment menyeluruh, konfigurasi server, migrasi database, dan pemeliharaan sistem berkelanjutan",
    ],
    technologies: ["Laravel", "PHP", "Flutter", "Dart", "MySQL", "JavaScript", "Tailwind CSS", "REST API", "Git"],
  },
  {
    id: "devnest-unpam-mentor",
    role: "Mentor",
    roleId: "Mentor",
    company: "DevNest Program Organizer — Universitas Pamulang",
    type: "Part-time",
    typeId: "Paruh Waktu",
    location: "Tangerang Selatan, Indonesia",
    locationId: "Tangerang Selatan, Indonesia",
    startDate: "Jan 2025",
    endDate: "Present",
    current: true,
    summary:
      "Technical mentor and program organizer at DevNest Universitas Pamulang, guiding cohort participants through project-based web and mobile development, collaborative problem-solving, and disciplined engineering practices in a dynamic environment.",
    summaryId:
      "Mentor dan program organizer di DevNest Universitas Pamulang, membimbing peserta dalam pembuatan aplikasi web dan mobile berbasis proyek nyata, mendampingi pemecahan tantangan teknis secara kolaboratif, serta mengembangkan kemampuan analisis dan manajemen waktu dalam lingkungan kerja yang dinamis.",
    responsibilities: [
      "Mentored participants in building real-world, project-based web and mobile applications",
      "Guided students in resolving complex technical challenges and debugging collaboratively",
      "Fostered analytical thinking, technical problem-solving skills, and time management in a dynamic work environment",
    ],
    responsibilitiesId: [
      "Membimbing peserta dalam pembuatan aplikasi web dan mobile berbasis proyek nyata",
      "Mendampingi peserta dalam menyelesaikan tantangan teknis secara kolaboratif",
      "Mengembangkan keterampilan analisis, pemecahan masalah teknis, dan manajemen waktu dalam lingkungan kerja yang dinamis",
    ],
    technologies: ["Web Development", "Mobile Development", "Code Review", "Mentoring", "Problem Solving", "Team Collaboration"],
  },
  {
    id: "podcast-technical-audio-engineer",
    role: "Podcast Technical & Audio Engineer",
    roleId: "Podcast Technical & Audio Engineer",
    company: "Podcast Production",
    type: "Part-time",
    typeId: "Paruh Waktu",
    location: "Tangerang Selatan, Indonesia",
    locationId: "Tangerang Selatan, Indonesia",
    startDate: "Jan 2024",
    endDate: "Present",
    current: true,
    summary:
      "Technical audio engineer directing and managing studio sound systems, multi-track audio routing, and live broadcast production for podcasts, ensuring pristine acoustic clarity, gain stability, and professional broadcast-grade output.",
    summaryId:
      "Teknisi audio dan podcast yang bertanggung jawab merancang dan mengelola sistem audio untuk memastikan kualitas rekaman yang jernih, stabil, dan profesional dari tahap pra-produksi, produksi, hingga pascaproduksi.",
    responsibilities: [
      "Designed and managed audio systems to ensure clear, stable, and professional-grade sound quality",
      "Operated studio equipment including audio mixers, microphones, audio interfaces, and OBS Studio software",
      "Responsible for the entire technical workflow spanning pre-production, live production, and post-production",
    ],
    responsibilitiesId: [
      "Merancang dan mengelola sistem audio untuk memastikan kualitas suara yang jernih, stabil, dan profesional",
      "Mengoperasikan peralatan seperti mixer, mikrofon, audio interface, dan perangkat lunak editing OBS",
      "Bertanggung jawab atas keseluruhan proses teknis: pra-produksi, produksi, hingga pascaproduksi",
    ],
    technologies: ["OBS Studio", "Audio Mixing", "Audio Interface", "Microphones", "Signal Routing", "Audio Mastering"],
  },
  {
    id: "web-developer-multiaksesjaya",
    role: "Web Developer",
    roleId: "Web Developer",
    company: "PT Multi Akses Jaya",
    type: "Contract",
    typeId: "Kontrak",
    location: "Tangerang, Banten, Indonesia",
    locationId: "Tangerang, Banten, Indonesia",
    startDate: "2024",
    endDate: "2024",
    current: false,
    summary:
      "Web Developer responsible for developing and maintaining the official corporate website and digital product catalog for PT Multi Akses Jaya (multiaksesjaya.com), an Indonesian distributor specializing in nuclear medicine equipment, radiopharmaceuticals, and radiation safety technology.",
    summaryId:
      "Web Developer yang bertanggung jawab merancang, mengembangkan, dan memelihara situs web korporat resmi serta katalog produk digital untuk PT Multi Akses Jaya (multiaksesjaya.com), distributor alat kedokteran nuklir, radiofarmaka, dan keselamatan radiasi di Indonesia.",
    responsibilities: [
      "Designed and developed the official corporate web portal and digital product catalog (multiaksesjaya.com)",
      "Structured categorized equipment showcases for Nuclear Medicine, Radiopharmaceuticals, and Radiation Safety products",
      "Implemented bilingual translation support (English / Indonesian) and responsive mobile-first layouts",
      "Integrated customer inquiry forms, location maps, and pharmacovigilance / drug safety reporting information channels",
      "Conducted web performance optimization, security monitoring, cross-browser testing, and SEO best practices",
    ],
    responsibilitiesId: [
      "Merancang dan mengembangkan portal web resmi perusahaan serta katalog produk digital (multiaksesjaya.com)",
      "Menyusun struktur katalog showcase produk untuk Kedokteran Nuklir, Radiofarmaka, dan Peralatan Keselamatan Radiasi",
      "Mengimplementasikan dukungan terjemahan bilingual (Inggris / Indonesia) dan layout responsif mobile-first",
      "Mengintegrasikan formulir pesan masuk klien, peta lokasi kantor, dan saluran informasi farmakovigilans",
      "Melakukan optimasi performa web, pemantauan keamanan, pengujian lintas perangkat, dan penerapan kaidah SEO",
    ],
    technologies: ["PHP", "JavaScript", "WordPress", "Elementor", "HTML5 / CSS3", "SEO"],
    website: "https://multiaksesjaya.com/",
  },
  {
    id: "aslab-unpam",
    role: "Assistant Laboratory (Aslab)",
    roleId: "Asisten Laboratorium (Aslab)",
    company: "Universitas Pamulang",
    type: "Part-time",
    typeId: "Paruh Waktu",
    location: "Tangerang Selatan, Indonesia",
    locationId: "Tangerang Selatan, Indonesia",
    startDate: "—",
    endDate: "—",
    current: false,
    summary:
      "Assisted in laboratory operations for the Faculty of Information Technology at Universitas Pamulang, supporting practical learning activities for students.",
    summaryId:
      "Membantu operasional laboratorium komputer pada Program Studi Teknik Informatika Universitas Pamulang dalam mendukung kegiatan praktikum mahasiswa.",
    responsibilities: [
      "Assisted students during laboratory practicum sessions",
      "Supported instructors in preparing and delivering practical materials",
      "Helped troubleshoot technical issues during lab sessions",
      "Maintained laboratory equipment and resources",
    ],
    responsibilitiesId: [
      "Mendampingi dan membimbing mahasiswa selama sesi praktikum di laboratorium",
      "Membantu instruktur dalam mempersiapkan dan menyampaikan modul praktikum",
      "Membantu menyelesaikan kendala teknis (troubleshooting) selama praktikum",
      "Memelihara keandalan perangkat dan fasilitas laboratorium komputer",
    ],
    technologies: [],
  },
  {
    id: "account-executive-geltech",
    role: "Account Executive",
    roleId: "Account Executive",
    company: "Geltech Prima Indonesia",
    type: "Full-time",
    typeId: "Penuh Waktu",
    location: "Jakarta, Indonesia",
    locationId: "Jakarta, Indonesia",
    startDate: "—",
    endDate: "—",
    current: false,
    summary:
      "Account Executive at Collagel Jakarta Distributor / Geltech Prima Indonesia, responsible for managing client relationships and business development activities.",
    summaryId:
      "Account Executive di Collagel Jakarta Distributor / Geltech Prima Indonesia, bertanggung jawab mengelola relasi klien dan aktivitas pengembangan bisnis.",
    responsibilities: [
      "Managed client accounts and maintained business relationships",
      "Conducted business development and sales activities",
      "Coordinated with internal teams on client requirements",
    ],
    responsibilitiesId: [
      "Mengelola akun klien dan menjaga hubungan kemitraan bisnis",
      "Melaksanakan aktivitas pengembangan bisnis dan pemasaran",
      "Berkoordinasi dengan tim internal terkait kebutuhan dan pesanan klien",
    ],
    technologies: [],
  },
];

export const experiences: Experience[] = rawExperiences;

export const getExperiences = (lang: "en" | "id" = "en"): Experience[] => {
  if (lang === "id") {
    return rawExperiences.map((e) => ({
      ...e,
      role: e.roleId || e.role,
      type: e.typeId || e.type,
      location: e.locationId || e.location,
      endDate: e.endDate === "Present" ? "Sekarang" : e.endDate,
      summary: e.summaryId || e.summary,
      responsibilities: e.responsibilitiesId || e.responsibilities,
    }));
  }
  return rawExperiences;
};

export const getCurrentExperience = () =>
  rawExperiences.find((e) => e.current) ?? null;
