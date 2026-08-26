// All content here is sourced directly from Shubham's resume and explicit
// instructions. Nothing here is invented — if a field would require
// fabrication, it is simply left out.

export const profile = {
  name: "Shubham Londhe",
  title: "Aspiring AI/ML Engineer",
  tagline:
    "Building intelligent solutions with Python, Machine Learning and data-driven problem solving.",
  summary:
    "Final-year B.Tech student specializing in Computer Science (Artificial Intelligence & Machine Learning) with hands-on experience in Python, Machine Learning, Natural Language Processing, Data Analytics, and Agentic AI. Currently developing an AI-powered supply chain optimization system for perishable goods as a final-year project. Oracle AI Certified, with a growing foundation in supervised learning, feature engineering, and predictive analytics.",
  email: "Shubhammlondhe@gmail.com",
  phone: "+91 8888930630",
  linkedin: "https://linkedin.com/in/shubham-londhe555",
  location: "Pune, Maharashtra, India",
  resumePath: "/resume/Shubham_Londhe_Resume.pdf",
  profileImage: "/images/profile.jpg",
};

export const education = [
  {
    degree: "B.Tech, Computer Science (Artificial Intelligence & Machine Learning)",
    institution: "JSPM University, Wagholi, Pune",
    period: "2023 – 2027",
    detail: "Ongoing · Final-year student",
    coursework: [
      "Artificial Intelligence",
      "Machine Learning",
      "Natural Language Processing",
      "Data Structures & Algorithms",
      "Database Management Systems",
      "Computer Networks",
      "Data Mining",
      "Operating Systems",
    ],
  },
  {
    degree: "Class XII — Maharashtra State Board (MSBSHSE)",
    institution: "Kai. Shivrajji Deshmukh Jr. College, Nanded",
    period: "2022",
    detail: "78.00%",
  },
  {
    degree: "Class X — CBSE",
    institution: "Podar International School, Nanded",
    period: "2020",
    detail: "70.20%",
  },
];

export const skillGroups = [
  {
    category: "Programming",
    skills: ["Python", "SQL"],
  },
  {
    category: "Machine Learning",
    skills: [
      "Scikit-learn",
      "Regression",
      "Classification",
      "Feature Engineering",
      "Model Evaluation",
      "Data Preprocessing",
    ],
  },
  {
    category: "Natural Language Processing",
    skills: ["NLP", "Naive Bayes", "CountVectorizer", "Text Classification"],
  },
  {
    category: "Data Analytics",
    skills: [
      "Pandas",
      "NumPy",
      "Matplotlib",
      "Data Visualization",
      "Exploratory Data Analysis (EDA)",
    ],
  },
  {
    category: "AI Concepts",
    skills: [
      "Agentic AI",
      "Generative AI",
      "Prompt Engineering",
      "Predictive Analytics",
      "Demand Forecasting",
      "Workflow Automation",
    ],
  },
  {
    category: "Developer Tools",
    skills: ["Git", "GitHub", "VS Code", "Google Colab", "Jupyter Notebook"],
  },
  {
    category: "Core Computer Science",
    skills: [
      "Data Structures & Algorithms",
      "DBMS",
      "Computer Networks",
      "Operating Systems",
      "Data Mining",
    ],
  },
];

export type Project = {
  slug: string;
  name: string;
  status: "Featured" | "Ongoing";
  summary: string;
  problem?: string;
  contribution: string[];
  technologies: string[];
};

export const projects: Project[] = [
  {
    slug: "supply-chain-ai",
    name: "Intelligent Warehouse & Supply Chain Optimization for Perishable Goods",
    status: "Ongoing",
    summary:
      "Final-year project: an AI-powered warehouse and supply chain optimization platform for the efficient management of perishable goods.",
    problem:
      "Perishable-goods supply chains lose value to spoilage, poor demand forecasting, and reactive restocking decisions.",
    contribution: [
      "Designing ML models for demand forecasting, shelf-life prediction, and inventory optimization",
      "Building an intelligent recommendation engine for stock replenishment, dynamic pricing, and warehouse decision support",
      "Applying data preprocessing, feature engineering, and predictive analytics to improve supply chain efficiency",
    ],
    technologies: ["Python", "Scikit-learn", "Pandas", "NumPy", "Predictive Analytics"],
  },
  {
    slug: "multi-agent-healthcare",
    name: "Multi-Agent Healthcare System",
    status: "Featured",
    summary:
      "Research project exploring a multi-agent AI architecture for intelligent healthcare workflow management.",
    problem:
      "Doctors spend significant time synthesizing long patient medical histories before making decisions.",
    contribution: [
      "Designed a multi-agent AI architecture for healthcare workflow management",
      "Proposed AI agents to summarize patient medical histories and assist doctors",
      "Explored workflow automation strategies for healthcare",
    ],
    technologies: ["Agentic AI", "Workflow Automation", "Python"],
  },
  {
    slug: "spam-classifier",
    name: "Spam Email Classifier",
    status: "Featured",
    summary:
      "An NLP-based spam email classifier built with Naive Bayes and CountVectorizer.",
    contribution: [
      "Developed an NLP-based spam email classifier using Naive Bayes and CountVectorizer",
      "Performed model evaluation using labeled datasets",
    ],
    technologies: ["Python", "NLP", "Naive Bayes", "CountVectorizer", "Scikit-learn"],
  },
];

export type UpcomingProject = {
  slug: string;
  name: string;
  overview: string;
};

// No project documentation for these was supplied, so per the brief's own
// fallback instruction, only a concise "in development" description is used —
// architecture, stack, and features are intentionally not invented.
export const upcomingProjects: UpcomingProject[] = [
  {
    slug: "smartchain-ai",
    name: "SmartChain AI",
    overview:
      "SmartChain AI is an upcoming project currently under development. More details about its architecture, features, and implementation will be published as development progresses.",
  },
  {
    slug: "argus-ai",
    name: "Argus AI",
    overview:
      "Argus AI is an upcoming project currently under development. More details about its architecture, features, and implementation will be published as development progresses.",
  },
];

export const certifications = [
  {
    name: "TCS iON Career Edge – AI Foundation",
    provider: "TCS iON / Tata Consultancy Services",
    period: "05 August 2026 – 25 August 2026",
    id: "279243-33344061-1016",
    topics: [
      "Introduction to AI",
      "Generative AI Essentials",
      "Prompt Engineering Basics",
      "AI Tools",
      "Responsible AI",
    ],
  },
  {
    name: "Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate",
    provider: "Oracle",
  },
  {
    name: "Oracle Fusion AI Agent Studio Certified Foundations Associate",
    provider: "Oracle",
  },
  {
    name: "Human Computer Interaction — Elite (90%)",
    provider: "NPTEL",
  },
  {
    name: "Machine Learning & Data Science Virtual Internship",
    provider: "AICTE × EduSkills",
  },
  {
    name: "AI-ML Virtual Internship",
    provider: "AICTE × EduSkills",
  },
  {
    name: "AWS Academy Machine Learning Foundations",
    provider: "AWS Academy",
  },
  {
    name: "AWS Academy Cloud Foundations",
    provider: "AWS Academy",
  },
  {
    name: "Generative AI Foundations",
    provider: "upGrad × Microsoft",
  },
];

export const achievements = [
  {
    title: "Smart India Hackathon (SIH)",
    detail: "Participant in the SIH process.",
  },
  {
    title: "EntrepreNex 2026 Startup Fest",
    detail: "Participant.",
  },
  {
    title: "Human Computer Interaction — NPTEL",
    detail: "Achieved Elite standing with 90%.",
  },
  {
    title: "AICTE Virtual Internships",
    detail: "Completed AI-ML and Machine Learning & Data Science virtual internships with EduSkills.",
  },
  {
    title: "Oracle AI Certifications",
    detail: "Oracle AI Foundations and Oracle AI Agent Studio certified.",
  },
  {
    title: "College Involvement",
    detail: "Volunteered in college technical and cultural events.",
  },
];

export const technicalProfile = [
  "Python Development",
  "Machine Learning",
  "Natural Language Processing",
  "Data Analytics",
  "Agentic AI",
  "Prompt Engineering",
  "Problem Solving",
];
