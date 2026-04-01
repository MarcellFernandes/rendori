'use client'

import type { PeriodUnit } from '@/lib/types'

interface PeriodToggleProps {
  value: PeriodUnit
  onChange: (unit: PeriodUnit) => void
}

export default function PeriodToggle({ value, onChange }: PeriodToggleProps) {
  return (
    <div className="flex items-center gap-3">
      <span className="text-xs text-[#6b7280] uppercase tracking-widest font-semibold">
        Visualizar por
      </span>
      <div className="flex p-1 gap-1 bg-[#0d0d14] border border-[#1e1e2e] rounded-xl">
        <button
          onClick={() => onChange('mensal')}
          className={`px-4 py-1.5 rounded-lg text-sm font-semibold transition-all duration-200 ${
            value === 'mensal'
              ? 'bg-[#c8f064] text-[#0a0a0f] shadow-[0_0_12px_rgba(200,240,100,0.3)]'
              : 'text-[#6b7280] hover:text-[#f0f0f0]'
          }`}
        >
          Mensal
        </button>
        <button
          onClick={() => onChange('anual')}
          className={`px-4 py-1.5 rounded-lg text-sm font-semibold transition-all duration-200 ${
            value === 'anual'
              ? 'bg-[#c8f064] text-[#0a0a0f] shadow-[0_0_12px_rgba(200,240,100,0.3)]'
              : 'text-[#6b7280] hover:text-[#f0f0f0]'
          }`}
        >
          Anual
        </button>
      </div>
    </div>
  )
}
