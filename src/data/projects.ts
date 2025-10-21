 

export interface Project {
  id: number;
  title: string;
  description: string;
  techStack: string[];
  github: string;
  demo?: string;
  highlights?: string[];
}

export const projects: Project[] = [
  {
    id: 1,
    title: "Hello AI – AI Content Generator",
    description: "Developed full-stack AI platform to generate social media content (Twitter, LinkedIn, Instagram) using Gemini AI. Integrated Clerk authentication, Stripe payments, and a points-based content system. Designed a sleek, mobile-responsive UI with user-friendly interactions and smooth content flow.",
    techStack: ["Next.js 15", "PostgreSQL (Neon)", "Drizzle ORM", "Clerk", "Stripe", "Mailtrap", "Gemini AI"],
    github: "https://github.com/biswajit-sarkar-007/hello_ai_01.git",
    demo: "https://hello-ai-01.vercel.app/",
    highlights: ["45+ users in the first week", "Positive feedback for responsive UI and intuitive UX"]
  },
  {
    id: 2,
    title: "BudgetBee – Expense Tracker",
    description: "Built a full-stack expense tracker with secure authentication, responsive design, and light/dark mode. Integrated AI-powered insights to analyze spending patterns and improve financial decision-making. Implemented interactive data visualizations using Chart.js for clear expense tracking.",
    techStack: ["Next.js", "TypeScript", "Prisma", "Clerk", "OpenrouterAI API", "Chart.js"],
    github: "https://github.com/biswajit-sarkar-007/BudgetBee.git",
    demo: "https://budget-bee-three.vercel.app/"
  },
  {
    id: 3,
    title: "HireLens-AI – AI Resume Analyzer",
    description: "Built an AI-powered resume analyzer with ATS checks, content feedback, and real-time PDF parsing in a secure, responsive web app. Provides actionable insights to improve resume quality and compatibility with applicant tracking systems.",
    techStack: ["React", "TypeScript", "Tailwind CSS", "PDF.js", "puter.com"],
    github: "https://github.com/biswajit-sarkar-007/HireLens-AI.git",
    demo: "https://hire-lens-ai-01.vercel.app/"
  },
     {
    id: 3,
    title: "MacOS",
    description: "This is the MacOS design i want to try to replicate in the my deisgn",
    
    github: "https://github.com/biswajit-sarkar-007",
    demo: "https://mac-os-01.vercel.app/",
    techStack : [ "TypeScript"  ,"Tailwind CSS", "React Js", "Next Js" ]
  },
   {
    id: 4,
    title: "Frontend Project",
    description: "its an game based webiste just in frontend part",
    
    github: "https://github.com/biswajit-sarkar-007/frontend-project.git",
    demo: "https://frontend-project-eight-flame.vercel.app/",
    techStack: [ "Tailwind CSS", "TypeScript" , "React Js", "JavaScript"]
  },
   {
    id: 5,
    title: "MedIQ",
    description: "MedIQ combines medical expertise with AI to provide reliable symptom analysis",
    
    github: "https://github.com/biswajit-sarkar-007/MedIQ",
    demo: "https://med-iq.vercel.app/",
    techStack: [ "Tailwind CSS", "TypeScript" , "MongoDB", "Gemini API"]
  },
  {
    id: 7,
    title: "FinWise",
    description: "A flask based Finanace management app",
    github: "https://github.com/biswajit-sarkar-007/FineWise.git",
    demo: "https://finewise-mgfd.onrender.com/login",
    techStack: ["Python","HTML","CSS"]
  },
  {
    id: 7,
    title: "CareerPilot",
    description: "AI powered resumes.Real interviews simulations.",
    github: "https://github.com/biswajit-sarkar-007/CareerPilot.git",
    demo: "https://career-pilot-gray.vercel.app/",
    techStack: ["React", "Tailwind CSS"]
  },
];