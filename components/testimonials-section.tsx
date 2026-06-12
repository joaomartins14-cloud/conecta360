'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FadeIn } from './animations'

const testimonials = [
  {
    id: 1,
    name: 'Secretária de Desenvolvimento',
    role: 'Prefeitura de Pinhão - PR',
    content: 'O Conecta360 transformou a forma como conectamos nossa população com oportunidades de trabalho. Em apenas 3 meses, tivemos mais de 200 cadastros e 15 contratações locais.',
    avatar: 'SD',
    rating: 5,
  },
  {
    id: 2,
    name: 'Coordenador do CRAS',
    role: 'Município de Irati - PR',
    content: 'A integração com nossos programas sociais foi muito simples. Agora conseguimos acompanhar a evolução das famílias atendidas em tempo real pelo dashboard.',
    avatar: 'CC',
    rating: 5,
  },
  {
    id: 3,
    name: 'Diretora do SEBRAE Regional',
    role: 'Região Centro-Sul do Paraná',
    content: 'Parceria estratégica que potencializa nosso trabalho de capacitação. Os microempreendedores têm acesso facilitado aos cursos e à visibilidade no marketplace.',
    avatar: 'DS',
    rating: 5,
  },
  {
    id: 4,
    name: 'Prefeito Municipal',
    role: 'Cidade de 18.000 habitantes',
    content: 'Uma ferramenta que realmente entende a realidade dos pequenos municípios. Interface simples, resultados concretos e suporte excepcional.',
    avatar: 'PM',
    rating: 5,
  },
]

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length)
    }, 6000)
    return () => clearInterval(timer)
  }, [])

  return (
    <section className="relative py-24 lg:py-32 bg-gradient-to-b from-background via-muted/30 to-background overflow-hidden">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <FadeIn>
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-secondary/10 border border-secondary/20 rounded-full text-secondary text-sm font-medium mb-4">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
              O Que Dizem Nossos Parceiros
            </span>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-foreground mb-6">
              Depoimentos de quem{' '}
              <span className="text-secondary">já transforma</span>
            </h2>
          </FadeIn>
        </div>

        {/* Testimonial Carousel */}
        <div className="max-w-4xl mx-auto">
          <div className="relative min-h-[300px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 0.5 }}
                className="bg-card border border-border rounded-3xl p-8 lg:p-12 shadow-xl"
              >
                {/* Quote icon */}
                <div className="mb-6">
                  <svg className="w-12 h-12 text-secondary/30" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                  </svg>
                </div>

                {/* Content */}
                <blockquote className="text-lg lg:text-xl text-foreground leading-relaxed mb-8">
                  {testimonials[activeIndex].content}
                </blockquote>

                {/* Author */}
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-primary-foreground font-bold text-lg">
                    {testimonials[activeIndex].avatar}
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">
                      {testimonials[activeIndex].name}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {testimonials[activeIndex].role}
                    </p>
                  </div>
                  <div className="ml-auto flex gap-1">
                    {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                      <svg key={i} className="w-5 h-5 text-accent" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Dots */}
          <div className="flex justify-center gap-3 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === activeIndex
                    ? 'bg-secondary w-8'
                    : 'bg-border hover:bg-muted-foreground/50'
                }`}
                aria-label={`Ver depoimento ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Stats Row */}
        <FadeIn delay={0.3}>
          <div className="mt-20 grid sm:grid-cols-3 gap-8 text-center">
            {[
              { value: '98%', label: 'Satisfação dos parceiros' },
              { value: '3 meses', label: 'Tempo médio de implementação' },
              { value: '24/7', label: 'Suporte técnico disponível' },
            ].map((stat) => (
              <div key={stat.label} className="p-6">
                <p className="font-display font-bold text-4xl text-secondary mb-2">
                  {stat.value}
                </p>
                <p className="text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
