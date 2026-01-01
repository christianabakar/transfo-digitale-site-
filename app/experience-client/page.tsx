'use client'

import Link from 'next/link'
import { Heart, Users, Smile, Star, ArrowRight, CheckCircle, TrendingUp, MessageCircle } from 'lucide-react'

export default function ExperienceClient() {
  return (
    <div className="pt-24">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-pink-50 via-rose-50 to-red-50 min-h-[60vh] flex items-center">
        <div className="container-wide py-20 relative z-10">
          <div className="max-w-4xl">
            <div className="inline-flex items-center space-x-2 bg-white shadow-md px-6 py-3 rounded-full mb-8">
              <Heart className="w-5 h-5 text-primary-500" />
              <span className="font-semibold bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">
                Expérience & Culture Client
              </span>
            </div>
            
            <h1 className="font-display font-bold text-5xl md:text-6xl text-gray-900 mb-6 leading-tight">
              Placez le client au <span className="bg-gradient-to-r from-primary-500 via-secondary-500 to-accent-500 bg-clip-text text-transparent">cœur</span> de votre stratégie
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-700 mb-8 leading-relaxed">
              Transformez l'expérience client avec le digital et développez 
              une culture centrée sur la satisfaction et l'engagement.
            </p>
            
            <Link href="/contact" className="btn-primary inline-flex items-center">
              Améliorer votre expérience client
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Les 2 domaines */}
      <section className="section-padding bg-white">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Expérience client */}
            <div className="bg-gradient-to-br from-pink-50 to-white p-10 rounded-3xl shadow-xl border-2 border-pink-100 card-hover">
              <div className="w-20 h-20 bg-gradient-to-br from-pink-500 to-rose-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                <Smile className="w-10 h-10 text-white" />
              </div>
              <h3 className="font-display font-bold text-2xl text-gray-900 mb-4">
                Expérience Client
              </h3>
              <p className="text-gray-600 mb-6 text-lg">
                Digitalisez et optimisez le parcours client
              </p>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-5 h-5 text-pink-500 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">Cartographie du parcours client</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-5 h-5 text-pink-500 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">Digitalisation des points de contact</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-5 h-5 text-pink-500 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">Omnicanalité (mobile, web, agence)</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-5 h-5 text-pink-500 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">Personnalisation par l'IA</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-5 h-5 text-pink-500 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">Self-service et automatisation</span>
                </li>
              </ul>
              <div className="bg-pink-50 p-4 rounded-lg">
                <p className="text-sm font-semibold text-pink-900">📱 Projet ROBEN</p>
                <p className="text-sm text-pink-700 mt-1">
                  95% d'adoption en 2 mois, 4.2/5 satisfaction
                </p>
              </div>
            </div>

            {/* Orientation client */}
            <div className="bg-gradient-to-br from-blue-50 to-white p-10 rounded-3xl shadow-xl border-2 border-blue-100 card-hover">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                <Star className="w-10 h-10 text-white" />
              </div>
              <h3 className="font-display font-bold text-2xl text-gray-900 mb-4">
                Orientation Client
              </h3>
              <p className="text-gray-600 mb-6 text-lg">
                Développez une culture client dans toute l'organisation
              </p>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-5 h-5 text-blue-500 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">Formation à la culture client</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-5 h-5 text-blue-500 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">Mesure de satisfaction (NPS, CSAT)</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-5 h-5 text-blue-500 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">Voice of Customer (VoC)</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-5 h-5 text-blue-500 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">CRM et gestion de la relation</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-5 h-5 text-blue-500 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">Programme de fidélisation</span>
                </li>
              </ul>
              <div className="bg-blue-50 p-4 rounded-lg">
                <p className="text-sm font-semibold text-blue-900">🎯 Impact type</p>
                <p className="text-sm text-blue-700 mt-1">
                  +25 points NPS en 6 mois
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-gradient-to-r from-primary-500 via-secondary-500 to-accent-500 text-white">
        <div className="container-wide text-center">
          <h2 className="font-display font-bold text-4xl md:text-5xl mb-6">
            Enchantez vos clients dès aujourd'hui
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Transformons ensemble l'expérience que vous offrez à vos clients
          </p>
          <Link href="/contact" className="inline-flex items-center bg-white text-primary-600 px-10 py-5 rounded-xl font-bold text-xl hover:shadow-2xl hover:scale-105 transition-all duration-300">
            Améliorer mon expérience client
            <ArrowRight className="ml-3 w-7 h-7" />
          </Link>
        </div>
      </section>
    </div>
  )
}
