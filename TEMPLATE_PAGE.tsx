'use client'

import Link from 'next/link'
import { Target, ArrowRight, CheckCircle } from 'lucide-react'

/**
 * TEMPLATE POUR CRÉER UNE PAGE PILIER
 * 
 * Instructions :
 * 1. Copiez ce fichier dans le dossier approprié (ex: app/gestion-projet/page.tsx)
 * 2. Remplacez :
 *    - [TITRE_PAGE] par le titre (ex: "Gestion de Projet Digital")
 *    - [DESCRIPTION] par la description
 *    - [ICONE] par l'icône appropriée (voir lucide-react)
 *    - Ajoutez votre contenu spécifique
 */

export default function TemplatePage() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 via-white to-secondary-50 section-padding">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center space-x-2 bg-primary-100 text-primary-700 px-4 py-2 rounded-full mb-6">
              <Target className="w-5 h-5" />
              <span className="font-semibold">[CATÉGORIE]</span>
            </div>
            <h1 className="font-display font-bold text-5xl md:text-6xl text-gray-900 mb-6">
              [TITRE_PAGE]
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              [DESCRIPTION DE LA PAGE]
            </p>
            <Link href="/contact" className="btn-primary inline-flex items-center">
              Discuter de votre projet
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Ce que je fais */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <h2 className="font-display font-bold text-4xl text-center mb-12">
            Ce que je fais
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: 'Compétence 1',
                description: 'Description de la compétence',
              },
              {
                title: 'Compétence 2',
                description: 'Description de la compétence',
              },
              {
                title: 'Compétence 3',
                description: 'Description de la compétence',
              },
              // Ajoutez d'autres compétences
            ].map((item, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-gray-50 to-white p-6 rounded-xl border border-gray-200 hover:shadow-lg transition-shadow"
              >
                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-4">
                  <Target className="w-6 h-6 text-primary-600" />
                </div>
                <h3 className="font-display font-bold text-xl mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cas d'usage */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <h2 className="font-display font-bold text-4xl text-center mb-4">
            Cas d'usage concrets
          </h2>
          <p className="text-xl text-gray-600 text-center mb-12 max-w-3xl mx-auto">
            Des solutions qui résolvent de vrais problèmes
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                title: 'Cas d\'usage 1',
                description: 'Description du cas d\'usage',
                impact: 'Impact mesurable',
              },
              {
                title: 'Cas d\'usage 2',
                description: 'Description du cas d\'usage',
                impact: 'Impact mesurable',
              },
              // Ajoutez d'autres cas d'usage
            ].map((item, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-xl border border-gray-200 card-hover"
              >
                <div className="flex items-start space-x-3 mb-4">
                  <CheckCircle className="w-6 h-6 text-primary-500 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-display font-bold text-xl mb-2">{item.title}</h3>
                    <p className="text-gray-600 mb-3">{item.description}</p>
                    <div className="inline-block bg-primary-50 text-primary-700 px-4 py-2 rounded-lg text-sm font-semibold">
                      ✨ {item.impact}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projets phares (optionnel) */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <h2 className="font-display font-bold text-4xl text-center mb-12">
            Projets phares
          </h2>
          <div className="space-y-8 max-w-5xl mx-auto">
            {/* Ajoutez vos projets ici en copiant le format de la page ia-data */}
            <div className="bg-gradient-to-br from-primary-50 to-white p-8 rounded-2xl border border-primary-100">
              <h3 className="font-display font-bold text-3xl mb-2">Nom du Projet</h3>
              <p className="text-primary-600 font-semibold mb-4">Contexte du projet</p>
              <p className="text-gray-700 mb-6">Description détaillée du projet...</p>
              <div className="grid grid-cols-3 gap-4">
                <div className="bg-white p-4 rounded-lg border border-primary-200">
                  <div className="text-2xl font-bold text-primary-600">Chiffre</div>
                  <div className="text-sm text-gray-600">Métrique</div>
                </div>
                {/* Ajoutez d'autres métriques */}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-gradient-to-br from-primary-500 to-secondary-600 text-white">
        <div className="container-custom text-center">
          <h2 className="font-display font-bold text-4xl mb-6">
            Prêt à démarrer ?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Discutons de vos besoins et objectifs
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center bg-white text-primary-600 px-8 py-4 rounded-lg font-bold text-lg hover:shadow-2xl hover:scale-105 transition-all duration-300"
          >
            Réserver une consultation
            <ArrowRight className="ml-2 w-6 h-6" />
          </Link>
        </div>
      </section>
    </div>
  )
}
