export const personalInfo = {
  name: "Sujit Kar",
  role: "BCA Student | Full Stack Developer | AI & ML Enthusiast",
  location: "Panskura, West Bengal, India",
  email: "sujitkar2005@gmail.com",
  github: "https://github.com/Sujitkar1511",
  linkedin: "https://www.linkedin.com/in/sujit-kar-32244a299",
  college: "Panskura Banamali College (Autonomous)",
  university: "Vidyasagar University",
  graduationYear: "2027",
};

export const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Education", href: "#education" },
  { name: "Contact", href: "#contact" },
];

export const skillCategories = [
  {
    title: "Programming",
    accent: "from-blue-500 to-cyan-400",
    icon: "Code2",
    skills: ["C", "C++", "Java", "Python", "C#"],
  },
  {
    title: "Frontend",
    accent: "from-cyan-400 to-sky-500",
    icon: "Layout",
    skills: ["HTML", "CSS", "JavaScript", "React"],
  },
  {
    title: "Backend",
    accent: "from-purple-500 to-blue-500",
    icon: "Server",
    skills: ["Python", "FastAPI", "Node.js", "ASP.NET", ".NET"],
  },
  {
    title: "Database",
    accent: "from-blue-500 to-indigo-400",
    icon: "Database",
    skills: ["PostgreSQL", "MongoDB", "MySQL"],
  },
  {
    title: "Tools",
    accent: "from-sky-400 to-blue-600",
    icon: "Wrench",
    skills: ["Git", "GitHub", "VS Code", "Postman"],
  },
  {
    title: "MS Office & Accounting",
    accent: "from-emerald-400 to-cyan-500",
    icon: "FileSpreadsheet",
    skills: ["MS Word", "MS PowerPoint", "MS Excel", "Tally"],
  },
];

export const projects = [
  {
    title: "Queueless",
    subtitle: "Queue Management Web Application",
    description:
      "A smart web application designed to digitize queue handling, reduce waiting times, and streamline real-time token management for service desks and institutions.",
    tech: ["React", "Node.js", "Express.js", "MongoDB"],
    category: "Full Stack",
    gradient: "from-blue-600/40 via-cyan-500/25 to-purple-600/30",
    github: "https://github.com/Sujitkar1511",
    demo: "#contact",
  },
  {
    title: "MindBot",
    subtitle: "AI Chatbot with Memory and RAG",
    description:
      "An intelligent AI chatbot built with FastAPI and the Gemini API supporting stateless and memory-based conversations enhanced with Retrieval-Augmented Generation (RAG).",
    tech: ["Python", "FastAPI", "Gemini API", "RAG", "Vector DB"],
    category: "AI / ML",
    gradient: "from-purple-600/40 via-blue-500/25 to-cyan-500/30",
    github: "https://github.com/Sujitkar1511/mindbot-ai-chatbot",
    demo: "https://github.com/Sujitkar1511/mindbot-ai-chatbot",
  },
  {
    title: "Task Manager",
    subtitle: "FastAPI and PostgreSQL",
    description:
      "A full-featured task management web application with RESTful CRUD operations, status tracking, and fast search powered by FastAPI and PostgreSQL.",
    tech: ["FastAPI", "PostgreSQL", "Python", "REST API"],
    category: "Backend & Web",
    gradient: "from-sky-500/40 via-indigo-500/25 to-purple-600/30",
    github: "https://github.com/Sujitkar1511/ToDo-Manager",
    demo: "https://github.com/Sujitkar1511/ToDo-Manager",
  },
  {
    title: "Personal Expense Manager",
    subtitle: "Desktop Application (C# & WinForms)",
    description:
      "A desktop application built using C# and Windows Forms to record, manage, and track daily expenses and credit transactions efficiently.",
    tech: ["C#", ".NET", "Windows Forms"],
    category: "Desktop App",
    gradient: "from-cyan-600/40 via-blue-600/25 to-indigo-600/30",
    github: "https://github.com/JainKushal556/PersonalExpenseCreditTracker",
    demo: "https://github.com/JainKushal556/PersonalExpenseCreditTracker",
  },
];

export const experiences = [
  {
    role: "Android Development Internship",
    company: "GIM",
    period: "1 Sep 2026 – 30 Sep 2026",
    mode: "Online (Remote)",
    points: [
      "Learned Android application development fundamentals using Kotlin.",
      "Worked hands-on with Android Studio and explored modern Android UI components.",
      "Gained practical exposure to the mobile application development lifecycle.",
    ],
    tags: ["Kotlin", "Android Studio", "Mobile UI"],
  },
  {
    role: "Machine Learning Internship",
    company: "Ramakrishna Mission Vidyamandira, Belur Math",
    period: "3 Months",
    mode: "Online (Remote)",
    points: [
      "Explored core machine learning concepts, algorithms, and Python data libraries.",
      "Practiced data analysis, model building, and performance evaluation techniques.",
      "Applied theoretical knowledge to practical ML problem statements.",
    ],
    tags: ["Python", "Machine Learning", "Data Analysis"],
  },
];

export const educationList = [
  {
    degree: "Bachelor of Computer Applications (BCA Hons.)",
    institution: "Panskura Banamali College (Autonomous)",
    university: "Vidyasagar University",
    period: "4th Year · 7th Semester (Expected 2027)",
    scoreLabel: "71% (Till 6th Sem)",
    scorePercent: 71,
    status: "Pursuing",
    details: [
      "Currently in 4th Year, 7th Semester under Vidyasagar University.",
      "Secured 71% aggregate up to the 6th Semester.",
    ],
    tags: ["BCA Hons.", "7th Sem", "4th Year", "71% Agg."],
  },
  {
    degree: "Higher Secondary (WBCHSE) – Bioscience",
    institution: "Sorrong Madhusudhan Vidyapith (H.S.)",
    university: "West Bengal Council of Higher Secondary Education",
    period: "March 2023",
    scoreLabel: "75%",
    scorePercent: 75,
    status: "Completed",
    details: [
      "Completed Class 12 (Higher Secondary) in the Bioscience stream.",
      "Achieved 75% marks in the WBCHSE Board Examination.",
    ],
    tags: ["WBCHSE", "Bioscience", "March 2023"],
  },
  {
    degree: "Matriculation / Madhyamik (WBBSE)",
    institution: "Sorrong Madhusudhan Vidyapith (H.S.)",
    university: "West Bengal Board of Secondary Education",
    period: "February 2022",
    scoreLabel: "92.85%",
    scorePercent: 92.85,
    status: "Completed",
    details: [
      "Completed Class 10 (Madhyamik) from Sorrong Madhusudhan Vidyapith (H.S.).",
      "Secured an outstanding 92.85% in the WBBSE Board Examination.",
    ],
    tags: ["WBBSE", "Madhyamik", "February 2022"],
  },
];
