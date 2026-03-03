import Title from '../atoms/Title';
import Button from '../atoms/Button';

export default function Hero() {
  return (
    <section className="flex flex-col items-center justify-center min-h-[80vh] text-center px-4">
      <Title>Bonjour, je suis Ryan</Title>
      
      <p className="mt-6 text-lg text-gray-600 max-w-2xl">
        Bienvenue sur mon portfolio. Je suis développeur web et je conçois des applications modernes, performantes et accessibles. Découvrez mon travail et mon parcours !
      </p>
      
      <div className="mt-10 flex flex-col sm:flex-row gap-4">
        <Button href="/projects" variant="primary">
          Voir mes projets
        </Button>
        <Button href="/competences" variant="secondary">
          Mes compétences
        </Button>
      </div>
    </section>
  );
}