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
    "Software Developer | ML Integration | VLSI Enthusiast",
  tagline: "Building Digital Experiences with Code & Intelligence.",
  heroCountLabel: "( Software · ML · VLSI · 2025–2029 )",
  heroDescription:
    "An Electrical Engineering student passionate about hardware systems, building modern software applications, and exploring the intersection of intelligent computing and technology.",
  portraitSrc: "/images/ansh-profile.jpg",
  portraitPlaceholderHint: "/images/ansh-profile.jpg",
  portraitIsPlaceholder: false,
  portraitAlt: "Portrait of Ansh Shrivastav",
  portraitObjectPosition: "42% 33%",
  primaryCta: { label: "Explore My Work", href: "#projects" },
  secondaryCta: { label: "Let's Connect", href: "#contact" },
  aboutParagraphs: [
    "I'm an Electrical Engineering student at JEC Jabalpur with a strong interest in hardware engineering, VLSI, and digital system design.",
    "Alongside my core engineering interests, I actively develop software applications, work with modern web technologies, and explore Machine Learning integration to build practical, intelligent solutions.",
    "My experience spans web development, software engineering projects, and RTL design using Verilog HDL through my ongoing NIELIT internship.",
    "I enjoy working across the software and hardware domains, understanding how both layers come together to shape modern technology.",
  ],
  aboutFacts: [
    {
      key: "focus",
      label: "Software & Web",
      value: "Modern Web Applications & Full-Stack Systems",
    },
    {
      key: "ai",
      label: "ML Integration",
      value: "Machine Learning & AI APIs",
    },
    {
      key: "background",
      label: "Hardware & VLSI",
      value: "Digital Systems & RTL Design (Verilog HDL)",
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
