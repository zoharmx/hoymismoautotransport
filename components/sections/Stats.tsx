'use client'

import { motion } from 'framer-motion'
import Container from '@/components/ui/Container'
import Section from '@/components/ui/Section'
import { FaTruck, FaUsers, FaStar, FaMapMarkedAlt } from 'react-icons/fa'

const stats = [
  {
    icon: FaTruck,
    value: '15,000+',
    label: 'Vehículos Transportados',
    color: 'from-orange-500 to-red-500',
  },
  {
    icon: FaUsers,
    value: '12,000+',
    label: 'Clientes Satisfechos',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    icon: FaStar,
    value: '4.9/5',
    label: 'Calificación Promedio',
    color: 'from-yellow-500 to-amber-500',
  },
  {
    icon: FaMapMarkedAlt,
    value: '50',
    label: 'Estados Cubiertos',
    color: 'from-green-500 to-emerald-500',
  },
]

export default function Stats() {
  return (
    <Section background="white" className="py-20">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-black mb-4">
            Números que <span className="gradient-primary text-gradient">Hablan por Nosotros</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Años de experiencia transportando vehículos con seguridad y puntualidad
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ y: -8 }}
              className="text-center"
            >
              <div className="mb-6 relative">
                <div className={`w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br ${stat.color} p-4 shadow-lg transform transition-transform hover:scale-110 hover:rotate-6`}>
                  <stat.icon className="w-full h-full text-white" />
                </div>
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className={`absolute inset-0 w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br ${stat.color} opacity-20 blur-xl`}
                />
              </div>
              <div className="text-4xl md:text-5xl font-black mb-2 text-gray-900">
                {stat.value}
              </div>
              <div className="text-sm md:text-base text-gray-600 font-medium">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </Section>
  )
}
