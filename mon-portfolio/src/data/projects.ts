export interface Project {
  slug: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  imageUrl: string;
  technologies: string[];
  githubUrl?: string; // Le "?" signifie que ce champ est optionnel
  liveUrl?: string;
}

export const projectsData: Project[] = [
  {
    slug: 'portfolio-atomic-design',
    title: 'Portfolio Web',
    shortDescription: 'Création de mon portfolio personnel en utilisant Next.js, Tailwind CSS et la méthodologie Atomic Design.',
    fullDescription: 'Ce projet est mon portfolio personnel. Il a été conçu pour mettre en valeur mes compétences en développement front-end. J\'ai choisi d\'utiliser la méthodologie Atomic Design pour structurer mes composants React de manière évolutive et maintenable. Le site est statiquement généré via Next.js pour des performances optimales et hébergé sur Vercel.',
    imageUrl: '/images/projects/portfolio-accueil.jpg',
    technologies: ['Next.js', 'React', 'Tailwind CSS', 'TypeScript'],
    githubUrl: 'https://github.com/RyanFages/Portfolio.git',
    liveUrl: 'https://www.ryanfages.fr/'
  }
];