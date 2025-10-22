'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Container from '@/components/ui/Container'
import Section from '@/components/ui/Section'
import Button from '@/components/ui/Button'
import { FaMapMarkerAlt, FaCar, FaCalendar, FaShieldAlt } from 'react-icons/fa'

export default function QuoteCalculator() {
  const [formData, setFormData] = useState({
    from: '',
    to: '',
    vehicleType: '',
    transportType: 'open',
    pickupDate: '',
  })

  const [showEstimate, setShowEstimate] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setShowEstimate(true)
  }

  const estimatedPrice = Math.floor(Math.random() * (1500 - 800) + 800)

  return (
    <Section id="quote" background="dark" className="relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent rounded-full blur-3xl" />
      </div>

      <Container className="relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-primary/20 text-primary font-semibold text-sm mb-4">
            COTIZACIÓN GRATIS
          </span>
          <h2 className="text-4xl md:text-5xl font-black mb-6 text-white">
            Calcula el Costo de tu
            <span className="block gradient-primary text-gradient">Transporte al Instante</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Sin compromiso. Sin cargos ocultos. Transparencia total.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start max-w-6xl mx-auto">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-3xl p-8 md:p-10 shadow-2xl"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* From */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  <FaMapMarkerAlt className="inline text-primary mr-2" />
                  Ciudad de Origen
                </label>
                <input
                  type="text"
                  placeholder="Ej: Los Angeles, CA"
                  value={formData.from}
                  onChange={(e) => setFormData({ ...formData, from: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all outline-none"
                  required
                />
              </div>

              {/* To */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  <FaMapMarkerAlt className="inline text-green-500 mr-2" />
                  Ciudad de Destino
                </label>
                <input
                  type="text"
                  placeholder="Ej: Miami, FL"
                  value={formData.to}
                  onChange={(e) => setFormData({ ...formData, to: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all outline-none"
                  required
                />
              </div>

              {/* Vehicle Type */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  <FaCar className="inline text-primary mr-2" />
                  Tipo de Vehículo
                </label>
                <select
                  value={formData.vehicleType}
                  onChange={(e) => setFormData({ ...formData, vehicleType: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all outline-none"
                  required
                >
                  <option value="">Selecciona...</option>
                  <option value="sedan">Sedán</option>
                  <option value="suv">SUV / Camioneta</option>
                  <option value="luxury">Vehículo de Lujo</option>
                  <option value="classic">Clásico / Colección</option>
                  <option value="motorcycle">Motocicleta</option>
                </select>
              </div>

              {/* Transport Type */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  <FaShieldAlt className="inline text-primary mr-2" />
                  Tipo de Transporte
                </label>
                <div className="grid grid-cols-2 gap-4">
                  <label className={`relative flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all ${formData.transportType === 'open' ? 'border-primary bg-primary/5' : 'border-gray-200 hover:border-primary/50'}`}>
                    <input
                      type="radio"
                      name="transportType"
                      value="open"
                      checked={formData.transportType === 'open'}
                      onChange={(e) => setFormData({ ...formData, transportType: e.target.value })}
                      className="text-primary focus:ring-primary"
                    />
                    <div>
                      <div className="font-semibold text-gray-900">Abierto</div>
                      <div className="text-xs text-gray-600">Más económico</div>
                    </div>
                  </label>
                  <label className={`relative flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all ${formData.transportType === 'enclosed' ? 'border-primary bg-primary/5' : 'border-gray-200 hover:border-primary/50'}`}>
                    <input
                      type="radio"
                      name="transportType"
                      value="enclosed"
                      checked={formData.transportType === 'enclosed'}
                      onChange={(e) => setFormData({ ...formData, transportType: e.target.value })}
                      className="text-primary focus:ring-primary"
                    />
                    <div>
                      <div className="font-semibold text-gray-900">Cerrado</div>
                      <div className="text-xs text-gray-600">Más protección</div>
                    </div>
                  </label>
                </div>
              </div>

              {/* Pickup Date */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  <FaCalendar className="inline text-primary mr-2" />
                  Fecha de Recogida
                </label>
                <input
                  type="date"
                  value={formData.pickupDate}
                  onChange={(e) => setFormData({ ...formData, pickupDate: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all outline-none"
                  required
                />
              </div>

              <Button type="submit" variant="primary" size="lg" fullWidth className="!py-4">
                Calcular Precio Estimado
              </Button>
            </form>

            {/* Estimate Result */}
            {showEstimate && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mt-6 p-6 bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl border-2 border-green-200"
              >
                <div className="text-center">
                  <div className="text-sm text-green-700 font-semibold mb-2">
                    Precio Estimado
                  </div>
                  <div className="text-5xl font-black text-green-600 mb-2">
                    ${estimatedPrice}
                  </div>
                  <div className="text-sm text-gray-600">
                    *Precio final puede variar según disponibilidad
                  </div>
                </div>
              </motion.div>
            )}
          </motion.div>

          {/* Benefits */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h3 className="text-3xl font-bold text-white mb-8">
              ¿Por qué Cotizar con Nosotros?
            </h3>

            {[
              {
                icon: '💰',
                title: 'Precios Transparentes',
                description: 'Sin cargos ocultos. Lo que ves es lo que pagas.',
              },
              {
                icon: '⚡',
                title: 'Cotización Instantánea',
                description: 'Obtén tu precio en menos de 30 segundos.',
              },
              {
                icon: '🛡️',
                title: 'Seguro Incluido',
                description: 'Todos nuestros envíos incluyen seguro completo.',
              },
              {
                icon: '📱',
                title: 'Rastreo en Tiempo Real',
                description: 'Sigue tu vehículo desde tu celular 24/7.',
              },
              {
                icon: '⭐',
                title: 'Mejor Precio Garantizado',
                description: 'Igualamos cualquier cotización verificada.',
              },
              {
                icon: '🎯',
                title: 'Sin Compromiso',
                description: 'Cotiza sin obligación de contratar.',
              },
            ].map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex gap-4 bg-white/10 backdrop-blur-sm rounded-2xl p-6 hover:bg-white/20 transition-colors"
              >
                <div className="text-4xl flex-shrink-0">{benefit.icon}</div>
                <div>
                  <h4 className="text-xl font-bold text-white mb-2">
                    {benefit.title}
                  </h4>
                  <p className="text-gray-300">
                    {benefit.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </Container>
    </Section>
  )
}
