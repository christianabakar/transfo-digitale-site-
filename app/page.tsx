'use client'

import Link from 'next/link'
import { ArrowRight, Brain, TrendingUp, Users, Zap, Award, Target, Rocket, Cloud, Sparkles, MessageSquare, BarChart } from 'lucide-react'

export default function Home() {
  return (
    <div className="pt-24">
      {/* Hero Section Modifiée */}
      <section className="relative overflow-hidden bg-gradient-to-br from-gray-50 via-white to-primary-50">
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        
        {/* Décorations d'arrière-plan IA subtiles */}
        <div className="absolute top-20 right-0 w-96 h-96 bg-primary-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute top-40 right-20 w-72 h-72 bg-secondary-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-200"></div>

        <div className="container-custom py-12 md:py-24 relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* COLONNE GAUCHE : TA PHOTO (Personal Branding) */}
            <div className="lg:col-span-5 relative animate-fade-in order-last lg:order-first">
              <div className="relative">
                {/* Cadre photo stylisé */}
                <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl border-8 border-white z-10">
                  <img 
                    src="/images/christian-koffi.jpeg" 
                    alt="Christian NDZUNE - Expert Transformation Digitale"
                    className="w-full h-auto object-cover transform hover:scale-105 transition-transform duration-700"
                  />
                  
                  {/* Badge flottant sur la photo */}
                  <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-sm p-4 rounded-2xl border border-white/20 shadow-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                        <Award className="w-5 h-5 text-primary-600" />
                      </div>
                      <div>
                        <p className="font-bold text-gray-900 text-sm">Christian NDZUNE</p>
                        <p className="text-xs text-primary-600 font-medium">Expert Certifié</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Élément décoratif derrière la photo */}
                <div className="absolute -inset-4 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-[3rem] -z-10 opacity-30 blur-lg transform rotate-3"></div>
              </div>
            </div>

            {/* COLONNE DROITE : DESIGN IA & TEXTE (Transformation CX) */}
            <div className="lg:col-span-7 animate-slide-in">
              
              {/* Le Design "IA vers Expérience Client" */}
              <div className="mb-8 relative">
                <div className="inline-flex items-center space-x-2 bg-white border border-gray-200 rounded-full px-4 py-2 shadow-sm mb-6">
                  <Sparkles className="w-4 h-4 text-secondary-500" />
                  <span className="text-sm font-semibold text-gray-700">L'IA au service de l'Humain</span>
                </div>

                <h1 className="font-display font-bold text-5xl md:text-6xl text-gray-900 mb-6 leading-tight">
                  Transformer la <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary-600 to-secondary-600">Data</span> en 
                  <span className="relative inline-block ml-3">
                    Expérience
                    <svg className="absolute w-full h-3 -bottom-1 left-0 text-secondary-200 -z-10" viewBox="0 0 100 10" preserveAspectRatio="none">
                      <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="8" fill="none" />
                    </svg>
                  </span>
                </h1>

                <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                  J'accompagne les leaders africains pour passer de la complexité technologique à une <strong>expérience client exceptionnelle</strong>, propulsée par l'Intelligence Artificielle.
                </p>

                {/* Visualisation du concept IA -> Client */}
                <div className="grid grid-cols-3 gap-4 mb-10">
                    {/* Étape 1 : Data */}
                    <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 text-center group hover:border-primary-200 transition-colors">
                        <div className="w-10 h-10 mx-auto bg-gray-50 rounded-lg flex items-center justify-center mb-2 group-hover:bg-primary-50">
                            <Brain className="w-5 h-5 text-gray-400 group-hover:text-primary-500 transition-colors" />
                        </div>
                        <p className="text-xs font-bold text-gray-700">Intelligence</p>
                    </div>
                    
                    {/* Connecteur */}
                    <div className="flex items-center justify-center">
                        <div className="h-0.5 w-full bg-gradient-to-r from-gray-200 to-primary-200"></div>
                        <ArrowRight className="w-4 h-4 text-primary-400 absolute" />
                    </div>

                    {/* Étape 2 : Client */}
                    <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 text-center group hover:border-secondary-200 transition-colors">
                        <div className="w-10 h-10 mx-auto bg-gray-50 rounded-lg flex items-center justify-center mb-2 group-hover:bg-secondary-50">
                            <Users className="w-5 h-5 text-gray-400 group-hover:text-secondary-500 transition-colors" />
                        </div>
                        <p className="text-xs font-bold text-gray-700">Satisfaction</p>
                    </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/contact" className="btn-primary inline-flex items-center justify-center group shadow-lg shadow-primary-500/20">
                  Démarrer la Transformation
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link href="/ressources" className="btn-secondary inline-flex items-center justify-center bg-white border-2 border-gray-100 hover:border-gray-200">
                  <BarChart className="mr-2 w-4 h-4 text-gray-500" />
                  Voir les résultats
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Chiffres d'Impact (inchangé) */}
      <section className="bg-gray-900 text-white py-16">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="animate-scale-in">
              <div className="text-5xl font-display font-bold gradient-text mb-2">10+</div>
              <div className="text-gray-400">Projets Digitaux Réussis</div>
            </div>
            <div className="animate-scale-in animation-delay-200">
              <div className="text-5xl font-display font-bold gradient-text mb-2">100+</div>
              <div className="text-gray-400">Personnes Formées</div>
            </div>
            <div className="animate-scale-in animation-delay-400">
              <div className="text-5xl font-display font-bold gradient-text mb-2">95%</div>
              <div className="text-gray-400">Taux de Réussite</div>
            </div>
          </div>
        </div>
      </section>

      {/* Les 3 Piliers (inchangé - copié pour complétude) */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="font-display font-bold text-4xl md:text-5xl text-gray-900 mb-4">
              Comment je peux vous aider
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Une approche globale qui allie technologie, stratégie et facteur humain
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Pilier 1: IA & Data */}
            <div className="bg-gradient-to-br from-primary-50 to-white p-8 rounded-2xl border border-primary-100 card-hover">
              <div className="w-16 h-16 bg-primary-500 rounded-xl flex items-center justify-center mb-6">
                <Brain className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-display font-bold text-2xl text-gray-900 mb-4">
                Valoriser vos données
              </h3>
              <p className="text-gray-600 mb-6">
                IA prédictive • Business Intelligence • Data Engineering
              </p>
              <Link href="/ia-data" className="text-primary-600 font-semibold inline-flex items-center group">
                En savoir plus
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            {/* Pilier 2: Stratégie */}
            <div className="bg-gradient-to-br from-secondary-50 to-white p-8 rounded-2xl border border-secondary-100 card-hover">
              <div className="w-16 h-16 bg-secondary-500 rounded-xl flex items-center justify-center mb-6">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-display font-bold text-2xl text-gray-900 mb-4">
                Stratégie & Résultats
              </h3>
              <p className="text-gray-600 mb-6">
                Pilotage de projet • Excellence opérationnelle • ROI mesurable
              </p>
              <Link href="/gestion-projet" className="text-secondary-600 font-semibold inline-flex items-center group">
                En savoir plus
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            {/* Pilier 3: Humain */}
            <div className="bg-gradient-to-br from-accent-50 to-white p-8 rounded-2xl border border-accent-100 card-hover">
              <div className="w-16 h-16 bg-accent-500 rounded-xl flex items-center justify-center mb-6">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-display font-bold text-2xl text-gray-900 mb-4">
                Autonomiser vos équipes
              </h3>
              <p className="text-gray-600 mb-6">
                Conduite du changement • Formation • Culture data
              </p>
              <Link href="/formation" className="text-accent-600 font-semibold inline-flex items-center group">
                En savoir plus
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

             {/* Pilier 4: Cloud */}
             <div className="bg-gradient-to-br from-green-50 to-white p-8 rounded-2xl border border-green-100 card-hover">
              <div className="w-16 h-16 bg-green-500 rounded-xl flex items-center justify-center mb-6">
                <Cloud className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-display font-bold text-2xl text-gray-900 mb-4">
                Moderniser le Cloud
              </h3>
              <p className="text-gray-600 mb-6">
                Azure • AWS • Architecture hybride • DevOps
              </p>
              <Link href="/strategie-cloud" className="text-green-600 font-semibold inline-flex items-center group">
                En savoir plus
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Témoignage */}
      <section className="section-padding bg-gradient-to-br from-gray-900 to-gray-800 text-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <Award className="w-16 h-16 text-primary-400 mx-auto mb-8" />
            <blockquote className="text-2xl md:text-3xl font-display italic mb-8">
              "Christian a transformé notre manière de gérer les stocks grâce à PredictIQ. 
              Nous avons réduit les ruptures de 40% en 3 mois."
            </blockquote>
            <div className="flex items-center justify-center space-x-4">
              <div className="w-16 h-16 bg-primary-500 rounded-full flex items-center justify-center font-bold text-2xl">
                OC
              </div>
              <div className="text-left">
                <div className="font-semibold text-lg">Directeur Supply Chain</div>
                <div className="text-gray-400">Orange Côte d'Ivoire</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="section-padding bg-gradient-to-br from-primary-500 to-secondary-600 text-white">
        <div className="container-custom text-center">
          <h2 className="font-display font-bold text-4xl md:text-5xl mb-6">
            Prêt à accélérer votre transformation ?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Discutons de vos défis et explorons ensemble comment l'IA et la Data peuvent 
            transformer votre organisation.
          </p>
          <Link href="/contact" className="inline-flex items-center bg-white text-primary-600 px-8 py-4 rounded-lg font-bold text-lg hover:shadow-2xl hover:scale-105 transition-all duration-300">
            Réserver un Appel Stratégique
            <ArrowRight className="ml-2 w-6 h-6" />
          </Link>
        </div>
      </section>
    </div>
  )
}