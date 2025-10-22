'use client'

import Link from 'next/link'
import Image from 'next/image'
import { FaFacebook, FaInstagram, FaTwitter, FaLinkedin, FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="relative w-16 h-16">
                <Image
                  src="/images/logo.png"
                  alt="HoyMismo"
                  fill
                  className="object-contain"
                />
              </div>
              <div>
                <div className="text-xl font-bold gradient-primary text-gradient">
                  HoyMismo
                </div>
                <div className="text-sm text-gray-400">AutoTransport</div>
              </div>
            </div>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Transportando vehículos con seguridad y profesionalismo a través de todo USA y México desde 2010.
            </p>
            <div className="flex gap-4">
              {[
                { icon: FaFacebook, href: '#' },
                { icon: FaInstagram, href: '#' },
                { icon: FaTwitter, href: '#' },
                { icon: FaLinkedin, href: '#' },
              ].map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  className="w-10 h-10 rounded-full bg-white/10 hover:bg-primary flex items-center justify-center transition-colors"
                >
                  <social.icon className="text-xl" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-6">Enlaces Rápidos</h3>
            <ul className="space-y-3">
              {[
                { name: 'Inicio', href: '#home' },
                { name: 'Servicios', href: '#services' },
                { name: 'Proceso', href: '#process' },
                { name: 'Cotización', href: '#quote' },
                { name: 'Testimonios', href: '#testimonials' },
                { name: 'FAQ', href: '#faq' },
                { name: 'Portal Cliente', href: '/portal' },
              ].map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-primary transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-bold mb-6">Servicios</h3>
            <ul className="space-y-3">
              {[
                'Transporte Abierto',
                'Transporte Cerrado',
                'Servicio Express',
                'Transporte Internacional',
                'Vehículos de Lujo',
                'Door-to-Door',
                'Seguimiento GPS',
              ].map((service, index) => (
                <li key={index}>
                  <a
                    href="#services"
                    className="text-gray-400 hover:text-primary transition-colors"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold mb-6">Contacto</h3>
            <ul className="space-y-4">
              <li>
                <a
                  href="tel:+18001234567"
                  className="flex items-center gap-3 text-gray-400 hover:text-primary transition-colors group"
                >
                  <div className="w-10 h-10 rounded-lg bg-white/10 group-hover:bg-primary flex items-center justify-center transition-colors">
                    <FaPhone />
                  </div>
                  <div>
                    <div className="text-xs text-gray-500">Llámanos</div>
                    <div className="font-semibold text-white">1-800-123-4567</div>
                  </div>
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@hoymismo.com"
                  className="flex items-center gap-3 text-gray-400 hover:text-primary transition-colors group"
                >
                  <div className="w-10 h-10 rounded-lg bg-white/10 group-hover:bg-primary flex items-center justify-center transition-colors">
                    <FaEnvelope />
                  </div>
                  <div>
                    <div className="text-xs text-gray-500">Email</div>
                    <div className="font-semibold text-white">info@hoymismo.com</div>
                  </div>
                </a>
              </li>
              <li>
                <div className="flex items-start gap-3 text-gray-400">
                  <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center">
                    <FaMapMarkerAlt />
                  </div>
                  <div>
                    <div className="text-xs text-gray-500">Oficina</div>
                    <div className="font-semibold text-white">Los Angeles, CA</div>
                  </div>
                </div>
              </li>
            </ul>

            <div className="mt-6 p-4 bg-white/5 rounded-xl">
              <div className="text-sm text-gray-400 mb-2">Horario de Atención</div>
              <div className="font-semibold">24/7 Disponible</div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-sm text-gray-400">
              © 2024 HoyMismo AutoTransport. Todos los derechos reservados.
            </div>
            <div className="flex gap-6 text-sm">
              <a href="#" className="text-gray-400 hover:text-primary transition-colors">
                Términos y Condiciones
              </a>
              <a href="#" className="text-gray-400 hover:text-primary transition-colors">
                Política de Privacidad
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
