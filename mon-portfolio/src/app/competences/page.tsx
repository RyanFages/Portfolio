import SkillCategoryCard from '../../components/molecules/SkillCategoryCard';
import { skillsData } from '../../data/skills';

export default function CompetencesPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      {/* En-tête de la page */}
      <div className="mb-10">
        <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight mb-4">Mes Compétences</h1>
        <p className="text-lg text-gray-600">
          Voici un aperçu des technologies et outils avec lesquels je travaille pour donner vie à mes projets.
        </p>
      </div>

      {/* Grille des catégories */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {skillsData.map((category) => (
          <SkillCategoryCard 
            key={category.title}
            title={category.title}
            description={category.description}
            skills={category.skills}
          />
        ))}
      </div>
    </div>
  );
}