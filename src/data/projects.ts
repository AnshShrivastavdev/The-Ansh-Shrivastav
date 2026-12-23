import type {
  HelixSlideItem,
  PortfolioProject,
  ProjectCategoryTag,
} from "@/types"

export const PROJECT_FILTER_OPTIONS: ReadonlyArray<"All" | ProjectCategoryTag> = [
  "All",
  "Full-Stack",
  "AI / ML",
  "Hardware",
]

export const FEATURED_PROJECTS: PortfolioProject[] = [
  {
    id: "civic-saathi",
    index: "01",
    title: "CivicSaathi",
    categoryLabel: "Full-Stack Development | AI Integration",
    filterTags: ["Full-Stack", "AI / ML"],
    statusBadge: "Live Demo",
    shortDescription:
      "A civic issue reporting platform that helps citizens report problems related to water supply, electricity, roads, garbage, and public safety.",
    highlights: [
      "Team Leader at CodeKumbh 2.0.",
      "Developed using Flask and Python.",
      "Integrated Gemini API for report categorisation and fake-report verification.",
      "Used Airtable for data management.",
      "Worked on frontend and backend integration.",
    ],
    technologies: [
      "Python",
      "Flask",
      "Gemini API",
      "Airtable",
      "REST APIs",
      "HTML",
      "CSS",
      "JavaScript",
    ],
    imageSrc: "/projects/civic-saathi.jpg",
    gallery: [
      {
        src: "/projects/civic-saathi.jpg",
        alt: "CivicSaathi landing page with Recent Complaints live feed",
        caption:
          "CivicSaathi landing page introducing the civic reporting workflow alongside a live Recent Complaints feed.",
      },
      {
        src: "/projects/civic-saathi-report.jpg",
        alt: "CivicSaathi Report a Civic Issue submission form",
        caption:
          "Issue reporting interface supporting photo uploads, category selection, location input, and automated department routing.",
      },
    ],
    placeholderPathHint: "/projects/civic-saathi.webp",
    isPlaceholder: false,
    liveUrl: "https://civic-saathi23.vercel.app",
    githubUrl: "https://github.com/AnshShrivastavdev/Civic-saathi",
  },
  {
    id: "trinetra",
    index: "02",
    title: "Trinetra",
    categoryLabel: "Full-Stack Development | Safety & Crime Reporting",
    filterTags: ["Full-Stack"],
    shortDescription:
      "A safety and crime reporting platform featuring role-based portal access, OTP authentication, GPS-tagged evidence uploads, and cryptographic incident sealing.",
    highlights: [
      "React frontend with Python backend and REST API integration.",
      "MongoDB Atlas database with Docker and environment-based configuration.",
      "Citizen, Authority, and Admin access portal with Google sign-in and Mobile / Email OTP (Firebase authentication).",
      "Incident logging workflow supporting GPS coordinates, file/live camera evidence, auto SHA-256 fingerprinting, and anonymous whistleblower mode.",
    ],
    technologies: [
      "React",
      "Python",
      "MongoDB Atlas",
      "Firebase",
      "Docker",
      "REST APIs",
    ],
    imageSrc: "/projects/trinetra.jpg",
    gallery: [
      {
        src: "/projects/trinetra.jpg",
        alt: "Trinetra crime reporting landing portal",
        caption: "Trinetra landing portal — Report, Response, Protect.",
      },
      {
        src: "/projects/trinetra-auth.jpg",
        alt: "Trinetra Citizen Security Hub authentication modal",
        caption:
          "Role-based Citizen Security Hub supporting Citizen, Authority, and Admin login via Google or Mobile/Email OTP.",
      },
      {
        src: "/projects/trinetra-report.png",
        alt: "Trinetra incident logging modal with cryptographic seal",
        caption:
          "Incident reporting modal with GPS coordinates, live camera/media evidence, SHA-256 fingerprinting, and anonymous whistleblower options.",
      },
    ],
    placeholderPathHint: "/projects/trinetra.jpg",
    isPlaceholder: false,
    githubUrl: "https://github.com/AnshShrivastavdev/Trinetra",
  },
  {
    id: "neuralkinetics",
    index: "03",
    title: "NeuralKinetics",
    categoryLabel: "Full-Stack Development | Computer Vision | 3D",
    filterTags: ["Full-Stack", "AI / ML"],
    statusBadge: "In Development",
    shortDescription:
      "A gesture-controlled 3D modeling application that lets users create and manipulate 3D objects using hand gestures, built with a decoupled frontend and Python vision backend.",
    highlights: [
      "Designed with a decoupled frontend and backend architecture to bridge 2D computer vision with a responsive 3D spatial environment.",
      "Built lightweight, responsive web UI using React and Vite.",
      "Implemented real-time hand detection and landmark tracking with OpenCV and MediaPipe.",
      "Used NumPy vector math and quaternion-based rotations for smooth spatial transformations without Gimbal lock.",
      "Integrated Open3D for geometry processing, mesh generation, and 3D rendering from tracked spatial coordinates.",
      "Python backend handles gesture recognition, state management, and vision-to-frontend communication.",
    ],
    technologies: [
      "React",
      "Vite",
      "Python",
      "OpenCV",
      "MediaPipe",
      "NumPy",
      "Open3D",
    ],
    imageSrc: "/projects/neuralkinetics.jpg",
    placeholderPathHint: "/projects/neuralkinetics.jpg",
    isPlaceholder: false,
    githubUrl: "https://github.com/AnshShrivastavdev/Neuralkinetics",
    note: "Currently running in a local development environment; actively working on deploying the compute-intensive OpenCV backend with low-latency communication to the web frontend.",
  },
  {
    id: "smart-coal-mine",
    index: "04",
    title: "Smart Coal Mine Subsidence Monitoring",
    categoryLabel: "AI/ML | IoT | Engineering Technology",
    filterTags: ["AI / ML", "Hardware"],
    statusBadge: "Concept / Prototype",
    shortDescription:
      "An AI-enabled underground coal mine monitoring and early-warning concept developed for the Smart India Hackathon internal selection process.",
    highlights: [
      "Worked on machine learning and software integration.",
      "Explored sensor-based monitoring of tilt, vibration, displacement, and cracks.",
      "Considered LoRa/Zigbee-based communication.",
      "Explored Python-based monitoring and alert systems.",
    ],
    technologies: [
      "Python",
      "Machine Learning",
      "IoT",
      "Sensors",
      "LoRa/Zigbee",
      "Web Technologies",
    ],
    imageSrc: "/projects/smart-coal-mine.jpg",
    gallery: [
      {
        src: "/projects/smart-coal-mine.jpg",
        alt: "Smart coal mine subsidence monitoring hardware prototype rig",
        caption:
          "Hardware prototype rig with microcontroller sensor nodes and antennas mounted in a soil test bed.",
      },
      {
        src: "/projects/smart-coal-mine-dashboard.png",
        alt: "Smart coal mine subsidence monitoring telemetry dashboard",
        caption:
          "Telemetry dashboard UI showing VL53L4CD displacement, MPU6050 tilt, seismic vibration, LoRa SX1278 RF link, and 6-hour forecast trajectory.",
      },
    ],
    placeholderPathHint: "/projects/smart-coal-mine.webp",
    isPlaceholder: false,
    note: "Concept/prototype created for Smart India Hackathon internal selection — not a deployed industrial system.",
  },
  {
    id: "deepfake-detection",
    index: "05",
    title: "TrueLens.AI — Deepfake Detection",
    categoryLabel: "AI/ML | Software Development",
    filterTags: ["AI / ML", "Full-Stack"],
    statusBadge: "Details Pending",
    shortDescription:
      "An AI/ML project exploring the detection of manipulated and synthetic media through a web interface and detection dashboard.",
    highlights: [
      "Focused on identifying manipulated and synthetic media.",
      "Includes landing interface and detection activity dashboard views.",
      "Implementation details remain editable until further information is added.",
    ],
    technologies: ["Python", "AI / ML", "Software Development"],
    imageSrc: "/projects/deepfake-detection.jpg",
    gallery: [
      {
        src: "/projects/deepfake-detection.jpg",
        alt: "TrueLens.AI Deepfake Detection landing interface",
        caption:
          "TrueLens.AI landing interface highlighting the media scanning workflow.",
      },
      {
        src: "/projects/deepfake-detection-dashboard.jpg",
        alt: "TrueLens.AI Real-Time Detection Engine dashboard",
        caption:
          "Detection dashboard UI showing activity chart, confidence distribution, and recent detections.",
      },
    ],
    placeholderPathHint: "/projects/deepfake-detection.jpg",
    isPlaceholder: false,
    note: "Implementation details and architecture notes will be added here once finalised.",
  },
  {
    id: "electronics-projects",
    index: "06",
    title: "Electronics & Arduino Experiments",
    categoryLabel: "Hardware | Electronics",
    filterTags: ["Hardware"],
    secondary: true,
    shortDescription:
      "A collection of 10+ Arduino/Tinkercad experiments and hardware prototypes, including an ESP32-based glove air mouse.",
    highlights: [
      "10+ Arduino/Tinkercad experiments.",
      "ESP32-based glove air mouse prototype.",
      "Hands-on exploration of sensors, microcontrollers, and hardware–software integration.",
    ],
    technologies: ["Arduino", "ESP32", "Tinkercad", "Sensors", "C / C++"],
    imageSrc: "/projects/electronics-projects.svg",
    placeholderPathHint: "/projects/electronics-projects.webp",
    isPlaceholder: true,
  },
]

/**
 * 12 cards ride the 3D helix ribbon:
 * - First 6 mirror the Featured Projects (and fill the closing 3×2 grid).
 * - Remaining 6 highlight core strengths, current NIELIT internship, and engineering background.
 */
export const HELIX_RIBBON_ITEMS: HelixSlideItem[] = [
  ...FEATURED_PROJECTS.map((project) => ({
    src: project.imageSrc,
    title: project.title,
    projectId: project.id,
  })),
  { src: "/projects/fullstack-web.svg", title: "Full-Stack Web Dev" },
  { src: "/projects/rest-apis-cloud.svg", title: "REST APIs & Databases" },
  { src: "/projects/ai-ml-integration.svg", title: "AI / ML Integration" },
  { src: "/projects/nielit-rtl-design.svg", title: "NIELIT RTL Design" },
  { src: "/projects/vlsi-semiconductors.svg", title: "VLSI & Semiconductors" },
  { src: "/projects/ieee-jlug.svg", title: "IEEE JEC & JLUG" },
]
