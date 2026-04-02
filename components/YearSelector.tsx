'use client'

import { AVAILABLE_YEARS, YEAR_CONTEXT } from '@/lib/historicalData'

interface YearSelectorProps {
  value: number
  onChange: (year: number) => void
}

export default function YearSelector({ value, onChange }: YearSelectorProps) {
  return (
    <div>
      <div className="grid grid-cols-3 gap-1.5">
        {AVAILABLE_YEARS.map((year) => {
          const selected = value === year
          return (
            <button
              key={year}
              onClick={() => onChange(year)}
              className={`py-2.5 rounded-xl text-sm font-bold transition-all duration-150 ${
                selected
                  ? 'bg-[#c8f064] text-[#0a0a0f] shadow-[0_0_18px_rgba(200,240,100,0.35)]'
                  : 'bg-[#0d0d14] border border-[#1e1e2e] text-[#6b7280] hover:border-[rgba(200,240,100,0.35)] hover:text-[#c8f064]'
              }`}
            >
              {year}
            </button>
          )
        })}
      </div>

      {/* Contexto do ano selecionado */}
      <p className="text-[11px] text-[#4a4a5e] text-center mt-2.5 leading-snug min-h-[1.5rem]">
        {YEAR_CONTEXT[value]}
      </p>
    </div>
  )
}
