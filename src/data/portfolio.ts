/**
 * Centralized portfolio configuration.
 * Edit this file to update your personal info, links, experience, projects,
 * skills, education, and certifications without touching any UI components.
 */

export const GITHUB_USERNAME = "Rajeshydv07";

export const portfolio = {
  greeting: "Hey, I'm",
  name: "RAJESH YADAV",
  shortName: "Rajesh Yadav",
  initials: "RY",
  tagline: "FULL STACK & AI ENGINEER",
  taglines: ["AI ENGINEER", "FULL STACK ENGINEER", "SOFTWARE ENGINEER"],
  location: "Ghaziabad, India",
  timezone: "Asia/Kolkata",
  copyrightYear: 2026,
  avatarUrl: "/avatar.jpg", // Placed in /public/avatar.jpg
  resumeUrl: "/resume.pdf", // Place your resume PDF in /public/resume.pdf
  email: "rajesh.infooo@gmail.com",
  phone: "+91-9569597275",

  about: {
    intro:
      "B.Tech IT final-year student at ABES Engineering College who builds full-stack web apps and AI/ML projects. Currently interning as a Web Developer at Accesco Living, open to fresher SDE, AI/ML and Data Science roles.",
    bullets: [
      "Work: Building responsive UIs and reusable web components at Accesco Living Pvt. Ltd. Earlier, completed a Python internship at Pratinik Infotech.",
      "Projects: Built MERN apps like TradeFlow (virtual stock trading) and TaskFlow (real-time Kanban with Socket.io), plus AI projects like CropGuard AI (multimodal crop doctor) and an AI Resume Screening and Shortlisting System.",
      "Training: HCLTech Career Shaper program, where I worked on an ML project.",
      "DSA: Solved 250+ problems on LeetCode and CodeChef in Python.",
    ],
  },

  socials: [
    {
      label: "GitHub",
      href: `https://github.com/${GITHUB_USERNAME}`,
      icon: "github" as const,
    },
    {
      label: "LinkedIn",
      href: "https://linkedin.com/in/rajeshydv07",
      icon: "linkedin" as const,
    },
    {
      label: "Email",
      href: "https://mail.google.com/mail/?view=cm&fs=1&to=rajesh.infooo@gmail.com",
      icon: "mail" as const,
    },
  ],

  experience: [
    {
      role: "Full Stack Developer Intern",
      company: "Accesco Living Pvt. Ltd.",
      location: "Remote",
      period: "16 Aug 2026 – Present",
      bullets: [
        "Developing responsive web interfaces across desktop and mobile viewports.",
        "Building reusable UI components to keep the frontend consistent and easy to extend.",
        "Debugging UI issues and writing clean, maintainable code.",
      ],
    },
  ],

  projects: [
    {
      title: "TradeFlow",
      category: "FinTech · Full Stack",
      status: "Live",
      image: "/tradeflow.png",
      summary:
        "Full-stack paper trading app for NSE stocks with ₹10,00,000 virtual cash, JWT auth & demo login, live-updating SVG charts, buy/sell order validation, P&L dashboard, watchlist, and top-10 leaderboard.",
      tags: ["React", "Node.js", "Express", "MongoDB", "JWT", "Vite"],
      githubUrl: "https://github.com/Rajeshydv07/TradeOn",
      liveUrl: "https://trade-on-psi.vercel.app",
    },
    {
      title: "Attendance Tracker & Email Reminder System",
      category: "Automation · Python",
      status: "Live",
      image: "/attendance-tracker.png",
      summary:
        "Interactive Streamlit dashboard with Excel persistence, color-coded leave tables, grouped absence charts, staff login, and automated Gmail SMTP warning/critical email alerts.",
      tags: ["Python", "Streamlit", "Pandas", "openpyxl", "SMTP"],
      githubUrl: "https://github.com/Rajeshydv07/Attendance-Tracker",
      liveUrl: "https://trackmyattendance.streamlit.app/",
    },
    {
      title: "ResumeIQ — AI Resume Screening",
      category: "AI / ML · NLP",
      status: "Live",
      image: "/resumeiq.png",
      summary:
        "End-to-end ML resume screening and candidate shortlisting platform (HCL Tech Career Shaper). Uses TF-IDF, tuned Logistic Regression (81.5% accuracy, 0.869 ROC-AUC), PDF/CSV upload, and skill-gap advisor.",
      tags: ["Python", "Scikit-learn", "TF-IDF", "Streamlit", "Pandas", "Plotly"],
      githubUrl: "https://github.com/Rajeshydv07",
      liveUrl: "https://resumeiqr.streamlit.app/",
    },
  ],

  skills: [
    {
      group: "Languages",
      items: ["Python", "JavaScript", "SQL", "C++", "Java"],
    },
    {
      group: "AI & Automation",
      items: ["LangChain", "Gemini API", "SMTP Automation"],
    },
    {
      group: "Web & Backend",
      items: ["React.js", "Node.js", "HTML5", "CSS3", "Streamlit"],
    },
    {
      group: "Data/ML & Tools",
      items: [
        "Scikit-learn",
        "Pandas",
        "NumPy",
        "Matplotlib",
        "MySQL",
        "Git",
        "GitHub",
        "Postman",
        "VS Code",
      ],
    },
  ],

  education: {
    institution: "ABES Engineering College",
    degree: "B.Tech IT",
    period: "2023–2027",
  },

  certifications: [
    "Microsoft AI Skills Fest 2026",
    "HackerRank SQL (Intermediate) & Software Engineer Intern",
    "IBM Machine Learning with Python",
  ],

  connect: {
    cta: "Open to interesting engineering problems, internships, and full-stack or AI collaborations.",
  },
};
