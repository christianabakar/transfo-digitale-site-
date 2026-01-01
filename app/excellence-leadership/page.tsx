'use client'

import Link from 'next/link'
import { Target, Users, TrendingUp, Award, ArrowRight, CheckCircle, Zap, BarChart3 } from 'lucide-react'

export default function ExcellenceLeadership() {
  return (
    <div className="pt-24">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-indigo-50 via-blue-50 to-cyan-50 min-h-[60vh] flex items-center">
        <div className="container-wide py-20 relative z-10">
          <div className="max-w-4xl">
            <div className="inline-flex items-center space-x-2 bg-white shadow-md px-6 py-3 rounded-full mb-8">
              <Award className="w-5 h-5 text-primary-500" />
              <span className="font-semibold bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">
                Excellence Opérationnelle & Leadership
              </span>
            </div>
            
            <h1 className="font-display font-bold text-5xl md:text-6xl text-gray-900 mb-6 leading-tight">
              Pilotez l'excellence <span className="bg-gradient-to-r from-primary-500 via-secondary-500 to-accent-500 bg-clip-text text-transparent">opérationnelle</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-700 mb-8 leading-relaxed">
              Méthodes éprouvées pour optimiser vos processus, piloter vos projets 
              et développer un leadership transformationnel.
            </p>
            
            <Link href="/contact" className="btn-primary inline-flex items-center">
              Améliorer vos performances
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Les 3 domaines */}
      <section className="section-padding bg-white">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Gestion de projets */}
            <div className="bg-gradient-to-br from-blue-50 to-white p-10 rounded-3xl shadow-xl border-2 border-blue-100 card-hover">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                <Target className="w-10 h-10 text-white" />
              </div>
              <h3 className="font-display font-bold text-2xl text-gray-900 mb-4">
                Gestion des Projets & Agilité
              </h3>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-5 h-5 text-blue-500 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">Méthodologies Agile/Scrum/PMI</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-5 h-5 text-blue-500 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">PMO et portefeuille de projets</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-5 h-5 text-blue-500 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">Gestion des risques et budget</span>
                </li>
              </ul>
            </div>

            {/* Leadership */}
            <div className="bg-gradient-to-br from-purple-50 to-white p-10 rounded-3xl shadow-xl border-2 border-purple-100 card-hover">
              <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                <Users className="w-10 h-10 text-white" />
              </div>
              <h3 className="font-display font-bold text-2xl text-gray-900 mb-4">
                Leadership
              </h3>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-5 h-5 text-purple-500 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">Management d'équipes tech</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-5 h-5 text-purple-500 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">Coaching et développement</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-5 h-5 text-purple-500 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">Culture agile et innovation</span>
                </li>
              </ul>
            </div>

            {/* Excellence opérationnelle */}
            <div className="bg-gradient-to-br from-green-50 to-white p-10 rounded-3xl shadow-xl border-2 border-green-100 card-hover">
              <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                <TrendingUp className="w-10 h-10 text-white" />
              </div>
              <h3 className="font-display font-bold text-2xl text-gray-900 mb-4">
                Excellence Opérationnelle
              </h3>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">Lean Six Sigma</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">KPIs et tableaux de bord</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">Automatisation des processus</span>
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
            Optimisez vos opérations dès aujourd'hui
          </h2>
          <Link href="/contact" className="inline-flex items-center bg-white text-primary-600 px-10 py-5 rounded-xl font-bold text-xl hover:shadow-2xl hover:scale-105 transition-all duration-300">
            Demander un audit
            <ArrowRight className="ml-3 w-7 h-7" />
          </Link>
        </div>
      </section>
    </div>
  )
}
