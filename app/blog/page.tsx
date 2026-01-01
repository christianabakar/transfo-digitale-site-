'use client'

import Link from 'next/link'
import { BookOpen, Calendar, Clock, User, ArrowRight, Tag, TrendingUp, Search } from 'lucide-react'

export default function Blog() {
  const articles = [
    {
      id: 1,
      title: "Comment l'IA peut réduire vos ruptures de stock de 40%",
      excerpt: "Retour d'expérience sur le projet PredictIQ : comment nous avons construit un système prédictif qui a transformé la gestion des stocks chez Orange CI.",
      category: "IA & Machine Learning",
      date: "15 Décembre 2024",
      readTime: "8 min",
      image: "/images/blog/predictiq.jpg",
      tags: ["IA", "Machine Learning", "Supply Chain", "Python"],
      color: "blue"
    },
    {
      id: 2,
      title: "Migration Cloud : 5 erreurs à éviter absolument",
      excerpt: "Les pièges courants lors d'une migration cloud et comment les éviter. Leçons tirées de nos projets de migration Azure et AWS.",
      category: "Cloud & Infrastructure",
      date: "8 Décembre 2024",
      readTime: "6 min",
      image: "/images/blog/cloud-migration.jpg",
      tags: ["Cloud", "Azure", "AWS", "Migration"],
      color: "green"
    },
    {
      id: 3,
      title: "Construire un Agent IA autonome avec Ollama et Llama",
      excerpt: "Guide complet pour créer votre propre agent IA capable de scraper le web et générer des synthèses automatiques.",
      category: "IA & LLM",
      date: "1 Décembre 2024",
      readTime: "12 min",
      image: "/images/blog/agent-ia.jpg",
      tags: ["LLM", "Ollama", "Llama", "Python", "Agents"],
      color: "purple"
    },
    {
      id: 4,
      title: "ETL Talend : Retour d'expérience sur le projet SAPHIR",
      excerpt: "Comment migrer 5 flux ETL critiques sans interruption de service. Méthodologie, défis et solutions.",
      category: "Data Engineering",
      date: "24 Novembre 2024",
      readTime: "10 min",
      image: "/images/blog/talend-etl.jpg",
      tags: ["ETL", "Talend", "Data Engineering", "Migration"],
      color: "orange"
    },
    {
      id: 5,
      title: "PowerBI vs Tableau : Notre comparatif terrain",
      excerpt: "Après avoir utilisé les deux outils sur des projets réels, voici notre analyse objective pour vous aider à choisir.",
      category: "Business Intelligence",
      date: "17 Novembre 2024",
      readTime: "7 min",
      image: "/images/blog/powerbi-tableau.jpg",
      tags: ["PowerBI", "Tableau", "BI", "Data Viz"],
      color: "cyan"
    },
    {
      id: 6,
      title: "Transformer la résistance au changement en adoption réussie",
      excerpt: "Stratégies éprouvées de conduite du changement basées sur notre expérience avec ROBEN et 100+ utilisateurs formés.",
      category: "Leadership & Changement",
      date: "10 Novembre 2024",
      readTime: "9 min",
      image: "/images/blog/change-management.jpg",
      tags: ["Change Management", "Formation", "Leadership"],
      color: "pink"
    }
  ]

  const categories = [
    "Tous les articles",
    "IA & Machine Learning",
    "Cloud & Infrastructure",
    "Data Engineering",
    "Business Intelligence",
    "Leadership & Changement"
  ]

  return (
    <div className="pt-24">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 py-20">
        <div className="container-wide max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center space-x-2 bg-white shadow-md px-6 py-3 rounded-full mb-8">
            <BookOpen className="w-5 h-5 text-primary-500" />
            <span className="font-semibold bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">
              Blog & Insights
            </span>
          </div>
          
          <h1 className="font-display font-bold text-5xl md:text-6xl text-gray-900 mb-6 leading-tight">
            Partageons nos <span className="bg-gradient-to-r from-primary-500 via-secondary-500 to-accent-500 bg-clip-text text-transparent">connaissances</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-700 mb-8 leading-relaxed">
            Articles, tutoriels et retours d'expérience sur l'IA, la Data, le Cloud 
            et la transformation digitale en Afrique.
          </p>

          {/* Barre de recherche */}
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input 
                type="text" 
                placeholder="Rechercher un article..."
                className="w-full pl-12 pr-4 py-4 rounded-xl border-2 border-gray-200 focus:border-primary-500 focus:outline-none text-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Catégories */}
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

          {/* Articles Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.map((article) => (
              <article key={article.id} className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 card-hover">
                {/* Image placeholder */}
                <div className={`h-48 bg-gradient-to-br from-${article.color}-400 to-${article.color}-600 flex items-center justify-center`}>
                  <BookOpen className="w-16 h-16 text-white opacity-50" />
                </div>

                <div className="p-6">
                  {/* Catégorie */}
                  <span className={`inline-block px-3 py-1 bg-${article.color}-100 text-${article.color}-700 rounded-full text-sm font-semibold mb-3`}>
                    {article.category}
                  </span>

                  {/* Titre */}
                  <h2 className="font-display font-bold text-xl text-gray-900 mb-3 line-clamp-2">
                    {article.title}
                  </h2>

                  {/* Excerpt */}
                  <p className="text-gray-600 mb-4 line-clamp-3">
                    {article.excerpt}
                  </p>

                  {/* Meta info */}
                  <div className="flex items-center space-x-4 text-sm text-gray-500 mb-4">
                    <div className="flex items-center space-x-1">
                      <Calendar className="w-4 h-4" />
                      <span>{article.date}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock className="w-4 h-4" />
                      <span>{article.readTime}</span>
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {article.tags.slice(0, 3).map((tag, index) => (
                      <span key={index} className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs">
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Lien */}
                  <Link href={`/blog/${article.id}`} className={`text-${article.color}-600 font-semibold inline-flex items-center group`}>
                    Lire l'article
                    <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {/* Pagination */}
          <div className="flex justify-center mt-12 space-x-2">
            <button className="px-4 py-2 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700">
              1
            </button>
            <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg font-semibold hover:bg-gray-200">
              2
            </button>
            <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg font-semibold hover:bg-gray-200">
              3
            </button>
            <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg font-semibold hover:bg-gray-200">
              →
            </button>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="section-padding bg-gradient-to-br from-gray-900 to-gray-800 text-white">
        <div className="container-wide max-w-3xl mx-auto text-center">
          <div className="w-16 h-16 bg-primary-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <BookOpen className="w-8 h-8 text-white" />
          </div>
          
          <h2 className="font-display font-bold text-3xl md:text-4xl mb-4">
            Recevez nos derniers articles
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Insights, tutoriels et retours d'expérience directement dans votre boîte mail. 
            Pas de spam, promis.
          </p>

          <form className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
            <input 
              type="email" 
              placeholder="votre.email@exemple.com"
              className="flex-1 px-6 py-4 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
            <button className="px-8 py-4 bg-primary-600 hover:bg-primary-700 text-white font-bold rounded-lg transition-colors">
              S'abonner
            </button>
          </form>

          <p className="text-sm text-gray-400 mt-4">
            Déjà <span className="font-bold text-white">200+</span> professionnels nous font confiance
          </p>
        </div>
      </section>

      {/* Articles populaires */}
      <section className="section-padding bg-gradient-to-br from-primary-50 to-white">
        <div className="container-wide max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center space-x-2 bg-white shadow-md px-6 py-3 rounded-full mb-6">
              <TrendingUp className="w-5 h-5 text-primary-500" />
              <span className="font-semibold text-primary-700">Articles les plus lus</span>
            </div>
            <h2 className="font-display font-bold text-3xl md:text-4xl text-gray-900">
              Ne manquez pas ces articles
            </h2>
          </div>

          <div className="space-y-6">
            {articles.slice(0, 3).map((article, index) => (
              <div key={article.id} className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 flex items-start space-x-6">
                <div className="flex-shrink-0 w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center">
                  <span className="font-bold text-2xl text-primary-600">{index + 1}</span>
                </div>
                <div className="flex-1">
                  <span className={`inline-block px-3 py-1 bg-${article.color}-100 text-${article.color}-700 rounded-full text-xs font-semibold mb-2`}>
                    {article.category}
                  </span>
                  <h3 className="font-display font-bold text-xl text-gray-900 mb-2">
                    {article.title}
                  </h3>
                  <p className="text-gray-600 mb-3">{article.excerpt}</p>
                  <div className="flex items-center space-x-4 text-sm text-gray-500">
                    <span>{article.date}</span>
                    <span>•</span>
                    <span>{article.readTime}</span>
                  </div>
                </div>
                <Link href={`/blog/${article.id}`} className="flex-shrink-0">
                  <ArrowRight className="w-6 h-6 text-gray-400 hover:text-primary-600 transition-colors" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-gradient-to-r from-primary-500 via-secondary-500 to-accent-500 text-white">
        <div className="container-wide text-center">
          <h2 className="font-display font-bold text-4xl md:text-5xl mb-6">
            Un projet en tête ?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Ces articles vous ont inspiré ? Discutons de comment je peux vous aider 
            à concrétiser vos idées.
          </p>
          <Link href="/contact" className="inline-flex items-center bg-white text-primary-600 px-10 py-5 rounded-xl font-bold text-xl hover:shadow-2xl hover:scale-105 transition-all duration-300">
            Parlons-en
            <ArrowRight className="ml-3 w-7 h-7" />
          </Link>
        </div>
      </section>
    </div>
  )
}
