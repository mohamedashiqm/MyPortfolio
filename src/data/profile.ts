export type ExperienceItem = {
  company: string;
  role: string;
  start: string;
  end: string;
  bullets: string[];
};

export type ProjectItem = {
  title: string;
  description: string;
  tech: string[];
  liveUrl?: string;
  repoUrl: string;
  image?: string;
};

export type EducationItem = {
  degree: string;
  school: string;
  year: string;
  highlights?: string[];
};

export type CertificationItem = {
  title: string;
  issuer: string;
  date: string;
  url?: string;
  status?: "completed" | "in-progress";
  showOnResume?: boolean;
};

export type Profile = {
  name: string;
  title: string;
  email: string;
  location: string;
  links: {
    github: string;
    linkedin: string;
    portfolio: string;
  };
  summary: string;
  about: string;
  stats: { label: string; value: string }[];
  skills: {
    languages: string[];
    frontend: string[];
    backend: string[];
    tools: string[];
    soft: string[];
  };
  experience: ExperienceItem[];
  projects: ProjectItem[];
  education: EducationItem[];
  certifications: CertificationItem[];
};

export const profile: Profile = {
  name: "Mohamed Ashiq M",
  title: "B.E. Artificial Intelligence & Data Science Student",
  email: "mohamedashiq0564@gmail.com",
  location: "Tamil Nadu, India",
  links: {
    github: "https://github.com/mohamedashiqm",
    linkedin: "https://www.linkedin.com/in/m-mohamed-ashiq-b19b4435b",
    portfolio: "",
  },
  summary:
    "Artificial Intelligence and Data Science student passionate about developing intelligent systems and solving real-world problems using programming and machine learning.",
  about:
    "Interested in AI, Machine Learning, Data Science, and software development. I enjoy building projects that apply ML concepts to practical problems and learning new tools and frameworks.",
  stats: [
    { label: "CGPA", value: "7.46/10" },
    { label: "Latest SGPA", value: "8.29" },
    { label: "Projects", value: "4+" },
    { label: "Certifications", value: "Multiple" },
  ],
  skills: {
    languages: ["Python", "C", "C++", "Java", "JavaScript"],
    frontend: ["Mechanical Design", "CAD", "MATLAB", "System Modeling"],
    backend: ["Django", "DBMS", "MySQL"],
    tools: ["Git", "GitHub", "VS Code", "MATLAB"],
    soft: ["Problem Solving", "Team Collaboration"],
  },
  experience: [
    {
      company: "Hexcent Pvt. Ltd., Kochi",
      role: "Machine Learning Intern",
      start: "08 June 2026",
      end: "29 June 2026",
      bullets: [
        "Completed internship training in Machine Learning.",
        "Worked on assigned training and project activities.",
        "Gained practical exposure to Machine Learning concepts.",
      ],
    },
    {
      company: "Hexcent Pvt. Ltd., Kochi",
      role: "AI & Prompt Engineering Intern",
      start: "23 December 2025",
      end: "13 January 2026",
      bullets: [
        "Worked on AI concepts and prompt engineering.",
        "Gained exposure to data preprocessing and model training.",
        "Developed understanding of AI workflows and algorithms.",
      ],
    },
  ],
  projects: [
    {
      title: "AI Chatbot",
      description: "Python-based AI chatbot capable of answering user queries and simulating conversation.",
      tech: ["Python", "NLP"],
      repoUrl: "https://github.com/mohamedashiqm/Ai-chatbot",
    },
    {
      title: "Movie Recommendation System",
      description: "Machine Learning project that recommends movies based on user preferences.",
      tech: ["Python", "Machine Learning"],
      repoUrl: "https://github.com/mohamedashiqm/Movie-Recomendation-System",
    },
    {
      title: "Spam Email Detection",
      description: "Python and NLP-based system for detecting spam emails.",
      tech: ["Python", "NLP"],
      repoUrl: "https://github.com/mohamedashiqm/Spam-Email-Detection",
    },
    {
      title: "Student Management System",
      description: "Java-based application for managing student records and academic information.",
      tech: ["Java"],
      repoUrl: "https://github.com/mohamedashiqm/Student-Mangment-system",
    },
    {
      title: "Employee Salary Prediction System",
      description:
        "A machine learning project that predicts employee salaries based on age, gender, education level, job role, experience, and working hours.",
      tech: ["Python", "Machine Learning", "Regression"],
      repoUrl: "https://github.com/mohamedashiqm/Employee-salary-predication",
    },
  ],
  education: [
    {
      degree: "B.E. Artificial Intelligence and Data Science",
      school: "Noorul Islam Centre for Higher Education, Kumaracoil",
      year: "2024 – Present (Ongoing)",
      highlights: ["CGPA: 7.46/10", "Latest SGPA: 8.29"],
    },
  ],
  certifications: [
    {
      title: "Python with AI",
      issuer: "Byte Tree Coding Academy",
      date: "22 March 2025 – 3 May 2025",
      status: "completed",
      showOnResume: true,
    },
    {
      title: "The Data Scientist's Toolbox",
      issuer: "Johns Hopkins University / Coursera",
      date: "Completed 28 May 2025",
      status: "completed",
      showOnResume: true,
    },
    {
      title: "DBMS (MySQL)",
      issuer: "Byte Tree Coding Academy",
      date: "4 August 2025 – 27 September 2025",
      status: "completed",
      showOnResume: true,
    },
  ],
};
