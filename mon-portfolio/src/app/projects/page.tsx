import ProjectCard from '../../components/molecules/ProjectCard';
import { projectsData } from '../../data/projects';

export default function ProjetsPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <div className="mb-10">
        <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight mb-4">Mes Projets</h1>
        <p className="text-lg text-gray-600">Découvrez une sélection de mes réalisations récentes.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projectsData.map((project) => (
          <ProjectCard 
            key={project.slug}
            slug={project.slug}
            title={project.title}
            shortDescription={project.shortDescription}
            imageUrl={project.imageUrl}
          />
        ))}
      </div>
    </div>
  );
}