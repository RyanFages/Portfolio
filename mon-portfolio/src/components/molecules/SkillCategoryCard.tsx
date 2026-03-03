import Badge from '../atoms/Badge';

interface SkillCategoryCardProps {
  title: string;
  description: string;
  skills: string[];
}

export default function SkillCategoryCard({ title, description, skills }: SkillCategoryCardProps) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-200 p-8 flex flex-col h-full">
      <h2 className="text-2xl font-bold text-gray-900 mb-3">{title}</h2>
      
      {/* flex-grow permet à la description de prendre l'espace disponible et de pousser les badges vers le bas */}
      <p className="text-gray-600 mb-8 flex-grow">
        {description}
      </p>
      
      {/* Conteneur des badges */}
      <div className="flex flex-wrap gap-2 mt-auto">
        {skills.map((skill) => (
          <Badge key={skill}>{skill}</Badge>
        ))}
      </div>
    </div>
  );
}