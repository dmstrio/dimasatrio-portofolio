export const siteConfig = {
  name: "Dimas Satrio Nugroho",
  title: "Dimas Satrio Nugroho — Web Developer",
  description:
    "Portfolio of Dimas Satrio Nugroho — Web Developer building practical web solutions for real-world business and operational problems.",
  url: "https://dimassatrio.dev", // TODO: Update with actual domain
  ogImage: "/og-image.png", // TODO: Generate and place OG image
  email: "dimasais240@gmail.com",
  phone: null,
  location: "Tangerang Selatan · Indonesia",

  socials: {
    github: "https://github.com/dmstrio",
    linkedin: "https://www.linkedin.com/in/dimas-satrio-nugroho",
    email: "mailto:dimasais240@gmail.com",
  },

  resume: {
    path: "/resume.pdf", // Place resume PDF at public/resume.pdf
  },

  // Navigation links
  nav: [
    { label: "About", href: "#about" },
    { label: "Experience", href: "#experience" },
    { label: "Projects", href: "#projects" },
    { label: "Contact", href: "#contact" },
  ],
};

export type SiteConfig = typeof siteConfig;
