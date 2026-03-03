import Image from 'next/image';
import Link from 'next/link';

interface ProjectCardProps {
  slug: string; // L'identifiant dans l'URL (ex: "projet-portfolio")
  title: string;
  shortDescription: string;
  imageUrl: string;
}

export default function ProjectCard({ slug, title, shortDescription, imageUrl }: ProjectCardProps) {
  return (
    <Link 
      href={`/projects/${slug}`}
      className="group flex flex-col bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-200 overflow-hidden"
    >
      {/* Conteneur de l'image */}
      <div className="relative h-56 w-full overflow-hidden bg-gray-100">
        <Image 
          src={imageUrl} 
          alt={`Image du projet ${title}`} 
          fill 
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>

      {/* Contenu texte */}
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
          {title}
        </h3>
        <p className="text-gray-600 text-sm line-clamp-3">
          {shortDescription}
        </p>
      </div>
    </Link>
  );
}