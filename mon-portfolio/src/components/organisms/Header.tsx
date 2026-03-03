import Link from 'next/link';
import Logo from '../../components/atoms/Logo';

export default function Header() {
  return (
    <header className="w-full border-b border-gray-100 bg-white/80 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-5xl mx-auto px-4 py-4 flex justify-between items-center">
        
        {/* Logo Placeholder + Nom */}
        <Link href="/" className="flex items-center gap-3 text-xl font-bold text-gray-900 tracking-tight group">
          <Logo className="w-8 h-8 text-blue-600" />
          <span>Ryan FAGES<span className="text-blue-600">.</span></span>
        </Link>

        {/* Navigation */}
        <nav className="flex gap-6 font-medium">
          <Link href="/projects" className="text-gray-600 hover:text-blue-600 transition-colors duration-200">
            Projets
          </Link>
          <Link href="/competences" className="text-gray-600 hover:text-blue-600 transition-colors duration-200">
            Compétences
          </Link>
        </nav>

      </div>
    </header>
  );
}