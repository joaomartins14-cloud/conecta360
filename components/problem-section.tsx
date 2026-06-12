'use client'

import { motion } from 'framer-motion'
import { FadeIn, ScaleIn, StaggerContainer, StaggerItem, Counter } from './animations'

const problems = [
  {
    stat: '39%',
    title: 'Informalidade',
    description: 'A força de trabalho brasileira sofre com a falta de proteção social e baixa renda.',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    stat: '70%',
    title: 'Municípios Invisíveis',
    description: 'A maioria das cidades brasileiras possui menos de 20 mil habitantes e carece de ecossistemas digitais.',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
  },
  {
    stat: '22%',
    title: 'Jovens Nem-Nem',
    description: 'Jovens de 15-29 anos que não trabalham nem estudam, geração perdida para a economia.',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    ),
  },
  {
    stat: '63%',
    title: 'Sem Qualificação',
    description: 'Trabalhadores sem curso técnico ou superior, perpetuando o ciclo de subemprego.',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    ),
  },
]

export function ProblemSection() {
  return (
    <section id="problema" className="relative py-24 lg:py-32 bg-gradient-to-b from-muted/30 via-background to-background overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-destructive/5 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 lg:mb-20">
          <FadeIn>
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-destructive/10 border border-destructive/20 rounded-full text-destructive text-sm font-medium mb-4">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              O Desafio da Economia Local
            </span>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-foreground mb-6">
              O Brasil precisa{' '}
              <span className="text-destructive">urgentemente</span> conectar talentos e oportunidades
            </h2>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              5.570 municípios brasileiros enfrentam desafios estruturais que perpetuam ciclos de pobreza e estagnação econômica. A falta de conexão entre oferta e demanda local é o maior obstáculo.
            </p>
          </FadeIn>
        </div>

        {/* Problem Cards */}
        <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {problems.map((problem, index) => (
            <StaggerItem key={problem.title}>
              <motion.div
                whileHover={{ y: -8, scale: 1.02 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                className="group relative h-full p-6 lg:p-8 bg-card border border-border rounded-2xl hover:border-destructive/30 hover:shadow-xl hover:shadow-destructive/5 transition-all duration-300"
              >
                {/* Icon */}
                <div className="w-14 h-14 flex items-center justify-center bg-destructive/10 text-destructive rounded-xl mb-6 group-hover:scale-110 transition-transform">
                  {problem.icon}
                </div>

                {/* Stat */}
                <div className="font-display font-bold text-4xl lg:text-5xl text-destructive mb-2">
                  {problem.stat}
                </div>

                {/* Title */}
                <h3 className="font-semibold text-lg text-foreground mb-3">
                  {problem.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {problem.description}
                </p>

                {/* Hover indicator */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-destructive/0 via-destructive to-destructive/0 opacity-0 group-hover:opacity-100 transition-opacity rounded-b-2xl" />
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Bottom CTA */}
        <FadeIn delay={0.4}>
          <div className="mt-16 text-center">
            <p className="text-muted-foreground mb-6">
              Mas há uma oportunidade: <span className="text-secondary font-semibold">99% dos brasileiros</span> têm WhatsApp instalado.
            </p>
            <motion.a
              href="#solucao"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 text-secondary font-medium hover:text-secondary/80 transition-colors"
            >
              Conheça a solução
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            </motion.a>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
