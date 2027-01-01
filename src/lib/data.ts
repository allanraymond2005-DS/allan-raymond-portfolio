/**
 * Single source of truth for all portfolio content.
 * Every value below comes from the résumé "ALLAN RAYMOND S – B.Tech Data Scientist".
 * Anything the résumé does not contain is `null` / absent so the UI can omit it.
 */

/* ───────────────────────── Types ───────────────────────── */

export interface Profile {
  name: string;
  /** Initials shown in the round nav mark (derived from the name). */
  initials: string;
  /** First name, used for the hero ghost word. */
  firstName: string;
  role: string;
  email: string;
  phone: string;
  phoneHref: string;
  location: string;
  /** Résumé "Professional Summary", verbatim. */
  resumeSummary: string;
  /** One extra short line for About, built only from résumé facts. */
  aboutExtra: string;
  languages: string[];
  /** Not present in the résumé → null → button/link omitted. */
  github: string | null;
  /** From the résumé hyperlink; the résumé stores it without a scheme, https:// added so it works. */
  linkedin: string | null;
  /** File copied into /public for the Résumé button. */
  resumePath: string;
}

export interface NavItem {
  id: string;
  label: string;
}

export type ProjectId = "mock-interview" | "delivery-analyzer" | "documind-ai" | "airline";

export type SkillGroupId =
  | "languages-libraries"
  | "data-science-ml"
  | "analysis-visualization"
  | "database-sql"
  | "statistics"
  | "generative-ai"
  | "developer-tools";

export interface Skill {
  name: string;
  /** Résumé parenthetical detail, e.g. SQL (DDL, DML, Joins…). */
  detail?: string;
  /** Projects where the résumé text explicitly mentions this skill. */
  projects: ProjectId[];
  /** Devicon slug, only where one is known to exist. Verified when logos are installed. */
  logo?: string;
}

export interface SkillGroup {
  id: SkillGroupId;
  label: string;
  skills: Skill[];
}

export interface TechChip {
  name: string;
  logo?: string;
}

export interface Project {
  id: ProjectId;
  number: string;
  title: string;
  kicker: string;
  /** Where the résumé lists it. */
  source: "projects" | "experience";
  /** First résumé bullet, verbatim. */
  description: string;
  /** Remaining résumé bullets, verbatim. */
  features: string[];
  tech: TechChip[];
  /** Only set when a verified URL exists. None in the résumé. */
  url: string | null;
  /** Dashboard image in /public. */
  image?: string;
  imageAlt?: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  start: string; // YYYY-MM, for chronological ordering
  end: string | null; // null = present
  projectTitle: string;
  projectId: ProjectId;
  bullets: string[];
  techStack: string[];
}

export interface EducationItem {
  id: string;
  level: string;
  institution: string;
  location: string | null;
  period: string;
  start: number;
  end: number;
  score: string;
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  /** Extra line shown under the title. */
  detail?: string;
  /** Month and year as shown on the badge/résumé; omitted when unknown. */
  date?: string;
  /** Credly profile link; omitted for certificates not issued through Credly. */
  url?: string;
}

/* ───────────────────────── Profile ───────────────────────── */

export const PROFILE: Profile = {
  name: "Allan Raymond S",
  initials: "AR",
  firstName: "Allan",
  role: "Data Scientist",
  email: "allanraymond2005@gmail.com",
  phone: "9042523546",
  phoneHref: "tel:9042523546",
  location: "Chennai",
  resumeSummary:
    "Data Scientist with six months of experience in Python, SQL, and data analysis, and hands-on expertise in Generative AI. Built DocuMind AI, a Retrieval-Augmented Generation (RAG) application combining hybrid search, page-level source citations, and LLM-as-a-Judge evaluation. Skilled across the data workflow, from data cleaning and exploratory data analysis (EDA) to machine learning, Power BI dashboards, and KPI reporting. Focused on turning complex data and documents into reliable, actionable insights.",
  aboutExtra:
    "Based in Chennai, with knowledge of Tamil, English, Hindi, and German.",
  languages: ["Tamil", "English", "Hindi", "German"],
  github: "https://github.com/allanraymond2005-DS",
  linkedin: "https://www.linkedin.com/in/allanraymond26",
  resumePath: "/Allan_Raymond_Data_Scientist_Resume.pdf",
};

/* ───────────────────────── Navigation ───────────────────────── */

export const NAV: NavItem[] = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "work", label: "Work" },
  { id: "certifications", label: "Certifications" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

/* ───────────────────────── Skills (7 résumé categories) ───────────────────────── */

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "languages-libraries",
    label: "Languages & Libraries",
    skills: [
      { name: "Python", projects: ["documind-ai", "delivery-analyzer"], logo: "python" },
      { name: "Pandas", projects: [], logo: "pandas" },
      { name: "NumPy", projects: [], logo: "numpy" },
      { name: "Matplotlib", projects: [], logo: "matplotlib" },
      { name: "Seaborn", projects: [] },
      { name: "Scikit-learn", projects: ["delivery-analyzer"], logo: "scikitlearn" },
      { name: "Django", projects: [], logo: "django" },
      { name: "Streamlit", projects: ["documind-ai"] },
      { name: "PyMuPDF", projects: ["mock-interview"] },
      { name: "pytest", projects: ["documind-ai"] },
    ],
  },
  {
    id: "data-science-ml",
    label: "Data Science & Machine Learning",
    skills: [
      { name: "Data Preprocessing", projects: [] },
      { name: "Feature Engineering", projects: [] },
      { name: "Exploratory Data Analysis (EDA)", projects: [] },
      { name: "Supervised Learning", projects: [] },
      { name: "Unsupervised Learning", projects: [] },
      { name: "Regression", projects: [] },
      { name: "Classification", projects: [] },
      { name: "Clustering", projects: [] },
      { name: "Model Evaluation", projects: [] },
    ],
  },
  {
    id: "analysis-visualization",
    label: "Data Analysis & Visualization",
    skills: [
      { name: "Microsoft Excel", projects: [] },
      { name: "Power BI", projects: ["delivery-analyzer", "airline"] },
      { name: "Data Cleaning", projects: [] },
      { name: "Data Visualization", projects: ["delivery-analyzer", "airline"] },
      { name: "Statistical Analysis", projects: [] },
      { name: "Data Interpretation", projects: [] },
      { name: "Dashboard Development", projects: ["delivery-analyzer", "airline"] },
    ],
  },
  {
    id: "database-sql",
    label: "Database & SQL",
    skills: [
      { name: "MySQL", projects: ["airline"], logo: "mysql" },
      {
        name: "SQL",
        detail: "DDL, DML, Joins, Subqueries, Aggregations, CTEs",
        projects: ["delivery-analyzer", "airline"],
      },
      { name: "Database Design", projects: ["airline"] },
      { name: "Query Optimization", projects: ["airline"] },
    ],
  },
  {
    id: "statistics",
    label: "Statistics",
    skills: [
      { name: "Descriptive Statistics", projects: [] },
      { name: "Probability", projects: [] },
      { name: "Hypothesis Testing", projects: [] },
      { name: "Correlation & Regression Analysis", projects: [] },
    ],
  },
  {
    id: "generative-ai",
    label: "Generative AI",
    skills: [
      { name: "Generative AI Fundamentals", projects: ["mock-interview"] },
      { name: "RAG", projects: ["documind-ai"] },
      { name: "LLM-as-a-Judge", projects: ["documind-ai"] },
      { name: "Embeddings", projects: ["documind-ai"] },
      { name: "Hybrid Retrieval", projects: ["documind-ai"] },
      { name: "Prompt Engineering", projects: [] },
      { name: "LLM Concepts", projects: [] },
      { name: "AI-Assisted Data Analysis", projects: [] },
    ],
  },
  {
    id: "developer-tools",
    label: "Developer Tools",
    skills: [
      { name: "Git", projects: [], logo: "git" },
      { name: "GitHub", projects: [], logo: "github" },
      { name: "VS Code", projects: [], logo: "vscode" },
      { name: "Jupyter Notebook", projects: [], logo: "jupyter" },
    ],
  },
];

/* ───────────────────────── Projects (Work panels) ───────────────────────── */

export const PROJECTS: Project[] = [
  {
    id: "mock-interview",
    image: "/Mock_Interview.jpg",
    imageAlt: "Dashboard image of the AI-Based Mock Interview Platform project",
    number: "01",
    title:
      "AI-Based Mock Interview Platform with Multi-Modal Analysis and Candidate Readiness Index",
    kicker: "NLP · Generative AI · Speech · Computer Vision",
    source: "projects",
    description:
      "Engineered a multi-modal AI interview simulation platform integrating NLP, generative AI, speech recognition, and computer vision to automate candidate evaluation with React, Flask, and PostgreSQL.",
    features: [
      "Implemented resume parsing and context-aware question generation using PyMuPDF, spaCy, and Mistral-7B, extracting structured candidate entities to drive personalized, domain-specific interview questions.",
      "Built speech and behavioral analysis pipelines with VOSK, SentenceBERT, OpenCV, and DeepFace, achieving 84–88% accuracy across entity extraction, transcription, and emotion detection modules.",
      "Designed a composite Candidate Readiness Index combining linguistic, behavioral, emotional, and content-accuracy scores, validated through pilot testing on 26 participants for consistent, interpretable feedback.",
    ],
    tech: [
      { name: "React", logo: "react" },
      { name: "Flask", logo: "flask" },
      { name: "PostgreSQL", logo: "postgresql" },
      { name: "PyMuPDF" },
      { name: "spaCy" },
      { name: "Mistral-7B" },
      { name: "VOSK" },
      { name: "SentenceBERT" },
      { name: "OpenCV", logo: "opencv" },
      { name: "DeepFace" },
    ],
    url: null,
  },
  {
    id: "delivery-analyzer",
    image: "/Delivery.png",
    imageAlt: "Delivery performance page of the Power BI dashboard for the E-commerce Delivery & Review Analyzer",
    number: "02",
    title: "E-commerce Delivery & Review Analyzer",
    kicker: "SQL · Python · Scikit-learn · Power BI",
    source: "projects",
    description:
      "Analyzed 96K delivered orders with SQL and Python, showing late orders averaged 2.27 stars vs. 4.29 on time; used an LLM to tag complaint reasons in 1,000 Portuguese reviews (63.3% accuracy on 199 hand-labelled reviews).",
    features: [
      "Built a Scikit-learn late-delivery model (1.8x lift in the riskiest 10% of newer, unseen orders), ranked sellers by problem orders, and presented delivery, complaint, and seller insights in a two-page Power BI dashboard.",
    ],
    tech: [
      { name: "Python", logo: "python" },
      { name: "SQL" },
      { name: "Scikit-learn", logo: "scikitlearn" },
      { name: "Power BI" },
    ],
    url: null,
  },
  {
    id: "documind-ai",
    image: "/chat.png",
    imageAlt: "Screenshot of the DocuMind AI app answering a question about uploaded PDFs, with source citations and LLM-as-a-Judge scores",
    number: "03",
    title: "DocuMind AI – Intelligent Document Assistant with LLM-as-a-Judge Evaluation",
    kicker: "BDreamz Global Solutions Pvt Ltd · Data Scientist",
    source: "experience",
    description:
      "Built a RAG-based PDF question-answering application using Python, Streamlit, and Google Gemini, returning answers with source and page references.",
    features: [
      "Implemented hybrid retrieval with local FastEmbed embeddings (BGE-small), cosine similarity, BM25, and Reciprocal Rank Fusion.",
      "Added a similarity threshold and grounding instructions to support refusal when document evidence is insufficient.",
      "Integrated a separate Groq-hosted LLM judge to score faithfulness, relevance, completeness, and correctness; added offline pytest tests with mocked services.",
    ],
    tech: [
      { name: "Python", logo: "python" },
      { name: "Streamlit" },
      { name: "Google Gemini" },
      { name: "FastEmbed" },
      { name: "BM25" },
      { name: "Groq" },
      { name: "pytest" },
    ],
    url: null,
  },
  {
    id: "airline",
    image: "/Airline.jpg",
    imageAlt: "Dashboard image of the Airline Reservation and Flight Management System project",
    number: "04",
    title: "Airline Reservation & Flight Management System",
    kicker: "MySQL · Database Design · Analytics",
    source: "projects",
    description:
      "Designed a normalized (3NF) MySQL airline database with 10+ interconnected tables, using indexing, triggers, and transaction-safe booking procedures to maintain data integrity and optimize query performance.",
    features: [
      "Built window-function and CTE-based analytics for route profitability, load factor, and customer segmentation, visualized in a Power BI dashboard.",
    ],
    tech: [{ name: "MySQL", logo: "mysql" }, { name: "Power BI" }],
    url: null,
  },
];

/* ───────────────────────── Experience ───────────────────────── */

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: "bdreamz",
    company: "BDreamz Global Solutions Pvt Ltd",
    role: "Data Scientist",
    period: "", // dates intentionally not shown
    start: "2026-07", // used only to order the timeline
    end: null,
    projectTitle: "DocuMind AI – Intelligent Document Assistant with LLM-as-a-Judge Evaluation",
    projectId: "documind-ai",
    bullets: [
      "Built a RAG-based PDF question-answering application using Python, Streamlit, and Google Gemini, returning answers with source and page references.",
      "Implemented hybrid retrieval with local FastEmbed embeddings (BGE-small), cosine similarity, BM25, and Reciprocal Rank Fusion.",
      "Added a similarity threshold and grounding instructions to support refusal when document evidence is insufficient.",
      "Integrated a separate Groq-hosted LLM judge to score faithfulness, relevance, completeness, and correctness; added offline pytest tests with mocked services.",
    ],
    techStack: ["Python", "Streamlit", "Google Gemini", "FastEmbed", "BM25", "Groq", "pytest"],
  },
];

/* ───────────────────────── Education ───────────────────────── */

export const EDUCATION: EducationItem[] = [
  {
    id: "sslc",
    level: "SSLC (Class X)",
    institution: "SBK KSS Thiyagarajan Memorial Matriculation School",
    location: "Aruppukottai",
    period: "2019 – 2020",
    start: 2019,
    end: 2020,
    score: "74%",
  },
  {
    id: "hsc",
    level: "HSC (Class XII)",
    institution: "Sri Sowdambika Convent",
    location: "Aruppukottai",
    period: "2021 – 2022",
    start: 2021,
    end: 2022,
    score: "70%",
  },
  {
    id: "btech",
    level: "B.Tech — CSE / Data Science",
    institution: "Kalasalingam Academy of Research and Education",
    location: null,
    period: "2022 – 2026",
    start: 2022,
    end: 2026,
    score: "7.0 CGPA",
  },
];

/* ───────────────────────── Certifications ───────────────────────── */

const CREDLY = "https://www.credly.com/users/allan-raymond.d28fb277/badges";

export const CERTIFICATIONS: Certification[] = [
  { id: "genai-ibm", title: "Getting Started with Generative AI", issuer: "IBM SkillsBuild", date: "December 2026", url: CREDLY },
  { id: "ms-learn-azure-ai", title: "42 Azure AI Training Modules", issuer: "Microsoft Learn", detail: "AI agents, GenAI, RAG, vision, speech, document AI", date: "March 2026" },
  { id: "ai-fundamentals-cisco", title: "AI Fundamentals with IBM SkillsBuild", issuer: "Cisco Networking Academy in collaboration with IBM", date: "March 2026", url: CREDLY },
  { id: "ai-fundamentals-ibm", title: "Artificial Intelligence Fundamentals", issuer: "IBM SkillsBuild", date: "March 2026", url: CREDLY },
  { id: "agile-explorer", title: "Agile Explorer", issuer: "IBM SkillsBuild", date: "March 2026", url: CREDLY },
  { id: "ux-design", title: "User Experience Design Fundamentals", issuer: "IBM SkillsBuild", url: CREDLY },
  { id: "data-analyst", title: "Data Analyst Certification", issuer: "Besant Technologies" },
  { id: "anthropic-courses", title: "Anthropic Courses Certification", issuer: "Anthropic" },
];
