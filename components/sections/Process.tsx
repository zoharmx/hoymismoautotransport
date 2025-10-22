'use client'

import { motion } from 'framer-motion'
import Container from '@/components/ui/Container'
import Section from '@/components/ui/Section'
import { FaCalculator, FaCalendarCheck, FaTruck, FaCheckCircle } from 'react-icons/fa'

const steps = [
  {
    number: '01',
    icon: FaCalculator,
    title: 'Cotiza Gratis',
    description: 'Ingresa los detalles de tu vehículo y obtén una cotización instantánea sin compromiso.',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    number: '02',
    icon: FaCalendarCheck,
    title: 'Agenda Recogida',
    description: 'Elige la fecha y hora que mejor te convenga. Nos adaptamos a tu agenda.',
    color: 'from-purple-500 to-pink-500',
  },
  {
    number: '03',
    icon: FaTruck,
    title: 'Transportamos',
    description: 'Rastreamos tu vehículo en tiempo real mientras lo transportamos con máxima seguridad.',
    color: 'from-orange-500 to-red-500',
  },
  {
    number: '04',
    icon: FaCheckCircle,
    title: 'Recibe tu Auto',
    description: 'Entregamos tu vehículo en perfectas condiciones. ¡Satisfacción garantizada!',
    color: 'from-green-500 to-emerald-500',
  },
]

export default function Process() {
  return (
    <Section id="process" background="white">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary font-semibold text-sm mb-4">
            PROCESO SIMPLE
          </span>
          <h2 className="text-4xl md:text-5xl font-black mb-6">
            Transportar tu Auto es
            <span className="block gradient-primary text-gradient">Más Fácil que Nunca</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Solo 4 pasos simples para que tu vehículo llegue seguro a su destino
          </p>
        </motion.div>

        {/* Desktop Timeline */}
        <div className="hidden md:block relative">
          {/* Connection Line */}
          <div className="absolute top-1/4 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-purple-500 via-orange-500 to-green-500 opacity-20" />

          <div className="grid md:grid-cols-4 gap-8 relative">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="relative"
              >
                {/* Step Card */}
                <div className="text-center">
                  {/* Icon */}
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className="relative inline-block mb-6"
                  >
                    <div className={`w-24 h-24 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center shadow-xl mx-auto`}>
                      <step.icon className="text-white text-4xl" />
                    </div>
                    <div className={`absolute -top-3 -right-3 w-12 h-12 rounded-full bg-gradient-to-br ${step.color} flex items-center justify-center font-black text-white text-lg shadow-lg`}>
                      {step.number}
                    </div>
                    {/* Glow Effect */}
                    <motion.div
                      animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0, 0.5] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className={`absolute inset-0 w-24 h-24 mx-auto rounded-2xl bg-gradient-to-br ${step.color} blur-xl`}
                    />
                  </motion.div>

                  {/* Content */}
                  <h3 className="text-2xl font-bold mb-3 text-gray-900">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>

                {/* Arrow */}
                {index < steps.length - 1 && (
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.2 + 0.3 }}
                    className="absolute top-12 -right-4 hidden lg:block"
                  >
                    <svg width="30" height="30" viewBox="0 0 30 30" fill="none">
                      <path d="M5 15H25M25 15L15 5M25 15L15 25" stroke="url(#gradient)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      <defs>
                        <linearGradient id="gradient" x1="5" y1="15" x2="25" y2="15">
                          <stop offset="0%" stopColor="#FF6B35" stopOpacity="0.5" />
                          <stop offset="100%" stopColor="#FF6B35" stopOpacity="1" />
                        </linearGradient>
                      </defs>
                    </svg>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Mobile Timeline */}
        <div className="md:hidden space-y-8">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="flex gap-6"
            >
              {/* Icon */}
              <div className="flex-shrink-0">
                <div className={`w-20 h-20 rounded-xl bg-gradient-to-br ${step.color} flex items-center justify-center shadow-lg relative`}>
                  <step.icon className="text-white text-3xl" />
                  <div className={`absolute -top-2 -right-2 w-8 h-8 rounded-full bg-gradient-to-br ${step.color} flex items-center justify-center font-bold text-white text-sm shadow-md`}>
                    {step.number}
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="flex-1 pt-2">
                <h3 className="text-xl font-bold mb-2 text-gray-900">
                  {step.title}
                </h3>
                <p className="text-gray-600">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 text-center bg-gradient-to-r from-primary to-accent rounded-3xl p-12 text-white shadow-2xl"
        >
          <h3 className="text-3xl md:text-4xl font-black mb-4">
            ¿Listo para Comenzar?
          </h3>
          <p className="text-xl mb-8 opacity-90">
            Obtén tu cotización gratis en menos de 2 minutos
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a href="#quote" className="px-8 py-4 bg-white text-primary rounded-xl font-bold text-lg hover:shadow-2xl hover:-translate-y-1 transition-all">
              Cotizar Ahora →
            </a>
            <a href="tel:+18001234567" className="px-8 py-4 bg-white/20 backdrop-blur-sm border-2 border-white text-white rounded-xl font-bold text-lg hover:bg-white/30 transition-all">
              📞 Llamar Ahora
            </a>
          </div>
        </motion.div>
      </Container>
    </Section>
  )
}
