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
    imageUrl: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=1200&auto=format&fit=crop',
    technologies: ['Next.js', 'React', 'Tailwind CSS', 'TypeScript'],
    githubUrl: 'https://github.com/TonPseudo/mon-portfolio',
    liveUrl: 'https://mon-portfolio.vercel.app'
  },
  {
    slug: 'application-meteo',
    title: 'App Météo React',
    shortDescription: 'Une application météo en temps réel connectée à une API externe. Permet de chercher la météo de n\'importe quelle ville.',
    fullDescription: 'Une Single Page Application (SPA) qui permet aux utilisateurs de consulter la météo actuelle et les prévisions sur 5 jours pour n\'importe quelle ville du monde. Les données sont récupérées via l\'API OpenWeatherMap. L\'interface inclut un mode sombre et gère les erreurs de saisie.',
    imageUrl: 'https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?q=80&w=1200&auto=format&fit=crop',
    technologies: ['React', 'API REST', 'CSS Modules'],
    githubUrl: 'https://github.com/TonPseudo/app-meteo'
  },
  {
    slug: 'application-meteo',
    title: 'App Météo React',
    shortDescription: 'Une application météo en temps réel connectée à une API externe. Permet de chercher la météo de n\'importe quelle ville.',
    fullDescription: 'Une Single Page Application (SPA) qui permet aux utilisateurs de consulter la météo actuelle et les prévisions sur 5 jours pour n\'importe quelle ville du monde. Les données sont récupérées via l\'API OpenWeatherMap. L\'interface inclut un mode sombre et gère les erreurs de saisie.',
    imageUrl: 'https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?q=80&w=1200&auto=format&fit=crop',
    technologies: ['React', 'API REST', 'CSS Modules'],
    githubUrl: 'https://github.com/TonPseudo/app-meteo'
  },
  {
    slug: 'application-meteo',
    title: 'App Météo React',
    shortDescription: 'Une application météo en temps réel connectée à une API externe. Permet de chercher la météo de n\'importe quelle ville.',
    fullDescription: 'Une Single Page Application (SPA) qui permet aux utilisateurs de consulter la météo actuelle et les prévisions sur 5 jours pour n\'importe quelle ville du monde. Les données sont récupérées via l\'API OpenWeatherMap. L\'interface inclut un mode sombre et gère les erreurs de saisie.',
    imageUrl: 'https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?q=80&w=1200&auto=format&fit=crop',
    technologies: ['React', 'API REST', 'CSS Modules'],
    githubUrl: 'https://github.com/TonPseudo/app-meteo'
  },
  {
    slug: 'application-meteo',
    title: 'App Météo React',
    shortDescription: 'Une application météo en temps réel connectée à une API externe. Permet de chercher la météo de n\'importe quelle ville.',
    fullDescription: 'Une Single Page Application (SPA) qui permet aux utilisateurs de consulter la météo actuelle et les prévisions sur 5 jours pour n\'importe quelle ville du monde. Les données sont récupérées via l\'API OpenWeatherMap. L\'interface inclut un mode sombre et gère les erreurs de saisie.',
    imageUrl: 'https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?q=80&w=1200&auto=format&fit=crop',
    technologies: ['React', 'API REST', 'CSS Modules'],
    githubUrl: 'https://github.com/TonPseudo/app-meteo'
  },
  {
    slug: 'application-meteo',
    title: 'App Météo React',
    shortDescription: 'Une application météo en temps réel connectée à une API externe. Permet de chercher la météo de n\'importe quelle ville.',
    fullDescription: 'Une Single Page Application (SPA) qui permet aux utilisateurs de consulter la météo actuelle et les prévisions sur 5 jours pour n\'importe quelle ville du monde. Les données sont récupérées via l\'API OpenWeatherMap. L\'interface inclut un mode sombre et gère les erreurs de saisie.',
    imageUrl: 'https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?q=80&w=1200&auto=format&fit=crop',
    technologies: ['React', 'API REST', 'CSS Modules'],
    githubUrl: 'https://github.com/TonPseudo/app-meteo'
  },
  {
    slug: 'application-meteo',
    title: 'App Météo React',
    shortDescription: 'Une application météo en temps réel connectée à une API externe. Permet de chercher la météo de n\'importe quelle ville.',
    fullDescription: 'Une Single Page Application (SPA) qui permet aux utilisateurs de consulter la météo actuelle et les prévisions sur 5 jours pour n\'importe quelle ville du monde. Les données sont récupérées via l\'API OpenWeatherMap. L\'interface inclut un mode sombre et gère les erreurs de saisie.',
    imageUrl: 'https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?q=80&w=1200&auto=format&fit=crop',
    technologies: ['React', 'API REST', 'CSS Modules'],
    githubUrl: 'https://github.com/TonPseudo/app-meteo'
  },
  {
    slug: 'application-meteo',
    title: 'App Météo React',
    shortDescription: 'Une application météo en temps réel connectée à une API externe. Permet de chercher la météo de n\'importe quelle ville.',
    fullDescription: 'Une Single Page Application (SPA) qui permet aux utilisateurs de consulter la météo actuelle et les prévisions sur 5 jours pour n\'importe quelle ville du monde. Les données sont récupérées via l\'API OpenWeatherMap. L\'interface inclut un mode sombre et gère les erreurs de saisie.',
    imageUrl: 'https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?q=80&w=1200&auto=format&fit=crop',
    technologies: ['React', 'API REST', 'CSS Modules'],
    githubUrl: 'https://github.com/TonPseudo/app-meteo'
  },
  {
    slug: 'application-meteo',
    title: 'App Météo React',
    shortDescription: 'Une application météo en temps réel connectée à une API externe. Permet de chercher la météo de n\'importe quelle ville.',
    fullDescription: 'Une Single Page Application (SPA) qui permet aux utilisateurs de consulter la météo actuelle et les prévisions sur 5 jours pour n\'importe quelle ville du monde. Les données sont récupérées via l\'API OpenWeatherMap. L\'interface inclut un mode sombre et gère les erreurs de saisie.',
    imageUrl: 'https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?q=80&w=1200&auto=format&fit=crop',
    technologies: ['React', 'API REST', 'CSS Modules'],
    githubUrl: 'https://github.com/TonPseudo/app-meteo'
  }
];