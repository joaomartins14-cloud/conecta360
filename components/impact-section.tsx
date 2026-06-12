'use client'

import { useRef, useEffect, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { FadeIn, Counter, StaggerContainer, StaggerItem } from './animations'

const metrics = [
  {
    label: 'Municípios Atendidos',
    current: 3,
    target: 60,
    suffix: '',
    description: 'Meta Ano 3',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
  },
  {
    label: 'Usuários Cadastrados',
    current: 3000,
    target: 150000,
    suffix: '',
    description: 'Meta Ano 3',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    ),
  },
  {
    label: 'Cursos Concluídos',
    current: 500,
    target: 45000,
    suffix: '',
    description: 'Meta Ano 3',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
      </svg>
    ),
  },
  {
    label: 'Renda Incrementada',
    current: 350,
    target: 680,
    suffix: '/mês',
    prefix: 'R$ ',
    description: 'Meta Ano 3',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
]

const states = [
  { id: 'PR', name: 'Paraná', x: 58, y: 72, active: true },
  { id: 'SC', name: 'Santa Catarina', x: 60, y: 78, active: true },
  { id: 'RS', name: 'Rio Grande do Sul', x: 55, y: 85, active: true },
  { id: 'SP', name: 'São Paulo', x: 55, y: 65, active: false },
  { id: 'MG', name: 'Minas Gerais', x: 60, y: 55, active: false },
  { id: 'RJ', name: 'Rio de Janeiro', x: 65, y: 62, active: false },
  { id: 'BA', name: 'Bahia', x: 70, y: 42, active: false },
  { id: 'PE', name: 'Pernambuco', x: 78, y: 35, active: false },
  { id: 'CE', name: 'Ceará', x: 75, y: 28, active: false },
  { id: 'GO', name: 'Goiás', x: 52, y: 52, active: false },
  { id: 'MT', name: 'Mato Grosso', x: 42, y: 48, active: false },
  { id: 'AM', name: 'Amazonas', x: 30, y: 25, active: false },
  { id: 'PA', name: 'Pará', x: 48, y: 25, active: false },
]

export function ImpactSection() {
  const [showTargets, setShowTargets] = useState(false)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  useEffect(() => {
    if (isInView) {
      const timer = setTimeout(() => setShowTargets(true), 2500)
      return () => clearTimeout(timer)
    }
  }, [isInView])

  return (
    <section id="impacto" className="relative py-24 lg:py-32 bg-gradient-to-b from-background via-secondary/5 to-background overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 right-0 w-[600px] h-[600px] bg-secondary/10 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2" />
      </div>

      <div ref={ref} className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 lg:mb-20">
          <FadeIn>
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-secondary/10 border border-secondary/20 rounded-full text-secondary text-sm font-medium mb-4">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
              Potencial de Escala
            </span>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-foreground mb-6">
              Impacto e{' '}
              <span className="text-secondary">transformação econômica</span>
            </h2>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Nossas metas de crescimento e impacto social para os próximos 3 anos. Cada número representa vidas transformadas.
            </p>
          </FadeIn>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Metrics */}
          <div>
            {/* Toggle */}
            <FadeIn className="mb-8">
              <div className="inline-flex items-center p-1 bg-muted rounded-full">
                <button
                  onClick={() => setShowTargets(false)}
                  className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                    !showTargets
                      ? 'bg-primary text-primary-foreground shadow-sm'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  Meta Ano 1
                </button>
                <button
                  onClick={() => setShowTargets(true)}
                  className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                    showTargets
                      ? 'bg-secondary text-secondary-foreground shadow-sm'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  Meta Ano 3
                </button>
              </div>
            </FadeIn>

            {/* Metrics Grid */}
            <StaggerContainer className="grid sm:grid-cols-2 gap-6">
              {metrics.map((metric, index) => (
                <StaggerItem key={metric.label}>
                  <motion.div
                    whileHover={{ y: -4, scale: 1.02 }}
                    className="group p-6 bg-card border border-border rounded-2xl hover:border-secondary/30 hover:shadow-lg transition-all"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-12 h-12 flex items-center justify-center bg-secondary/10 text-secondary rounded-xl group-hover:scale-110 transition-transform">
                        {metric.icon}
                      </div>
                      <span className="px-2 py-1 bg-muted text-muted-foreground text-xs font-medium rounded">
                        {metric.description}
                      </span>
                    </div>
                    <div className="font-display font-bold text-3xl lg:text-4xl text-foreground mb-1">
                      {isInView && (
                        <Counter
                          from={0}
                          to={showTargets ? metric.target : metric.current}
                          duration={2}
                          prefix={metric.prefix || ''}
                          suffix={metric.suffix || ''}
                        />
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">{metric.label}</p>
                  </motion.div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>

          {/* Right: Brazil Map */}
          <FadeIn direction="left">
            <div className="relative aspect-square max-w-md mx-auto">
              {/* Map background */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 rounded-3xl" />
              
              {/* Simplified Brazil outline */}
              <svg
                viewBox="0 0 100 100"
                className="absolute inset-4"
                fill="none"
              >
                {/* Simplified Brazil shape */}
                <path
                  d="M30 15 L75 12 L82 25 L85 45 L75 65 L65 80 L55 90 L45 88 L35 75 L30 60 L25 45 L20 30 Z"
                  fill="currentColor"
                  className="text-muted/30"
                  strokeWidth="0.5"
                  stroke="currentColor"
                />
              </svg>

              {/* State pins */}
              {states.map((state, index) => (
                <motion.div
                  key={state.id}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={isInView ? { scale: 1, opacity: 1 } : {}}
                  transition={{ delay: 0.5 + index * 0.1, type: 'spring', bounce: 0.5 }}
                  className="absolute"
                  style={{
                    left: `${state.x}%`,
                    top: `${state.y}%`,
                    transform: 'translate(-50%, -50%)',
                  }}
                >
                  <motion.div
                    animate={state.active ? { scale: [1, 1.2, 1] } : {}}
                    transition={{ duration: 2, repeat: Infinity }}
                    className={`relative w-4 h-4 rounded-full ${
                      state.active ? 'bg-secondary' : 'bg-muted-foreground/30'
                    }`}
                  >
                    {state.active && (
                      <>
                        <span className="absolute inset-0 rounded-full bg-secondary animate-ping opacity-75" />
                        <div className="absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap px-2 py-1 bg-card border border-border rounded text-xs font-medium shadow-lg">
                          {state.name}
                        </div>
                      </>
                    )}
                  </motion.div>
                </motion.div>
              ))}

              {/* Legend */}
              <div className="absolute bottom-4 left-4 flex items-center gap-4 text-xs">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-secondary" />
                  <span className="text-muted-foreground">Piloto ativo</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-muted-foreground/30" />
                  <span className="text-muted-foreground">Expansão planejada</span>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>

        {/* ODS Alignment */}
        <FadeIn delay={0.4}>
          <div className="mt-20 p-8 lg:p-10 bg-card border border-border rounded-3xl">
            <div className="text-center mb-8">
              <h3 className="font-display font-bold text-xl lg:text-2xl text-foreground mb-2">
                Alinhamento aos ODS da ONU
              </h3>
              <p className="text-muted-foreground">
                Contribuindo diretamente para um futuro sustentável
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { num: 4, title: 'Educação de Qualidade', color: 'bg-red-500', desc: 'Microacademia com 200+ cursos' },
                { num: 8, title: 'Trabalho Decente', color: 'bg-rose-700', desc: 'Conexão de trabalhadores informais' },
                { num: 10, title: 'Redução das Desigualdades', color: 'bg-pink-600', desc: 'Acesso para grupos vulneráveis' },
                { num: 11, title: 'Cidades Sustentáveis', color: 'bg-amber-500', desc: 'Fortalecimento da economia local' },
              ].map((ods) => (
                <motion.div
                  key={ods.num}
                  whileHover={{ y: -4 }}
                  className="flex items-start gap-4 p-4 rounded-xl hover:bg-muted/50 transition-colors"
                >
                  <span className={`flex-shrink-0 w-12 h-12 ${ods.color} rounded-lg flex items-center justify-center text-white font-bold text-lg`}>
                    {ods.num}
                  </span>
                  <div>
                    <h4 className="font-semibold text-foreground text-sm mb-1">{ods.title}</h4>
                    <p className="text-xs text-muted-foreground">{ods.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
