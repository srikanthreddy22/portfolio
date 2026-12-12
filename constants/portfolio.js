export const profile = {
  fullName: "Singareddy Venkata Srikanth Reddy",
  name: "Srikanth Reddy",
  email: "srikanthreddysingareddy22@gmail.com",
  phone: "+91 63025 63390",
  linkedin:
    "https://www.linkedin.com/in/venkata-srikanth-reddy-singareddy-ba2539215/",
  github: "https://github.com/srikanthreddy22",
};

export const hero = {
  tagline: "AI · Machine Learning · Generative AI",
  firstName: "Srikanth",
  lastName: "Reddy",
  role: "AI/ML Engineer & Full-Stack Developer",
  subtitle: "Building RAG pipelines, LLM-powered apps and medical-imaging AI.",
};

export const about = {
  lead: "Final-year B.Tech Computer Science student at Kalasalingam Academy of Research and Education (CGPA 9.06) who builds RAG pipelines, LLM-powered apps and deep-learning models for medical imaging.",
  body: "I focus on AI/ML engineering and full-stack development: taking an idea from data and model to a deployed web app. I am seeking an AI/ML Engineer role to build and deploy intelligent systems that solve real-world problems.",
  stats: [
    { value: "9.06", label: "CGPA" },
    { value: "3", label: "Projects built" },
    { value: "8 months", label: "Gen AI internship" },
    { value: "4", label: "Languages" },
  ],
};

export const experience = [
  {
    role: "Gen AI Cluster Intern",
    company: "Infoziant",
    period: "Jan 2026 — Aug 2026",
    points: [
      "Completed an 8-month Gen AI Cluster Internship Programme, building projects in Generative AI, LLMs and RAG.",
      "Built LLM-powered applications using prompt engineering, embeddings and vector retrieval.",
      "Used Git and GitHub for version control and deployed projects to live hosting platforms.",
    ],
  },
];

export const projects = [
  {
    title: "Pancreatic Tumour Detection and Clinical Decision Support",
    subtitle: "Deep Learning · Medical Imaging · RAG",
    description:
      "An end-to-end CT-scan pipeline combines CNN/ResNet/EfficientNet tumour classification, Swin Transformer localization and nnU-Net-inspired segmentation, handling DICOM, NIfTI, PNG and JPEG. Clinical outputs include risk bands, confidence and explainability, RAG-based guidance and geolocation-based hospital recommendations. A Flask app provides REST APIs, scan history, a dashboard and PDF reports, with optional Supabase/PostgreSQL storage.",
    tags: [
      "Python",
      "PyTorch",
      "Flask",
      "Swin Transformer",
      "nnU-Net",
      "RAG",
      "Supabase",
    ],
    // TODO: Add repository URL
    github: "",
  },
  {
    title: "NoteBot — AI-Powered Study Platform",
    subtitle: "Full-Stack · RAG",
    description:
      "Turns PDFs and text into summaries, flashcards, quizzes and a document-grounded chatbot with page-level citations. Its RAG pipeline uses PyMuPDF, Gemini embeddings and per-user, per-document ChromaDB retrieval, with output validation, retries and a local fallback when the LLM is unavailable. JWT authentication and SQLAlchemy/MySQL with Alembic back a platform with 80+ pytest tests, deployed on Vercel (frontend) and Render (API).",
    tags: [
      "Python",
      "Flask",
      "React",
      "Vite",
      "Tailwind CSS",
      "Zustand",
      "Gemini API",
      "ChromaDB",
      "MySQL",
      "PyMuPDF",
    ],
    // TODO: Add repository URL
    github: "",
  },
  {
    title: "AI-Powered Resume Feedback Analyzer",
    subtitle: "React · TypeScript · AI",
    description:
      "Scores a resume against job requirements and provides ATS-oriented feedback and missing-skill suggestions using cloud AI services. A responsive React/TypeScript dashboard supports resume upload, job matching, score visualization and feedback.",
    tags: ["React", "TypeScript", "Tailwind CSS", "Zustand", "Puter.js", "Vite"],
    github: "https://github.com/srikanthreddy22/Resume_Analyzer",
  },
];

export const skills = [
  {
    group: "Languages",
    items: ["Python", "Java", "C", "SQL"],
  },
  {
    group: "AI / ML",
    items: [
      "CNNs",
      "Supervised Learning",
      "Unsupervised Learning",
      "EDA",
      "PyTorch",
      "scikit-learn",
      "Transformers",
    ],
  },
  {
    group: "Generative AI",
    items: [
      "LLM APIs",
      "RAG",
      "Prompt Engineering",
      "Embeddings",
      "Vector Databases (ChromaDB)",
    ],
  },
  {
    group: "Web & Backend",
    items: [
      "React",
      "Flask",
      "REST APIs",
      "JWT Authentication",
      "Tailwind CSS",
      "MySQL",
      "PostgreSQL",
      "Supabase",
    ],
  },
  {
    group: "Tools & Deployment",
    items: ["Git", "GitHub", "Vercel", "Render", "pytest"],
  },
];

export const education = [
  {
    school: "Kalasalingam Academy of Research and Education",
    detail: "B.Tech in Computer Science and Engineering · CGPA 9.06/10",
    place: "Krishnan Koil",
    period: "July 2023 — Present",
  },
  {
    school: "Narayana Junior College",
    detail: "Intermediate (MPC) · 95.6%",
    period: "2021 — 2023",
  },
  {
    school: "Jawahar Navodaya Vidyalaya-2, Prakasam",
    detail: "Secondary Schooling · 84.8%",
    period: "2020 — 2021",
  },
];

export const certifications = [
  {
    name: "SQL Bootcamp",
    issuer: "DevTown",
    url: "https://cert.devtown.in/verify/26bae7",
  },
  {
    name: "Design and Analysis of Algorithms",
    issuer: "CodeChef",
    url: "https://www.codechef.com/certificates/verify",
  },
];

export const positions = [
  "Machine Learning Team Member, Microsoft Learn Student Chapter (MLSC), KARE",
  "Machine Learning Team Member, IEEE Robotics and Automation Society (IEEE RAS), KARE",
];
