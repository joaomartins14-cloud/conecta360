import type { Metadata, Viewport } from 'next'
import { Inter, Space_Mono, DM_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter',
  display: 'swap',
})

const spaceMono = Space_Mono({ 
  subsets: ["latin"],
  weight: ['400', '700'],
  variable: '--font-space-mono',
  display: 'swap',
})

const dmMono = DM_Mono({ 
  subsets: ["latin"],
  weight: ['400', '500'],
  variable: '--font-dm-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Conecta360 | Conectando Talentos, Serviços e Oportunidades',
  description: 'Plataforma hiperlocal de impacto social que conecta talentos, serviços e qualificação em municípios de pequeno e médio porte no Brasil. Transforme sua cidade em um ecossistema digital de oportunidades.',
  keywords: ['emprego', 'qualificação', 'municípios', 'Brasil', 'talentos', 'serviços', 'empreendedorismo', 'capacitação'],
  authors: [{ name: 'Conecta360' }],
  openGraph: {
    title: 'Conecta360 | Conectando Talentos, Serviços e Oportunidades',
    description: 'Transforme seu município em um ecossistema digital de oportunidades',
    type: 'website',
    locale: 'pt_BR',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Conecta360',
    description: 'Conectando talentos, serviços e oportunidades nos municípios brasileiros',
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#0F2B5B' },
    { media: '(prefers-color-scheme: dark)', color: '#0A1625' },
  ],
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${spaceMono.variable} ${dmMono.variable} bg-background`}>
      <body className="font-sans antialiased overflow-x-hidden">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
