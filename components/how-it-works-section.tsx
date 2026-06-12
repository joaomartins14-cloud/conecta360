'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FadeIn, StaggerContainer, StaggerItem } from './animations'

const steps = [
  {
    number: '01',
    title: 'Descoberta via WhatsApp',
    description: 'O usuário descobre o Conecta360 através de um link compartilhado por amigo, comunidade ou prefeitura. Basta clicar para começar.',
    emotion: 'Curiosidade',
    icon: (
      <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
      </svg>
    ),
    color: 'bg-green-500',
  },
  {
    number: '02',
    title: 'Cadastro em 3 Minutos',
    description: 'Responda perguntas simples por mensagem, sem precisar baixar app. Nome, telefone e cidade. É só isso para começar.',
    emotion: 'Leveza',
    icon: (
      <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    color: 'bg-blue-500',
  },
  {
    number: '03',
    title: 'Exploração de Vagas',
    description: 'Veja vagas e serviços próximos com feed geolocalizado. Recomendações personalizadas baseadas no seu perfil e localização.',
    emotion: 'Esperança',
    icon: (
      <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
      </svg>
    ),
    color: 'bg-violet-500',
  },
  {
    number: '04',
    title: 'Qualificação Rápida',
    description: 'Faça mini-cursos de 15 minutos e ganhe certificados digitais imediatos. Aprenda no seu ritmo, até offline.',
    emotion: 'Engajamento',
    icon: (
      <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    ),
    color: 'bg-amber-500',
  },
  {
    number: '05',
    title: 'Conexão com Oportunidade',
    description: 'Candidate-se a uma vaga ou preste um serviço. Receba e deixe avaliações, construindo sua reputação digital.',
    emotion: 'Empolgação',
    icon: (
      <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    color: 'bg-emerald-500',
  },
]

export function HowItWorksSection() {
  const [activeStep, setActiveStep] = useState(0)

  return (
    <section id="como-funciona" className="relative py-24 lg:py-32 bg-gradient-to-b from-background via-muted/30 to-background overflow-hidden">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 lg:mb-20">
          <FadeIn>
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/20 rounded-full text-primary text-sm font-medium mb-4">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              Jornada do Usuário
            </span>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-foreground mb-6">
              Como <span className="text-primary">funciona</span> o Conecta360
            </h2>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Uma jornada simples, acessível e transformadora. Do primeiro contato à oportunidade realizada em poucos passos.
            </p>
          </FadeIn>
        </div>

        {/* Steps Timeline - Desktop */}
        <div className="hidden lg:block mb-12">
          <div className="relative flex justify-between items-center">
            {/* Progress bar background */}
            <div className="absolute top-1/2 left-0 right-0 h-1 bg-border -translate-y-1/2" />
            
            {/* Progress bar filled */}
            <motion.div
              className="absolute top-1/2 left-0 h-1 bg-gradient-to-r from-primary via-secondary to-accent -translate-y-1/2"
              initial={{ width: '0%' }}
              animate={{ width: `${(activeStep / (steps.length - 1)) * 100}%` }}
              transition={{ duration: 0.5, ease: 'easeInOut' }}
            />

            {/* Step dots */}
            {steps.map((step, index) => (
              <motion.button
                key={step.number}
                onClick={() => setActiveStep(index)}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className={`relative z-10 w-14 h-14 rounded-full flex items-center justify-center font-mono font-bold text-sm transition-all duration-300 ${
                  index <= activeStep
                    ? `${step.color} text-white shadow-lg`
                    : 'bg-card border-2 border-border text-muted-foreground hover:border-primary/50'
                }`}
              >
                {step.number}
                {index === activeStep && (
                  <motion.span
                    layoutId="activeRing"
                    className="absolute inset-0 rounded-full ring-4 ring-primary/30"
                  />
                )}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Steps Content */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Left: Step details */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStep}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3 }}
              className="order-2 lg:order-1"
            >
              <div className="bg-card border border-border rounded-3xl p-8 lg:p-10 shadow-xl">
                {/* Step number & emotion */}
                <div className="flex items-center justify-between mb-6">
                  <span className={`inline-flex items-center justify-center w-12 h-12 ${steps[activeStep].color} text-white rounded-xl font-mono font-bold`}>
                    {steps[activeStep].number}
                  </span>
                  <span className="px-4 py-1.5 bg-secondary/10 text-secondary text-sm font-medium rounded-full">
                    {steps[activeStep].emotion}
                  </span>
                </div>

                {/* Icon */}
                <div className={`w-20 h-20 flex items-center justify-center ${steps[activeStep].color}/10 text-foreground rounded-2xl mb-6`}>
                  {steps[activeStep].icon}
                </div>

                {/* Title & Description */}
                <h3 className="font-display font-bold text-2xl text-foreground mb-4">
                  {steps[activeStep].title}
                </h3>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  {steps[activeStep].description}
                </p>

                {/* Navigation buttons */}
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => setActiveStep(Math.max(0, activeStep - 1))}
                    disabled={activeStep === 0}
                    className="p-3 rounded-full border border-border hover:border-primary/50 hover:bg-muted disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                  >
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>
                  <button
                    onClick={() => setActiveStep(Math.min(steps.length - 1, activeStep + 1))}
                    disabled={activeStep === steps.length - 1}
                    className="p-3 rounded-full border border-border hover:border-primary/50 hover:bg-muted disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                  >
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                  <span className="ml-auto text-sm text-muted-foreground">
                    {activeStep + 1} de {steps.length}
                  </span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Right: Steps list (mobile-friendly) */}
          <div className="order-1 lg:order-2">
            <StaggerContainer className="space-y-4">
              {steps.map((step, index) => (
                <StaggerItem key={step.number}>
                  <motion.button
                    onClick={() => setActiveStep(index)}
                    whileHover={{ x: 8 }}
                    className={`w-full flex items-center gap-4 p-4 rounded-xl text-left transition-all duration-300 ${
                      index === activeStep
                        ? 'bg-primary/10 border-2 border-primary/30'
                        : 'bg-card border border-border hover:border-primary/20'
                    }`}
                  >
                    <span className={`flex-shrink-0 w-10 h-10 flex items-center justify-center rounded-lg font-mono font-bold text-sm ${
                      index <= activeStep
                        ? `${step.color} text-white`
                        : 'bg-muted text-muted-foreground'
                    }`}>
                      {step.number}
                    </span>
                    <div className="flex-1 min-w-0">
                      <h4 className={`font-semibold truncate ${
                        index === activeStep ? 'text-foreground' : 'text-muted-foreground'
                      }`}>
                        {step.title}
                      </h4>
                    </div>
                    {index === activeStep && (
                      <svg className="w-5 h-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    )}
                  </motion.button>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </div>
      </div>
    </section>
  )
}
