/**
 * Edit this file to update your academic homepage content.
 * All sections are driven from this single configuration object.
 */
const SITE_DATA = {
  profile: {
    name: "Zhe Zhou",
    role: "CS Undergraduate",
    affiliation: "University of Washington",
    location: "Seattle, WA",
    avatar: "https://avatars.githubusercontent.com/u/181807994?v=4",
    lastUpdated: "July 2026",
  },

  about: [
    "I am an undergraduate student in Computer Science at the University of Washington, interested in efficient machine learning systems and large language model infrastructure.",
    "My work focuses on building fast, accessible tools for training and inference — bridging systems programming with modern deep learning.",
  ],

  researchInterests: [
    "Machine Learning Systems",
    "LLM Inference & Training",
    "High-Performance Computing",
    "Systems for AI",
  ],

  publications: [
    {
      title: "Your Paper Title Here",
      authors: "Z. Zhou, Co-Author Name, Advisor Name",
      venue: "Conference / Journal Name",
      year: "2026",
      links: [
        { label: "Paper", url: "#" },
        { label: "Code", url: "#" },
      ],
      note: "Replace with your actual publications.",
    },
  ],

  projects: [
    {
      title: "llama.cpp",
      description: "Contributions to LLM inference in C/C++ — optimized kernels and runtime improvements.",
      links: [
        { label: "GitHub", url: "https://github.com/zhezhou1106/llama.cpp" },
      ],
    },
    {
      title: "llm.c",
      description: "Exploring LLM training in simple, raw C/CUDA for educational and research purposes.",
      links: [
        { label: "GitHub", url: "https://github.com/zhezhou1106/llm.c" },
      ],
    },
  ],

  education: [
    {
      degree: "B.S. in Computer Science",
      institution: "University of Washington",
      period: "Expected 2027",
      details: "Paul G. Allen School of Computer Science & Engineering",
    },
  ],

  contact: [
    { label: "Email", url: "mailto:your.email@uw.edu", icon: "mail" },
    { label: "GitHub", url: "https://github.com/zhezhou1106", icon: "github" },
    { label: "Scholar", url: "#", icon: "scholar" },
  ],

  nav: [
    { id: "about", label: "About" },
    { id: "research", label: "Research" },
    { id: "publications", label: "Publications" },
    { id: "projects", label: "Projects" },
    { id: "education", label: "Education" },
  ],
};
