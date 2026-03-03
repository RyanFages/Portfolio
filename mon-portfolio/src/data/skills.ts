export interface SkillCategory {
  title: string;
  description: string;
  skills: string[];
}

export const skillsData: SkillCategory[] = [
  {
    title: "Front-end",
    description: "Création d'interfaces utilisateur interactives, fluides et responsives.",
    skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "HTML5", "CSS3"]
  },
  {
    title: "Back-end",
    description: "Développement de la logique serveur, d'API et gestion des bases de données.",
    skills: ["Node.js", "Express", "PostgreSQL", "MongoDB", "REST API"]
  },
  {
    title: "Outils & Workflow",
    description: "Les outils que j'utilise au quotidien pour concevoir, versionner et déployer.",
    skills: ["Git", "GitHub", "Vercel", "Figma", "VS Code", "Postman"]
  }
];