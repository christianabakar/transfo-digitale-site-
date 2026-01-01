'use client'

import Link from 'next/link'
import { Brain, Database, Smartphone, Cloud, Code, TrendingUp, ArrowRight, CheckCircle, Award, Users, Zap, Target } from 'lucide-react'

export default function Realisations() {
  return (
    <div className="pt-24">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 min-h-[60vh] flex items-center">
        <div className="container-wide py-20 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center space-x-2 bg-white shadow-md px-6 py-3 rounded-full mb-8">
              <Award className="w-5 h-5 text-primary-500" />
              <span className="font-semibold bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">
                Projets & Réalisations
              </span>
            </div>
            
            <h1 className="font-display font-bold text-5xl md:text-6xl text-gray-900 mb-6 leading-tight">
              Des projets qui <span className="bg-gradient-to-r from-primary-500 via-secondary-500 to-accent-500 bg-clip-text text-transparent">transforment</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-700 mb-8 leading-relaxed">
              Découvrez comment j'ai aidé des entreprises africaines à exploiter 
              la puissance de la data, de l'IA et du Cloud pour créer de la valeur mesurable.
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              <div className="bg-white px-6 py-3 rounded-full shadow-md">
                <span className="font-bold text-2xl text-primary-600">10+</span>
                <span className="text-gray-600 ml-2">Projets réussis</span>
              </div>
              <div className="bg-white px-6 py-3 rounded-full shadow-md">
                <span className="font-bold text-2xl text-secondary-600">95%</span>
                <span className="text-gray-600 ml-2">Taux de réussite</span>
              </div>
              <div className="bg-white px-6 py-3 rounded-full shadow-md">
                <span className="font-bold text-2xl text-accent-600">2M+</span>
                <span className="text-gray-600 ml-2">FCFA économisés</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filtres */}
      <section className="section-padding bg-white">
        <div className="container-wide">
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <button className="px-6 py-3 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition-colors">
              Tous les projets
            </button>
            <button className="px-6 py-3 bg-gray-100 text-gray-700 rounded-lg font-semibold hover:bg-gray-200 transition-colors">
              IA & Data
            </button>
            <button className="px-6 py-3 bg-gray-100 text-gray-700 rounded-lg font-semibold hover:bg-gray-200 transition-colors">
              Cloud & Infrastructure
            </button>
            <button className="px-6 py-3 bg-gray-100 text-gray-700 rounded-lg font-semibold hover:bg-gray-200 transition-colors">
              Applications Mobiles
            </button>
            <button className="px-6 py-3 bg-gray-100 text-gray-700 rounded-lg font-semibold hover:bg-gray-200 transition-colors">
              Innovation
            </button>
          </div>

          {/* Projets Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            {/* Projet 1: PredictIQ */}
            <div className="bg-gradient-to-br from-blue-50 to-white rounded-3xl shadow-xl border border-blue-100 overflow-hidden card-hover">
              <div className="p-8">
                <div className="flex items-start justify-between mb-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center">
                    <Brain className="w-8 h-8 text-white" />
                  </div>
                  <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold">
                    IA Prédictive
                  </span>
                </div>
                
                <h3 className="font-display font-bold text-2xl text-gray-900 mb-3">
                  PredictIQ
                </h3>
                
                <p className="text-gray-600 mb-6">
                  Solution d'IA prédictive pour anticiper les ruptures de stock dans la distribution. 
                  Modèles de Machine Learning combinés à des dashboards temps réel.
                </p>

                <div className="space-y-3 mb-6">
                  <div className="flex items-start space-x-3">
                    <TrendingUp className="w-5 h-5 text-blue-500 flex-shrink-0 mt-1" />
                    <div>
                      <span className="font-semibold text-gray-900">-40% de ruptures de stock</span>
                      <p className="text-sm text-gray-600">En seulement 3 mois de déploiement</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Zap className="w-5 h-5 text-blue-500 flex-shrink-0 mt-1" />
                    <div>
                      <span className="font-semibold text-gray-900">2M FCFA économisés/trimestre</span>
                      <p className="text-sm text-gray-600">Réduction des pertes et optimisation</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-blue-500 flex-shrink-0 mt-1" />
                    <div>
                      <span className="font-semibold text-gray-900">95% de précision</span>
                      <p className="text-sm text-gray-600">Sur les prédictions à 7 jours</p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-6">
                  <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">Python</span>
                  <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">Scikit-learn</span>
                  <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">PowerBI</span>
                  <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">Azure ML</span>
                </div>

                <div className="bg-blue-50 p-4 rounded-xl mb-4">
                  <p className="text-sm font-semibold text-blue-900 mb-2">💬 Témoignage client</p>
                  <p className="text-sm text-blue-700 italic">
                    "Christian a transformé notre manière de gérer les stocks. Résultats au-delà de nos attentes."
                  </p>
                  <p className="text-xs text-blue-600 mt-2">— Directeur Supply Chain, Orange CI</p>
                </div>

                <Link href="/contact" className="text-blue-600 font-semibold inline-flex items-center group">
                  Projet similaire ?
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>

            {/* Projet 2: SAPHIR ETL */}
            <div className="bg-gradient-to-br from-orange-50 to-white rounded-3xl shadow-xl border border-orange-100 overflow-hidden card-hover">
              <div className="p-8">
                <div className="flex items-start justify-between mb-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center">
                    <Database className="w-8 h-8 text-white" />
                  </div>
                  <span className="px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-sm font-semibold">
                    Data Engineering
                  </span>
                </div>
                
                <h3 className="font-display font-bold text-2xl text-gray-900 mb-3">
                  Migration SAPHIR ETL
                </h3>
                
                <p className="text-gray-600 mb-6">
                  Migration critique de 5 flux ETL Talend vers une nouvelle infrastructure. 
                  Projet stratégique touchant des systèmes financiers sensibles (GOLD, TANGO, KYRIBA).
                </p>

                <div className="space-y-3 mb-6">
                  <div className="flex items-start space-x-3">
                    <Target className="w-5 h-5 text-orange-500 flex-shrink-0 mt-1" />
                    <div>
                      <span className="font-semibold text-gray-900">0 jour d'interruption</span>
                      <p className="text-sm text-gray-600">Migration en production sans incident</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <TrendingUp className="w-5 h-5 text-orange-500 flex-shrink-0 mt-1" />
                    <div>
                      <span className="font-semibold text-gray-900">+50% de performance</span>
                      <p className="text-sm text-gray-600">Temps de traitement divisé par 2</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-orange-500 flex-shrink-0 mt-1" />
                    <div>
                      <span className="font-semibold text-gray-900">5 flux critiques migrés</span>
                      <p className="text-sm text-gray-600">Architecture modernisée et sécurisée</p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-6">
                  <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">Talend</span>
                  <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">SQL Server</span>
                  <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">Oracle</span>
                  <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">Jenkins</span>
                </div>

                <div className="bg-orange-50 p-4 rounded-xl mb-4">
                  <p className="text-sm font-semibold text-orange-900 mb-1">🎯 Défis relevés</p>
                  <ul className="text-sm text-orange-700 space-y-1">
                    <li>• Migration sans interruption de service</li>
                    <li>• Coordination de 15+ parties prenantes</li>
                    <li>• Tests exhaustifs en environnement de pré-production</li>
                  </ul>
                </div>

                <Link href="/contact" className="text-orange-600 font-semibold inline-flex items-center group">
                  Besoin de migration ?
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>

            {/* Projet 3: ROBEN App */}
            <div className="bg-gradient-to-br from-green-50 to-white rounded-3xl shadow-xl border border-green-100 overflow-hidden card-hover">
              <div className="p-8">
                <div className="flex items-start justify-between mb-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center">
                    <Smartphone className="w-8 h-8 text-white" />
                  </div>
                  <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-semibold">
                    App Mobile
                  </span>
                </div>
                
                <h3 className="font-display font-bold text-2xl text-gray-900 mb-3">
                  Application ROBEN
                </h3>
                
                <p className="text-gray-600 mb-6">
                  Application mobile de gestion pour Orange CI. Formation de 100+ utilisateurs 
                  et déploiement avec accompagnement au changement.
                </p>

                <div className="space-y-3 mb-6">
                  <div className="flex items-start space-x-3">
                    <Users className="w-5 h-5 text-green-500 flex-shrink-0 mt-1" />
                    <div>
                      <span className="font-semibold text-gray-900">100+ personnes formées</span>
                      <p className="text-sm text-gray-600">Workshops et accompagnement terrain</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <TrendingUp className="w-5 h-5 text-green-500 flex-shrink-0 mt-1" />
                    <div>
                      <span className="font-semibold text-gray-900">95% d'adoption</span>
                      <p className="text-sm text-gray-600">En seulement 2 mois</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-1" />
                    <div>
                      <span className="font-semibold text-gray-900">4.2/5 satisfaction</span>
                      <p className="text-sm text-gray-600">Retours utilisateurs très positifs</p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-6">
                  <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">React Native</span>
                  <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">Node.js</span>
                  <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">Formation</span>
                  <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">Change Mgmt</span>
                </div>

                <div className="bg-green-50 p-4 rounded-xl mb-4">
                  <p className="text-sm font-semibold text-green-900 mb-1">📚 Programme de formation</p>
                  <ul className="text-sm text-green-700 space-y-1">
                    <li>• 20+ sessions de formation pratique</li>
                    <li>• Support utilisateur continu</li>
                    <li>• Documentation complète en français</li>
                  </ul>
                </div>

                <Link href="/contact" className="text-green-600 font-semibold inline-flex items-center group">
                  Déployer une app ?
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>

            {/* Projet 4: Agent IA Autonome */}
            <div className="bg-gradient-to-br from-purple-50 to-white rounded-3xl shadow-xl border border-purple-100 overflow-hidden card-hover">
              <div className="p-8">
                <div className="flex items-start justify-between mb-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center">
                    <Code className="w-8 h-8 text-white" />
                  </div>
                  <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm font-semibold">
                    LLM & Agents
                  </span>
                </div>
                
                <h3 className="font-display font-bold text-2xl text-gray-900 mb-3">
                  Agent IA Autonome
                </h3>
                
                <p className="text-gray-600 mb-6">
                  Agent intelligent utilisant Llama 3.2 et Ollama pour le scraping web automatique 
                  et la synthèse d'informations. Projet d'innovation pour le MDSIA.
                </p>

                <div className="space-y-3 mb-6">
                  <div className="flex items-start space-x-3">
                    <Brain className="w-5 h-5 text-purple-500 flex-shrink-0 mt-1" />
                    <div>
                      <span className="font-semibold text-gray-900">100+ sites scrapés/jour</span>
                      <p className="text-sm text-gray-600">Collecte automatisée d'informations</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Zap className="w-5 h-5 text-purple-500 flex-shrink-0 mt-1" />
                    <div>
                      <span className="font-semibold text-gray-900">Synthèse intelligente</span>
                      <p className="text-sm text-gray-600">Rapports générés automatiquement</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-purple-500 flex-shrink-0 mt-1" />
                    <div>
                      <span className="font-semibold text-gray-900">Open Source</span>
                      <p className="text-sm text-gray-600">Llama 3.2 + Ollama + Python</p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-6">
                  <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">Python</span>
                  <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">Llama 3.2</span>
                  <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">Ollama</span>
                  <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">BeautifulSoup</span>
                </div>

                <div className="bg-purple-50 p-4 rounded-xl mb-4">
                  <p className="text-sm font-semibold text-purple-900 mb-1">🚀 Innovation</p>
                  <ul className="text-sm text-purple-700 space-y-1">
                    <li>• Autonomie complète de l'agent</li>
                    <li>• Adaptation au contexte français</li>
                    <li>• Architecture scalable et modulaire</li>
                  </ul>
                </div>

                <Link href="/contact" className="text-purple-600 font-semibold inline-flex items-center group">
                  Automatiser avec IA ?
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>

            {/* Projet 5: REMO TERRAIN */}
            <div className="bg-gradient-to-br from-cyan-50 to-white rounded-3xl shadow-xl border border-cyan-100 overflow-hidden card-hover">
              <div className="p-8">
                <div className="flex items-start justify-between mb-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-cyan-600 rounded-2xl flex items-center justify-center">
                    <Smartphone className="w-8 h-8 text-white" />
                  </div>
                  <span className="px-3 py-1 bg-cyan-100 text-cyan-700 rounded-full text-sm font-semibold">
                    Expérience Client
                  </span>
                </div>
                
                <h3 className="font-display font-bold text-2xl text-gray-900 mb-3">
                  REMO TERRAIN
                </h3>
                
                <p className="text-gray-600 mb-6">
                  Application mobile pour digitaliser le parcours client terrain. 
                  Spécifications techniques et coordination du développement.
                </p>

                <div className="space-y-3 mb-6">
                  <div className="flex items-start space-x-3">
                    <Users className="w-5 h-5 text-cyan-500 flex-shrink-0 mt-1" />
                    <div>
                      <span className="font-semibold text-gray-900">Parcours client optimisé</span>
                      <p className="text-sm text-gray-600">De la prospection à la vente</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-cyan-500 flex-shrink-0 mt-1" />
                    <div>
                      <span className="font-semibold text-gray-900">Specs complètes</span>
                      <p className="text-sm text-gray-600">Documentation technique détaillée</p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-6">
                  <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">Mobile</span>
                  <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">UX/UI</span>
                  <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">CRM</span>
                </div>

                <Link href="/contact" className="text-cyan-600 font-semibold inline-flex items-center group">
                  Digitaliser votre terrain ?
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>

            {/* Projet 6: Blockchain Cadastre */}
            <div className="bg-gradient-to-br from-indigo-50 to-white rounded-3xl shadow-xl border border-indigo-100 overflow-hidden card-hover">
              <div className="p-8">
                <div className="flex items-start justify-between mb-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-2xl flex items-center justify-center">
                    <Cloud className="w-8 h-8 text-white" />
                  </div>
                  <span className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-sm font-semibold">
                    Blockchain
                  </span>
                </div>
                
                <h3 className="font-display font-bold text-2xl text-gray-900 mb-3">
                  Système Cadastral Blockchain
                </h3>
                
                <p className="text-gray-600 mb-6">
                  Projet académique ESMT : Système de gestion cadastrale pour le Cameroun 
                  basé sur la blockchain. Innovation pour la sécurisation foncière.
                </p>

                <div className="space-y-3 mb-6">
                  <div className="flex items-start space-x-3">
                    <Brain className="w-5 h-5 text-indigo-500 flex-shrink-0 mt-1" />
                    <div>
                      <span className="font-semibold text-gray-900">Blockchain sécurisée</span>
                      <p className="text-sm text-gray-600">Traçabilité et immutabilité</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-indigo-500 flex-shrink-0 mt-1" />
                    <div>
                      <span className="font-semibold text-gray-900">Smart contracts</span>
                      <p className="text-sm text-gray-600">Automatisation des transactions</p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-6">
                  <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">Solidity</span>
                  <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">Ethereum</span>
                  <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">Web3</span>
                </div>

                <Link href="/contact" className="text-indigo-600 font-semibold inline-flex items-center group">
                  Innovation blockchain ?
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="section-padding bg-gradient-to-r from-primary-500 via-secondary-500 to-accent-500 text-white">
        <div className="container-wide text-center">
          <h2 className="font-display font-bold text-4xl md:text-5xl mb-6">
            Prêt à lancer votre projet ?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Discutons de vos besoins et créons ensemble une solution sur-mesure
          </p>
          <Link href="/contact" className="inline-flex items-center bg-white text-primary-600 px-10 py-5 rounded-xl font-bold text-xl hover:shadow-2xl hover:scale-105 transition-all duration-300">
            Démarrer un projet
            <ArrowRight className="ml-3 w-7 h-7" />
          </Link>
        </div>
      </section>
    </div>
  )
}
