export type Project = {
  slug: string;
  title: string;
  category: string;
  categoryId?: string;
  role: string;
  roleId?: string;
  year: string;
  status: "completed" | "in-progress" | "archived";
  featured: boolean;
  summary: string;
  summaryId?: string;
  description: string;
  descriptionId?: string;
  problem: string;
  problemId?: string;
  solution: string;
  solutionId?: string;
  features: string[];
  featuresId?: string[];
  techStack: string[];
  developmentProcess: string[];
  developmentProcessId?: string[];
  challenges: string | null;
  challengesId?: string | null;
  outcome: string | null;
  outcomeId?: string | null;
  images: string[]; // paths relative to /public
  github: string | null;
  liveUrl: string | null;
  tags: string[];
};

export const rawProjects: Project[] = [
  {
    slug: "maukemana",
    title: "MauKeMana",
    category: "Web Application · Location Discovery & Interactive Map",
    categoryId: "Aplikasi Web · Pencarian Tempat & Peta Interaktif",
    role: "Full-Stack / Frontend Developer",
    roleId: "Full-Stack / Frontend Developer",
    year: "2026",
    status: "completed",
    featured: true,
    summary:
      "A free, zero-login static web application that discovers the top 5 best places and all nearby spots worldwide using interactive MapLibre maps, OpenStreetMap data, and Wikimedia imagery.",
    summaryId:
      "Aplikasi web statis gratis tanpa login dan API key untuk menemukan 5 tempat terbaik serta semua tempat terdekat di seluruh dunia dengan peta interaktif MapLibre, data OpenStreetMap, dan foto Wikimedia.",
    description:
      "MauKeMana is a fast, static web application built with Astro, Tailwind CSS v4, TypeScript, and MapLibre GL JS. Through a clean 3-step workflow, users can pick any location worldwide (via GPS, Photon autocomplete, popular city chips, or clicking directly on the map), filter by category and live radius (1–50 km), and explore ranked top recommendations alongside nearby places with direct Google Maps links.",
    descriptionId:
      "MauKeMana adalah aplikasi web statis cepat yang dibangun dengan Astro, Tailwind CSS v4, TypeScript, dan MapLibre GL JS. Melalui alur 3 langkah yang bersih, pengguna dapat memilih lokasi di seluruh dunia (GPS, autocomplete Photon, chip kota populer, atau klik langsung di peta), memilih kategori & radius live (1–50 km), lalu melihat rekomendasi 5 tempat terbaik beserta daftar tempat terdekat dengan tautan langsung ke Google Maps.",
    problem:
      "Finding curated nearby places usually requires account logins, paid map API keys, or navigating cluttered review platforms that slow down quick local discovery.",
    problemId:
      "Mencari rekomendasi tempat terdekat biasanya membutuhkan login akun, API key peta berbayar, atau antarmuka platform ulasan yang padat dan lambat untuk eksplorasi cepat.",
    solution:
      "Built a fully static 3-step discovery app combining Photon geocoding/reverse geocoding, Overpass API (OpenStreetMap) with multi-server failover, OpenFreeMap vector tiles via MapLibre GL JS, and Wikipedia/Wikimedia Commons photos—all without a database or API key.",
    solutionId:
      "Membangun aplikasi penemuan tempat statis 3 langkah yang menggabungkan geocoding Photon, Overpass API (OpenStreetMap) dengan failover beberapa server, peta OpenFreeMap via MapLibre GL JS, serta foto Wikipedia/Wikimedia Commons tanpa database atau API key.",
    features: [
      "Split-screen interactive map with GPS auto-detection and reverse geocoding",
      "Global location search with Photon autocomplete and popular city preview chips",
      "6 place categories with live radius circle preview (1 km to 50 km)",
      "Optional keyword search for targeted place discovery",
      "Top 5 Best Places ranking with 'Search Again' pagination",
      "Full nearby list sorted by distance with instant name filtering",
      "Real place photography from Wikipedia & Wikimedia Commons with clean icon fallbacks",
      "Direct Google Maps deep links zoomed to exact coordinates",
    ],
    featuresId: [
      "Peta interaktif split-screen dengan deteksi GPS otomatis & reverse geocoding",
      "Pencarian lokasi global dengan autocomplete Photon & pratinjau kota populer",
      "6 kategori tempat dengan lingkaran radius live (1 km hingga 50 km)",
      "Filter kata kunci opsional untuk pencarian tempat lebih spesifik",
      "Peringkat Top 5 Terbaik di Sekitarmu dengan tombol Cari Lagi",
      "Daftar semua tempat terdekat terurut jarak dengan filter nama instan",
      "Foto tempat asli dari Wikipedia & Wikimedia Commons dengan ikon fallback",
      "Tautan langsung Google Maps ke koordinat cabang terdekat",
    ],
    techStack: ["Astro", "Tailwind CSS", "TypeScript", "MapLibre GL JS", "OpenStreetMap", "Lucide"],
    developmentProcess: [
      "UX flow design for a streamlined 3-step discovery experience",
      "Interactive MapLibre GL JS & OpenFreeMap integration",
      "Photon geocoding and Overpass API query builder with failover",
      "Ranking algorithm based on public metadata completeness and distance",
      "Wikimedia Commons / Wikipedia photo lookup and fallback UI",
      "Static production build and performance optimization",
    ],
    challenges:
      "Handling public Overpass API rate limits and latency reliably while keeping map interactions and radius previews responsive on client devices.",
    challengesId:
      "Menangani batas laju (rate limit) dan latensi Overpass API publik secara handal sembari menjaga interaksi peta dan pratinjau radius tetap responsif.",
    outcome:
      "Delivered a lightweight, zero-backend location discovery app that works globally without requiring user accounts or paid API quotas.",
    outcomeId:
      "Menghadirkan aplikasi pencarian tempat yang ringan tanpa backend, dapat digunakan di seluruh dunia tanpa akun maupun kuota API berbayar.",
    images: [],
    github: null,
    liveUrl: null,
    tags: ["Astro", "TypeScript", "MapLibre GL", "Tailwind CSS", "OpenStreetMap"],
  },
  {
    slug: "good-trouble-barber",
    title: "Good Trouble Barber",
    category: "Full-Stack Web Application · Booking & Admin System",
    categoryId: "Aplikasi Web Full-Stack · Sistem Booking & Admin",
    role: "Full-Stack Web Developer",
    roleId: "Full-Stack Web Developer",
    year: "2026",
    status: "completed",
    featured: false,
    summary:
      "A modern barbershop website and real-time slot booking system with an admin panel, powered by Astro 5, Tailwind CSS v4, Supabase, and Vercel serverless API routes.",
    summaryId:
      "Website barbershop modern dan sistem booking slot waktu real-time lengkap dengan panel admin, dibangun menggunakan Astro 5, Tailwind CSS v4, Supabase, dan API serverless Vercel.",
    description:
      "Good Trouble Barber is a full-stack web application designed to elevate the barbershop's brand presence and streamline appointment scheduling. Customers can browse services, check available time slots, and book directly online, while staff manage schedules and slot availability through a dedicated admin dashboard backed by Supabase.",
    descriptionId:
      "Good Trouble Barber adalah aplikasi web full-stack untuk memperkuat kehadiran digital barbershop sekaligus menyederhanakan penjadwalan potong rambut. Pelanggan dapat melihat layanan, mengecek slot waktu yang tersedia, dan melakukan reservasi langsung secara online, sementara tim admin mengelola jadwal dan ketersediaan slot melalui dashboard khusus berbasis Supabase.",
    problem:
      "Managing barber appointments manually via chat leads to double bookings, slow confirmations, and poor visibility into daily slot availability.",
    problemId:
      "Pengelolaan reservasi barbershop secara manual lewat chat sering menimbulkan jadwal bentrok (double booking), konfirmasi lambat, dan minimnya visibilitas ketersediaan slot harian.",
    solution:
      "Developed a responsive Astro + Tailwind CSS frontend paired with serverless API endpoints (/api/slots, /api/book, /api/admin-slot, /api/health) and Supabase database persistence for reliable, real-time booking management.",
    solutionId:
      "Mengembangkan frontend responsif Astro + Tailwind CSS yang terhubung dengan endpoint API serverless (/api/slots, /api/book, /api/admin-slot, /api/health) dan database Supabase untuk manajemen reservasi real-time yang handal.",
    features: [
      "Modern brand landing page with gallery and service showcase",
      "Real-time appointment slot availability checker (/api/slots)",
      "Online customer booking flow (/api/book)",
      "Dedicated admin panel for managing and toggling slots (/admin & /api/admin-slot)",
      "Serverless API deployment via @astrojs/vercel",
      "Persistent relational storage with Supabase",
    ],
    featuresId: [
      "Halaman brand modern dengan galeri dan daftar layanan barbershop",
      "Pengecekan ketersediaan slot waktu secara real-time (/api/slots)",
      "Alur pemesanan online pelanggan (/api/book)",
      "Panel admin khusus untuk mengelola dan mengatur slot (/admin & /api/admin-slot)",
      "Deployment API serverless menggunakan @astrojs/vercel",
      "Penyimpanan data relasional terintegrasi dengan Supabase",
    ],
    techStack: ["Astro", "Tailwind CSS", "Supabase", "Vercel", "TypeScript"],
    developmentProcess: [
      "Brand layout and service showcase UI design",
      "Supabase schema and environment configuration",
      "Serverless API route implementation for slots and bookings",
      "Admin panel workflow for slot management",
      "Vercel adapter setup and production readiness checks",
    ],
    challenges:
      "Keeping customer slot availability synchronized with admin updates in real time through lightweight serverless API routes.",
    challengesId:
      "Menjaga sinkronisasi ketersediaan slot pelanggan dengan pembaruan dari panel admin secara real-time melalui endpoint serverless yang ringan.",
    outcome:
      "Delivered a complete, production-ready booking platform that streamlines scheduling for both customers and barbershop staff.",
    outcomeId:
      "Menghadirkan platform booking siap produksi yang mempermudah penjadwalan baik bagi pelanggan maupun staf barbershop.",
    images: [],
    github: null,
    liveUrl: null,
    tags: ["Astro", "Supabase", "Tailwind CSS", "Vercel", "Booking System"],
  },
  {
    slug: "litpers",
    title: "LITPERS",
    category: "Enterprise Information System · Multi-Role Web Platform",
    categoryId: "Sistem Informasi Enterprise · Platform Web Multi-Role",
    role: "Full-Stack Developer",
    roleId: "Full-Stack Developer",
    year: "2026",
    status: "completed",
    featured: false,
    summary:
      "A comprehensive multi-role web information system built with Laravel 12, Inertia.js v2, Vue 3, and TypeScript to manage SC, SIJ, SKHPP Dinas/Mitra workflows, public tracking, and Word document exports.",
    summaryId:
      "Sistem informasi web multi-role komprehensif berbasis Laravel 12, Inertia.js v2, Vue 3, dan TypeScript untuk mengelola operasional SC, SIJ, SKHPP Dinas/Mitra, halaman publik, dan ekspor dokumen Word.",
    description:
      "LITPERS is a large-scale institutional web application engineered with Laravel 12 and a modern Vue 3 + Inertia.js v2 frontend. It centralizes multiple operational divisions—including SC, SIJ, SKHPP Dinas, SKHPP Mitra, and Disposisi Surat—providing role-based dashboards powered by Spatie Permission, public status portals, interactive data tables, analytics charts, and automated Word document generation via PHPWord.",
    descriptionId:
      "LITPERS adalah aplikasi web institusional berskala besar yang dibangun menggunakan Laravel 12 dan frontend modern Vue 3 + Inertia.js v2. Sistem ini memusatkan berbagai unit operasional—termasuk SC, SIJ, SKHPP Dinas, SKHPP Mitra, dan Disposisi Surat—lengkap dengan dashboard berbasis peran (Spatie Permission), portal informasi publik, tabel data interaktif, grafik analitik, serta pembuatan dokumen Word otomatis dengan PHPWord.",
    problem:
      "Coordinating structured administrative records, letter dispositions, and multi-division reporting across separate workflows caused delays, duplicated effort, and inconsistent document formatting.",
    problemId:
      "Koordinasi arsip administrasi, disposisi surat, dan pelaporan lintas divisi yang terpisah menyebabkan keterlambatan, duplikasi pekerjaan, dan format dokumen yang tidak seragam.",
    solution:
      "Architected a unified Laravel 12 + Inertia Vue 3 platform with granular role-based routing (admin sc, admin sij, admin skhpp mitra, admin skhpp dinas), advanced server-side filtering via Spatie Query Builder, interactive visualizations with Unovis, and automated DOCX exports using PHPWord.",
    solutionId:
      "Merancang platform terpadu Laravel 12 + Inertia Vue 3 dengan routing berbasis peran (admin sc, admin sij, admin skhpp mitra, admin skhpp dinas), filter server-side lanjutan via Spatie Query Builder, visualisasi grafik Unovis, dan ekspor dokumen DOCX otomatis dengan PHPWord.",
    features: [
      "Multi-role dashboards for SC, SIJ, SKHPP Mitra, and SKHPP Dinas admins",
      "Public portals for SC, SKHPP Dinas, SKHPP Mitra, and Disposisi Surat",
      "Role-based access control powered by Spatie Laravel Permission",
      "Advanced filtering & data tables with Spatie Query Builder and TanStack Table",
      "Interactive charts and data visualizations using Unovis",
      "Automated Word document export with PHPWord",
      "Modern SPA experience with Inertia.js v2, Vue 3, TypeScript, and Tailwind CSS",
    ],
    featuresId: [
      "Dashboard multi-role untuk admin SC, SIJ, SKHPP Mitra, dan SKHPP Dinas",
      "Portal publik untuk SC, SKHPP Dinas, SKHPP Mitra, dan Disposisi Surat",
      "Kontrol hak akses berbasis peran menggunakan Spatie Laravel Permission",
      "Filter lanjutan & tabel data interaktif dengan Spatie Query Builder & TanStack Table",
      "Grafik analitik dan visualisasi data menggunakan Unovis",
      "Ekspor dokumen Word (.docx) otomatis menggunakan PHPWord",
      "Pengalaman SPA modern dengan Inertia.js v2, Vue 3, TypeScript, dan Tailwind CSS",
    ],
    techStack: ["Laravel", "PHP", "Vue 3", "Inertia.js", "TypeScript", "Tailwind CSS", "MySQL"],
    developmentProcess: [
      "Multi-division workflow mapping and role permission matrix design",
      "Laravel 12 backend architecture with Spatie Permission & Query Builder",
      "Inertia.js v2 + Vue 3 + TypeScript frontend and component setup",
      "Public portal routes and automated dashboard role redirection",
      "PHPWord document export integration and analytics charts with Unovis",
      "Code formatting, linting, and production build optimization",
    ],
    challenges:
      "Managing complex multi-role dashboards, public endpoints, and automated document exports cleanly within a single cohesive Laravel + Vue 3 codebase.",
    challengesId:
      "Mengelola dashboard multi-role yang kompleks, endpoint publik, dan ekspor dokumen otomatis secara rapi dalam satu basis kode Laravel + Vue 3.",
    outcome:
      "Delivered a scalable, unified institutional platform that streamlines daily administrative operations across multiple divisions.",
    outcomeId:
      "Menghadirkan platform institusional terpadu yang skalabel untuk mempercepat dan menstandarkan operasional administrasi lintas divisi.",
    images: [],
    github: null,
    liveUrl: null,
    tags: ["Laravel 12", "Vue 3", "Inertia.js", "TypeScript", "Enterprise System"],
  },
  {
    slug: "bs-finance",
    title: "BS-Finance",
    category: "Business Management · Financial Web Application",
    categoryId: "Manajemen Bisnis · Aplikasi Web Finansial",
    role: "Web Developer / Full-Stack Developer",
    roleId: "Web Developer / Full-Stack Developer",
    year: "—",
    status: "completed",
    featured: true,
    summary:
      "A web-based business management system developed to digitalize sales transactions, inventory management, and financial recording for Brown Store Graha Raya Bintaro.",
    summaryId:
      "Sistem manajemen bisnis berbasis web yang dikembangkan untuk mendigitalisasi transaksi penjualan, manajemen inventaris, dan pembukuan keuangan Brown Store Graha Raya Bintaro.",
    description:
      "BS-Finance is a comprehensive web application built to help Brown Store Graha Raya Bintaro manage their daily business operations digitally. The system centralizes sales tracking, inventory control, expense recording, and financial reporting into one platform — replacing manual paper-based processes.",
    descriptionId:
      "BS-Finance adalah aplikasi web komprehensif yang dibangun untuk membantu Brown Store Graha Raya Bintaro mengelola operasional harian secara digital. Sistem ini memusatkan pelacakan penjualan, kontrol stok, pencatatan beban operasional, dan laporan laba-rugi dalam satu platform terpadu — menggantikan proses manual berbasis kertas.",
    problem:
      "Brown Store operated with fragmented, paper-based processes for tracking sales, managing stock, and recording expenses. This made it difficult to get accurate financial visibility, led to inventory discrepancies, and slowed down reporting.",
    problemId:
      "Brown Store beroperasi dengan proses manual dan terfragmentasi untuk mencatat penjualan, menghitung stok, dan merekap biaya. Hal ini menyulitkan pemantauan arus kas secara akurat, sering menimbulkan selisih inventaris, dan memperlambat pembuatan laporan.",
    solution:
      "A unified web-based management system built with Laravel that digitalizes the full business workflow — from sales transactions and stock movements to expense tracking and automated financial reports. The system introduces role-based access for admin and operator workflows.",
    solutionId:
      "Sistem manajemen berbasis web terpadu menggunakan Laravel yang mendigitalisasi seluruh alur kerja bisnis — mulai dari transaksi kasir, mutasi stok, pencatatan beban biaya, hingga otomasi laporan keuangan dengan kontrol hak akses berbasis peran (admin dan operator).",
    features: [
      "Sales transaction recording and management",
      "Inventory management with stock movement tracking",
      "Expense recording and categorization",
      "Financial reporting (income, expenses, profit)",
      "User and admin role-based access control",
      "Stock alerts and movement history",
      "Dashboard with key business metrics",
      "Printable reports",
    ],
    featuresId: [
      "Pencatatan dan manajemen transaksi penjualan",
      "Manajemen inventaris dengan pelacakan mutasi stok barang",
      "Pencatatan dan kategorisasi biaya operasional",
      "Laporan keuangan komprehensif (pendapatan, pengeluaran, laba)",
      "Kontrol hak akses berbasis peran (Admin & Operator)",
      "Notifikasi batas minimum stok dan riwayat pergerakan barang",
      "Dashboard visual dengan metrik performa bisnis utama",
      "Fitur cetak laporan operasional dan invoice",
    ],
    techStack: ["Laravel", "PHP", "JavaScript", "MySQL", "Bootstrap", "AdminLTE", "Git"],
    developmentProcess: [
      "Requirements gathering and system analysis",
      "Database schema design",
      "UI/UX wireframing",
      "Backend development (Laravel MVC architecture)",
      "Frontend implementation",
      "Integration testing",
      "Documentation and deployment",
    ],
    challenges:
      "Designing a database schema flexible enough to support multiple transaction types while maintaining data integrity across related inventory and financial records.",
    challengesId:
      "Merancang skema database yang cukup fleksibel untuk mengakomodasi berbagai skenario transaksi sekaligus menjaga integritas data relasional antara stok barang dan catatan keuangan.",
    outcome:
      "Delivered a working business management system that centralizes Brown Store's operational data, enables accurate financial tracking, and supports both daily operational use and management reporting.",
    outcomeId:
      "Menghadirkan sistem operasional bisnis yang sukses memusatkan data transaksi, mempercepat rekapitulasi keuangan, dan mendukung kelancaran operasional harian manajemen Brown Store.",
    images: [],
    github: null,
    liveUrl: null,
    tags: ["Laravel", "PHP", "MySQL", "Business System", "Web App"],
  },
  {
    slug: "multi-akses-jaya",
    title: "Multi Akses Jaya",
    category: "Corporate Web Portal · Medical & Radiation Equipment",
    categoryId: "Portal Web Korporat · Peralatan Medis & Keselamatan Radiasi",
    role: "Web Developer",
    roleId: "Web Developer",
    year: "2024",
    status: "completed",
    featured: false,
    summary:
      "Official corporate website and digital product catalog developed for PT Multi Akses Jaya, an Indonesian distributor specializing in nuclear medicine equipment, radiopharmaceuticals, and radiation safety technology.",
    summaryId:
      "Situs web korporat resmi dan katalog produk digital yang dikembangkan untuk PT Multi Akses Jaya, distributor spesialis peralatan kedokteran nuklir, radiofarmaka, dan keselamatan radiasi di Indonesia.",
    description:
      "Multi Akses Jaya Web Portal is the official digital corporate platform developed for PT Multi Akses Jaya. The website acts as a comprehensive product catalog and institutional information center for nuclear medicine equipment, radiopharmaceuticals, and radiation safety devices utilized by hospitals, oncology clinics, and research laboratories across Indonesia.",
    descriptionId:
      "Multi Akses Jaya Web Portal adalah platform digital resmi PT Multi Akses Jaya yang berfungsi sebagai katalog produk komprehensif dan pusat informasi institusional untuk peralatan kedokteran nuklir, produk radiofarmaka, dan perangkat keselamatan radiasi yang digunakan oleh rumah sakit, klinik onkologi, dan laboratorium riset di seluruh Indonesia.",
    problem:
      "PT Multi Akses Jaya required an authoritative, professional digital presence to present their specialized medical and radiation safety catalog to institutional buyers, facilitate procurement inquiries, and support both domestic and international partners with bilingual content.",
    problemId:
      "PT Multi Akses Jaya membutuhkan kehadiran digital yang profesional dan terpercaya untuk menampilkan katalog peralatan medis dan proteksi radiasi khusus kepada pembeli institusi, memfasilitasi komunikasi pengadaan, dan mendukung mitra internasional melalui konten bilingual.",
    solution:
      "Architected and developed a responsive, bilingual corporate web application featuring organized product categories, downloadable resources, inquiry forms, pharmacovigilance / drug safety reporting information, and responsive mobile-first performance.",
    solutionId:
      "Merancang dan membangun aplikasi web korporat yang responsif dan bilingual (EN/ID), dilengkapi dengan kategori produk terstruktur, formulir pesan pengadaan interaktif, kanal pelaporan farmakovigilans (keamanan obat), integrasi peta Google Maps, dan performa cepat di perangkat mobile.",
    features: [
      "Categorized product showcases for Nuclear Medicine, Radiopharmaceuticals, and Radiation Safety",
      "Bilingual internationalization (English and Indonesian)",
      "Interactive customer and procurement inquiry forms",
      "Dedicated pharmacovigilance and drug safety reporting section",
      "Integrated office location map with Google Maps API",
      "Responsive layout optimized for smartphones, tablets, and desktops",
      "Search engine optimization (SEO) with metadata structuring",
    ],
    featuresId: [
      "Katalog produk terstruktur untuk Kedokteran Nuklir, Radiofarmaka, dan Keselamatan Radiasi",
      "Dukungan multibahasa internasional (Bahasa Indonesia & Bahasa Inggris)",
      "Formulir pesan pengadaan dan kontak interaktif dengan validasi",
      "Kanal khusus pelaporan farmakovigilans dan keamanan obat 24/7",
      "Peta lokasi kantor terintegrasi menggunakan Google Maps",
      "Tampilan responsif dioptimalkan untuk ponsel, tablet, dan desktop",
      "Optimasi mesin pencari (SEO) dengan penataan metadata yang rapi",
    ],
    techStack: ["WordPress", "PHP", "JavaScript", "HTML5 / CSS3", "Elementor", "SEO"],
    developmentProcess: [
      "Client requirements analysis and content taxonomy structuring",
      "UI/UX wireframing and responsive component styling",
      "Product category architecture and technical specification layout",
      "Form validation and inquiry routing setup",
      "Multilingual translation integration (TranslatePress)",
      "Cross-device QA testing and production deployment",
    ],
    challenges:
      "Designing an intuitive navigation structure for highly specialized medical and radioactive equipment categories while maintaining fast page load times and mobile usability.",
    challengesId:
      "Menata struktur informasi spesifikasi teknis peralatan kedokteran nuklir yang kompleks agar mudah dipahami mitra medis sembari memastikan kecepatan muat halaman dan kemudahan navigasi mobile.",
    outcome:
      "Successfully deployed multiaksesjaya.com to production, providing PT Multi Akses Jaya with a credible online catalog and reliable inbound inquiry channel.",
    outcomeId:
      "Berhasil meluncurkan multiaksesjaya.com secara publik, menjadi gerbang digital utama perusahaan dalam memperluas jangkauan katalog dan memudahkan rumah sakit di Indonesia menghubungi penyedia.",
    images: [],
    github: null,
    liveUrl: "https://multiaksesjaya.com/",
    tags: ["Corporate Web", "WordPress", "PHP", "Medical Technology", "Web Development"],
  },
  {
    slug: "sidijad",
    title: "SIDiJAD",
    category: "Information System · Web Application",
    categoryId: "Sistem Informasi · Aplikasi Web Operasional",
    role: "Web Developer",
    roleId: "Web Developer",
    year: "—",
    status: "completed",
    featured: false,
    summary:
      "A web-based information system built to organize and manage structured operational data within an institutional context.",
    summaryId:
      "Sistem informasi berbasis web yang dibangun untuk menata dan mengelola data operasional terstruktur dalam lingkungan institusi.",
    description:
      "SIDiJAD is a web-based information system designed to digitalize and organize operational records. The system provides structured data management, search capabilities, and reporting features to support administrative workflows.",
    descriptionId:
      "SIDiJAD adalah sistem informasi berbasis web yang dirancang untuk mendigitalisasi dan menata arsip operasional. Sistem ini menyediakan manajemen data terstruktur, fitur pencarian cepat, dan alat pelaporan untuk mendukung alur kerja administratif.",
    problem:
      "Manual, disconnected processes for managing operational data made it difficult to retrieve records, track changes, and produce reliable reports in a timely manner.",
    problemId:
      "Proses pencatatan manual yang tersebar mempersulit penelusuran riwayat berkas, pelacakan perubahan data, dan pembuatan laporan berkala yang akurat secara tepat waktu.",
    solution:
      "A centralized web application built with Laravel that structures data entry, enforces validation rules, and provides search and reporting tools — replacing scattered manual records with a single managed system.",
    solutionId:
      "Aplikasi web terpusat berbasis Laravel yang mengatur alur input data, menerapkan validasi otomatis, serta menyediakan fitur filter pencarian dan rekapitulasi data.",
    features: [
      "Structured data entry and management",
      "Search and filtering capabilities",
      "Administrative user management",
      "Reporting and data export",
    ],
    featuresId: [
      "Input dan manajemen data operasional terstruktur",
      "Fitur pencarian data dan filter multi-kriteria",
      "Manajemen pengguna dan hak akses administratif",
      "Pelaporan data dan ekspor rekapan informasi",
    ],
    techStack: ["Laravel", "PHP", "MySQL", "Bootstrap"],
    developmentProcess: [
      "Requirements analysis",
      "Database design",
      "Backend and frontend development",
      "Testing and refinement",
      "Deployment",
    ],
    challenges: null,
    outcome: null,
    images: [],
    github: null,
    liveUrl: null,
    tags: ["Laravel", "PHP", "MySQL", "Web App", "Information System"],
  },
  {
    slug: "sistem-faktur-penjualan",
    title: "Sistem Faktur Penjualan",
    category: "Business Tool · Sales Invoice System",
    categoryId: "Alat Bisnis · Sistem Faktur Penjualan",
    role: "Web Developer",
    roleId: "Web Developer",
    year: "—",
    status: "completed",
    featured: false,
    summary:
      "A web-based sales invoice management system that handles invoice generation, transaction tracking, and record keeping for sales operations.",
    summaryId:
      "Sistem manajemen faktur penjualan berbasis web untuk penerbitan invoice, pelacakan transaksi, dan pengarsipan data operasional penjualan.",
    description:
      "Sistem Faktur Penjualan is a purpose-built web application for managing the sales invoicing process. It provides a structured workflow for creating, tracking, and archiving sales invoices — replacing manual invoice writing with a digital system that maintains a reliable transaction history.",
    descriptionId:
      "Sistem Faktur Penjualan adalah aplikasi web yang dirancang khusus untuk mempermudah alur penerbitan dan pengarsipan faktur penjualan. Menggantikan faktur manual kertas dengan sistem digital yang mencatat riwayat transaksi secara terorganisir dan mudah dilacak.",
    problem:
      "Managing sales invoices manually is error-prone and time-consuming. Without a centralized system, tracking which invoices were issued, paid, or outstanding becomes difficult as transaction volume grows.",
    problemId:
      "Pengelolaan faktur secara manual rawan salah hitung, berisiko kehilangan salinan dokumen, dan menyulitkan pelacakan invoice yang sudah lunas maupun tertunda seiring volume penjualan meningkat.",
    solution:
      "A web-based system built with PHP and MySQL that handles the full invoice lifecycle — from creation and item entry to printing and record archiving — giving the business a clear, searchable history of all sales transactions.",
    solutionId:
      "Sistem berbasis PHP dan MySQL yang menangani siklus lengkap penagihan — dari pencatatan item barang, penetapan status bayar, cetak invoice siap pakai, hingga pengarsipan riwayat penjualan.",
    features: [
      "Invoice creation with itemized line entries",
      "Customer and product data management",
      "Invoice status tracking",
      "Printable invoice output",
      "Transaction history and search",
    ],
    featuresId: [
      "Pembuatan invoice dengan rincian item barang otomatis",
      "Manajemen data pelanggan dan produk",
      "Pelacakan status pembayaran faktur (Lunas / Tertunda)",
      "Tata letak faktur siap cetak (printable invoice)",
      "Riwayat pencarian transaksi dan arsip penjualan",
    ],
    techStack: ["PHP", "MySQL", "Bootstrap"],
    developmentProcess: [
      "Requirements analysis and workflow mapping",
      "Database design",
      "Backend development",
      "Frontend implementation and print layout",
      "Testing and deployment",
    ],
    challenges: null,
    outcome: null,
    images: [],
    github: null,
    liveUrl: null,
    tags: ["PHP", "MySQL", "Invoice", "Business Tool", "Web App"],
  },
  {
    slug: "aplikasi-gaji-karyawan",
    title: "Aplikasi Gaji Karyawan",
    category: "Desktop Application · Payroll Management System",
    categoryId: "Aplikasi Desktop · Sistem Penggajian Karyawan",
    role: "Java Developer",
    roleId: "Java Developer",
    year: "2024",
    status: "completed",
    featured: false,
    summary:
      "A desktop-based employee payroll management system built with Java Swing and MySQL to automate salary calculation, allowance deductions, and payslip record management.",
    summaryId:
      "Sistem penggajian karyawan berbasis desktop yang dibangun dengan Java Swing dan MySQL untuk mengotomasi perhitungan gaji bersih, potongan tunjangan, dan rekapitulasi slip gaji.",
    description:
      "Aplikasi Gaji Karyawan is an interactive desktop application developed to streamline employee payroll administration. Built using Java and MySQL with a Java Swing graphical user interface, the system eliminates manual salary calculation errors by automatically computing base salaries, overtime rates, allowances, and deductions while maintaining a persistent payroll history.",
    descriptionId:
      "Aplikasi Gaji Karyawan adalah perangkat lunak desktop interaktif yang dikembangkan untuk menyederhanakan administrasi penggajian perusahaan. Menggunakan Java dan MySQL dengan antarmuka Java Swing GUI, sistem ini mengeliminasi kekeliruan perhitungan manual dengan menghitung gaji pokok, uang lembur, tunjangan, dan potongan secara presisi serta menyimpan arsip riwayat penggajian.",
    problem:
      "Manual payroll calculations using spreadsheets or paper records are prone to human errors, delays in salary slip generation, and inconsistent employee attendance and deduction tracking.",
    problemId:
      "Perhitungan gaji manual dengan buku kas atau spreadsheet berisiko salah hitung, memperlambat proses pencetakan slip gaji, dan menyulitkan pelacakan potongan kehadiran maupun pinjaman karyawan.",
    solution:
      "An integrated desktop application featuring employee master data management, automated net salary calculations (base pay, allowances, overtime, and deductions), role-based user authentication, and comprehensive payslip archiving backed by a relational MySQL database.",
    solutionId:
      "Aplikasi desktop terintegrasi yang mencakup manajemen data karyawan, kalkulasi otomatis gaji bersih, sistem login dengan autentikasi aman, dan pengarsipan riwayat penggajian berbasis database relasional MySQL.",
    features: [
      "Employee master data management (CRUD operations via GUI)",
      "Automated net salary calculation with custom allowances and deductions",
      "Overtime pay and bonus computation engine",
      "Historical payslip record keeping and searchable transaction archives",
      "Role-based authentication and secure system login",
      "Interactive desktop GUI powered by Java Swing (JFrame, JTable, and custom components)",
      "Relational database storage integrated through JDBC",
    ],
    featuresId: [
      "Manajemen master data karyawan (CRUD via antarmuka GUI)",
      "Kalkulasi gaji bersih otomatis berdasarkan tunjangan, potongan, dan lembur",
      "Engine perhitungan bonus dan upah lembur",
      "Penyimpanan riwayat penggajian dan arsip slip gaji",
      "Autentikasi login pengguna dengan hak akses aman",
      "Antarmuka desktop interaktif berbasis Java Swing (JFrame, JTable, JDialog)",
      "Koneksi database relasional terintegrasi melalui JDBC",
    ],
    techStack: ["Java", "Java Swing", "MySQL", "JDBC", "NetBeans"],
    developmentProcess: [
      "System requirement analysis and payroll business logic mapping",
      "Database schema design and normalization (MySQL)",
      "Desktop GUI layout design using Java Swing components (JFrame, JTable, JDialog)",
      "Implementation of business logic for salary and deduction formulas",
      "Database connectivity and transaction handling via JDBC",
      "Manual and boundary value testing for accurate arithmetic calculations",
    ],
    challenges:
      "Ensuring accurate mathematical calculations across diverse employee salary structures and tax deductions while maintaining responsive UI thread performance in Java Swing.",
    challengesId:
      "Memastikan keakuratan perhitungan matematis di berbagai tingkatan gaji dan potongan sembari menjaga performa responsif event thread Java Swing.",
    outcome:
      "Delivered a dependable desktop payroll application that simplifies employee administration, automates complex monthly salary calculations, and maintains structured historical payslip archives.",
    outcomeId:
      "Menghadirkan aplikasi desktop yang stabil dan teruji untuk membantu bagian administrasi menghitung gaji karyawan secara otomatis, cepat, dan bebas kesalahan.",
    images: [],
    github: "https://github.com/dmstrio/Aplikasi-Gaji-Karyawan",
    liveUrl: null,
    tags: ["Java", "Java Swing", "MySQL", "Desktop App", "Payroll System"],
  },
  {
    slug: "mobileapp-workstation",
    title: "MobileApp Workstation",
    category: "Mobile Application · Academic & Productivity App",
    categoryId: "Aplikasi Mobile · Aplikasi Akademik & Produktivitas",
    role: "Mobile Developer",
    roleId: "Mobile Developer",
    year: "2024",
    status: "completed",
    featured: false,
    summary:
      "A cross-platform mobile application developed with Flutter and Dart featuring user profile management, interactive graphical statistics, and OpenStreetMap geolocation.",
    summaryId:
      "Aplikasi mobile cross-platform yang dikembangkan dengan Flutter dan Dart, dilengkapi manajemen profil pengguna, visualisasi statistik grafik interaktif, dan pemetaan OpenStreetMap.",
    description:
      "MobileApp Workstation is an interactive cross-platform mobile application developed as a major capstone project for the Mobile Programming curriculum at Universitas Pamulang. Built using Flutter and Dart, the application delivers a polished mobile experience incorporating profile photo selection from the device camera or gallery, interactive monthly visitor analytics visualized with fl_chart, real-time spatial mapping using OpenStreetMap and flutter_map, and an integrated portfolio showcasing student biodata, technical skills, and academic projects.",
    descriptionId:
      "MobileApp Workstation adalah aplikasi mobile interaktif yang dikembangkan sebagai proyek besar mata kuliah Mobile Programming di Universitas Pamulang. Dibangun menggunakan Flutter dan Dart, aplikasi ini menghadirkan pengalaman mobile modern mencakup pemilihan foto profil dari kamera atau galeri, grafik statistik analitik kunjungan menggunakan fl_chart, pemetaan lokasi presisi berbasis OpenStreetMap & flutter_map, serta showcase biodata dan portofolio proyek terintegrasi.",
    problem:
      "Students and developers often require an all-in-one mobile platform to manage personal portfolios, monitor visitor engagement metrics through visual charts, and demonstrate practical cross-platform mobile engineering skills on real Android and iOS devices.",
    problemId:
      "Mahasiswa dan talenta teknologi seringkali membutuhkan platform mobile terpadu untuk mengelola profil portofolio, memantau metrik kunjungan secara visual, serta mendemonstrasikan keahlian pengembangan aplikasi cross-platform pada perangkat nyata.",
    solution:
      "Engineered a modular, high-performance Flutter mobile application featuring reactive state management, hardware camera and gallery integration via image_picker, animated data visualizations with fl_chart, and interactive geospatial mapping powered by OpenStreetMap.",
    solutionId:
      "Merancang aplikasi mobile modular menggunakan Flutter yang menggabungkan akses kamera/galeri via image_picker, visualisasi grafik interaktif fl_chart, rendering peta OpenStreetMap, dan arsitektur UI responsif.",
    features: [
      "Dynamic profile photo picking from camera or gallery (image_picker)",
      "Interactive monthly visitor statistics visualized with line and bar charts (fl_chart)",
      "Interactive map and geolocation tracking with OpenStreetMap & flutter_map",
      "Interactive biodata and student profile overview",
      "Technical skills, organizational activities, and project showcase section",
      "Cross-platform responsive layout optimized for Android and iOS",
    ],
    featuresId: [
      "Penggantian foto profil dinamis dari kamera atau galeri ponsel (image_picker)",
      "Statistik kunjungan bulanan dengan diagram grafik interaktif (fl_chart)",
      "Pemetaan lokasi tempat tinggal presisi dengan OpenStreetMap & flutter_map",
      "Tampilan biodata mahasiswa dan ringkasan profil akademik",
      "Showcase keahlian teknis, aktivitas organisasi, dan portofolio proyek",
      "Desain antarmuka responsif yang dioptimalkan untuk Android dan iOS",
    ],
    techStack: ["Flutter", "Dart", "fl_chart", "flutter_map", "OpenStreetMap", "image_picker"],
    developmentProcess: [
      "Mobile application workflow mapping and UI wireframing",
      "Widget tree structure and reactive component implementation",
      "Camera and gallery image selection handling using image_picker",
      "Data visualization and chart animations using fl_chart",
      "Geospatial integration using flutter_map with OpenStreetMap tiles",
      "Cross-platform device testing and UI performance optimization",
    ],
    challenges:
      "Integrating interactive OpenStreetMap map tiles and device media permissions smoothly while ensuring smooth 60 FPS scrolling and rendering performance.",
    challengesId:
      "Mengintegrasikan rendering peta OpenStreetMap dan izin media kamera secara mulus lintas platform sembari mempertahankan performa animasi 60 FPS pada UI mobile.",
    outcome:
      "Successfully developed and showcased the mobile application, demonstrating robust proficiency in cross-platform mobile development, hardware API integration, and clean Flutter architecture.",
    outcomeId:
      "Berhasil menyelesaikan dan mempresentasikan aplikasi mobile dengan predikat sangat baik, menunjukkan penguasaan kuat dalam pengembangan aplikasi mobile Flutter modern.",
    images: [],
    github: "https://github.com/dmstrio/MobileApp-Workstation",
    liveUrl: null,
    tags: ["Flutter", "Dart", "Mobile App", "OpenStreetMap", "fl_chart"],
  },
  {
    slug: "bnsp-programmer-exam-training",
    title: "BNSP Programmer Exam Training",
    category: "Certification Project · Payroll & Loan Management",
    categoryId: "Proyek Sertifikasi · Manajemen Penggajian & Pinjaman",
    role: "Full-Stack Laravel Developer",
    roleId: "Full-Stack Laravel Developer",
    year: "2024",
    status: "completed",
    featured: false,
    summary:
      "A comprehensive web application developed for the BNSP programmer competency certification, implementing full-cycle employee, payroll, loan, and financial reporting workflows in Laravel.",
    summaryId:
      "Aplikasi web komprehensif yang dikembangkan untuk sertifikasi kompetensi programmer BNSP, mengimplementasikan siklus lengkap manajemen karyawan, penggajian, pinjaman, dan laporan keuangan di Laravel.",
    description:
      "BNSP Programmer Exam Training is a full-featured web-based information system developed to meet the rigorous technical and functional standards of the Indonesian National Board for Professional Certification (BNSP) for software programmers. Built with Laravel and Tailwind CSS, the application implements end-to-end CRUD operations, business logic, role-based authentication, employee loan management with installment tracking, monthly salary calculations, and automated printable payslip reports.",
    descriptionId:
      "BNSP Programmer Exam Training adalah sistem informasi web lengkap yang dikembangkan sesuai standar teknis dan fungsional Badan Nasional Sertifikasi Profesi (BNSP) untuk skema Pemrogram (Programmer). Menggunakan Laravel dan Tailwind CSS, aplikasi ini mengimplementasikan operasi CRUD penuh, logika bisnis peminjaman karyawan berangsur, kalkulasi gaji bulanan otomatis, serta otomasi laporan rekapitulasi dan cetak slip gaji.",
    problem:
      "Demonstrating compliance with national competency standards (SKKNI) for professional programmers requires an application that rigorously implements normalized relational databases, secure authentication, clean MVC separation, input validation, and business financial calculation algorithms.",
    problemId:
      "Membuktikan pemenuhan Standar Kompetensi Kerja Nasional Indonesia (SKKNI) bidang pemrograman membutuhkan aplikasi yang menerapkan skema database ternormalisasi, autentikasi aman, arsitektur MVC yang bersih, validasi input yang ketat, dan algoritma perhitungan bisnis yang akurat.",
    solution:
      "Developed an end-to-end web system using Laravel and Tailwind CSS covering master employee data, organizational position management, loan tracking, automated salary computation, and printable financial reports (slip gaji & cetak rekap).",
    solutionId:
      "Membangun sistem web terintegrasi berbasis Laravel dan Tailwind CSS yang mencakup master data karyawan dan jabatan, pelacakan pinjaman dan cicilan, kalkulasi gaji otomatis, serta pencetakan slip gaji dan rekapitulasi laporan.",
    features: [
      "Master data management for Positions (Jabatan) and Employees (Karyawan)",
      "Automated salary calculation engine factoring in base pay, allowances, and loan deductions",
      "Employee loan management (Pinjaman) with installment tracking",
      "Printable salary slip generation (Slip Gaji) for individual employees",
      "Comprehensive payroll recap reporting (Cetak Rekap Laporan Gaji)",
      "Secure user authentication and route protection with Laravel middleware",
      "Responsive modern dashboard UI built with Tailwind CSS and Blade templating",
    ],
    featuresId: [
      "Manajemen data master Jabatan dan Karyawan (CRUD lengkap dengan validasi)",
      "Kalkulasi gaji otomatis memperhitungkan gaji pokok, tunjangan, dan potongan pinjaman",
      "Manajemen pinjaman karyawan (Pinjaman) dengan pencatatan angsuran cicilan",
      "Penerbitan slip gaji siap cetak (Slip Gaji) per karyawan",
      "Laporan rekapitulasi penggajian periodik (Cetak Rekap Laporan Gaji)",
      "Sistem autentikasi aman dan proteksi rute berbasis middleware Laravel",
      "Dashboard modern responsif menggunakan Tailwind CSS dan Blade templating",
    ],
    techStack: ["Laravel", "PHP", "Tailwind CSS", "MySQL", "Vite", "Blade", "Git"],
    developmentProcess: [
      "SKKNI competency requirement analysis and data flow mapping",
      "Database schema normalization and relational migration design",
      "Backend MVC architecture and resource controllers development",
      "Business logic implementation for payroll, loan deductions, and reporting",
      "Responsive UI implementation using Tailwind CSS and Blade components",
      "Validation testing, printable report formatting, and deployment",
    ],
    challenges:
      "Ensuring accurate mathematical reconciliation between active employee loans, monthly installment deductions, and net salary calculations across complex employee structures.",
    challengesId:
      "Memastikan sinkronisasi perhitungan matematis antara sisa saldo pinjaman karyawan, potongan cicilan bulanan, dan kalkulasi gaji bersih tetap akurat.",
    outcome:
      "Successfully fulfilled all national certification benchmarks with clean code architecture, robust database relationships, and reliable operational workflows.",
    outcomeId:
      "Berhasil memenuhi seluruh unit kompetensi sertifikasi nasional BNSP dengan kode yang terstruktur rapi, relasi database yang kokoh, dan alur kerja operasional yang handal.",
    images: [],
    github: "https://github.com/dmstrio/BNSP-Programmer-Exam-Training",
    liveUrl: null,
    tags: ["Laravel", "PHP", "Tailwind CSS", "BNSP Certification", "MySQL"],
  },
];

export const projects: Project[] = rawProjects;

export const getAllProjects = (lang: "en" | "id" = "en"): Project[] => {
  if (lang === "id") {
    return rawProjects.map((p) => ({
      ...p,
      category: p.categoryId || p.category,
      role: p.roleId || p.role,
      summary: p.summaryId || p.summary,
      description: p.descriptionId || p.description,
      problem: p.problemId || p.problem,
      solution: p.solutionId || p.solution,
      features: p.featuresId || p.features,
      challenges: p.challengesId ?? p.challenges,
      outcome: p.outcomeId ?? p.outcome,
    }));
  }
  return rawProjects;
};

export const getFeaturedProjects = (lang: "en" | "id" = "en") =>
  getAllProjects(lang).filter((p) => p.featured);

export const getProjectBySlug = (slug: string, lang: "en" | "id" = "en") =>
  getAllProjects(lang).find((p) => p.slug === slug) ?? null;
