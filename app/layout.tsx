import type { Metadata } from 'next'
import { Syne, DM_Mono } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/components/ThemeProvider'

const syne = Syne({
  variable: '--font-syne',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
})

const dmMono = DM_Mono({
  variable: '--font-dm-mono',
  subsets: ['latin'],
  weight: ['300', '400', '500'],
})

export const metadata: Metadata = {
  title: 'Rendori — Calculadora de Investimentos',
  description:
    'Compare 30 investimentos: renda fixa, ações, ETFs, commodities, cripto e imóvel. Resultados em tempo real com taxas de mercado atualizadas via BrasilAPI.',
  icons: {
    icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><rect width='32' height='32' rx='8' fill='%23c8f064'/><polyline points='5,24 11,16 18,20 27,9' stroke='%230a0a0f' stroke-width='3' stroke-linecap='round' stroke-linejoin='round' fill='none'/><circle cx='27' cy='9' r='2.5' fill='%230a0a0f'/></svg>",
  },
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" data-theme="dark">
      <body className={`${syne.variable} ${dmMono.variable} antialiased`}>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  )
}
