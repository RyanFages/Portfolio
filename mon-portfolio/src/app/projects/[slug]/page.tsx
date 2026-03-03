// src/app/projets/[slug]/page.tsx
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import { SiGithub } from "react-icons/si";
import { projectsData } from '../../../data/projects';
import Badge from '../../../components/atoms/Badge';

export default function ProjectDetailsPage({ params }: { params: { slug: string } }) {
  // 1. Chercher le projet dans nos données
  const project = projectsData.find((p) => p.slug === params.slug);

  // 2. Si le projet n'est pas trouvé, on déclenche une page 404
  if (!project) {
    notFound();
  }

  // 3. Afficher les détails du projet
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <Link href="/projets" className="inline-flex items-center gap-2 text-gray-500 hover:text-blue-600 mb-8 transition-colors">
        <ArrowLeft className="w-4 h-4" />
        Retour aux projets
      </Link>

      {/* En-tête du projet */}
      <div className="mb-8">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-4">{project.title}</h1>
        
        {/* Liste des technologies */}
        <div className="flex flex-wrap gap-2 my-4">
          {project.technologies.map((tech) => (
            <Badge key={tech}>{tech}</Badge>
          ))}
        </div>
      </div>

      {/* Image principale */}
      <div className="relative w-full h-[400px] sm:h-[500px] rounded-2xl overflow-hidden mb-10 shadow-lg">
        <Image 
          src={project.imageUrl} 
          alt={`Aperçu du projet ${project.title}`} 
          fill 
          className="object-cover"
        />
      </div>

      {/* Contenu et Liens */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        
        {/* Description longue */}
        <div className="lg:col-span-2">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">À propos de ce projet</h2>
          {/* whitespace-pre-line permet de respecter les sauts de ligne de ta description */}
          <p className="text-gray-600 leading-relaxed whitespace-pre-line">
            {project.fullDescription}
          </p>
        </div>

        {/* Liens externes (Sidebar) */}
        <div className="bg-gray-50 p-6 rounded-2xl h-fit border border-gray-100">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Liens utiles</h3>
          <div className="flex flex-col gap-4">
            
            {project.githubUrl && (
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-gray-700 hover:text-gray-900 font-medium transition-colors">
                <SiGithub className="w-5 h-5" />
                Code source
              </a>
            )}
            
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium transition-colors">
                <ExternalLink className="w-5 h-5" />
                Voir le site en direct
              </a>
            )}
            
          </div>
        </div>

      </div>
    </div>
  );
}