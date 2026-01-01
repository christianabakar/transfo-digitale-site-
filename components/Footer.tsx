import Link from 'next/link'
import { Linkedin, Github, Mail, MapPin, Phone } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* À propos */}
          <div>
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-lg flex items-center justify-center text-white font-bold text-xl">
                CK
              </div>
              <div className="font-display font-bold text-xl text-white">
                Christian Koffi
              </div>
            </div>
            <p className="text-sm leading-relaxed mb-6">
              Expert en transformation digitale, . 
              Spécialisé dans l'accompagnement des entreprises vers l'excellence digitale.
            </p>
            <div className="flex space-x-4">
              <a
                href="www.linkedin.com/in/christian-tankeu"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-800 hover:bg-primary-600 rounded-lg flex items-center justify-center transition-colors duration-300"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="https://github.com/christianabakar"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-800 hover:bg-primary-600 rounded-lg flex items-center justify-center transition-colors duration-300"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="mailto:contact@christiankoffi.tech"
                className="w-10 h-10 bg-gray-800 hover:bg-primary-600 rounded-lg flex items-center justify-center transition-colors duration-300"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Expertise */}
          <div>
            <h3 className="font-display font-bold text-white text-lg mb-6">
              Expertise
            </h3>
            <ul className="space-y-3">
              <li>
                <Link href="/gestion-projet" className="hover:text-primary-400 transition-colors">
                  Gestion de Projet
                </Link>
              </li>
              <li>
                <Link href="/ia-data" className="hover:text-primary-400 transition-colors">
                  IA & Data
                </Link>
              </li>
              <li>
                <Link href="/experience-client" className="hover:text-primary-400 transition-colors">
                  Expérience Client
                </Link>
              </li>
              <li>
                <Link href="/conduite-changement" className="hover:text-primary-400 transition-colors">
                  Conduite du Changement
                </Link>
              </li>
              <li>
                <Link href="/formation" className="hover:text-primary-400 transition-colors">
                  Formation
                </Link>
              </li>
              <li>
                <Link href="/excellence-operationnelle" className="hover:text-primary-400 transition-colors">
                  Excellence Opérationnelle
                </Link>
              </li>
            </ul>
          </div>

          {/* Ressources */}
          <div>
            <h3 className="font-display font-bold text-white text-lg mb-6">
              Ressources
            </h3>
            <ul className="space-y-3">
              <li>
                <Link href="/blog" className="hover:text-primary-400 transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/realisations" className="hover:text-primary-400 transition-colors">
                  Études de Cas
                </Link>
              </li>
              <li>
                <Link href="/ressources" className="hover:text-primary-400 transition-colors">
                  Guides & Templates
                </Link>
              </li>
              <li>
                <Link href="/a-propos" className="hover:text-primary-400 transition-colors">
                  À Propos
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-primary-400 transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display font-bold text-white text-lg mb-6">
              Contact
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-primary-500 flex-shrink-0 mt-1" />
                <span className="text-sm">
                  Abidjan, Côte d'Ivoire
                </span>
              </li>
              <li className="flex items-start space-x-3">
                <Mail className="w-5 h-5 text-primary-500 flex-shrink-0 mt-1" />
                <a
                  href="mailto:contact@christiankoffi.tech"
                  className="text-sm hover:text-primary-400 transition-colors"
                >
                  abakar.christian@consultech.tech
                </a>
              </li>
              <li className="flex items-start space-x-3">
                <Phone className="w-5 h-5 text-primary-500 flex-shrink-0 mt-1" />
                <span className="text-sm">
                  +225 07 78 51 74 42/
                  +225 07 02 07 19 90
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-gray-400">
            © {currentYear} Christian NDZUNE. Tous droits réservés.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link href="/mentions-legales" className="text-sm text-gray-400 hover:text-primary-400 transition-colors">
              Mentions Légales
            </Link>
            <Link href="/confidentialite" className="text-sm text-gray-400 hover:text-primary-400 transition-colors">
              Confidentialité
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
