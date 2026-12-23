import type { AboutFact } from "@/types"

export const SITE_PROFILE = {
  name: "Ansh Shrivastav",
  greeting: "HELLO, I'M",
  displayName: "ANSH SHRIVASTAV",
  location: "Madhya Pradesh, India",
  college: "Jabalpur Engineering College (JEC), Jabalpur",
  degree: "B.Tech in Electrical Engineering",
  duration: "2025–2029",
  currentYear: "Second Year",
  professionalHeadline:
    "Web Developer | AI/ML Integration | VLSI & Semiconductor Electronics",
  tagline: "Building Digital Experiences with Code & Intelligence.",
  heroCountLabel: "( Web Dev · AI/ML · 2025–2029 )",
  heroDescription:
    "Web Developer focused on modern web applications, full-stack development, and AI/ML integration, with an additional background in VLSI and semiconductor electronics.",
  portraitSrc: "/images/ansh-profile.jpg",
  portraitPlaceholderHint: "/images/ansh-profile.jpg",
  portraitIsPlaceholder: false,
  portraitAlt: "Portrait of Ansh Shrivastav",
  portraitObjectPosition: "42% 33%",
  primaryCta: { label: "Explore My Work", href: "#projects" },
  secondaryCta: { label: "Let's Connect", href: "#contact" },
  aboutParagraphs: [
    "I am an Electrical Engineering undergraduate at Jabalpur Engineering College with a strong interest in web development, full-stack applications, and AI/ML integration.",
    "I work with modern frontend and backend technologies, databases, REST APIs, and cloud-based services to develop functional and user-focused digital solutions.",
    "My experience includes developing web applications, integrating AI APIs, working with databases, and collaborating on technology-driven projects.",
    "Alongside software development, my engineering background allows me to explore VLSI, semiconductor electronics, IoT, and hardware–software integration.",
    "I believe in continuous learning, practical implementation, and building technology that solves meaningful problems.",
  ],
  aboutFacts: [
    {
      key: "focus",
      label: "Primary Focus",
      value: "Web Development & Full-Stack Applications",
    },
    {
      key: "ai",
      label: "Complementary",
      value: "AI/ML & API Integration",
    },
    {
      key: "background",
      label: "Engineering Background",
      value: "VLSI, Semiconductors & RTL Design",
    },
    {
      key: "education",
      label: "Education",
      value: "JEC Jabalpur · B.Tech EE (2025–2029)",
    },
  ] satisfies AboutFact[],
} as const

export const CONTACT_INFO = {
  name: "Ansh Shrivastav",
  heading: "Let's Build Something Together.",
  description:
    "Have an interesting idea, project, or collaboration in mind? Feel free to connect.",
  email: "anshshrivastav9480@gmail.com",
  linkedinUrl: "https://www.linkedin.com/in/ansh-shrivastav-418060378/",
  linkedinLabel: "linkedin.com/in/ansh-shrivastav-418060378",
  githubUrl: "https://github.com/AnshShrivastavdev",
  githubHandle: "github.com/AnshShrivastavdev",
  instagramUrl:
    "https://www.instagram.com/ansh.shrivastav.07?cnvx=MTVjYzY1Z2RhaHpybA==",
  instagramHandle: "@ansh.shrivastav.07",
  /** Optional form backend endpoint (e.g. Formspree / Web3Forms). When empty, form opens a mailto draft. */
  formEndpoint: "",
} as const
