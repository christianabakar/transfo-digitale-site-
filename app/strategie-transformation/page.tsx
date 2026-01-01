'use client'

import Link from 'next/link'
import { Lightbulb, Target, Rocket, TrendingUp, ArrowRight, CheckCircle, Sparkles, BarChart3, Users } from 'lucide-react'

export default function StrategieTransformation() {
  return (
    <div className="pt-24">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 min-h-[60vh] flex items-center">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-primary-500 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary-500 rounded-full blur-3xl"></div>
        </div>

        <div className="container-wide py-20 relative z-10">
          <div className="max-w-4xl">
            <div className="inline-flex items-center space-x-2 bg-white shadow-md px-6 py-3 rounded-full mb-8">
              <Lightbulb className="w-5 h-5 text-primary-500" />
              <span className="font-semibold bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">
                Stratégie & Transformation Digitale
              </span>
            </div>
            
            <h1 className="font-display font-bold text-5xl md:text-6xl text-gray-900 mb-6 leading-tight">
              Définissez votre <span className="bg-gradient-to-r from-primary-500 via-secondary-500 to-accent-500 bg-clip-text text-transparent">vision digitale</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-700 mb-8 leading-relaxed">
              Accompagnement stratégique pour aligner votre transformation digitale 
              avec vos objectifs business et créer de la valeur durable.
            </p>
            
            <Link href="/contact" className="btn-primary inline-flex items-center">
              Discuter de votre stratégie
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Les 4 domaines */}
      <section className="section-padding bg-white">
        <div className="container-wide">
          <div className="text-center mb-16">
            <h2 className="font-display font-bold text-4xl md:text-5xl text-gray-900 mb-6">
              Mes domaines d'intervention stratégique
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Une approche holistique pour réussir votre transformation digitale
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Stratégie digitale */}
            <div className="bg-gradient-to-br from-orange-50 to-white p-10 rounded-3xl shadow-xl border-2 border-orange-100 card-hover">
              <div className="w-20 h-20 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                <Target className="w-10 h-10 text-white" />
              </div>
              <h3 className="font-display font-bold text-2xl text-gray-900 mb-4">
                Stratégie Digitale
              </h3>
              <p className="text-gray-600 mb-6 text-lg">
                Définir la vision et la roadmap de votre transformation
              </p>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-5 h-5 text-orange-500 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">Diagnostic de maturité digitale</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-5 h-5 text-orange-500 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">Définition de la vision et des objectifs</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-5 h-5 text-orange-500 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">Roadmap pluriannuelle avec quick wins</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-5 h-5 text-orange-500 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">Alignement IT-Business</span>
                </li>
              </ul>
            </div>

            {/* Transformation digitale */}
            <div className="bg-gradient-to-br from-blue-50 to-white p-10 rounded-3xl shadow-xl border-2 border-blue-100 card-hover">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                <Rocket className="w-10 h-10 text-white" />
              </div>
              <h3 className="font-display font-bold text-2xl text-gray-900 mb-4">
                Transformation Digitale
              </h3>
              <p className="text-gray-600 mb-6 text-lg">
                Piloter le changement et transformer l'organisation
              </p>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-5 h-5 text-blue-500 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">Conduite du changement à grande échelle</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-5 h-5 text-blue-500 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">Transformation des processus métier</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-5 h-5 text-blue-500 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">Culture digitale et agilité</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-5 h-5 text-blue-500 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">Mesure de l'impact et ROI</span>
                </li>
              </ul>
            </div>

            {/* Innovation */}
            <div className="bg-gradient-to-br from-purple-50 to-white p-10 rounded-3xl shadow-xl border-2 border-purple-100 card-hover">
              <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                <Sparkles className="w-10 h-10 text-white" />
              </div>
              <h3 className="font-display font-bold text-2xl text-gray-900 mb-4">
                Innovation
              </h3>
              <p className="text-gray-600 mb-6 text-lg">
                Explorer et déployer les technologies émergentes
              </p>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-5 h-5 text-purple-500 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">Veille technologique et benchmarking</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-5 h-5 text-purple-500 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">POC et expérimentations IA/Blockchain/IoT</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-5 h-5 text-purple-500 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">Lab innovation et méthodologie Lean Startup</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-5 h-5 text-purple-500 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">Green IT et durabilité</span>
                </li>
              </ul>
            </div>

            {/* Stratégie Data driven */}
            <div className="bg-gradient-to-br from-green-50 to-white p-10 rounded-3xl shadow-xl border-2 border-green-100 card-hover">
              <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                <BarChart3 className="w-10 h-10 text-white" />
              </div>
              <h3 className="font-display font-bold text-2xl text-gray-900 mb-4">
                Stratégie Data Driven
              </h3>
              <p className="text-gray-600 mb-6 text-lg">
                Placer la donnée au cœur des décisions
              </p>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">Data Strategy et Data Governance</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">Monétisation des données</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">Culture data et démocratisation</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">IA au service du business</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-gradient-to-r from-primary-500 via-secondary-500 to-accent-500 text-white">
        <div className="container-wide text-center">
          <h2 className="font-display font-bold text-4xl md:text-5xl mb-6">
            Construisons ensemble votre stratégie digitale
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Prenons le temps d'analyser vos enjeux et de définir la meilleure approche
          </p>
          <Link href="/contact" className="inline-flex items-center bg-white text-primary-600 px-10 py-5 rounded-xl font-bold text-xl hover:shadow-2xl hover:scale-105 transition-all duration-300">
            Réserver une consultation stratégique
            <ArrowRight className="ml-3 w-7 h-7" />
          </Link>
        </div>
      </section>
    </div>
  )
}
