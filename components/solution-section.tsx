'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FadeIn, ScaleIn } from './animations'

const modules = [
  {
    id: 'talentos',
    title: 'Banco de Talentos',
    shortTitle: 'Talentos',
    description: 'LinkedIn territorial com perfis profissionais acessíveis e verificados. Portfólio multimídia, habilidades verificadas por pares e geolocalização por raio de distância.',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
    color: 'from-blue-500 to-blue-600',
    bgColor: 'bg-blue-500/10',
    textColor: 'text-blue-600',
    features: ['Cadastro em 3 minutos', 'Portfólio multimídia', 'Score de reputação', 'Geolocalização'],
  },
  {
    id: 'marketplace',
    title: 'Marketplace de Serviços',
    shortTitle: 'Serviços',
    description: 'Anuncie serviços com preço, disponibilidade e localização. Sistema de orçamento online, pagamento integrado via PIX e avaliações verificadas.',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
    color: 'from-emerald-500 to-emerald-600',
    bgColor: 'bg-emerald-500/10',
    textColor: 'text-emerald-600',
    features: ['PIX nativo', 'Avaliações verificadas', 'Orçamento online', 'Proteção ao consumidor'],
  },
  {
    id: 'vagas',
    title: 'Banco de Vagas',
    shortTitle: 'Vagas',
    description: 'Cadastro de vagas por empresas e prefeituras locais. Filtros por função, distância e salário. Candidatura em 1 clique com perfil pré-preenchido.',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    color: 'from-violet-500 to-violet-600',
    bgColor: 'bg-violet-500/10',
    textColor: 'text-violet-600',
    features: ['Candidatura 1-clique', 'Notificações WhatsApp', 'Integração SINE', 'Filtros inteligentes'],
  },
  {
    id: 'capacitacao',
    title: 'Microacademia',
    shortTitle: 'Capacitação',
    description: '200+ cursos em formato microlearning (5-30 min por módulo). Trilhas temáticas com emissão de microcredenciais digitais com QR Code verificável.',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path d="M12 14l9-5-9-5-9 5 9 5z" />
        <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222" />
      </svg>
    ),
    color: 'from-amber-500 to-amber-600',
    bgColor: 'bg-amber-500/10',
    textColor: 'text-amber-600',
    features: ['200+ cursos', 'Certificado digital', 'Conteúdo offline', 'Microlearning'],
  },
  {
    id: 'whatsapp',
    title: 'Integração WhatsApp',
    shortTitle: 'WhatsApp',
    description: 'Cadastro, busca e candidatura 100% via WhatsApp sem precisar baixar app. Chatbot com IA que fala a língua da comunidade.',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    ),
    color: 'from-green-500 to-green-600',
    bgColor: 'bg-green-500/10',
    textColor: 'text-green-600',
    features: ['99% penetração', 'Sem app necessário', 'Chatbot IA', 'Notificações automáticas'],
  },
]

export function SolutionSection() {
  const [activeModule, setActiveModule] = useState(modules[0])

  return (
    <section id="solucao" className="relative py-24 lg:py-32 bg-gradient-to-b from-background via-primary/5 to-background overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-secondary/5 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 lg:mb-20">
          <FadeIn>
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-secondary/10 border border-secondary/20 rounded-full text-secondary text-sm font-medium mb-4">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              A Solução Conecta360
            </span>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-foreground mb-6">
              Um ecossistema{' '}
              <span className="text-gradient">integrado 360°</span>
            </h2>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Conectamos banco de talentos, marketplace de serviços, banco de vagas, microacademia de capacitação e integração WhatsApp em uma única plataforma acessível.
            </p>
          </FadeIn>
        </div>

        {/* Interactive Module Selector */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Left: Module Navigation (Circular/Dock style) */}
          <FadeIn direction="right">
            <div className="relative">
              {/* Center Circle */}
              <div className="relative w-full aspect-square max-w-md mx-auto">
                {/* Outer ring */}
                <div className="absolute inset-0 border-2 border-dashed border-border rounded-full" />
                
                {/* Center content */}
                <div className="absolute inset-[15%] bg-card border border-border rounded-full flex flex-col items-center justify-center p-6 shadow-xl">
                  <span className="text-sm font-medium text-muted-foreground mb-2">Ecossistema</span>
                  <span className="font-display font-bold text-2xl text-gradient">Conecta360</span>
                  <p className="text-xs text-muted-foreground text-center mt-2">
                    Clique em um módulo para explorar
                  </p>
                </div>

                {/* Module buttons around the circle */}
                {modules.map((module, index) => {
                  const angle = (index * 360) / modules.length - 90
                  const radian = (angle * Math.PI) / 180
                  const radius = 42 // percentage from center

                  return (
                    <motion.button
                      key={module.id}
                      onClick={() => setActiveModule(module)}
                      style={{
                        position: 'absolute',
                        top: `${50 + radius * Math.sin(radian)}%`,
                        left: `${50 + radius * Math.cos(radian)}%`,
                        transform: 'translate(-50%, -50%)',
                      }}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      className={`flex flex-col items-center gap-1 p-3 sm:p-4 rounded-2xl transition-all duration-300 ${
                        activeModule.id === module.id
                          ? `${module.bgColor} ring-2 ring-offset-2 ring-offset-background shadow-lg`
                          : 'bg-card border border-border hover:border-primary/30 hover:shadow-md'
                      }`}
                    >
                      <div className={activeModule.id === module.id ? module.textColor : 'text-muted-foreground'}>
                        {module.icon}
                      </div>
                      <span className={`text-[10px] sm:text-xs font-medium ${
                        activeModule.id === module.id ? module.textColor : 'text-muted-foreground'
                      }`}>
                        {module.shortTitle}
                      </span>
                    </motion.button>
                  )
                })}

                {/* Connection lines */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100">
                  {modules.map((module, index) => {
                    const angle = (index * 360) / modules.length - 90
                    const radian = (angle * Math.PI) / 180
                    const innerRadius = 20
                    const outerRadius = 38

                    return (
                      <line
                        key={module.id}
                        x1={50 + innerRadius * Math.cos(radian)}
                        y1={50 + innerRadius * Math.sin(radian)}
                        x2={50 + outerRadius * Math.cos(radian)}
                        y2={50 + outerRadius * Math.sin(radian)}
                        stroke={activeModule.id === module.id ? '#34C759' : '#D1D5DB'}
                        strokeWidth="0.5"
                        strokeDasharray={activeModule.id === module.id ? '0' : '2 2'}
                        className="transition-all duration-300"
                      />
                    )
                  })}
                </svg>
              </div>
            </div>
          </FadeIn>

          {/* Right: Module Details */}
          <FadeIn direction="left">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeModule.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="bg-card border border-border rounded-3xl p-8 lg:p-10 shadow-xl"
              >
                {/* Module Icon & Title */}
                <div className="flex items-center gap-4 mb-6">
                  <div className={`w-16 h-16 flex items-center justify-center ${activeModule.bgColor} ${activeModule.textColor} rounded-2xl`}>
                    {activeModule.icon}
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-2xl text-foreground">
                      {activeModule.title}
                    </h3>
                    <span className={`text-sm font-medium ${activeModule.textColor}`}>
                      Módulo Conecta360
                    </span>
                  </div>
                </div>

                {/* Description */}
                <p className="text-muted-foreground mb-8 leading-relaxed">
                  {activeModule.description}
                </p>

                {/* Features */}
                <div className="grid grid-cols-2 gap-4 mb-8">
                  {activeModule.features.map((feature, index) => (
                    <motion.div
                      key={feature}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-center gap-2"
                    >
                      <svg className={`w-5 h-5 ${activeModule.textColor}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-sm text-foreground">{feature}</span>
                    </motion.div>
                  ))}
                </div>

                {/* Gradient bar */}
                <div className={`h-1.5 w-full bg-gradient-to-r ${activeModule.color} rounded-full`} />
              </motion.div>
            </AnimatePresence>
          </FadeIn>
        </div>

        {/* UVP Statement */}
        <FadeIn delay={0.4}>
          <div className="mt-20 text-center">
            <div className="inline-block p-8 lg:p-10 bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 border border-primary/20 rounded-3xl max-w-4xl">
              <p className="text-lg lg:text-xl text-foreground leading-relaxed">
                <span className="font-semibold">O Conecta360 é a única plataforma</span> que transforma qualquer município brasileiro em um ecossistema digital de oportunidades — conectando talentos locais, serviços, capacitação e reputação em{' '}
                <span className="text-secondary font-semibold">um único app acessível pelo WhatsApp</span>, com IA que fala a língua da comunidade.
              </p>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
