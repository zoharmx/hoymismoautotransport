'use client'

import { motion } from 'framer-motion'
import Container from '@/components/ui/Container'
import Section from '@/components/ui/Section'
import { FaStar, FaQuoteLeft } from 'react-icons/fa'

const testimonials = [
  {
    name: 'Carlos Rodríguez',
    location: 'Los Angeles, CA',
    rating: 5,
    text: 'Excelente servicio! Transportaron mi Tesla desde California hasta Texas sin un solo rasguño. El seguimiento en tiempo real me dio mucha tranquilidad.',
    vehicle: 'Tesla Model 3',
    avatar: '👨',
  },
  {
    name: 'María González',
    location: 'Miami, FL',
    rating: 5,
    text: 'Súper profesionales. Recogieron mi auto puntualmente y lo entregaron antes de lo esperado. Definitivamente los recomendaré a mis amigos.',
    vehicle: 'Honda CR-V',
    avatar: '👩',
  },
  {
    name: 'Roberto Martínez',
    location: 'Houston, TX',
    rating: 5,
    text: 'Transporté mi auto clásico con servicio cerrado. El trato fue excelente y el precio muy competitivo. Volveré a usar sus servicios.',
    vehicle: 'Mustang 1967',
    avatar: '🧔',
  },
  {
    name: 'Ana López',
    location: 'Phoenix, AZ',
    rating: 5,
    text: 'Primera vez usando transporte de autos y HoyMismo hizo todo súper fácil. Atención al cliente excepcional, respondieron todas mis dudas.',
    vehicle: 'Toyota Camry',
    avatar: '👩‍🦱',
  },
]

export default function Testimonials() {
  return (
    <Section id="testimonials" background="gradient">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary font-semibold text-sm mb-4">
            TESTIMONIOS
          </span>
          <h2 className="text-4xl md:text-5xl font-black mb-6">
            Lo que Dicen Nuestros
            <span className="block gradient-primary text-gradient">Clientes Satisfechos</span>
          </h2>
          <div className="flex items-center justify-center gap-2 mb-4">
            {[...Array(5)].map((_, i) => (
              <FaStar key={i} className="text-yellow-400 text-2xl" />
            ))}
            <span className="text-2xl font-bold ml-3">4.9/5.0</span>
          </div>
          <p className="text-lg text-gray-600">
            Basado en más de 5,000 reseñas verificadas
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-3xl">
                  {testimonial.avatar}
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-lg text-gray-900">
                    {testimonial.name}
                  </h4>
                  <p className="text-sm text-gray-600">{testimonial.location}</p>
                  <div className="flex gap-1 mt-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <FaStar key={i} className="text-yellow-400 text-sm" />
                    ))}
                  </div>
                </div>
                <FaQuoteLeft className="text-4xl text-primary/10" />
              </div>

              <p className="text-gray-700 leading-relaxed mb-4">
                "{testimonial.text}"
              </p>

              <div className="inline-block px-4 py-2 bg-gray-100 rounded-lg">
                <span className="text-xs text-gray-600">Vehículo: </span>
                <span className="text-sm font-semibold text-gray-900">
                  {testimonial.vehicle}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </Section>
  )
}
