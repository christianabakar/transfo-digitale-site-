'use client'

import { useState } from 'react'
import { Mail, MapPin, Phone, Linkedin, Github, Calendar, Send } from 'lucide-react'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    subject: 'consultation',
    message: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      // TODO: Intégrer avec Formspree ou votre backend
      // Pour l'instant, simulation
      await new Promise((resolve) => setTimeout(resolve, 1000))
      
      console.log('Form data:', formData)
      setSubmitStatus('success')
      setFormData({
        name: '',
        email: '',
        company: '',
        subject: 'consultation',
        message: '',
      })
    } catch (error) {
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
      setTimeout(() => setSubmitStatus('idle'), 5000)
    }
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <div className="pt-24">
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-50 via-white to-secondary-50 section-padding">
        <div className="container-custom text-center">
          <h1 className="font-display font-bold text-5xl md:text-6xl text-gray-900 mb-6">
            Parlons de votre <span className="gradient-text">transformation</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Que vous ayez un projet en tête ou simplement des questions, 
            je suis là pour vous accompagner dans votre transformation digitale.
          </p>
        </div>
      </section>

      {/* Contact Options */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Formulaire */}
            <div>
              <h2 className="font-display font-bold text-3xl mb-8">
                Envoyez-moi un message
              </h2>
              
              {submitStatus === 'success' && (
                <div className="bg-green-50 border border-green-200 text-green-800 px-6 py-4 rounded-lg mb-6">
                  ✅ Message envoyé avec succès ! Je vous répondrai dans les 24h.
                </div>
              )}

              {submitStatus === 'error' && (
                <div className="bg-red-50 border border-red-200 text-red-800 px-6 py-4 rounded-lg mb-6">
                  ❌ Une erreur s'est produite. Veuillez réessayer ou m'envoyer un email directement.
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block font-semibold mb-2">
                    Nom complet *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="Votre nom"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block font-semibold mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="votre@email.com"
                  />
                </div>

                <div>
                  <label htmlFor="company" className="block font-semibold mb-2">
                    Entreprise
                  </label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="Nom de votre entreprise"
                  />
                </div>

                <div>
                  <label htmlFor="subject" className="block font-semibold mb-2">
                    Type de demande *
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    required
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  >
                    <option value="consultation">Consultation stratégique</option>
                    <option value="projet">Démarrer un projet</option>
                    <option value="formation">Demande de formation</option>
                    <option value="partenariat">Partenariat / Collaboration</option>
                    <option value="recrutement">Opportunité d'emploi</option>
                    <option value="autre">Autre</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block font-semibold mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={6}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="Décrivez brièvement votre besoin ou projet..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full btn-primary flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <span className="mr-2">Envoi en cours...</span>
                      <div className="animate-spin w-5 h-5 border-2 border-white border-t-transparent rounded-full" />
                    </>
                  ) : (
                    <>
                      Envoyer le message
                      <Send className="ml-2 w-5 h-5" />
                    </>
                  )}
                </button>
              </form>
            </div>

            {/* Informations de contact */}
            <div>
              <h2 className="font-display font-bold text-3xl mb-8">
                Autres moyens de contact
              </h2>

              <div className="space-y-6 mb-12">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-primary-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Email</h3>
                    <a
                      href="mailto:contact@christiankoffi.tech"
                      className="text-primary-600 hover:underline"
                    >
                      contact@christiankoffi.tech
                    </a>
                    <p className="text-sm text-gray-600 mt-1">
                      Réponse sous 24h
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-primary-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Localisation</h3>
                    <p className="text-gray-700">Abidjan, Côte d'Ivoire</p>
                    <p className="text-sm text-gray-600 mt-1">
                      Disponible pour missions en Afrique francophone
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-primary-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Téléphone</h3>
                    <p className="text-gray-700">+225 XX XX XX XX XX</p>
                    <p className="text-sm text-gray-600 mt-1">
                      Lun-Ven : 9h-18h (GMT)
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Calendar className="w-6 h-6 text-primary-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Calendrier</h3>
                    <a
                      href="#"
                      className="text-primary-600 hover:underline"
                    >
                      Réserver un créneau (Cal.com)
                    </a>
                    <p className="text-sm text-gray-600 mt-1">
                      Consultation gratuite de 30 min
                    </p>
                  </div>
                </div>
              </div>

              {/* Réseaux sociaux */}
              <div className="border-t border-gray-200 pt-8">
                <h3 className="font-display font-bold text-xl mb-6">
                  Suivez-moi
                </h3>
                <div className="flex space-x-4">
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-primary-100 hover:bg-primary-600 text-primary-600 hover:text-white rounded-lg flex items-center justify-center transition-colors"
                  >
                    <Linkedin className="w-6 h-6" />
                  </a>
                  <a
                    href="https://github.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-primary-100 hover:bg-primary-600 text-primary-600 hover:text-white rounded-lg flex items-center justify-center transition-colors"
                  >
                    <Github className="w-6 h-6" />
                  </a>
                </div>
              </div>

              {/* Horaires de disponibilité */}
              <div className="bg-primary-50 p-6 rounded-xl mt-8">
                <h3 className="font-semibold text-lg mb-3">
                  ⏰ Meilleurs moments pour me contacter
                </h3>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li>• <strong>Urgent :</strong> Email (réponse sous 24h)</li>
                  <li>• <strong>Projet complexe :</strong> Réserver un appel vidéo</li>
                  <li>• <strong>Question rapide :</strong> LinkedIn Message</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom max-w-4xl">
          <h2 className="font-display font-bold text-4xl text-center mb-12">
            Questions fréquentes
          </h2>
          <div className="space-y-6">
            {[
              {
                q: 'Quel est le délai de réponse ?',
                a: 'Je réponds généralement sous 24h en semaine. Pour les demandes urgentes, privilégiez l\'email avec [URGENT] dans le sujet.',
              },
              {
                q: 'La consultation initiale est-elle gratuite ?',
                a: 'Oui, le premier appel stratégique de 30 minutes est totalement gratuit. Cela nous permet de comprendre vos besoins et voir si nous pouvons travailler ensemble.',
              },
              {
                q: 'Travaillez-vous avec des entreprises de toutes tailles ?',
                a: 'Oui, je travaille aussi bien avec des startups que des grandes entreprises. Mon approche s\'adapte à votre contexte et budget.',
              },
              {
                q: 'Proposez-vous des formations en entreprise ?',
                a: 'Absolument ! Je conçois des formations sur-mesure en IA, Data Science, et Transformation Digitale pour vos équipes.',
              },
            ].map((faq, index) => (
              <div key={index} className="bg-white p-6 rounded-xl border border-gray-200">
                <h3 className="font-semibold text-lg mb-2">{faq.q}</h3>
                <p className="text-gray-600">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
