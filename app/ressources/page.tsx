'use client'

import Link from 'next/link'
import { Download, FileText, BookOpen, Code, CheckSquare, Calculator, ArrowRight, Star, Users, TrendingUp } from 'lucide-react'

export default function Ressources() {
  const ressources = [
    {
      id: 1,
      title: "Checklist Data Quality",
      description: "Liste complète de vérification pour garantir la qualité de vos données avant et après migration.",
      type: "PDF",
      icon: CheckSquare,
      size: "2.3 MB",
      downloads: "340",
      color: "blue",
      tags: ["Data Quality", "ETL", "Best Practices"],
      isPremium: false
    },
    {
      id: 2,
      title: "Template ROI Projet IA",
      description: "Calculez le retour sur investissement de vos projets d'Intelligence Artificielle avec ce template Excel prêt à l'emploi.",
      type: "XLSX",
      icon: Calculator,
      size: "1.8 MB",
      downloads: "520",
      color: "green",
      tags: ["IA", "ROI", "Business Case"],
      isPremium: false
    },
    {
      id: 3,
      title: "Guide Migration Cloud",
      description: "Guide complet en 50 pages pour réussir votre migration vers Azure ou AWS. Méthodologie étape par étape.",
      type: "PDF",
      icon: FileText,
      size: "5.1 MB",
      downloads: "680",
      color: "purple",
      tags: ["Cloud", "Migration", "Azure", "AWS"],
      isPremium: true
    },
    {
      id: 4,
      title: "Framework Conduite du Changement",
      description: "Méthodologie ADKAR adaptée au contexte africain avec templates de communication et plan d'accompagnement.",
      type: "PDF",
      icon: FileText,
      size: "3.2 MB",
      downloads: "290",
      color: "orange",
      tags: ["Change Management", "ADKAR", "Formation"],
      isPremium: false
    },
    {
      id: 5,
      title: "Calculateur Coûts Cloud",
      description: "Estimez et optimisez vos dépenses Azure et AWS. Compare les offres et identifie les économies possibles.",
      type: "XLSX",
      icon: Calculator,
      size: "2.5 MB",
      downloads: "410",
      color: "cyan",
      tags: ["Cloud", "FinOps", "Optimisation"],
      isPremium: false
    },
    {
      id: 6,
      title: "Glossaire IA/Data pour Non-Tech",
      description: "Plus de 200 termes techniques expliqués simplement pour faciliter la communication avec les équipes métier.",
      type: "PDF",
      icon: BookOpen,
      size: "1.2 MB",
      downloads: "850",
      color: "pink",
      tags: ["IA", "Data", "Glossaire", "Vulgarisation"],
      isPremium: false
    },
    {
      id: 7,
      title: "Code Template : Agent IA Scraping",
      description: "Code Python complet pour créer un agent IA autonome avec Ollama et Llama. Prêt à personnaliser.",
      type: "ZIP",
      icon: Code,
      size: "450 KB",
      downloads: "180",
      color: "indigo",
      tags: ["Python", "LLM", "Ollama", "Scraping"],
      isPremium: true
    },
    {
      id: 8,
      title: "Template Dashboard PowerBI",
      description: "5 dashboards PowerBI professionnels personnalisables pour vos KPIs business (Ventes, Stock, RH, Finance).",
      type: "PBIX",
      icon: TrendingUp,
      size: "8.7 MB",
      downloads: "310",
      color: "yellow",
      tags: ["PowerBI", "Dashboard", "BI", "KPIs"],
      isPremium: true
    },
    {
      id: 9,
      title: "Checklist Sécurité Cloud",
      description: "100+ points de contrôle pour sécuriser vos environnements Azure et AWS selon les standards RGPD.",
      type: "PDF",
      icon: CheckSquare,
      size: "2.1 MB",
      downloads: "270",
      color: "red",
      tags: ["Sécurité", "Cloud", "RGPD", "Compliance"],
      isPremium: false
    }
  ]

  const categories = [
    "Toutes les ressources",
    "Guides & eBooks",
    "Templates",
    "Checklists",
    "Code & Scripts",
    "Outils"
  ]

  return (
    <div className="pt-24">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 py-20">
        <div className="container-wide max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center space-x-2 bg-white shadow-md px-6 py-3 rounded-full mb-8">
            <Download className="w-5 h-5 text-primary-500" />
            <span className="font-semibold bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">
              Ressources Gratuites
            </span>
          </div>
          
          <h1 className="font-display font-bold text-5xl md:text-6xl text-gray-900 mb-6 leading-tight">
            Outils et ressources pour <span className="bg-gradient-to-r from-primary-500 via-secondary-500 to-accent-500 bg-clip-text text-transparent">accélérer</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-700 mb-8 leading-relaxed">
            Templates, checklists, guides et code prêts à l'emploi pour vos projets 
            de transformation digitale, IA et Cloud.
          </p>

          <div className="flex flex-wrap justify-center gap-6 mb-8">
            <div className="bg-white px-6 py-3 rounded-full shadow-md">
              <span className="font-bold text-2xl text-primary-600">2500+</span>
              <span className="text-gray-600 ml-2">Téléchargements</span>
            </div>
            <div className="bg-white px-6 py-3 rounded-full shadow-md">
              <span className="font-bold text-2xl text-green-600">100%</span>
              <span className="text-gray-600 ml-2">Gratuit</span>
            </div>
            <div className="bg-white px-6 py-3 rounded-full shadow-md">
              <span className="font-bold text-2xl text-purple-600">9</span>
              <span className="text-gray-600 ml-2">Ressources</span>
            </div>
          </div>
        </div>
      </section>

      {/* Filtres */}
      <section className="section-padding bg-white">
        <div className="container-wide">
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category, index) => (
              <button 
                key={index}
                className={`px-6 py-3 rounded-lg font-semibold transition-colors ${
                  index === 0 
                    ? 'bg-primary-600 text-white hover:bg-primary-700' 
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Ressources Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {ressources.map((ressource) => {
              const IconComponent = ressource.icon
              return (
                <div key={ressource.id} className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden card-hover">
                  {/* Header avec icône */}
                  <div className={`p-6 bg-gradient-to-br from-${ressource.color}-50 to-white`}>
                    <div className="flex items-start justify-between mb-4">
                      <div className={`w-14 h-14 bg-${ressource.color}-100 rounded-xl flex items-center justify-center`}>
                        <IconComponent className={`w-7 h-7 text-${ressource.color}-600`} />
                      </div>
                      {ressource.isPremium && (
                        <span className="px-3 py-1 bg-gradient-to-r from-yellow-400 to-orange-400 text-white rounded-full text-xs font-bold flex items-center space-x-1">
                          <Star className="w-3 h-3" />
                          <span>Premium</span>
                        </span>
                      )}
                    </div>
                    
                    <h3 className="font-display font-bold text-xl text-gray-900 mb-2">
                      {ressource.title}
                    </h3>
                  </div>

                  <div className="p-6">
                    <p className="text-gray-600 mb-4 line-clamp-3">
                      {ressource.description}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {ressource.tags.slice(0, 3).map((tag, index) => (
                        <span key={index} className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs">
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Meta */}
                    <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                      <div className="flex items-center space-x-4">
                        <span className="font-semibold">{ressource.type}</span>
                        <span>•</span>
                        <span>{ressource.size}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Download className="w-4 h-4" />
                        <span>{ressource.downloads}</span>
                      </div>
                    </div>

                    {/* Bouton téléchargement */}
                    <button className={`w-full py-3 bg-gradient-to-r from-${ressource.color}-500 to-${ressource.color}-600 hover:from-${ressource.color}-600 hover:to-${ressource.color}-700 text-white font-semibold rounded-lg transition-all duration-300 hover:shadow-lg flex items-center justify-center space-x-2`}>
                      <Download className="w-5 h-5" />
                      <span>Télécharger</span>
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Section Outils recommandés */}
      <section className="section-padding bg-gradient-to-br from-gray-50 to-white">
        <div className="container-wide max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-display font-bold text-4xl text-gray-900 mb-4">
              Outils que je recommande
            </h2>
            <p className="text-xl text-gray-600">
              Ma sélection d'outils testés et approuvés sur le terrain
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* IA & ML */}
            <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
              <h3 className="font-bold text-2xl mb-6 flex items-center">
                <Code className="w-6 h-6 text-blue-500 mr-3" />
                IA & Machine Learning
              </h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                  <span className="font-semibold text-gray-900">Python + Scikit-learn</span>
                  <a href="https://scikit-learn.org" target="_blank" className="text-blue-600 hover:text-blue-700">
                    <ArrowRight className="w-5 h-5" />
                  </a>
                </div>
                <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                  <span className="font-semibold text-gray-900">Ollama (LLM local)</span>
                  <a href="https://ollama.ai" target="_blank" className="text-blue-600 hover:text-blue-700">
                    <ArrowRight className="w-5 h-5" />
                  </a>
                </div>
                <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                  <span className="font-semibold text-gray-900">Azure Machine Learning</span>
                  <a href="https://azure.microsoft.com/ml" target="_blank" className="text-blue-600 hover:text-blue-700">
                    <ArrowRight className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </div>

            {/* Data Engineering */}
            <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
              <h3 className="font-bold text-2xl mb-6 flex items-center">
                <TrendingUp className="w-6 h-6 text-green-500 mr-3" />
                Data Engineering & BI
              </h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                  <span className="font-semibold text-gray-900">Talend Open Studio</span>
                  <a href="https://talend.com" target="_blank" className="text-green-600 hover:text-green-700">
                    <ArrowRight className="w-5 h-5" />
                  </a>
                </div>
                <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                  <span className="font-semibold text-gray-900">Microsoft PowerBI</span>
                  <a href="https://powerbi.microsoft.com" target="_blank" className="text-green-600 hover:text-green-700">
                    <ArrowRight className="w-5 h-5" />
                  </a>
                </div>
                <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                  <span className="font-semibold text-gray-900">Apache Spark</span>
                  <a href="https://spark.apache.org" target="_blank" className="text-green-600 hover:text-green-700">
                    <ArrowRight className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </div>

            {/* Cloud */}
            <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
              <h3 className="font-bold text-2xl mb-6 flex items-center">
                <Download className="w-6 h-6 text-purple-500 mr-3" />
                Cloud & DevOps
              </h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
                  <span className="font-semibold text-gray-900">Microsoft Azure</span>
                  <a href="https://azure.microsoft.com" target="_blank" className="text-purple-600 hover:text-purple-700">
                    <ArrowRight className="w-5 h-5" />
                  </a>
                </div>
                <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
                  <span className="font-semibold text-gray-900">Docker</span>
                  <a href="https://docker.com" target="_blank" className="text-purple-600 hover:text-purple-700">
                    <ArrowRight className="w-5 h-5" />
                  </a>
                </div>
                <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
                  <span className="font-semibold text-gray-900">Terraform</span>
                  <a href="https://terraform.io" target="_blank" className="text-purple-600 hover:text-purple-700">
                    <ArrowRight className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </div>

            {/* Gestion de Projet */}
            <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
              <h3 className="font-bold text-2xl mb-6 flex items-center">
                <Users className="w-6 h-6 text-orange-500 mr-3" />
                Gestion de Projet
              </h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-orange-50 rounded-lg">
                  <span className="font-semibold text-gray-900">Jira</span>
                  <a href="https://jira.com" target="_blank" className="text-orange-600 hover:text-orange-700">
                    <ArrowRight className="w-5 h-5" />
                  </a>
                </div>
                <div className="flex items-center justify-between p-3 bg-orange-50 rounded-lg">
                  <span className="font-semibold text-gray-900">Notion</span>
                  <a href="https://notion.so" target="_blank" className="text-orange-600 hover:text-orange-700">
                    <ArrowRight className="w-5 h-5" />
                  </a>
                </div>
                <div className="flex items-center justify-between p-3 bg-orange-50 rounded-lg">
                  <span className="font-semibold text-gray-900">Miro</span>
                  <a href="https://miro.com" target="_blank" className="text-orange-600 hover:text-orange-700">
                    <ArrowRight className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="section-padding bg-gradient-to-br from-primary-500 to-secondary-600 text-white">
        <div className="container-wide max-w-3xl mx-auto text-center">
          <Download className="w-16 h-16 mx-auto mb-6 text-white" />
          
          <h2 className="font-display font-bold text-4xl mb-4">
            Nouvelles ressources chaque mois
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Abonnez-vous pour recevoir nos derniers templates, guides et outils 
            directement dans votre boîte mail.
          </p>

          <form className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
            <input 
              type="email" 
              placeholder="votre.email@exemple.com"
              className="flex-1 px-6 py-4 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-white"
            />
            <button className="px-8 py-4 bg-white hover:bg-gray-100 text-primary-600 font-bold rounded-lg transition-colors">
              S'abonner
            </button>
          </form>

          <p className="text-sm mt-4 opacity-75">
            Déjà <span className="font-bold">200+</span> abonnés. Pas de spam, désabonnement facile.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-white">
        <div className="container-wide max-w-4xl mx-auto text-center">
          <h2 className="font-display font-bold text-4xl text-gray-900 mb-6">
            Besoin d'une solution sur-mesure ?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Ces ressources ne suffisent pas ? Je peux créer des solutions personnalisées 
            pour répondre exactement à vos besoins.
          </p>
          <Link href="/contact" className="btn-primary inline-flex items-center text-lg">
            Discutons de votre projet
            <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  )
}
