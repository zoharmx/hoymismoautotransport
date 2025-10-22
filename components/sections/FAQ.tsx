'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Container from '@/components/ui/Container'
import Section from '@/components/ui/Section'
import { FiPlus, FiMinus } from 'react-icons/fi'

const faqs = [
  {
    question: '¿Cuánto tiempo tarda el transporte?',
    answer: 'El tiempo de entrega varía según la distancia. Típicamente, transportes dentro del mismo estado toman 1-3 días, mientras que entregas coast-to-coast pueden tomar 7-10 días. Ofrecemos servicio express para entregas prioritarias.',
  },
  {
    question: '¿Mi auto está asegurado durante el transporte?',
    answer: 'Sí, absolutamente. Todos nuestros envíos incluyen seguro de transporte hasta $1,000,000. Además, trabajamos solo con transportistas certificados y asegurados. Su vehículo está completamente protegido.',
  },
  {
    question: '¿Cuál es la diferencia entre transporte abierto y cerrado?',
    answer: 'El transporte abierto es más económico y utiliza trailers abiertos (como los que ves en las carreteras). El transporte cerrado ofrece protección total contra elementos climáticos y es ideal para vehículos de lujo, clásicos o de alta gama.',
  },
  {
    question: '¿Puedo rastrear mi vehículo durante el transporte?',
    answer: 'Sí! Te proporcionamos acceso a nuestro sistema de rastreo GPS en tiempo real. Podrás ver la ubicación exacta de tu vehículo 24/7 desde tu teléfono o computadora.',
  },
  {
    question: '¿Cómo se calcula el precio del transporte?',
    answer: 'El precio se basa en varios factores: distancia del transporte, tipo de vehículo, tipo de transporte (abierto/cerrado), temporada, y disponibilidad de rutas. Usa nuestra calculadora para obtener una cotización instantánea.',
  },
  {
    question: '¿Qué necesito hacer para preparar mi auto?',
    answer: 'Limpia tu auto, retira objetos personales, asegura partes sueltas, deja solo 1/4 de tanque de gasolina, documenta el estado actual con fotos, y desactiva alarmas. Te enviamos una lista completa al confirmar el servicio.',
  },
  {
    question: '¿Ofrecen servicio internacional?',
    answer: 'Sí! Transportamos vehículos de USA a México y viceversa. Manejamos toda la documentación aduanal y te guiamos en cada paso del proceso.',
  },
  {
    question: '¿Qué forma de pago aceptan?',
    answer: 'Aceptamos tarjetas de crédito/débito, transferencias bancarias, y efectivo. Generalmente se requiere un depósito para reservar y el saldo al momento de la entrega.',
  },
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <Section id="faq" background="white">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary font-semibold text-sm mb-4">
            PREGUNTAS FRECUENTES
          </span>
          <h2 className="text-4xl md:text-5xl font-black mb-6">
            Resolvemos Todas
            <span className="block gradient-primary text-gradient">Tus Dudas</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            ¿No encuentras tu respuesta? Llámanos al 1-800-123-4567
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="mb-4"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full text-left bg-white rounded-2xl p-6 shadow-md hover:shadow-lg transition-all group"
              >
                <div className="flex items-center justify-between gap-4">
                  <h3 className="text-lg md:text-xl font-bold text-gray-900 group-hover:text-primary transition-colors">
                    {faq.question}
                  </h3>
                  <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all ${openIndex === index ? 'bg-primary text-white' : 'bg-gray-100 text-gray-600 group-hover:bg-primary/10 group-hover:text-primary'}`}>
                    {openIndex === index ? (
                      <FiMinus className="text-xl" />
                    ) : (
                      <FiPlus className="text-xl" />
                    )}
                  </div>
                </div>

                <AnimatePresence>
                  {openIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <p className="text-gray-600 leading-relaxed mt-4 pr-8">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </button>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center bg-gradient-to-r from-gray-50 to-primary/5 rounded-3xl p-12"
        >
          <h3 className="text-2xl md:text-3xl font-bold mb-4 text-gray-900">
            ¿Todavía tienes preguntas?
          </h3>
          <p className="text-lg text-gray-600 mb-6">
            Nuestro equipo está listo para ayudarte 24/7
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a href="tel:+18001234567" className="px-8 py-4 gradient-primary text-white rounded-xl font-bold text-lg hover:shadow-glow-orange transition-all">
              📞 1-800-123-4567
            </a>
            <a href="mailto:info@hoymismo.com" className="px-8 py-4 bg-white border-2 border-gray-300 text-gray-900 rounded-xl font-bold text-lg hover:border-primary transition-all">
              📧 Enviar Email
            </a>
          </div>
        </motion.div>
      </Container>
    </Section>
  )
}
