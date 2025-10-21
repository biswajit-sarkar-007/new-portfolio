export interface SkillCategory {
  category: string;
  skills: string[];
  icon?: string;
}

export const skillCategories: SkillCategory[] = [
  {
    category: "Languages",
    skills: ["JavaScript", "TypeScript", "HTML5", "CSS "]
  },
  {
    category: "Frameworks",
    skills: ["React.js", "Next.js", "Tailwind CSS" ]
  },
  {
    category: "Backend & Database",
    skills: ["Node.js", "Express", "MongoDB", "Firebase", "Prisma"]
  },
  {
    category: "Tools",
    skills: ["Git/GitHub", "Postman", "Docker", "Figma"]
  },
  {
    category: "Platforms",
    skills: [  "Vercel", "Render"]
  }
];