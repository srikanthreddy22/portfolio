export const profile = {
  name: "Sujith Reddy P",
  email: "sujithreddyputtareddy@gmail.com",
  phone: "+91 93987 48833",
  linkedin: "https://www.linkedin.com/in/sujithreddyputtareddy/",
  github: "https://github.com/stampedeShelby",
  leetcode: "https://leetcode.com/u/Sujith_Reddy_P/",
};

export const about = {
  lead: "I'm a final-year Information Science engineer at BMS Institute of Technology (CGPA 9.16) who turns research-grade ideas into production systems.",
  body: "My focus is machine learning, MLOps, and cloud-native security — designing pipelines and prototypes that are intelligent, reproducible, and genuinely useful. From zero-trust identity frameworks to generative-AI workflows on AWS, I like owning a problem end to end: data, model, infrastructure, and the interface around it.",
  stats: [
    { value: "9.16", label: "CGPA" },
    { value: "7+", label: "Projects shipped" },
    { value: "2", label: "MLOps pipelines" },
    { value: "6", label: "Languages" },
  ],
};

export const experience = [
  {
    role: "Machine Learning Intern",
    company: "Hyundai",
    location: "Sri Perumbudur, Tamil Nadu",
    period: "Oct 2025 — Nov 2025",
    points: [
      "Built a Python-based QC automation tool that reads CSV files, applies rule-based mapping, and assigns part names and engine status from machine codes — using generators and chunked processing to handle large files efficiently.",
      "Implemented an unsupervised Isolation Forest model on current (Ampere) vs. time (ms) data for anomaly detection, with MLflow experiment tracking and a factory-pattern pipeline for reproducibility.",
    ],
  },
];

export const projects = [
  {
    title: "Secure NHI Access Framework",
    subtitle: "Multi-Cloud · Zero-Trust",
    status: "Ongoing",
    description:
      "A zero-trust security prototype for Non-Human Identities across multi-cloud environments — focused on anomaly detection, adaptive authentication, and decentralized trust management.",
    tags: ["Zero-Trust", "Multi-Cloud", "Security"],
  },
  {
    title: "Automated Blog Generation",
    subtitle: "Generative AI · AWS",
    status: "Ongoing",
    description:
      "A cloud-based blog generation workflow using Generative AI with AWS services for content generation, storage, and automated deployment.",
    tags: ["GenAI", "AWS", "Automation"],
  },
  {
    title: "House Price Prediction",
    subtitle: "End-to-end MLOps",
    description:
      "An end-to-end ML pipeline predicting house prices from 38+ features, orchestrated with ZenML and tracked with MLflow for model versioning and deployment flow.",
    tags: ["MLOps", "ZenML", "MLflow"],
  },
  {
    title: "Rainfall Prediction",
    subtitle: "NASA Weather Dataset",
    description:
      "A rainfall prediction model for Honiara city built on NASA weather data (1995–2025), using Gradient Boosting with careful preprocessing, feature analysis, and evaluation.",
    tags: ["Machine Learning", "Gradient Boosting"],
  },
  {
    title: "IntelliDoor",
    subtitle: "Smart Secure Access · IoT",
    description:
      "An IoT-based automatic and manual door control system (Arduino Uno, ultrasonic sensor, RTC, Bluetooth, servo, buzzer) with proximity automation and password-protected Bluetooth access.",
    tags: ["IoT", "Arduino", "Embedded"],
  },
  {
    title: "Vehicle Rental System",
    subtitle: "Java Swing GUI",
    description:
      "A desktop vehicle rental management system with booking, customer management, and rental tracking, built with a Java Swing interface.",
    tags: ["Java", "Swing", "OOP"],
  },
  {
    title: "Boat Booking Management",
    subtitle: "PHP · MySQL",
    description:
      "A web application for boat booking and management with customer records, scheduling, and full CRUD operations.",
    tags: ["PHP", "MySQL", "Web"],
  },
];

export const skills = [
  {
    group: "Languages",
    items: ["Python", "C++", "Java", "SQL", "PHP", "JavaScript"],
  },
  {
    group: "ML & Data",
    items: ["MLflow", "ZenML", "Isolation Forest", "Gradient Boosting", "Anomaly Detection"],
  },
  {
    group: "Cloud & Tools",
    items: ["AWS", "Git", "MySQL", "Arduino"],
  },
  {
    group: "Core CS",
    items: ["Data Structures & Algorithms", "OOP", "DBMS"],
  },
];

export const education = [
  {
    school: "BMS Institute of Technology and Management",
    detail: "B.E. in Information Science and Engineering · CGPA 9.16",
    place: "Bengaluru, Karnataka",
    period: "Sep 2023 — Present",
  },
  {
    school: "Masai School (Integrated with IIT Mandi)",
    detail: "Minor in Computer Science and Engineering",
    place: "Online",
    period: "Sep 2024 — Oct 2025",
  },
  {
    school: "Srinivasa Junior College",
    detail: "Intermediate · 91.6%",
    place: "Tirupati, Andhra Pradesh",
    period: "2020 — 2022",
  },
  {
    school: "Slate The School",
    detail: "10th Grade · 91.8%",
    place: "Tirupati, Andhra Pradesh",
    period: "2020",
  },
];
