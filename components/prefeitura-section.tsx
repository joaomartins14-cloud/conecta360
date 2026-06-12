'use client'

import { FadeIn, StaggerContainer, StaggerItem } from './animations'
import { motion } from 'framer-motion'

const benefits = [
  {
    title: 'Dashboard de Indicadores',
    description: 'Acompanhe em tempo real os indicadores de empregabilidade, cursos concluídos e impacto social do seu município.',
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
  },
  {
    title: 'Integração com Assistência Social',
    description: 'Conecte programas municipais de qualificação e assistência social diretamente com oportunidades reais.',
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
  },
  {
    title: 'Relatórios Automáticos',
    description: 'Gere relatórios de impacto social prontos para prestação de contas e captação de recursos.',
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
  },
  {
    title: 'Gestão de Programas',
    description: 'Crie e gerencie programas de capacitação personalizados para as necessidades do seu município.',
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
      </svg>
    ),
  },
]

const pricingTiers = [
  { population: 'Até 10.000 hab.', price: 'R$ 2.000', features: ['Dashboard básico', 'Até 500 usuários', 'Suporte por email'] },
  { population: '10.001 - 30.000 hab.', price: 'R$ 4.500', features: ['Dashboard completo', 'Usuários ilimitados', 'Suporte prioritário', 'Relatórios personalizados'], highlighted: true },
  { population: '30.001 - 50.000 hab.', price: 'R$ 8.000', features: ['Tudo do plano anterior', 'API integração', 'Gestor dedicado', 'Treinamento presencial'] },
]

export function PrefeituraSection() {
  return (
    <section id="prefeituras" className="relative py-24 lg:py-32 bg-gradient-to-b from-background via-primary/5 to-background overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-3xl -translate-x-1/2" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 lg:mb-20">
          <FadeIn>
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/20 rounded-full text-primary text-sm font-medium mb-4">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
              Para Gestores Públicos
            </span>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-foreground mb-6">
              Transforme seu município em um{' '}
              <span className="text-primary">polo de oportunidades</span>
            </h2>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              O Conecta360 oferece às prefeituras uma ferramenta completa para gestão de empregabilidade, qualificação profissional e desenvolvimento econômico local.
            </p>
          </FadeIn>
        </div>

        {/* Benefits Grid */}
        <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {benefits.map((benefit, index) => (
            <StaggerItem key={benefit.title}>
              <motion.div
                whileHover={{ y: -8 }}
                className="group h-full p-6 bg-card border border-border rounded-2xl hover:border-primary/30 hover:shadow-lg transition-all"
              >
                <div className="w-14 h-14 flex items-center justify-center bg-primary/10 text-primary rounded-xl mb-5 group-hover:scale-110 transition-transform">
                  {benefit.icon}
                </div>
                <h3 className="font-semibold text-lg text-foreground mb-2">
                  {benefit.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {benefit.description}
                </p>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Pricing Tiers */}
        <FadeIn>
          <div className="text-center mb-12">
            <h3 className="font-display font-bold text-2xl text-foreground mb-3">
              Modelo SaaS para Prefeituras
            </h3>
            <p className="text-muted-foreground">
              Planos adaptados ao tamanho da sua população
            </p>
          </div>
        </FadeIn>

        <StaggerContainer className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {pricingTiers.map((tier, index) => (
            <StaggerItem key={tier.population}>
              <motion.div
                whileHover={{ y: -8 }}
                className={`relative h-full p-8 rounded-2xl transition-all ${
                  tier.highlighted
                    ? 'bg-primary text-primary-foreground shadow-xl shadow-primary/25 scale-105'
                    : 'bg-card border border-border hover:border-primary/30'
                }`}
              >
                {tier.highlighted && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-secondary text-secondary-foreground text-xs font-semibold rounded-full">
                    Mais Popular
                  </span>
                )}
                <div className="text-center mb-6">
                  <p className={`text-sm font-medium mb-2 ${tier.highlighted ? 'text-primary-foreground/80' : 'text-muted-foreground'}`}>
                    {tier.population}
                  </p>
                  <div className="flex items-baseline justify-center gap-1">
                    <span className="font-display font-bold text-4xl">
                      {tier.price}
                    </span>
                    <span className={`text-sm ${tier.highlighted ? 'text-primary-foreground/70' : 'text-muted-foreground'}`}>
                      /mês
                    </span>
                  </div>
                </div>
                <ul className="space-y-3">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3 text-sm">
                      <svg className={`w-5 h-5 flex-shrink-0 ${tier.highlighted ? 'text-secondary' : 'text-secondary'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <button
                  className={`w-full mt-8 px-6 py-3 rounded-xl font-semibold text-sm transition-all ${
                    tier.highlighted
                      ? 'bg-secondary text-secondary-foreground hover:bg-secondary/90'
                      : 'bg-primary text-primary-foreground hover:bg-primary/90'
                  }`}
                >
                  Solicitar Demonstração
                </button>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* CTA Banner */}
        <FadeIn delay={0.4}>
          <div className="mt-20 p-8 lg:p-12 bg-gradient-to-br from-primary via-primary to-primary/90 rounded-3xl text-center">
            <h3 className="font-display font-bold text-2xl lg:text-3xl text-primary-foreground mb-4">
              Quer saber mais sobre como implementar o Conecta360 no seu município?
            </h3>
            <p className="text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
              Nossa equipe está pronta para apresentar a plataforma e discutir como podemos ajudar a transformar a economia local da sua cidade.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="#cta"
                className="inline-flex items-center justify-center px-8 py-4 bg-secondary text-secondary-foreground font-semibold rounded-full hover:bg-secondary/90 transition-all shadow-lg"
              >
                Agendar Apresentação
              </a>
              <a
                href="#"
                className="inline-flex items-center justify-center px-8 py-4 bg-primary-foreground/10 text-primary-foreground font-semibold rounded-full hover:bg-primary-foreground/20 transition-all border border-primary-foreground/20"
              >
                Baixar Material Institucional
              </a>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
