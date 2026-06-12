'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { ParticleBackground } from './particle-background'
import { AnimatedText, FadeIn } from './animations'

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-background via-background to-muted/30"
    >
      {/* Particle Background */}
      <ParticleBackground />

      {/* Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5 pointer-events-none" />
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent pointer-events-none" />

      {/* Decorative Elements */}
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 0.1, scale: 1 }}
        transition={{ duration: 1.5, delay: 0.5 }}
        className="absolute top-1/4 -left-32 w-64 h-64 bg-secondary rounded-full blur-3xl"
      />
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 0.1, scale: 1 }}
        transition={{ duration: 1.5, delay: 0.7 }}
        className="absolute bottom-1/4 -right-32 w-64 h-64 bg-accent rounded-full blur-3xl"
      />

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-12">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column - Text */}
          <div className="text-center lg:text-left">
            {/* Badge */}
            <FadeIn delay={0.2}>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-secondary/10 border border-secondary/20 rounded-full mb-6">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary"></span>
                </span>
                <span className="text-sm font-medium text-secondary">
                  Plataforma de Impacto Social
                </span>
              </div>
            </FadeIn>

            {/* Main Heading */}
            <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl xl:text-7xl tracking-tight leading-[1.1] mb-6">
              <AnimatedText
                text="Conectando talentos,"
                className="text-primary"
                delay={0.3}
              />
              <br />
              <AnimatedText
                text="serviços e"
                className="text-foreground"
                delay={0.5}
              />
              <br />
              <span className="text-gradient">
                <AnimatedText text="oportunidades" delay={0.7} />
              </span>
            </h1>

            {/* Subtitle */}
            <FadeIn delay={0.9}>
              <p className="text-lg sm:text-xl text-muted-foreground max-w-xl mx-auto lg:mx-0 mb-8 leading-relaxed">
                Transformamos municípios brasileiros em ecossistemas digitais de
                oportunidades. Conecte-se ao futuro da sua cidade.
              </p>
            </FadeIn>

            {/* CTA Buttons */}
            <FadeIn delay={1.1}>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link
                  href="#cta"
                  className="group relative inline-flex items-center justify-center px-8 py-4 font-semibold text-primary-foreground bg-primary rounded-full overflow-hidden shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 transition-all duration-300"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    Quero transformar meu município
                    <svg
                      className="w-5 h-5 group-hover:translate-x-1 transition-transform"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17 8l4 4m0 0l-4 4m4-4H3"
                      />
                    </svg>
                  </span>
                  <span className="absolute inset-0 bg-gradient-to-r from-secondary to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </Link>
                <Link
                  href="#solucao"
                  className="group inline-flex items-center justify-center px-8 py-4 font-semibold text-foreground bg-card border-2 border-border rounded-full hover:border-primary/50 hover:bg-muted transition-all duration-300"
                >
                  <span className="flex items-center gap-2">
                    <svg
                      className="w-5 h-5 text-secondary"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                    Conhecer a plataforma
                  </span>
                </Link>
              </div>
            </FadeIn>

            {/* Trust Badges */}
            <FadeIn delay={1.3}>
              <div className="mt-12 pt-8 border-t border-border/50">
                <p className="text-sm text-muted-foreground mb-4">
                  Alinhado aos Objetivos de Desenvolvimento Sustentável da ONU
                </p>
                <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
                  {[
                    { num: 4, label: 'Educação de Qualidade', color: 'bg-red-500' },
                    { num: 8, label: 'Trabalho Decente', color: 'bg-rose-700' },
                    { num: 10, label: 'Redução das Desigualdades', color: 'bg-pink-600' },
                    { num: 11, label: 'Cidades Sustentáveis', color: 'bg-amber-500' },
                  ].map((ods) => (
                    <div
                      key={ods.num}
                      className="group relative flex items-center gap-2 px-3 py-1.5 bg-card border border-border rounded-full hover:border-primary/50 transition-colors cursor-help"
                      title={ods.label}
                    >
                      <span
                        className={`w-6 h-6 ${ods.color} rounded text-white text-xs font-bold flex items-center justify-center`}
                      >
                        {ods.num}
                      </span>
                      <span className="text-xs font-medium text-muted-foreground hidden sm:inline">
                        ODS {ods.num}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>
          </div>

          {/* Right Column - Visual */}
          <FadeIn delay={0.5} direction="left" className="relative">
            <div className="relative">
              {/* Main Logo Container */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.6, type: 'spring', bounce: 0.4 }}
                className="relative w-full aspect-square max-w-lg mx-auto"
              >
                {/* Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-secondary/20 to-accent/20 rounded-full blur-3xl animate-pulse" />
                
                {/* Rotating Ring */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
                  className="absolute inset-4 border-2 border-dashed border-primary/20 rounded-full"
                />
                
                {/* Logo Image */}
                <div className="relative w-full h-full flex items-center justify-center p-8">
                  <Image
                    src="/images/logo-conecta360.png"
                    alt="Conecta360 - Conectando Pessoas e Oportunidades"
                    fill
                    className="object-contain drop-shadow-2xl"
                    priority
                  />
                </div>

                {/* Floating Elements */}
                {[
                  { icon: '👥', label: 'Talentos', position: 'top-0 left-1/4' },
                  { icon: '🛠️', label: 'Serviços', position: 'top-1/4 right-0' },
                  { icon: '🎓', label: 'Capacitação', position: 'bottom-1/4 right-0' },
                  { icon: '💼', label: 'Vagas', position: 'bottom-0 left-1/4' },
                  { icon: '📱', label: 'WhatsApp', position: 'top-1/4 left-0' },
                ].map((item, index) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 1 + index * 0.1, type: 'spring', bounce: 0.5 }}
                    className={`absolute ${item.position} transform -translate-x-1/2 -translate-y-1/2`}
                  >
                    <motion.div
                      animate={{ y: [0, -10, 0] }}
                      transition={{ duration: 3, repeat: Infinity, delay: index * 0.5 }}
                      className="flex items-center gap-2 px-3 py-2 bg-card border border-border rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all cursor-default"
                    >
                      <span className="text-lg">{item.icon}</span>
                      <span className="text-xs font-medium text-foreground hidden sm:inline">
                        {item.label}
                      </span>
                    </motion.div>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </FadeIn>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <Link
          href="#problema"
          className="flex flex-col items-center gap-2 text-muted-foreground hover:text-foreground transition-colors group"
        >
          <span className="text-xs font-medium">Rolar para baixo</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <svg
              className="w-6 h-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 14l-7 7m0 0l-7-7m7 7V3"
              />
            </svg>
          </motion.div>
        </Link>
      </motion.div>
    </section>
  )
}
