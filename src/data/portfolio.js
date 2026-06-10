export const skills = {
  languages: [
    { name: "Python", level: 92 },
    { name: "Java", level: 80 },
    { name: "JavaScript", level: 85 },
    { name: "HTML/CSS", level: 90 },
    { name: "SQL", level: 82 },
  ],
  frameworks: [
    { name: "FastAPI", level: 88 },
    { name: "Django", level: 78 },
    { name: "React.js", level: 85 },
    { name: "REST APIs", level: 90 },
    { name: "JWT Auth", level: 85 },
  ],
  databases: [
    { name: "PostgreSQL", level: 82 },
    { name: "MySQL", level: 80 },
  ],
  aiml: [
    { name: "TensorFlow", level: 85 },
    { name: "Keras", level: 83 },
    { name: "Scikit-Learn", level: 80 },
    { name: "NLP", level: 78 },
    { name: "CNN / Transfer Learning", level: 85 },
  ],
  cloud: [
    { name: "AWS", level: 72 },
    { name: "Power Apps", level: 75 },
    { name: "Power Automate", level: 73 },
    { name: "SharePoint", level: 70 },
  ],
};

export const experiences = [
  {
    title: "Full Stack Developer Intern",
    company: "Infosys Springboard",
    period: "2025",
    type: "internship",
    color: "electric",
    description:
      "Built a production-grade Water Quality Monitoring Dashboard with real-time analytics, role-based access control, and secure JWT authentication.",
    tech: ["FastAPI", "React.js", "PostgreSQL", "JWT", "RBAC", "REST APIs"],
    achievements: [
      "Designed RESTful APIs with FastAPI for real-time water quality data ingestion",
      "Implemented RBAC with JWT tokens securing multi-role access",
      "Built interactive React.js dashboard with live charts and alerts",
      "Integrated PostgreSQL for optimized time-series data storage",
    ],
  },
  {
    title: "AI & ML Intern",
    company: "AI Research Lab",
    period: "2024",
    type: "internship",
    color: "violet",
    description:
      "Developed a Poultry Disease Detection System leveraging deep learning and transfer learning achieving ~90% classification accuracy.",
    tech: ["Python", "TensorFlow", "Keras", "VGG16", "CNN", "Transfer Learning"],
    achievements: [
      "Fine-tuned VGG16 on custom poultry disease image dataset",
      "Achieved ~90% test accuracy with data augmentation techniques",
      "Implemented preprocessing pipeline for real-world image variability",
      "Deployed model inference endpoint for integration",
    ],
  },
];

export const projects = [
  {
    title: "Water Quality Monitoring Dashboard",
    description:
      "Full-stack platform for real-time water quality analytics with multi-role access control, live sensor data visualization, and automated alert systems.",
    tech: ["FastAPI", "React.js", "PostgreSQL", "JWT", "RBAC", "Chart.js"],
    category: "Full Stack",
    gradient: "from-electric-400 to-cyan-400",
    icon: "💧",
    highlights: ["Real-time data streaming", "Multi-role RBAC", "JWT security", "Interactive dashboards"],
    github: "https://github.com/Tanuja-1709/Water-Quality-Monitor",
  },
  {
    title: "Poultry Disease Detection",
    description:
      "Deep learning system using VGG16 transfer learning to classify poultry diseases from images with ~90% accuracy, enabling early detection in farms.",
    tech: ["Python", "TensorFlow", "Keras", "VGG16", "CNN", "OpenCV"],
    category: "AI / ML",
    gradient: "from-violet-400 to-electric-400",
    icon: "🧠",
    highlights: ["~90% accuracy", "VGG16 Transfer Learning", "Data augmentation", "Custom dataset"],
    github: "https://github.com/Tanuja-1709/Poultry_disease",
  },
  {
    title: "Expense Approval & Reimbursement",
    description:
      "Enterprise-grade workflow automation app built on Microsoft Power Platform with multi-level approval chains, notifications, and SharePoint integration.",
    tech: ["Power Apps", "Power Automate", "SharePoint", "Microsoft 365"],
    category: "Enterprise",
    gradient: "from-cyan-400 to-violet-400",
    icon: "⚡",
    highlights: ["Multi-level approvals", "Automated workflows", "SharePoint storage", "Email notifications"],
  },
  {
    title: "Sentiment Analysis on Movie Reviews",
    description:
      "NLP pipeline for sentiment classification of movie reviews using TF-IDF, logistic regression, and LSTM models with comprehensive evaluation metrics.",
    tech: ["Python", "NLTK", "Scikit-learn", "TensorFlow", "NLP", "LSTM"],
    category: "AI / ML",
    gradient: "from-electric-400 to-violet-400",
    icon: "🎬",
    highlights: ["NLP preprocessing", "TF-IDF features", "LSTM model", "Multi-metric evaluation"],
    github: "https://github.com/Tanuja-1709/Micro_IT-_Sentiment_Analysis",
   
  },
];

export const certifications = [
  {
    name: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services",
    icon: "☁️",
    color: "from-orange-400 to-yellow-400",
    year: "2026",
  },
  {
    name: "Oracle OCI AI Foundations",
    issuer: "Oracle",
    icon: "🔮",
    color: "from-red-400 to-orange-400",
    year: "2025",
  },
  {
    name: "Python for Data Science",
    issuer: "NPTEL",
    icon: "🐍",
    color: "from-electric-400 to-cyan-400",
    year: "2024",
  },
  {
    name: "Infosys Springboard Internship",
    issuer: "Infosys",
    icon: "🏆",
    color: "from-violet-400 to-electric-400",
    year: "2026",
  },
];

export const education = {
  degree: "B.Tech in Computer Science & Engineering",
  institution: "Swarnandhra College of Engineering and Technology",
  cgpa: "8.67",
  year: "2022 – 2026",
  highlights: ["Data Structures & Algorithms", "Machine Learning", "Database Management", "Cloud Computing", "Software Engineering"],
};
