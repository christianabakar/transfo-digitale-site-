'use client'

import Link from 'next/link'
import { Award, Briefcase, GraduationCap, MapPin, Mail, Linkedin, ArrowRight, Users, Target, TrendingUp, Code, BookOpen, Heart } from 'lucide-react'

export default function APropos() {
  return (
    <div className="pt-24">
      {/* Hero avec photo */}
      <section className="section-padding bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            
            {/* Photo */}
            <div className="order-2 lg:order-1">
              <div className="relative">
                {/* Photo principale */}
                <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-square">
                  <img 
                    src="/images/christian-koffi.jpeg" 
                    alt="Christian NDZUNE - Expert en Transformation Digitale"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900/20 to-transparent"></div>
                </div>
                
                {/* Badge overlay */}
                <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-2xl shadow-xl">
                  <div className="text-center">
                    <div className="text-4xl font-bold text-primary-600">10+</div>
                    <div className="text-sm text-gray-600">Années<br/>d'expérience</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Texte */}
            <div className="order-1 lg:order-2">
              <div className="inline-flex items-center space-x-2 bg-white shadow-md px-6 py-3 rounded-full mb-6">
                <span className="text-primary-700 font-semibold">👋 À propos de moi</span>
              </div>
              
              <h1 className="font-display font-bold text-5xl md:text-6xl text-gray-900 mb-6">
                Christian NDZUNE
              </h1>
              
              <p className="text-xl md:text-2xl text-gray-600 mb-6 leading-relaxed">
                Expert en Transformation Digitale passionné par l'IA, la Data et le Cloud. 
                J'aide les entreprises africaines à exploiter la technologie pour créer 
                de la valeur mesurable.
              </p>

              <div className="space-y-4 mb-8">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-primary-600" />
                  </div>
                  <span className="text-gray-700">Abidjan, Côte d'Ivoire</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-secondary-100 rounded-lg flex items-center justify-center">
                    <Briefcase className="w-5 h-5 text-secondary-600" />
                  </div>
                  <span className="text-gray-700">Chef de Projet IT - Orange Côte d'Ivoire</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-accent-100 rounded-lg flex items-center justify-center">
                    <GraduationCap className="w-5 h-5 text-accent-600" />
                  </div>
                  <span className="text-gray-700">Master Data Science & IA - ESMT</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/contact" className="btn-primary inline-flex items-center justify-center">
                  Travaillons ensemble
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
                <a 
                  href="https://linkedin.com/in/christian-ndzune" 
                  target="_blank"
                  className="btn-secondary inline-flex items-center justify-center"
                >
                  <Linkedin className="mr-2 w-5 h-5" />
                  LinkedIn
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Chiffres clés */}
      <section className="section-padding bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-white">
        <div className="container-wide">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-5xl font-display font-bold mb-3">
                <span className="bg-gradient-to-r from-primary-400 to-secondary-400 bg-clip-text text-transparent">10+</span>
              </div>
              <div className="text-xl text-gray-300">Projets Digitaux</div>
            </div>
            <div>
              <div className="text-5xl font-display font-bold mb-3">
                <span className="bg-gradient-to-r from-secondary-400 to-accent-400 bg-clip-text text-transparent">100+</span>
              </div>
              <div className="text-xl text-gray-300">Personnes Formées</div>
            </div>
            <div>
              <div className="text-5xl font-display font-bold mb-3">
                <span className="bg-gradient-to-r from-accent-400 to-primary-400 bg-clip-text text-transparent">95%</span>
              </div>
              <div className="text-xl text-gray-300">Taux de Réussite</div>
            </div>
            <div>
              <div className="text-5xl font-display font-bold mb-3">
                <span className="bg-gradient-to-r from-primary-400 to-accent-400 bg-clip-text text-transparent">5+</span>
              </div>
              <div className="text-xl text-gray-300">Années chez Orange</div>
            </div>
          </div>
        </div>
      </section>

      {/* Mon parcours */}
      <section className="section-padding bg-white">
        <div className="container-wide max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-display font-bold text-4xl md:text-5xl text-gray-900 mb-6">
              Mon parcours
            </h2>
            <p className="text-xl text-gray-600">
              Une trajectoire dédiée à l'excellence et à l'innovation
            </p>
          </div>

          <div className="space-y-12">
            {/* Expérience actuelle */}
            <div className="relative pl-8 border-l-4 border-primary-500">
              <div className="absolute -left-3 top-0 w-6 h-6 bg-primary-500 rounded-full"></div>
              <div className="mb-2 text-sm text-primary-600 font-semibold">2020 - Présent</div>
              <h3 className="font-display font-bold text-2xl text-gray-900 mb-2">
                Chef de Projet IT
              </h3>
              <p className="text-lg text-gray-600 mb-4">Orange Côte d'Ivoire</p>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start space-x-2">
                  <span className="text-primary-500 mt-1">▸</span>
                  <span>Pilotage de projets stratégiques de transformation digitale</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-primary-500 mt-1">▸</span>
                  <span>Développement de solutions IA pour l'optimisation opérationnelle (PredictIQ)</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-primary-500 mt-1">▸</span>
                  <span>Migration de systèmes critiques ETL (Projet SAPHIR)</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-primary-500 mt-1">▸</span>
                  <span>Formation et accompagnement de 100+ collaborateurs</span>
                </li>
              </ul>
            </div>

            {/* Formation */}
            <div className="relative pl-8 border-l-4 border-secondary-500">
              <div className="absolute -left-3 top-0 w-6 h-6 bg-secondary-500 rounded-full"></div>
              <div className="mb-2 text-sm text-secondary-600 font-semibold">2023 - 2025</div>
              <h3 className="font-display font-bold text-2xl text-gray-900 mb-2">
                Master Data Science & Intelligence Artificielle (MDSIA)
              </h3>
              <p className="text-lg text-gray-600 mb-4">ESMT - École Supérieure Multinationale des Télécommunications</p>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start space-x-2">
                  <span className="text-secondary-500 mt-1">▸</span>
                  <span>Machine Learning, Deep Learning, NLP</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-secondary-500 mt-1">▸</span>
                  <span>Big Data, Cloud Computing, Data Engineering</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-secondary-500 mt-1">▸</span>
                  <span>Projets : Agent IA autonome, Blockchain cadastre Cameroun</span>
                </li>
              </ul>
            </div>

            {/* Projets marquants */}
            <div className="relative pl-8 border-l-4 border-accent-500">
              <div className="absolute -left-3 top-0 w-6 h-6 bg-accent-500 rounded-full"></div>
              <div className="mb-2 text-sm text-accent-600 font-semibold">Réalisations clés</div>
              <h3 className="font-display font-bold text-2xl text-gray-900 mb-4">
                Projets d'impact
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-accent-50 p-4 rounded-lg">
                  <p className="font-semibold text-accent-900 mb-1">PredictIQ</p>
                  <p className="text-sm text-accent-700">IA prédictive : -40% ruptures stock</p>
                </div>
                <div className="bg-accent-50 p-4 rounded-lg">
                  <p className="font-semibold text-accent-900 mb-1">SAPHIR ETL</p>
                  <p className="text-sm text-accent-700">Migration 5 flux, 0 interruption</p>
                </div>
                <div className="bg-accent-50 p-4 rounded-lg">
                  <p className="font-semibold text-accent-900 mb-1">ROBEN</p>
                  <p className="text-sm text-accent-700">100+ personnes formées, 95% adoption</p>
                </div>
                <div className="bg-accent-50 p-4 rounded-lg">
                  <p className="font-semibold text-accent-900 mb-1">Agent IA</p>
                  <p className="text-sm text-accent-700">Scraping autonome 100+ sites/jour</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Expertise technique */}
      <section className="section-padding bg-gradient-to-br from-gray-50 to-white">
        <div className="container-wide max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-display font-bold text-4xl md:text-5xl text-gray-900 mb-6">
              Compétences techniques
            </h2>
            <p className="text-xl text-gray-600">
              Une expertise reconnue sur les technologies de pointe
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* IA & Data */}
            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <Code className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="font-bold text-xl mb-4">IA & Data Science</h3>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">Python</span>
                <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">TensorFlow</span>
                <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">Scikit-learn</span>
                <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">Pandas</span>
                <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">Llama</span>
                <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">Ollama</span>
              </div>
            </div>

            {/* Business Intelligence */}
            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                <TrendingUp className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="font-bold text-xl mb-4">Business Intelligence</h3>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">PowerBI</span>
                <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">Talend</span>
                <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">SQL</span>
                <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">ETL</span>
                <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">Data Viz</span>
              </div>
            </div>

            {/* Cloud & DevOps */}
            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                <Target className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="font-bold text-xl mb-4">Cloud & DevOps</h3>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">Azure</span>
                <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">AWS</span>
                <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">Docker</span>
                <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">Git</span>
                <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">CI/CD</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Valeurs */}
      <section className="section-padding bg-white">
        <div className="container-wide max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-display font-bold text-4xl md:text-5xl text-gray-900 mb-6">
              Mes valeurs
            </h2>
            <p className="text-xl text-gray-600">
              Ce qui guide mon approche et mes projets
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="font-bold text-xl mb-3">Excellence</h3>
              <p className="text-gray-600">
                Viser l'excellence dans chaque projet, chaque ligne de code, chaque interaction.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-secondary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Target className="w-8 h-8 text-secondary-600" />
              </div>
              <h3 className="font-bold text-xl mb-3">Impact</h3>
              <p className="text-gray-600">
                Créer des solutions qui ont un impact mesurable sur le business et les utilisateurs.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-accent-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-accent-600" />
              </div>
              <h3 className="font-bold text-xl mb-3">Partage</h3>
              <p className="text-gray-600">
                Transmettre mes connaissances et accompagner la montée en compétences des équipes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-gradient-to-r from-primary-500 via-secondary-500 to-accent-500 text-white">
        <div className="container-wide text-center">
          <h2 className="font-display font-bold text-4xl md:text-5xl mb-6">
            Travaillons ensemble
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Vous avez un projet de transformation digitale ? 
            Discutons de comment je peux vous aider à réussir.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="inline-flex items-center bg-white text-primary-600 px-10 py-5 rounded-xl font-bold text-xl hover:shadow-2xl hover:scale-105 transition-all duration-300">
              Réserver une consultation
              <ArrowRight className="ml-3 w-7 h-7" />
            </Link>
            <Link href="/realisations" className="inline-flex items-center bg-white/10 backdrop-blur-sm border-2 border-white text-white px-10 py-5 rounded-xl font-bold text-xl hover:bg-white/20 transition-all duration-300">
              Voir mes réalisations
              <ArrowRight className="ml-3 w-7 h-7" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
