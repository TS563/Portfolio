
const buildingDataMain = {
  "Main Building": {
    title: "Welcome",
    details: [
      "Hi, I’m Tanish Sharma 👋",
      "A passionate Software Engineer 👩‍💻 specializing in Full-Stack Development and AI-driven solutions.",
      "I enjoy building interactive web experiences, intelligent systems, and scalable applications.",
      "Click around to explore my work, skills, and journey 🚀",
    ],
  },

  "Work Experience": {
  title: "Work Experience",
  details: [
    {
      heading: "FullStack Developer Intern — IBM || Jul 2023 - Aug 2023 ",
      description: "Built responsive web interfaces and optimized frontend performance.",
    },
    {
      heading: "Web Developer & AI Integration Intern — RedGrape Technologies || Jan 2025 - Apr 2025",
      description: "Developed AI-powered features and automated data workflows.",
    },
  ],
},


  "Skills": {
    title: "Skills",
    details: [
      "Frontend: React, Next.js, HTML, CSS, JavaScript",
      "Backend: Node.js, Express, FastAPI",
      "AI & ML: Python, OpenCV, TensorFlow, MediaPipe",
      "Tools: Git, MongoDB, REST APIs, Webhooks, Spline, N8N",
    ],
  },

  "Projects": {
  title: "Projects",
  details: [
    {
      heading: "AI-Based Employee Monitoring System",
      description: "Real-time posture and activity detection using computer vision.",
    },
    {
      heading: "MERN Movie Reviewing Platform",
      description: "Full-stack application with authentication and CRUD features.",
    },
    {
      heading: "AI Automation Workflows",
      description: "End-to-end automation using n8n and OpenAI APIs.",
    },
    {
      heading: "RAG based ChatBot",
      description: "Build a AI chatbot that fetches information from stored documents and uses it to generate meaningful responses.",
    },

  ],
},


  "Education": {
  title: "Education",
  details: [
    {
      heading: "B.Tech in Artificial Intelligence & Machine Learning || Jun 2021- Jul 2025",
      description: "Guru Gobind Singh Indraprastha University (GGSIPU)",
    },
  ],
},


  "Achievements": {
    title: "Achievements",
    details: [
      "GSoC 2026 Aspirant",
      "Active Open Source Contributor",
      "97% Score in AI Web Development Internship Project",
      "NCC ‘B’ Certificate Holder",
    ],
  },

  "Contact": {
    title: "Contact",
    details: [
      "Let’s connect and build something impactful together.",
      "📧 Email:- tanish.ksharma424@gmail.com",
      "💼 LinkedIn:- tanish-sharma-a314a6277",
      "💻 GitHub:- TS563",
    ],
  },
};


const nameVariations = {
  "main building": "Main Building",
  "workexperience": "Work Experience",
  "work experience": "Work Experience",
  "skills": "Skills",
  "projects": "Projects",
  "education": "Education",
  "achievements": "Achievements",
  "contact": "Contact",
};


export const buildingData = {
  ...buildingDataMain,
};


Object.entries(nameVariations).forEach(([variant, mainKey]) => {
  if (buildingDataMain[mainKey]) {
    buildingData[variant] = buildingDataMain[mainKey];
  }
});
