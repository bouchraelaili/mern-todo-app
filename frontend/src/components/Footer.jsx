import React from "react";
import { FaGithub, FaTwitter, FaLinkedin } from 'react-icons/fa';

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-base-100 border-t border-base-200 mt-auto">
      <div className="max-w-6xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <h3 className="font-bold text-lg mb-2">To-Do App</h3>
          <p className="text-sm opacity-70">
            Gérez vos tâches efficacement avec style et simplicité.
          </p>
        </div>

        <div>
          <h4 className="font-semibold mb-2">Liens Utiles</h4>
          <ul className="text-sm space-y-1 opacity-80">
            <li>Accueil</li>
            <li>À propos</li>
            <li>Contact</li>
            <li>Politique de confidentialité</li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-2">Ressources</h4>
          <ul className="text-sm space-y-1 opacity-80">
            <li>Documentation</li>
            <li>FAQ</li>
            <li>Blog</li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-2">Suivez-nous</h4>

          <div className="flex gap-3 text-lg">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:opacity-70 transition-opacity"
            >
              <FaGithub className="w-6 h-6" />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:opacity-70 transition-opacity"
            >
              <FaTwitter className="w-6 h-6" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:opacity-70 transition-opacity"
            >
              <FaLinkedin className="w-6 h-6" />
            </a>
          </div>
          <p className="text-xs opacity-70 mt-2">
            © {year} To-Do App. Tous droits réservés.
          </p>
        </div>
      </div>

      <div className="text-center text-xs opacity-60 py-4 border-t border-base-200">
        © {year} To-Do App. Tous droits réservés. — Réalisé avec Elaili Bouchra
      </div>
    </footer>
  );
};

export default Footer;
