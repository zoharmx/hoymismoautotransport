'use client'

import { motion } from 'framer-motion'
import Container from '@/components/ui/Container'
import Section from '@/components/ui/Section'
import { FaCar, FaTruckMoving, FaShieldAlt, FaBolt, FaGlobe, FaStar } from 'react-icons/fa'
import { MdLuxuryDining } from 'react-icons/md'
import { GiCarDoor } from 'react-icons/gi'

const services = [
  {
    icon: FaTruckMoving,
    title: 'Transporte Abierto',
    description: 'Transporta tu vehículo de forma segura y económica en nuestros trailers abiertos.',
    features: ['Más económico', 'Rastreo GPS', 'Seguro incluido'],
    color: 'from-blue-500 to-blue-600',
  },
  {
    icon: GiCarDoor,
    title: 'Transporte Cerrado',
    description: 'Máxima protección para vehículos de lujo, clásicos o de alta gama.',
    features: ['Protección total', 'Vehículos premium', 'Cuidado especial'],
    color: 'from-purple-500 to-purple-600',
  },
  {
    icon: FaBolt,
    title: 'Servicio Express',
    description: 'Entrega prioritaria cuando el tiempo es esencial. Disponible 24/7.',
    features: ['1-3 días', 'Prioridad máxima', 'Seguimiento real-time'],
    color: 'from-orange-500 to-red-500',
  },
  {
    icon: FaGlobe,
    title: 'Internacional',
    description: 'Cruzamos fronteras. Transporte de USA a México y viceversa.',
    features: ['Documentación incluida', 'Gestión de aduanas', 'Entrega puerta a puerta'],
    color: 'from-green-500 to-emerald-600',
  },
  {
    icon: MdLuxuryDining,
    title: 'Vehículos de Lujo',
    description: 'Especialistas en transportar vehículos exóticos y de colección.',
    features: ['Manejo especializado', 'Seguro premium', 'White glove service'],
    color: 'from-yellow-500 to-amber-600',
  },
  {
    icon: FaStar,
    title: 'Door-to-Door',
    description: 'Recogemos y entregamos directamente en la dirección que necesites.',
    features: ['Máxima comodidad', 'Sin intermediarios', 'Servicio completo'],
    color: 'from-pink-500 to-rose-600',
  },
]

export default function Services() {
  return (
    <Section id="services" background="gradient">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary font-semibold text-sm mb-4">
            NUESTROS SERVICIOS
          </span>
          <h2 className="text-4xl md:text-5xl font-black mb-6">
            Soluciones de Transporte
            <span className="block gradient-primary text-gradient">Para Cada Necesidad</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Desde vehículos estándar hasta exóticos, tenemos la solución perfecta para ti
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -12, scale: 1.02 }}
              className="group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              {/* Gradient Border */}
              <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-100 transition-opacity -z-10 blur-xl`} />

              {/* Icon */}
              <div className="mb-6">
                <div className={`inline-flex w-16 h-16 rounded-xl bg-gradient-to-br ${service.color} items-center justify-center transform group-hover:scale-110 group-hover:rotate-6 transition-transform shadow-lg`}>
                  <service.icon className="text-white text-3xl" />
                </div>
              </div>

              {/* Content */}
              <h3 className="text-2xl font-bold mb-3 text-gray-900 group-hover:text-primary transition-colors">
                {service.title}
              </h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                {service.description}
              </p>

              {/* Features */}
              <ul className="space-y-2">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-sm text-gray-700">
                    <svg className="w-5 h-5 text-green-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              {/* Hover Effect Line */}
              <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${service.color} transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left rounded-b-2xl`} />
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <p className="text-lg text-gray-700 mb-6">
            ¿No estás seguro cuál servicio necesitas?
          </p>
          <div className="inline-flex items-center gap-4 bg-white rounded-2xl p-6 shadow-xl">
            <div className="text-5xl">💬</div>
            <div className="text-left">
              <div className="font-bold text-gray-900 text-lg">Habla con un Experto</div>
              <div className="text-gray-600">Te ayudamos a elegir la mejor opción</div>
            </div>
            <a href="tel:+18001234567" className="ml-4 px-8 py-3 gradient-primary text-white rounded-xl font-semibold hover:shadow-glow-orange transition-all">
              Llamar Ahora
            </a>
          </div>
        </motion.div>
      </Container>
    </Section>
  )
}
