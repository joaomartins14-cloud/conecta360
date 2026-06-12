'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FadeIn, StaggerContainer, StaggerItem } from './animations'

const personas = [
  {
    id: 'ana',
    name: 'Ana Paula',
    age: 24,
    title: 'A Jovem Desempregada',
    location: 'Interior do Paraná, 18.000 hab.',
    avatar: '/images/personas/ana.jpg',
    bgColor: 'from-blue-500/20 to-blue-600/20',
    borderColor: 'border-blue-500/30',
    accentColor: 'text-blue-600',
    profile: 'Ensino médio completo, mora com os pais, não tem experiência formal',
    pain: 'Não encontra emprego sem experiência; sem transporte para ir a cidades maiores',
    goal: 'Conseguir o primeiro emprego ou renda extra como freelancer',
    behavior: 'Usa WhatsApp e Instagram diariamente, mas não LinkedIn',
    howUses: 'Cria perfil de talentos, faz curso de atendimento ao cliente, recebe indicação de vaga local',
    motivation: 'Independência financeira e ajudar a família',
    quote: '"Nunca achei que conseguiria um emprego sem sair da minha cidade. O Conecta360 mudou isso."',
  },
  {
    id: 'maria',
    name: 'Dona Maria',
    age: 45,
    title: 'A Empreendedora Informal',
    location: 'Cidade de 35.000 hab.',
    avatar: '/images/personas/maria.jpg',
    bgColor: 'from-emerald-500/20 to-emerald-600/20',
    borderColor: 'border-emerald-500/30',
    accentColor: 'text-emerald-600',
    profile: 'Faz salgados, doces e marmitas em casa; renda instável',
    pain: 'Sem clientes fixos, depende de indicações boca-a-boca, sem celular premium',
    goal: 'Ampliar carteira de clientes, formalizar MEI, ter renda estável',
    behavior: 'Só usa WhatsApp; nunca fez cadastro em plataformas',
    howUses: 'Cadastra serviços pelo WhatsApp (sem precisar baixar app), recebe pedidos, acumula avaliações',
    motivation: 'Comprar materiais, sustentar os filhos',
    quote: '"Agora tenho clientes toda semana. Meus salgados estão famosos no bairro todo!"',
  },
  {
    id: 'ze',
    name: 'Seu Zé',
    age: 58,
    title: 'O Agricultor Familiar',
    location: 'Assentamento rural, 12 km da sede',
    avatar: '/images/personas/ze.jpg',
    bgColor: 'from-amber-500/20 to-amber-600/20',
    borderColor: 'border-amber-500/30',
    accentColor: 'text-amber-600',
    profile: 'Produtor de hortaliças, sem acesso a feiras ou supermercados',
    pain: 'Intermediários consomem 40% da margem; produtos estragam sem venda',
    goal: 'Vender direto para consumidores e restaurantes locais',
    behavior: 'Usa WhatsApp com ajuda dos filhos; conexão instável',
    howUses: 'Filhos cadastram os produtos; compradores locais recebem alertas de oferta; logística compartilhada com outros produtores',
    motivation: 'Dignidade e justa remuneração pelo trabalho',
    quote: '"Minhas verduras chegam fresquinhas nas casas. Não perco mais nada na colheita."',
  },
  {
    id: 'carlos',
    name: 'Carlos Henrique',
    age: 17,
    title: 'O Jovem Aprendiz',
    location: 'Cidade de 25.000 hab.',
    avatar: '/images/personas/carlos.jpg',
    bgColor: 'from-violet-500/20 to-violet-600/20',
    borderColor: 'border-violet-500/30',
    accentColor: 'text-violet-600',
    profile: 'Estudante do 2º ano do ensino médio; quer renda para faculdade',
    pain: 'Sem oportunidades de aprendizado prático; pais não têm condições de pagar cursos',
    goal: 'Aprender habilidades digitais e conseguir renda como freelancer',
    behavior: 'Muito ativo em redes sociais; já criou conteúdo no TikTok',
    howUses: 'Faz cursos de design gráfico e social media; presta serviços para pequenos negócios locais',
    motivation: 'Entrar na faculdade e construir carreira em tecnologia',
    quote: '"Aprendi design pelo Conecta360 e já fiz a logo de 3 lojas do meu bairro!"',
  },
]

export function PersonasSection() {
  const [activePersona, setActivePersona] = useState(personas[0])

  return (
    <section id="personas" className="relative py-24 lg:py-32 bg-gradient-to-b from-background via-accent/5 to-background overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-accent/10 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 lg:mb-20">
          <FadeIn>
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-accent/20 border border-accent/30 rounded-full text-accent-foreground text-sm font-medium mb-4">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              Quem Impactamos
            </span>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-foreground mb-6">
              Vidas reais,{' '}
              <span className="text-accent-foreground bg-accent/20 px-2 rounded">histórias reais</span>
            </h2>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Conheça as pessoas que o Conecta360 ajuda a transformar suas vidas. Cada persona representa milhares de brasileiros com sonhos e desafios semelhantes.
            </p>
          </FadeIn>
        </div>

        {/* Persona Selector */}
        <FadeIn className="mb-12">
          <div className="flex flex-wrap justify-center gap-4">
            {personas.map((persona) => (
              <motion.button
                key={persona.id}
                onClick={() => setActivePersona(persona)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`relative flex items-center gap-3 px-5 py-3 rounded-2xl transition-all duration-300 ${
                  activePersona.id === persona.id
                    ? `bg-gradient-to-r ${persona.bgColor} ${persona.borderColor} border-2 shadow-lg`
                    : 'bg-card border border-border hover:border-primary/30'
                }`}
              >
                {/* Avatar placeholder */}
                <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${persona.bgColor} flex items-center justify-center text-lg font-bold ${persona.accentColor}`}>
                  {persona.name.charAt(0)}
                </div>
                <div className="text-left">
                  <span className={`block text-sm font-semibold ${
                    activePersona.id === persona.id ? persona.accentColor : 'text-foreground'
                  }`}>
                    {persona.name}
                  </span>
                  <span className="block text-xs text-muted-foreground">
                    {persona.age} anos
                  </span>
                </div>
                {activePersona.id === persona.id && (
                  <motion.div
                    layoutId="personaIndicator"
                    className={`absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full ${persona.accentColor.replace('text-', 'bg-')}`}
                  />
                )}
              </motion.button>
            ))}
          </div>
        </FadeIn>

        {/* Persona Detail Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activePersona.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className={`bg-card border-2 ${activePersona.borderColor} rounded-3xl overflow-hidden shadow-xl`}
          >
            <div className="grid lg:grid-cols-3 gap-0">
              {/* Left: Profile info */}
              <div className={`p-8 lg:p-10 bg-gradient-to-br ${activePersona.bgColor}`}>
                <div className="text-center lg:text-left">
                  {/* Large Avatar */}
                  <div className={`w-24 h-24 lg:w-32 lg:h-32 mx-auto lg:mx-0 rounded-full bg-gradient-to-br ${activePersona.bgColor} border-4 border-card flex items-center justify-center text-4xl lg:text-5xl font-bold ${activePersona.accentColor} mb-6`}>
                    {activePersona.name.split(' ').map(n => n.charAt(0)).join('')}
                  </div>
                  
                  <h3 className="font-display font-bold text-2xl text-foreground mb-1">
                    {activePersona.name}, {activePersona.age}
                  </h3>
                  <p className={`font-medium ${activePersona.accentColor} mb-4`}>
                    {activePersona.title}
                  </p>
                  <p className="text-sm text-muted-foreground flex items-center justify-center lg:justify-start gap-2">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    {activePersona.location}
                  </p>

                  {/* Quote */}
                  <blockquote className="mt-8 p-4 bg-card/50 rounded-xl border border-border">
                    <p className="text-sm italic text-foreground leading-relaxed">
                      {activePersona.quote}
                    </p>
                  </blockquote>
                </div>
              </div>

              {/* Right: Details */}
              <div className="lg:col-span-2 p-8 lg:p-10">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                      Perfil
                    </h4>
                    <p className="text-sm text-foreground">{activePersona.profile}</p>
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                      Dor Principal
                    </h4>
                    <p className="text-sm text-foreground">{activePersona.pain}</p>
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                      Objetivo
                    </h4>
                    <p className="text-sm text-foreground">{activePersona.goal}</p>
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                      Comportamento Digital
                    </h4>
                    <p className="text-sm text-foreground">{activePersona.behavior}</p>
                  </div>
                </div>

                <div className="mt-8 pt-8 border-t border-border">
                  <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
                    Como usa o Conecta360
                  </h4>
                  <div className={`p-4 bg-gradient-to-r ${activePersona.bgColor} rounded-xl`}>
                    <p className="text-sm text-foreground">{activePersona.howUses}</p>
                  </div>
                </div>

                <div className="mt-6 flex items-center gap-2">
                  <span className="text-xs text-muted-foreground">Motivação:</span>
                  <span className={`text-sm font-medium ${activePersona.accentColor}`}>
                    {activePersona.motivation}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
