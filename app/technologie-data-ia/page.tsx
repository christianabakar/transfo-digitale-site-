'use client'

import Link from 'next/link'
import { Brain, Database, Cloud, Cpu, TrendingUp, Code, Server, ArrowRight, CheckCircle, Zap, Shield, BarChart3, Sparkles } from 'lucide-react'

export default function TechnologieDataIA() {
  return (
    <div className="pt-24">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-purple-50 to-cyan-50 min-h-[60vh] flex items-center">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-primary-500 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary-500 rounded-full blur-3xl"></div>
        </div>

        <div className="container-wide py-20 relative z-10">
          <div className="max-w-4xl">
            <div className="inline-flex items-center space-x-2 bg-white shadow-md px-6 py-3 rounded-full mb-8">
              <Cpu className="w-5 h-5 text-primary-500" />
              <span className="font-semibold bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">
                Technologie, Data & IA
              </span>
            </div>
            
            <h1 className="font-display font-bold text-5xl md:text-6xl text-gray-900 mb-6 leading-tight">
              Transformez vos données en <span className="bg-gradient-to-r from-primary-500 via-secondary-500 to-accent-500 bg-clip-text text-transparent">avantage compétitif</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-700 mb-8 leading-relaxed">
              Solutions technologiques de pointe pour exploiter la puissance de l'IA, 
              du Cloud et de la Data au service de votre croissance.
            </p>
            
            <Link href="/contact" className="btn-primary inline-flex items-center">
              Discuter de votre projet
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Les 3 domaines principaux */}
      <section className="section-padding bg-white">
        <div className="container-wide">
          <div className="text-center mb-16">
            <h2 className="font-display font-bold text-4xl md:text-5xl text-gray-900 mb-6">
              Mes domaines d'expertise technologique
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Une expertise complète couvrant l'ensemble de la chaîne de valeur data et technologique
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Data & IA */}
            <div className="bg-gradient-to-br from-blue-50 to-white p-10 rounded-3xl shadow-xl border-2 border-blue-100 card-hover">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                <Brain className="w-10 h-10 text-white" />
              </div>
              <h3 className="font-display font-bold text-2xl text-gray-900 mb-4">
                Data & Intelligence Artificielle
              </h3>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-5 h-5 text-blue-500 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">IA prédictive & Machine Learning</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-5 h-5 text-blue-500 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">LLM & Agents autonomes</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-5 h-5 text-blue-500 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">Business Intelligence (PowerBI)</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-5 h-5 text-blue-500 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">Data Engineering (ETL Talend)</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-5 h-5 text-blue-500 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">Data Quality & Gouvernance</span>
                </li>
              </ul>
              <Link href="#data-ia" className="text-blue-600 font-semibold inline-flex items-center group">
                Voir les détails
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            {/* Cloud */}
            <div className="bg-gradient-to-br from-green-50 to-white p-10 rounded-3xl shadow-xl border-2 border-green-100 card-hover">
              <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                <Cloud className="w-10 h-10 text-white" />
              </div>
              <h3 className="font-display font-bold text-2xl text-gray-900 mb-4">
                Stratégie Cloud & Migration
              </h3>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">Migration Cloud (Azure, AWS)</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">Architecture hybride</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">DevOps & CI/CD</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">Cloud Security & Compliance</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">Optimisation des coûts (FinOps)</span>
                </li>
              </ul>
              <Link href="#cloud" className="text-green-600 font-semibold inline-flex items-center group">
                Voir les détails
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            {/* Architecture */}
            <div className="bg-gradient-to-br from-purple-50 to-white p-10 rounded-3xl shadow-xl border-2 border-purple-100 card-hover">
              <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                <Server className="w-10 h-10 text-white" />
              </div>
              <h3 className="font-display font-bold text-2xl text-gray-900 mb-4">
                Architecture Technique
              </h3>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-5 h-5 text-purple-500 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">Architecture Microservices</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-5 h-5 text-purple-500 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">APIs REST & GraphQL</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-5 h-5 text-purple-500 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">Infrastructure as Code</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-5 h-5 text-purple-500 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">Scalabilité & Performance</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-5 h-5 text-purple-500 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">Sécurité applicative</span>
                </li>
              </ul>
              <Link href="#architecture" className="text-purple-600 font-semibold inline-flex items-center group">
                Voir les détails
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Section Data & IA détaillée */}
      <section id="data-ia" className="section-padding bg-gradient-to-br from-blue-50 to-indigo-50">
        <div className="container-wide">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <Brain className="w-16 h-16 text-blue-500 mx-auto mb-6" />
              <h2 className="font-display font-bold text-4xl mb-4">Data & Intelligence Artificielle</h2>
              <p className="text-xl text-gray-600">
                Exploitez la puissance de vos données pour prendre de meilleures décisions
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              {/* IA Prédictive */}
              <div className="bg-white p-8 rounded-2xl shadow-lg">
                <div className="flex items-start space-x-4 mb-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <TrendingUp className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-xl mb-2">IA Prédictive & Machine Learning</h3>
                    <p className="text-gray-600 mb-4">
                      Anticipez les tendances et optimisez vos opérations avec des modèles prédictifs sur-mesure.
                    </p>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-start space-x-2">
                        <Sparkles className="w-4 h-4 text-blue-500 mt-1 flex-shrink-0" />
                        <span>Prédiction de la demande et des ruptures de stock</span>
                      </li>
                      <li className="flex items-start space-x-2">
                        <Sparkles className="w-4 h-4 text-blue-500 mt-1 flex-shrink-0" />
                        <span>Détection d'anomalies et fraudes</span>
                      </li>
                      <li className="flex items-start space-x-2">
                        <Sparkles className="w-4 h-4 text-blue-500 mt-1 flex-shrink-0" />
                        <span>Scoring et segmentation clients</span>
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="bg-blue-50 p-4 rounded-lg mt-4">
                  <p className="text-sm font-semibold text-blue-900">✨ Cas d'usage : PredictIQ</p>
                  <p className="text-sm text-blue-700 mt-1">
                    Réduction de 40% des ruptures de stock grâce à la prédiction anticipée
                  </p>
                </div>
              </div>

              {/* LLM & Agents */}
              <div className="bg-white p-8 rounded-2xl shadow-lg">
                <div className="flex items-start space-x-4 mb-4">
                  <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Brain className="w-6 h-6 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-xl mb-2">LLM & Agents Autonomes</h3>
                    <p className="text-gray-600 mb-4">
                      Automatisez vos tâches avec des agents intelligents basés sur les derniers LLM.
                    </p>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-start space-x-2">
                        <Sparkles className="w-4 h-4 text-purple-500 mt-1 flex-shrink-0" />
                        <span>Chatbots conversationnels en français local</span>
                      </li>
                      <li className="flex items-start space-x-2">
                        <Sparkles className="w-4 h-4 text-purple-500 mt-1 flex-shrink-0" />
                        <span>Agents de recherche et synthèse automatique</span>
                      </li>
                      <li className="flex items-start space-x-2">
                        <Sparkles className="w-4 h-4 text-purple-500 mt-1 flex-shrink-0" />
                        <span>Génération de rapports et documentation</span>
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="bg-purple-50 p-4 rounded-lg mt-4">
                  <p className="text-sm font-semibold text-purple-900">✨ Cas d'usage : Agent IA</p>
                  <p className="text-sm text-purple-700 mt-1">
                    Scraping et synthèse de 100+ sources quotidiennes automatiquement
                  </p>
                </div>
              </div>

              {/* Business Intelligence */}
              <div className="bg-white p-8 rounded-2xl shadow-lg">
                <div className="flex items-start space-x-4 mb-4">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <BarChart3 className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-xl mb-2">Business Intelligence</h3>
                    <p className="text-gray-600 mb-4">
                      Visualisez vos données et pilotez votre activité avec des dashboards interactifs.
                    </p>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-start space-x-2">
                        <Sparkles className="w-4 h-4 text-green-500 mt-1 flex-shrink-0" />
                        <span>Dashboards PowerBI temps réel</span>
                      </li>
                      <li className="flex items-start space-x-2">
                        <Sparkles className="w-4 h-4 text-green-500 mt-1 flex-shrink-0" />
                        <span>KPIs personnalisés par métier</span>
                      </li>
                      <li className="flex items-start space-x-2">
                        <Sparkles className="w-4 h-4 text-green-500 mt-1 flex-shrink-0" />
                        <span>Rapports automatisés et alertes</span>
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="bg-green-50 p-4 rounded-lg mt-4">
                  <p className="text-sm font-semibold text-green-900">✨ Résultat type</p>
                  <p className="text-sm text-green-700 mt-1">
                    Gain de 20h/mois par analyste grâce à l'automatisation
                  </p>
                </div>
              </div>

              {/* Data Engineering */}
              <div className="bg-white p-8 rounded-2xl shadow-lg">
                <div className="flex items-start space-x-4 mb-4">
                  <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Database className="w-6 h-6 text-orange-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-xl mb-2">Data Engineering</h3>
                    <p className="text-gray-600 mb-4">
                      Construisez des pipelines de données robustes et scalables pour alimenter vos analyses.
                    </p>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-start space-x-2">
                        <Sparkles className="w-4 h-4 text-orange-500 mt-1 flex-shrink-0" />
                        <span>ETL Talend et pipelines de données</span>
                      </li>
                      <li className="flex items-start space-x-2">
                        <Sparkles className="w-4 h-4 text-orange-500 mt-1 flex-shrink-0" />
                        <span>Data Quality et nettoyage</span>
                      </li>
                      <li className="flex items-start space-x-2">
                        <Sparkles className="w-4 h-4 text-orange-500 mt-1 flex-shrink-0" />
                        <span>Gouvernance et catalogage des données</span>
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="bg-orange-50 p-4 rounded-lg mt-4">
                  <p className="text-sm font-semibold text-orange-900">✨ Projet SAPHIR</p>
                  <p className="text-sm text-orange-700 mt-1">
                    Migration 5 flux ETL critiques, 0 jour d'interruption, +50% performance
                  </p>
                </div>
              </div>
            </div>

            {/* Technologies maîtrisées */}
            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <h3 className="font-bold text-2xl mb-6 text-center">Technologies & Outils maîtrisés</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {['Python', 'TensorFlow', 'Scikit-learn', 'Talend', 'PowerBI', 'SQL', 'Ollama', 'Llama', 'Apache Spark', 'PySpark', 'Azure ML', 'GPT-4'].map((tech) => (
                  <div key={tech} className="bg-gray-50 p-4 rounded-lg text-center hover:bg-blue-50 transition-colors">
                    <span className="font-semibold text-gray-800">{tech}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section Cloud détaillée */}
      <section id="cloud" className="section-padding bg-gradient-to-br from-green-50 to-emerald-50">
        <div className="container-wide">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <Cloud className="w-16 h-16 text-green-500 mx-auto mb-6" />
              <h2 className="font-display font-bold text-4xl mb-4">Stratégie Cloud & Migration</h2>
              <p className="text-xl text-gray-600">
                Modernisez votre infrastructure avec le Cloud pour plus d'agilité et de performance
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white p-8 rounded-2xl shadow-lg">
                <h3 className="font-bold text-xl mb-4 flex items-center">
                  <Cloud className="w-6 h-6 text-green-500 mr-2" />
                  Migration Cloud
                </h3>
                <p className="text-gray-600 mb-4">
                  Migrez vos applications et données vers Azure, AWS ou GCP en toute sécurité.
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-1 flex-shrink-0" />
                    <span>Audit et assessment de l'existant</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-1 flex-shrink-0" />
                    <span>Stratégie de migration (Lift & Shift, Replatform, Refactor)</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-1 flex-shrink-0" />
                    <span>Exécution par vagues avec tests rigoureux</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-1 flex-shrink-0" />
                    <span>Formation des équipes IT</span>
                  </li>
                </ul>
              </div>

              <div className="bg-white p-8 rounded-2xl shadow-lg">
                <h3 className="font-bold text-xl mb-4 flex items-center">
                  <Shield className="w-6 h-6 text-green-500 mr-2" />
                  Sécurité & Compliance
                </h3>
                <p className="text-gray-600 mb-4">
                  Protégez vos données et respectez les réglementations en vigueur.
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-1 flex-shrink-0" />
                    <span>Architecture Zero Trust</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-1 flex-shrink-0" />
                    <span>Chiffrement des données (at rest & in transit)</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-1 flex-shrink-0" />
                    <span>Conformité RGPD et normes locales</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-1 flex-shrink-0" />
                    <span>Disaster Recovery & Backup automatisé</span>
                  </li>
                </ul>
              </div>

              <div className="bg-white p-8 rounded-2xl shadow-lg">
                <h3 className="font-bold text-xl mb-4 flex items-center">
                  <Zap className="w-6 h-6 text-green-500 mr-2" />
                  DevOps & Automatisation
                </h3>
                <p className="text-gray-600 mb-4">
                  Accélérez vos déploiements avec des pipelines CI/CD automatisés.
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-1 flex-shrink-0" />
                    <span>CI/CD avec Azure DevOps ou GitHub Actions</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-1 flex-shrink-0" />
                    <span>Infrastructure as Code (Terraform, ARM)</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-1 flex-shrink-0" />
                    <span>Containerisation (Docker, Kubernetes)</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-1 flex-shrink-0" />
                    <span>Monitoring et observabilité</span>
                  </li>
                </ul>
              </div>

              <div className="bg-white p-8 rounded-2xl shadow-lg">
                <h3 className="font-bold text-xl mb-4 flex items-center">
                  <TrendingUp className="w-6 h-6 text-green-500 mr-2" />
                  Optimisation des Coûts (FinOps)
                </h3>
                <p className="text-gray-600 mb-4">
                  Maîtrisez vos dépenses Cloud avec une approche FinOps structurée.
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-1 flex-shrink-0" />
                    <span>Audit et analyse des coûts actuels</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-1 flex-shrink-0" />
                    <span>Right-sizing des ressources</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-1 flex-shrink-0" />
                    <span>Reserved Instances & Savings Plans</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-1 flex-shrink-0" />
                    <span>Réduction 30-40% des coûts en moyenne</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section Architecture */}
      <section id="architecture" className="section-padding bg-white">
        <div className="container-wide">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <Server className="w-16 h-16 text-purple-500 mx-auto mb-6" />
              <h2 className="font-display font-bold text-4xl mb-4">Architecture Technique</h2>
              <p className="text-xl text-gray-600">
                Des solutions scalables, performantes et sécurisées pour votre croissance
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-gradient-to-br from-purple-50 to-white p-8 rounded-2xl shadow-lg border border-purple-100">
                <Code className="w-12 h-12 text-purple-500 mb-4" />
                <h3 className="font-bold text-xl mb-3">Microservices</h3>
                <p className="text-gray-600 mb-4">
                  Architecture modulaire pour plus de flexibilité et de résilience.
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="w-4 h-4 text-purple-500 mt-1 flex-shrink-0" />
                    <span>Design patterns (CQRS, Event Sourcing)</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="w-4 h-4 text-purple-500 mt-1 flex-shrink-0" />
                    <span>API Gateway & Service Mesh</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="w-4 h-4 text-purple-500 mt-1 flex-shrink-0" />
                    <span>Déploiement indépendant</span>
                  </li>
                </ul>
              </div>

              <div className="bg-gradient-to-br from-purple-50 to-white p-8 rounded-2xl shadow-lg border border-purple-100">
                <Zap className="w-12 h-12 text-purple-500 mb-4" />
                <h3 className="font-bold text-xl mb-3">Performance</h3>
                <p className="text-gray-600 mb-4">
                  Optimisation pour des temps de réponse ultra-rapides.
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="w-4 h-4 text-purple-500 mt-1 flex-shrink-0" />
                    <span>Caching multi-niveaux (Redis, CDN)</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="w-4 h-4 text-purple-500 mt-1 flex-shrink-0" />
                    <span>Load balancing & auto-scaling</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="w-4 h-4 text-purple-500 mt-1 flex-shrink-0" />
                    <span>Optimisation bases de données</span>
                  </li>
                </ul>
              </div>

              <div className="bg-gradient-to-br from-purple-50 to-white p-8 rounded-2xl shadow-lg border border-purple-100">
                <Shield className="w-12 h-12 text-purple-500 mb-4" />
                <h3 className="font-bold text-xl mb-3">Sécurité</h3>
                <p className="text-gray-600 mb-4">
                  Protection à tous les niveaux de votre stack technique.
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="w-4 h-4 text-purple-500 mt-1 flex-shrink-0" />
                    <span>OAuth2 / JWT / SSO</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="w-4 h-4 text-purple-500 mt-1 flex-shrink-0" />
                    <span>HTTPS / TLS / WAF</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="w-4 h-4 text-purple-500 mt-1 flex-shrink-0" />
                    <span>Audits de sécurité réguliers</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="section-padding bg-gradient-to-r from-primary-500 via-secondary-500 to-accent-500 text-white">
        <div className="container-wide text-center">
          <h2 className="font-display font-bold text-4xl md:text-5xl mb-6">
            Prêt à lancer votre projet technologique ?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Discutons de vos besoins en Data, IA et Cloud pour transformer votre organisation
          </p>
          <Link href="/contact" className="inline-flex items-center bg-white text-primary-600 px-10 py-5 rounded-xl font-bold text-xl hover:shadow-2xl hover:scale-105 transition-all duration-300">
            Réserver une consultation
            <ArrowRight className="ml-3 w-7 h-7" />
          </Link>
        </div>
      </section>
    </div>
  )
}
