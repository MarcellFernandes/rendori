'use client'

import { useTheme } from './ThemeProvider'

export default function ThemeToggle() {
  const { theme, toggle } = useTheme()
  return (
    <button
      onClick={toggle}
      title={theme === 'dark' ? 'Mudar para modo claro' : 'Mudar para modo escuro'}
      className="w-8 h-8 flex items-center justify-center rounded-full border border-[#1e1e2e] bg-[#16161f] hover:border-[rgba(200,240,100,0.4)] transition-all duration-200 text-base shrink-0"
    >
      {theme === 'dark' ? '☀️' : '🌙'}
    </button>
  )
}
