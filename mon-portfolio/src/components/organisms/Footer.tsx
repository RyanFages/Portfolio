// src/components/organisms/Footer.tsx
import Link from "next/link";
import { SiGithub, SiX } from "react-icons/si";
import { FaLinkedinIn } from "react-icons/fa";

export default function Footer() {
    return (
        <footer className="w-full border-t border-gray-100 bg-gray-50 mt-auto">
            <div className="max-w-5xl mx-auto px-4 py-8 flex flex-col md:flex-row justify-between items-center gap-4">
                <p className="text-sm text-gray-500">
                    © {new Date().getFullYear()} FAGES Ryan. Tous droits
                    réservés.
                </p>

                {/* Liens Réseaux Sociaux avec Simple Icons */}
                <div className="flex gap-6 text-gray-500">
                    <Link
                        href="https://github.com/RyanFages"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Mon profil GitHub"
                        className="hover:text-gray-900 transition-colors duration-200"
                    >
                        <SiGithub className="w-5 h-5" />
                    </Link>

                    <Link
                        href="https://linkedin.com/in/TonProfil"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Mon profil LinkedIn"
                        className="hover:text-blue-600 transition-colors duration-200"
                    >
                        <FaLinkedinIn className="w-5 h-5" />
                    </Link>

                    <Link
                        href="https://twitter.com/TonProfil"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Mon profil X (Twitter)"
                        className="hover:text-gray-900 transition-colors duration-200"
                    >
                        <SiX className="w-5 h-5" />
                    </Link>
                </div>
            </div>
        </footer>
    );
}
