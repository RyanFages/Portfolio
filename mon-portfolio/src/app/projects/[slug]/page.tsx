import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import { SiGithub } from "react-icons/si";
import { projectsData } from '../../../data/projects';
import Badge from '../../../components/atoms/Badge';

export default async function ProjectDetailsPage({ params }: { params: Promise<{ slug: string }> }) {  
  const { slug } = await params; 
  const project = projectsData.find((p) => p.slug === slug);
  if (!project) {
    notFound();
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <Link href="/projects" className="inline-flex items-center gap-2 text-gray-500 hover:text-blue-600 mb-8 transition-colors">
        <ArrowLeft className="w-4 h-4" />
        Retour aux projets
      </Link>
      <div className="mb-8">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-4">{project.title}</h1>
        <div className="flex flex-wrap gap-2 my-4">
          {project.technologies.map((tech) => (
            <Badge key={tech}>{tech}</Badge>
          ))}
        </div>
      </div>
      <div className="relative w-full h-100 sm:h-125 rounded-2xl overflow-hidden mb-10 shadow-lg">
        <Image 
          src={project.imageUrl} 
          alt={`Aperçu du projet ${project.title}`} 
          fill 
          className="object-cover"
        />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">À propos de ce projet</h2>
          <p className="text-gray-600 leading-relaxed whitespace-pre-line">
            {project.fullDescription}
          </p>
        </div>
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