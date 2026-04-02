'use client'

import { useState, useCallback, useEffect } from 'react'
import type { InvestmentMode } from '@/lib/types'

// Stops não-lineares do slider (em meses)
export const PERIOD_STOPS = [1, 2, 3, 4, 5, 6, 12, 24, 36, 48, 60, 120, 180, 240, 360]

function formatPeriodLabel(meses: number): string {
  if (meses < 12) return `${meses} ${meses === 1 ? 'mês' : 'meses'}`
  const anos = meses / 12
  return `${anos} ${anos === 1 ? 'ano' : 'anos'}`
}

function formatPeriodConversion(meses: number): string {
  if (meses < 12) return `${meses} ${meses === 1 ? 'mês' : 'meses'}`
  const anos = meses / 12
  if (meses % 12 === 0) return `${meses} meses = ${anos} ${anos === 1 ? 'ano' : 'anos'}`
  return `${meses} meses`
}

/**
 * Parseia string digitada pelo usuário para número.
 * Aceita tanto vírgula quanto ponto como separador decimal.
 * Remove R$, espaços e pontos de milhar.
 */
function parseMoney(raw: string): number {
  // Remove tudo que não seja dígito, vírgula ou ponto
  let s = raw.replace(/[R$\s]/g, '')
  // Se tiver vírgula: assume BR (1.234,56 ou 1234,56)
  if (s.includes(',')) {
    s = s.replace(/\./g, '').replace(',', '.')
  }
  const n = parseFloat(s)
  return isNaN(n) || n < 0 ? 0 : n
}

/**
 * Formata número para exibição no campo após blur.
 * Ex: 15950 → "15.950,00"
 */
function formatDisplay(value: number): string {
  if (value === 0) return ''
  return value.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}

interface InputPanelProps {
  mode: InvestmentMode
  /** Valores commitados (usados nos cálculos) */
  committedPrincipal: number
  committedAporte: number
  meses: number
  onMesesChange: (val: number) => void
  /** Chamado ao clicar em Calcular */
  onCalculate: (principal: number, aporteMensal: number) => void
}

export default function InputPanel({
  mode,
  committedPrincipal,
  committedAporte,
  meses,
  onMesesChange,
  onCalculate,
}: InputPanelProps) {
  // Estado local de digitação — completamente desvinculado dos cálculos
  const [rawPrincipal, setRawPrincipal] = useState(
    committedPrincipal > 0 ? formatDisplay(committedPrincipal) : ''
  )
  const [rawAporte, setRawAporte] = useState(
    committedAporte > 0 ? formatDisplay(committedAporte) : ''
  )

  // Sincroniza se o pai mudar os valores commitados externamente (ex: reset)
  useEffect(() => {
    if (committedPrincipal === 0 && rawPrincipal !== '') setRawPrincipal('')
  }, [committedPrincipal]) // eslint-disable-line react-hooks/exhaustive-deps

  const sliderIndex = PERIOD_STOPS.indexOf(meses) === -1 ? 0 : PERIOD_STOPS.indexOf(meses)

  /** Formata o campo ao sair do foco */
  const handlePrincipalBlur = useCallback(() => {
    const val = parseMoney(rawPrincipal)
    setRawPrincipal(val > 0 ? formatDisplay(val) : '')
  }, [rawPrincipal])

  const handleAporteBlur = useCallback(() => {
    const val = parseMoney(rawAporte)
    setRawAporte(val > 0 ? formatDisplay(val) : '')
  }, [rawAporte])

  /** Dispara o cálculo */
  const handleCalculate = useCallback(() => {
    const p = parseMoney(rawPrincipal)
    const a = mode === 'recorrente' ? parseMoney(rawAporte) : 0
    // Formata os campos ao calcular
    setRawPrincipal(p > 0 ? formatDisplay(p) : '')
    if (mode === 'recorrente') setRawAporte(a > 0 ? formatDisplay(a) : '')
    onCalculate(p, a)
  }, [rawPrincipal, rawAporte, mode, onCalculate])

  /** Enter em qualquer campo dispara o cálculo */
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === 'Enter') handleCalculate()
    },
    [handleCalculate]
  )

  const handleSlider = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      onMesesChange(PERIOD_STOPS[parseInt(e.target.value)])
    },
    [onMesesChange]
  )

  const hasDraft =
    parseMoney(rawPrincipal) !== committedPrincipal ||
    (mode === 'recorrente' && parseMoney(rawAporte) !== committedAporte)

  return (
    <div className="space-y-5">
      {/* Valor inicial */}
      <div>
        <label className="block text-sm font-semibold text-[#a1a1aa] mb-2">
          Valor inicial
        </label>
        <div className="flex items-center bg-[#0d0d14] border border-[#1e1e2e] rounded-[10px] transition-all duration-200 focus-within:border-[#c8f064] focus-within:shadow-[0_0_0_2px_rgba(200,240,100,0.15)]">
          <span
            className="pl-3 pr-1 text-[#6b7280] text-sm select-none pointer-events-none shrink-0"
            style={{ fontFamily: 'var(--font-dm-mono, monospace)' }}
          >
            R$
          </span>
          <span className="text-[#2a2a3e] select-none pointer-events-none pr-2 text-sm">|</span>
          <input
            type="text"
            inputMode="numeric"
            className="flex-1 bg-transparent text-[#f0f0f0] placeholder-[#3a3a5e] py-[0.625rem] pr-3 outline-none text-base"
            style={{ fontFamily: 'var(--font-dm-mono, monospace)' }}
            placeholder="0,00"
            value={rawPrincipal}
            onChange={(e) => setRawPrincipal(e.target.value)}
            onBlur={handlePrincipalBlur}
            onKeyDown={handleKeyDown}
            autoComplete="off"
          />
        </div>
        <p className="text-[10px] text-[#3a3a5e] mt-1">
          Digite o valor (ex: 15000) e pressione Calcular ou Enter
        </p>
      </div>

      {/* Aporte mensal (apenas modo recorrente) */}
      {mode === 'recorrente' && (
        <div>
          <label className="block text-sm font-semibold text-[#a1a1aa] mb-2">
            Aporte mensal
          </label>
          <div className="flex items-center bg-[#0d0d14] border border-[#1e1e2e] rounded-[10px] transition-all duration-200 focus-within:border-[#c8f064] focus-within:shadow-[0_0_0_2px_rgba(200,240,100,0.15)]">
            <span
              className="pl-3 pr-1 text-[#6b7280] text-sm select-none pointer-events-none shrink-0"
              style={{ fontFamily: 'var(--font-dm-mono, monospace)' }}
            >
              R$
            </span>
            <span className="text-[#2a2a3e] select-none pointer-events-none pr-2 text-sm">|</span>
            <input
              type="text"
              inputMode="numeric"
              className="flex-1 bg-transparent text-[#f0f0f0] placeholder-[#3a3a5e] py-[0.625rem] pr-3 outline-none text-base"
              style={{ fontFamily: 'var(--font-dm-mono, monospace)' }}
              placeholder="0,00"
              value={rawAporte}
              onChange={(e) => setRawAporte(e.target.value)}
              onBlur={handleAporteBlur}
              onKeyDown={handleKeyDown}
              autoComplete="off"
            />
          </div>
        </div>
      )}

      {/* Botão Calcular */}
      <button
        onClick={handleCalculate}
        className={`w-full py-3 rounded-xl font-bold text-sm transition-all duration-200 ${
          hasDraft
            ? 'bg-[#c8f064] text-[#0a0a0f] shadow-[0_0_20px_rgba(200,240,100,0.3)] hover:bg-[#d4f57a] hover:shadow-[0_0_28px_rgba(200,240,100,0.45)]'
            : 'bg-[rgba(200,240,100,0.12)] text-[#c8f064] border border-[rgba(200,240,100,0.25)] hover:bg-[rgba(200,240,100,0.18)]'
        }`}
      >
        {hasDraft ? '⚡ Calcular' : '✓ Calculado'}
      </button>

      {/* Período */}
      <div className="pt-1">
        <div className="flex items-center justify-between mb-2">
          <label className="text-sm font-semibold text-[#a1a1aa]">Período</label>
          <span className="text-[#c8f064] text-sm font-semibold"
            style={{ fontFamily: 'var(--font-dm-mono, monospace)' }}>
            {formatPeriodLabel(meses)}
          </span>
        </div>
        <input
          type="range"
          min={0}
          max={PERIOD_STOPS.length - 1}
          step={1}
          value={sliderIndex}
          onChange={handleSlider}
          className="w-full"
          style={{
            background: `linear-gradient(to right, #c8f064 0%, #c8f064 ${
              (sliderIndex / (PERIOD_STOPS.length - 1)) * 100
            }%, #2a2a3e ${(sliderIndex / (PERIOD_STOPS.length - 1)) * 100}%, #2a2a3e 100%)`,
          }}
        />
        {/* Marcadores */}
        <div className="flex justify-between mt-1.5 px-0.5">
          {[0, 4, 8, 11, 14].map((idx) => (
            <button
              key={idx}
              onClick={() => onMesesChange(PERIOD_STOPS[idx])}
              className={`text-[10px] transition-colors ${
                sliderIndex === idx ? 'text-[#c8f064]' : 'text-[#4a4a5e] hover:text-[#6b7280]'
              }`}
            >
              {formatPeriodLabel(PERIOD_STOPS[idx])}
            </button>
          ))}
        </div>
        <p className="text-[11px] text-[#4a4a5e] mt-1 text-center">
          {formatPeriodConversion(meses)}
        </p>
      </div>
    </div>
  )
}
