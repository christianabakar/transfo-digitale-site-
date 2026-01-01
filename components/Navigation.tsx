'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { Menu, X, ChevronDown } from 'lucide-react'

const navigationItems = [
  { name: 'Accueil', href: '/' },
  {
    name: 'Expertise',
    href: '/expertise',
    children: [
      { name: 'Stratégie & Transformation Digitale', href: '/strategie-transformation', description: 'Vision et stratégie globale' },
      { name: 'Technologie, Data & IA', href: '/technologie-data-ia', description: 'Solutions techniques et IA' },
      { name: 'Excellence Opérationnelle & Leadership', href: '/excellence-leadership', description: 'Méthodes et pilotage' },
      { name: 'Expérience & Culture Client', href: '/experience-client', description: 'Satisfaction et engagement' },
    ],
  },
  { name: 'Réalisations', href: '/realisations' },
  { name: 'Blog', href: '/blog' },
  { name: 'Ressources', href: '/ressources' },
  { name: 'À Propos', href: '/a-propos' },
  { name: 'Contact', href: '/contact' },
]

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)

  // Fermer le dropdown au scroll
  React.useEffect(() => {
    const handleScroll = () => {
      if (openDropdown) {
        setOpenDropdown(null)
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [openDropdown])

  return (
    <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-md z-50 border-b border-gray-200 shadow-sm">
      <div className="container-custom">
        <div className="flex items-center justify-between h-28 py-5">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-lg flex items-center justify-center text-white font-bold text-xl transform group-hover:scale-110 transition-transform duration-300">
              CN
            </div>
            <div className="hidden md:block">
              <div className="font-display font-bold text-xl text-gray-900">
                Christian NDZUNE
              </div>
              <div className="text-xs text-gray-600">
                Transformation Digitale
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-3">
            {navigationItems.map((item) => (
              <div key={item.name} className="relative group">
                {item.children ? (
                  <>
                    <button
                      className="flex items-center space-x-1 px-5 py-3 text-gray-700 hover:text-primary-600 transition-colors duration-200 font-medium"
                      onMouseEnter={() => setOpenDropdown(item.name)}
                    >
                      <span>{item.name}</span>
                      <ChevronDown className="w-4 h-4" />
                    </button>
                    {openDropdown === item.name && (
                      <div
                        className="absolute top-full left-0 mt-2 w-96 bg-white shadow-xl rounded-lg border border-gray-100 py-3 animate-fade-in"
                        onMouseLeave={() => setOpenDropdown(null)}
                      >
                        {item.children.map((child) => (
                          <Link
                            key={child.name}
                            href={child.href}
                            className="block px-6 py-4 hover:bg-primary-50 transition-colors duration-200 group"
                            onClick={() => setOpenDropdown(null)}
                          >
                            <div className="font-semibold text-gray-900 group-hover:text-primary-600 mb-1">
                              {child.name}
                            </div>
                            {child.description && (
                              <div className="text-sm text-gray-500 group-hover:text-primary-500">
                                {child.description}
                              </div>
                            )}
                          </Link>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  <Link
                    href={item.href}
                    className="block px-5 py-3 text-gray-700 hover:text-primary-600 transition-colors duration-200 font-medium"
                  >
                    {item.name}
                  </Link>
                )}
              </div>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden lg:block">
            <Link href="/contact" className="btn-primary">
              Consultation Gratuite
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="lg:hidden bg-white border-t border-gray-200 animate-slide-up">
          <div className="container-custom py-4 space-y-2">
            {navigationItems.map((item) => (
              <div key={item.name}>
                {item.children ? (
                  <>
                    <button
                      onClick={() =>
                        setOpenDropdown(openDropdown === item.name ? null : item.name)
                      }
                      className="w-full flex items-center justify-between px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-lg transition-colors"
                    >
                      <span className="font-medium">{item.name}</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform ${
                          openDropdown === item.name ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {openDropdown === item.name && (
                      <div className="mt-2 ml-4 space-y-1">
                        {item.children.map((child) => (
                          <Link
                            key={child.name}
                            href={child.href}
                            className="block px-4 py-2 text-gray-600 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
                            onClick={() => setIsOpen(false)}
                          >
                            {child.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  <Link
                    href={item.href}
                    className="block px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-lg transition-colors font-medium"
                    onClick={() => setIsOpen(false)}
                  >
                    {item.name}
                  </Link>
                )}
              </div>
            ))}
            <div className="pt-4">
              <Link
                href="/contact"
                className="block w-full text-center btn-primary"
                onClick={() => setIsOpen(false)}
              >
                Consultation Gratuite
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}
