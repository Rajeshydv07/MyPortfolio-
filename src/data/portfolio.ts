/**
 * Centralized portfolio configuration.
 * Edit this file to update your personal info, links, experience, projects,
 * skills, education, and certifications without touching any UI components.
 */

export const GITHUB_USERNAME = "Rajeshydv07";

export const portfolio = {
  greeting: "Hola, I'm",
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
      "Final-year B.Tech IT student at ABES Engineering College and Full Stack Developer Intern. I build practical web interfaces, Python automation, and AI workflows with LangChain and the Gemini API.",
    bullets: [
      "Building responsive UIs and reusable web components right now at Accesco Living Pvt. Ltd.",
      "Focused on AI agent tooling, API integrations, automation, and open-source collaboration.",
      "Solved 150+ DSA problems on LeetCode & CodeChef—always down to ship clean, dependable code.",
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
      href: "mailto:rajesh.infooo@gmail.com",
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
      title: "Attendance Tracker & Email Reminder System",
      summary:
        "Threshold-based automated email alerts for low attendance, real-time metrics dashboard, absence-distribution charts, and JSON-based credential login.",
      tags: ["Python", "Streamlit", "Pandas", "Openpyxl", "SMTP"],
      githubUrl: "https://github.com/Rajeshydv07",
      liveUrl: "",
    },
    {
      title: "TechNova Solutions",
      summary:
        "Responsive corporate landing page with JS-validated form and zero layout breakage across Chrome, Firefox, and Safari.",
      tags: ["HTML5", "CSS3", "JavaScript", "Git", "GitHub Pages"],
      githubUrl: "https://github.com/Rajeshydv07",
      liveUrl: "",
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
