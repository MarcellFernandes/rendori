'use client'

import type { InvestmentMode } from '@/lib/types'

interface ModeToggleProps {
  value: InvestmentMode
  onChange: (mode: InvestmentMode) => void
}

export default function ModeToggle({ value, onChange }: ModeToggleProps) {
  return (
    <div className="grid grid-cols-2 gap-3">
      {/* Aporte Único */}
      <button
        onClick={() => onChange('unico')}
        className={`relative p-5 rounded-2xl border text-left transition-all duration-200 ${
          value === 'unico'
            ? 'border-[#c8f064] bg-[rgba(200,240,100,0.06)] shadow-[0_0_20px_rgba(200,240,100,0.1)]'
            : 'border-[#1e1e2e] bg-[#16161f] hover:border-[#2a2a3e]'
        }`}
      >
        {value === 'unico' && (
          <span className="absolute top-3 right-3 w-2 h-2 rounded-full bg-[#c8f064]" />
        )}
        <div className="text-2xl mb-2">💰</div>
        <h3
          className={`font-bold text-base mb-1 ${
            value === 'unico' ? 'text-[#c8f064]' : 'text-[#f0f0f0]'
          }`}
        >
          Aporte Único
        </h3>
        <p className="text-xs text-[#6b7280] leading-snug">
          Invisto um valor hoje e deixo crescer
        </p>
      </button>

      {/* Aportes Recorrentes */}
      <button
        onClick={() => onChange('recorrente')}
        className={`relative p-5 rounded-2xl border text-left transition-all duration-200 ${
          value === 'recorrente'
            ? 'border-[#c8f064] bg-[rgba(200,240,100,0.06)] shadow-[0_0_20px_rgba(200,240,100,0.1)]'
            : 'border-[#1e1e2e] bg-[#16161f] hover:border-[#2a2a3e]'
        }`}
      >
        {value === 'recorrente' && (
          <span className="absolute top-3 right-3 w-2 h-2 rounded-full bg-[#c8f064]" />
        )}
        <div className="text-2xl mb-2">📅</div>
        <h3
          className={`font-bold text-base mb-1 ${
            value === 'recorrente' ? 'text-[#c8f064]' : 'text-[#f0f0f0]'
          }`}
        >
          Aportes Recorrentes
        </h3>
        <p className="text-xs text-[#6b7280] leading-snug">
          Valor inicial + aportes mensais regulares
        </p>
      </button>
    </div>
  )
}
