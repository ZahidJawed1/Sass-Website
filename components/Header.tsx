'use client'

import Link from 'next/link'
import { useState } from 'react'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-charcoal/80 backdrop-blur-md border-b border-gray-800">
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center space-x-2">
            <span className="text-2xl font-bold text-gradient">SaaS</span>
          </Link>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-gray-300 hover:text-electric-blue transition-colors">
              Home
            </Link>
            <Link href="/features" className="text-gray-300 hover:text-electric-blue transition-colors">
              Features
            </Link>
            <Link href="/pricing" className="text-gray-300 hover:text-electric-blue transition-colors">
              Pricing
            </Link>
            <Link href="/contact" className="text-gray-300 hover:text-electric-blue transition-colors">
              Contact
            </Link>
            <Link 
              href="/contact" 
              className="px-4 py-2 bg-electric-blue text-dark-black rounded-lg font-semibold hover:bg-electric-blue/80 transition-all hover:glow-effect"
            >
              Start Free Trial
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-gray-300 hover:text-electric-blue"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 space-y-4 animate-slide-up">
            <Link href="/" className="block text-gray-300 hover:text-electric-blue transition-colors">
              Home
            </Link>
            <Link href="/features" className="block text-gray-300 hover:text-electric-blue transition-colors">
              Features
            </Link>
            <Link href="/pricing" className="block text-gray-300 hover:text-electric-blue transition-colors">
              Pricing
            </Link>
            <Link href="/contact" className="block text-gray-300 hover:text-electric-blue transition-colors">
              Contact
            </Link>
            <Link 
              href="/contact" 
              className="block px-4 py-2 bg-electric-blue text-dark-black rounded-lg font-semibold text-center hover:bg-electric-blue/80 transition-all"
            >
              Start Free Trial
            </Link>
          </div>
        )}
      </nav>
    </header>
  )
}

