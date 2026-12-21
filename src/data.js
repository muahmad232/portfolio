// ============================================
// AHMAD — Portfolio Data
// Muhammad Ahmad — ML Engineer & Full-Stack Dev
// ============================================

import cleanItImg from './assets/clean-it.webp';
import omniusAwakenedImg from './assets/omnius-awakened.webp';
import darkTowerImg from './assets/dark_tower.webp';
import footballAiImg from './assets/football_ai.webp';
import cyberLibImg from './assets/cyber_lib.webp';
import nustPolicyBotImg from './assets/NUST-policy-bot.webp';
import anomalyDetectionImg from './assets/anomaly-detection.webp';
import colorBlindImg from './assets/colorblind.webp';
import memeTentImg from './assets/memetent.webp';
import portfolioImg from './assets/portfolio.webp';
import paperAgentImg from './assets/paper_agent.webp';

export const personalInfo = {
  name: "Muhammad Ahmad",
  title: "ML Engineer & Full-Stack Developer",
  tagline: "Building intelligent systems at the intersection of AI and the web.",
  location: "Islamabad, Pakistan",
  email: "ahmadnaul.495@gmail.com",
  university: "National University of Sciences and Technology (NUST)",
  degree: "Bachelor of Computer Science",
  gradYear: "2027",
  linkedin: "https://www.linkedin.com/in/muhammad-ahmad-517324372/",
  github: "https://github.com/muahmad232",
  cvPath: "/assets/Muhammad_Ahmad_CV.pdf",
  bio: `I'm a CS student at NUST, Pakistan, passionate about building end-to-end solutions — from training machine learning models to deploying full-stack web apps. I bridge the gap between intelligent systems and scalable interfaces, with a deep focus on AI/ML and the MERN stack.`,
  bioExtra: `Currently exploring AI agents, EEG-based neural decoding, and LLM-powered applications. I believe the best software is invisible — it just works, intelligently.`,
};

// Decorative network outputs: edit this pool to change the floating labels.
export const networkOutputs = [
  'Synthesis', 'Resilience', 'Inquiry', 'Systems Thinking', 'Autonomy',
  'Architecture', 'First Principles', 'Mythos', 'Obsession', 'Adaptability',
];

export const featuredProjects = [
  {
    id: "omnius-awakened",
    title: "Omnius Awakened — Dune AI Agent",
    slug: "omnius-awakened",
    description:
      "Built a context-aware real-time voice assistant (Omnius) to enable immersive, lore-accurate audio conversations for users exploring the Dune universe.",
    stack: ["Python", "FastAPI", "Supabase", "LiveKit", "Groq LLM", "React", "Vercel"],
    category: "AI / Voice Assistant",
    type: "AI/ML",
    live: "https://omnius-awakened.vercel.app",
    repo: "https://github.com/muahmad232/dune-bot",
    image: omniusAwakenedImg,
    accentColor: "#d97706",
    year: "Aug 2026",
    highlights: [
      "LiveKit WebRTC & Groq STT/TTS",
      "Supabase & Hugging Face RAG pipeline",
      "Persona-driven system prompts",
      "Real-time voice interactions",
    ],
  },
  {
    id: "cyberlib",
    title: "CyberLib",
    slug: "cyberlib",
    description:
      "Built a MERN book platform with JWT auth, live Google Books/Open Library aggregation, and a query-driven chatbot that generates real-time reading recommendations.",
    stack: ["React", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
    category: "Full-Stack / MERN",
    type: "Full-Stack",
    live: "https://cyber-lib.vercel.app",
    repo: "https://github.com/muhammad-ahmad/cyberlib",
    image: cyberLibImg,
    accentColor: "#9D00FF",
    year: "Apr 2025",
    highlights: [
      "MERN full-stack architecture",
      "Google Books + Open Library APIs",
      "MongoDB authentication system",
    ],
  },
  {
    id: "paper-agent",
    title: "Research Paper AI Agent",
    slug: "paper-agent",
    description:
      "Built an autonomous AI agent that discovers, screens, and recommends research papers tailored to your profile using a 4-signal scoring system (semantic embeddings, LLM judgment, keywords, recency) and runs daily via GitHub Actions.",
    stack: ["FastAPI", "LangChain", "Groq LLM", "React", "Supabase", "pgvector", "GitHub Actions"],
    category: "AI Agent / Full-Stack",
    type: "AI/ML",
    live: "https://paper-agent-one.vercel.app/",
    repo: "https://github.com/muahmad232/Research-Paper-AI.git",
    image: paperAgentImg,
    accentColor: "#10B981",
    year: "June 2026",
    highlights: [
      "Autonomous multi-source paper fetching (arXiv + OpenAlex)",
      "4-signal relevance scoring with LLM deep analysis",
      "Research gap detection & human escalation queue",
      "Daily AI-written digest + GitHub Actions scheduler",
    ],
  },
];

export const allProjects = [
  ...featuredProjects,
  {
    id: "clean-it",
    title: "Clean-It — Data Quality & Autonomous Preparation Engine",
    slug: "clean-it",
    description:
      "Built an autonomous tabular data quality and preparation platform combining streaming Polars execution with Groq LLM reasoning in a self-healing remediation loop with AST code sandboxing and reversible Parquet version lineage.",
    stack: ["FastAPI", "Polars", "Groq LLM", "React", "Supabase", "Scikit-Learn", "Vercel"],
    category: "AI Agent / Data Quality",
    type: "AI/ML",
    live: "https://clean-it-all.vercel.app",
    repo: "https://github.com/muahmad232/clean-it",
    image: cleanItImg,
    accentColor: "#06b6d4",
    year: "Oct 2026",
    highlights: [
      "Groq LLM agentic self-healing loop with auto-rollback",
      "Vectorized Polars lazy streaming & 13 issue detectors",
      "AST-sandboxed dynamic Python transformations",
      "80/20 holdout ML benchmark with zero target leakage",
    ],
  },
  {
    id: "kaguide",
    title: "KaGuide — Dark Tower Chatbot",
    slug: "kaguide",
    description:
      "Built a production RAG chatbot with FAISS retrieval and Groq Llama 3.1 generation to deliver real-time, lore-accurate Dark Tower answers with spoiler-aware response filtering.",
    stack: ["Python", "FastAPI", "FAISS", "Groq LLM", "React", "Hugging Face", "Vercel"],
    category: "AI / RAG",
    type: "AI/ML",
    live: "https://ka-guide.vercel.app",
    repo: "https://github.com/muhammad-ahmad/kaguide",
    image: darkTowerImg,
    accentColor: "#de6e18",
    year: "Jan 2026",
    highlights: [
      "FAISS vector similarity search",
      "Llama 3.1 via Groq API (low-latency)",
      "Spoiler-protection logic",
      "Sentence Transformers embeddings",
    ],
  },
  {
    id: "football-ai",
    title: "Football AI Predictor",
    slug: "football-ai",
    description:
      "Developed an end-to-end football forecasting app with Pandas + Scikit-Learn models served through a Node API to a React UI for real-time player trajectory insights.",
    stack: ["Python", "Pandas", "Scikit-Learn", "React", "Node.js"],
    category: "ML + Full-Stack",
    type: "AI/ML",
    live: "https://football-player-creator.vercel.app",
    repo: "https://github.com/muhammad-ahmad/football-ai",
    image: footballAiImg,
    accentColor: "#47b8ff",
    year: "Dec 2025",
    highlights: [
      "EA Sports FC 25 dataset analysis",
      "Gradient boosting models",
      "Career pathway forecasting",
      "MERN-stack integration",
    ],
  },
  {
    id: "nust-policy-finder",
    title: "NUST Policy Finder",
    slug: "nust-policy-finder",
    description:
      "Built a real-time policy assistant for NUST students that retrieves relevant handbook clauses across TF-IDF, MinHash, LSH, and SimHash pipelines, then returns grounded Groq-powered answers with source-backed context.",
    stack: ["React", "TypeScript", "Groq API", "TF-IDF", "MinHash + LSH", "SimHash", "Tailwind CSS"],
    category: "AI / IR",
    type: "AI/ML",
    live: "https://nust-policy-finder.vercel.app/",
    repo: "https://github.com/Aqib87Ramzan/nust-policy-finder.git",
    image: nustPolicyBotImg,
    accentColor: "#78a312",
    year: "2026",
    highlights: [
      "Multi-algorithm retrieval switcher",
      "Real-time latency and candidate metrics",
      "Grounded, no-hallucination answer flow",
      "Compare-all methods benchmark mode",
    ],
  },
  {
    id: "anomaly-detection-model",
    title: "Intelligent Dual-Stream Anomaly Detection",
    slug: "anomaly-detection-model",
    description:
      "Engineered a real-time surveillance pipeline that combines YOLOv8 + BoT-SORT spatial detection with ResNet50-LSTM temporal modeling to flag restricted-zone intrusions and classify human behavior with high operational reliability.",
    stack: ["Python", "PyTorch", "YOLOv8", "ResNet50", "LSTM", "BoT-SORT", "Google Colab"],
    category: "AI / Vision",
    type: "AI/ML",
    repo: "https://github.com/muahmad232/Anomaly-Detection-Model.git",
    image: anomalyDetectionImg,
    accentColor: "#ff8c42",
    year: "2025",
    highlights: [
      "Dual-stream spatial + temporal anomaly logic",
      "25-35 FPS inference on Colab T4",
      "Dynamic pseudo-labeling via temporal variance",
      "Robust tracking through short occlusions",
    ],
  },
  {
    id: "color-accessibility",
    title: "Color & Cognitive Accessibility",
    slug: "color-accessibility",
    description:
      "Engineered a browser extension that applies low-latency DOM and palette transformations in real time to support color-blind and cognitive accessibility needs.",
    stack: ["JavaScript", "HTML", "CSS"],
    category: "Web Extension",
    type: "Full-Stack",
    repo: "https://github.com/muahmad232/color-and-cognitive-accessibility",
    image: colorBlindImg,
    accentColor: "#22c55e",
    year: "2024",
    highlights: ["Accessibility adaptation", "Diverse visual support", "Cognitive modifications"],
  },
  {
    id: "memetent",
    title: "MemeTent",
    slug: "memetent",
    description:
      "Built two arcade games in Java Swing, Brick Breaker and a Dino Runner, with keyboard controls, collision detection, scoring and restart, plus meme GIFs and sound effects that play during gameplay.",
    stack: ["Java", "Swing", "OOP"],
    category: "Game Development",
    type: "Other",
    repo: "https://github.com/muahmad232/MemeTent",
    image: memeTentImg,
    accentColor: "#f59e0b",
    year: "2024",
    highlights: ["Brick Breaker", "Dino Runner", "Meme GIF and sound reactions"],
  },
  {
    id: "portfolio",
    title: "Personal Portfolio",
    slug: "portfolio",
    description:
      "Developed a responsive React portfolio using component-driven architecture, optimized asset delivery, and smooth interactive UI behavior for real-time content exploration.",
    stack: ["React", "JavaScript", "CSS"],
    category: "Web Frontend",
    type: "Full-Stack",
    live: "https://muhammad-ahmad-naul.vercel.app/",
    repo: "https://github.com/muahmad232/portfolio",
    image: portfolioImg,
    accentColor: "#3b82f6",
    year: "2026",
    highlights: ["React SPA", "Custom styling & animations", "Fully responsive design"],
  },
  {
    id: "trapped",
    title: "Trapped Maze Game",
    slug: "trapped",
    description:
      "Built a 2D maze game in C++ with SFML, featuring procedurally generated mazes, three difficulty levels, simultaneous two-player mode, breadth-first search hints, and score saving to CSV.",
    stack: ["C++", "SFML"],
    category: "Game Development",
    type: "Other",
    repo: "https://github.com/muahmad232/Trapped",
    accentColor: "#a855f7",
    year: "2023",
    highlights: ["Procedural maze generation", "BFS hint system", "Two-player mode"],
  },
];

export const skills = {
  ai_ml: [
    { name: "Python" },
    { name: "TensorFlow" },
    { name: "Scikit-Learn" },
    { name: "Pandas / NumPy" },
    { name: "FAISS / RAG" },
    { name: "Hugging Face" },
    { name: "LLM Integration" },
    { name: "EEG / Signal Processing" },
  ],
  fullstack: [
    { name: "React" },
    { name: "Node.js" },
    { name: "Express.js" },
    { name: "MongoDB" },
    { name: "REST APIs" },
    { name: "JavaScript" },
    { name: "HTML / CSS" },
    { name: "Tailwind CSS" },
  ],
  other: [
    { name: "C / C++" },
    { name: "MySQL / PostgreSQL" },
    { name: "Git" },
    { name: "FastAPI" },
  ],
};

// Each workflow stage points to existing work, not a proficiency score.
export const engineeringStages = [
  { id: 'data', label: 'Data', verb: 'Find the signal', description: 'Prepare reliable inputs with retrieval, preprocessing, and data-quality pipelines.', tools: ['Polars', 'Pandas', 'FAISS'], projectId: 'clean-it' },
  { id: 'model', label: 'Model', verb: 'Build intelligence', description: 'Combine trained models and contextual retrieval to turn information into useful predictions and responses.', tools: ['PyTorch', 'Scikit-Learn', 'Groq'], projectId: 'anomaly-detection-model' },
  { id: 'api', label: 'API', verb: 'Connect the system', description: 'Bring intelligent workflows into applications through APIs and real-time services.', tools: ['FastAPI', 'LiveKit', 'Supabase'], projectId: 'omnius-awakened' },
  { id: 'interface', label: 'Interface', verb: 'Make it usable', description: 'Build responsive interfaces that help people explore, interact, and get something done.', tools: ['React', 'Node.js', 'Tailwind CSS'], projectId: 'cyberlib' },
];

export const capabilityGroups = [
  { id: 'ai_ml', title: 'Intelligent systems', description: 'Retrieval, learning, and real-time inference.', projectIds: ['paper-agent', 'anomaly-detection-model'] },
  { id: 'fullstack', title: 'Web applications', description: 'From database to a considered interface.', projectIds: ['cyberlib', 'football-ai'] },
  { id: 'other', title: 'Systems & tooling', description: 'The foundations that connect it all.', projectIds: ['clean-it', 'trapped'] },
];

export const certifications = [
  {
    name: "Machine Learning Specialization",
    url: "https://coursera.org/share/7e386fcd537bd2dd9ee11dbf809b32b3",
    org: "DeepLearning.AI (Coursera)",
    courses: [
      "Supervised Machine Learning: Regression and Classification",
      "Advanced Learning Algorithms",
      "Unsupervised Learning, Recommenders, Reinforcement Learning",
    ],
  },
  {
    name: "Deep Learning Specialization",
    url: "https://www.credly.com/badges/a2a6942d-4695-444f-a54c-d62f181f3ddd/public_url",
    org: "DeepLearning.AI (Coursera)",
    courses: [
      "Neural Networks and Deep Learning",
      "Improving Deep Neural Networks: Hyperparameter Tuning",
      "Structuring ML Projects",
      "Convolutional Neural Networks",
    ],
  },
  {
    name: "Applied Data Science Lab",
    url: "https://www.credly.com/badges/f496e915-0274-4710-9dfa-249c95dd8260/public_url",
    org: "WorldQuant University",
    courses: [],
  },
];

export const experience = [
  {
    role: "CyberSecurity Intern",
    company: "CyberSecurity Zone",
    location: "Islamabad, Pakistan",
    period: "Jun 2025 – Aug 2025",
    points: [
      "Developed a robust file & hard disk encryption system in Python with secure key management and automated SMTP-based key recovery.",
      "Explored AI SaaS ecosystems and investigated AI-driven defense mechanisms against Quantum Computing threats.",
    ],
    type: "internship",
  },
  {
    role: "Research Intern",
    company: "Romi Lab, NUST",
    location: "Islamabad, Pakistan",
    period: "May 2025 – Sep 2025",
    points: [
      "Orchestrating acquisition and preprocessing of raw EEG signal data for neural decoding ML models.",
      "Designing a predictive system using student EEG profiles to measure cognitive load and optimize lecture slides for visual accessibility.",
    ],
    type: "research",
  },
];
