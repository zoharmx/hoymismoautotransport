'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import Button from '@/components/ui/Button'
import { FiMenu, FiX, FiPhone, FiMail } from 'react-icons/fi'
import { FaTruck } from 'react-icons/fa'

const navLinks = [
  { name: 'Inicio', href: '#home' },
  { name: 'Servicios', href: '#services' },
  { name: 'Proceso', href: '#process' },
  { name: 'Cotizar', href: '#quote' },
  { name: 'Testimonios', href: '#testimonials' },
  { name: 'FAQ', href: '#faq' },
]

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'glass shadow-lg py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-3 group">
              <div className="relative w-16 h-16 md:w-20 md:h-20 transition-transform group-hover:scale-110">
                <Image
                  src="/images/logo.png"
                  alt="HoyMismo AutoTransport"
                  fill
                  className="object-contain"
                  priority
                />
              </div>
              <div className="hidden md:block">
                <div className="text-xl font-bold text-gray-900">
                  <span className="gradient-primary text-gradient">HoyMismo</span>
                </div>
                <div className="text-xs text-gray-600 font-semibold">AutoTransport</div>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-1">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="px-4 py-2 rounded-lg text-gray-700 hover:text-primary font-medium transition-colors relative group"
                >
                  {link.name}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full"></span>
                </a>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="hidden lg:flex items-center space-x-4">
              <a
                href="tel:+18001234567"
                className="flex items-center gap-2 text-gray-700 hover:text-primary transition-colors"
              >
                <FiPhone className="text-primary" />
                <span className="font-semibold">1-800-123-4567</span>
              </a>
              <Button variant="primary" size="sm">
                <FaTruck />
                Cotizar Ahora
              </Button>
              <Link href="/portal">
                <Button variant="outline" size="sm">
                  Portal Cliente
                </Button>
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              {isMobileMenuOpen ? (
                <FiX className="w-6 h-6 text-gray-900" />
              ) : (
                <FiMenu className="w-6 h-6 text-gray-900" />
              )}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 20 }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            {/* Overlay */}
            <div
              className="absolute inset-0 bg-black/50 backdrop-blur-sm"
              onClick={() => setIsMobileMenuOpen(false)}
            />

            {/* Menu Panel */}
            <div className="absolute right-0 top-0 bottom-0 w-80 max-w-full bg-white shadow-2xl">
              <div className="flex flex-col h-full">
                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b">
                  <div className="text-2xl font-bold">
                    <span className="gradient-primary text-gradient">HoyMismo</span>
                  </div>
                  <button
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="p-2 rounded-lg hover:bg-gray-100"
                  >
                    <FiX className="w-6 h-6" />
                  </button>
                </div>

                {/* Navigation */}
                <nav className="flex-1 overflow-y-auto p-6">
                  <div className="space-y-2">
                    {navLinks.map((link) => (
                      <a
                        key={link.name}
                        href={link.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="block px-4 py-3 rounded-lg text-gray-700 hover:bg-primary/10 hover:text-primary font-medium transition-colors"
                      >
                        {link.name}
                      </a>
                    ))}
                  </div>

                  <div className="mt-8 space-y-3">
                    <a
                      href="tel:+18001234567"
                      className="flex items-center gap-3 px-4 py-3 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors"
                    >
                      <FiPhone className="text-primary text-xl" />
                      <div>
                        <div className="text-xs text-gray-500">Llámanos</div>
                        <div className="font-semibold text-gray-900">1-800-123-4567</div>
                      </div>
                    </a>
                    <a
                      href="mailto:info@hoymismo.com"
                      className="flex items-center gap-3 px-4 py-3 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors"
                    >
                      <FiMail className="text-primary text-xl" />
                      <div>
                        <div className="text-xs text-gray-500">Email</div>
                        <div className="font-semibold text-gray-900">info@hoymismo.com</div>
                      </div>
                    </a>
                  </div>
                </nav>

                {/* Footer CTAs */}
                <div className="p-6 border-t space-y-3">
                  <Button variant="primary" fullWidth>
                    <FaTruck />
                    Cotizar Ahora
                  </Button>
                  <Link href="/portal">
                    <Button variant="outline" fullWidth>
                      Portal Cliente
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
