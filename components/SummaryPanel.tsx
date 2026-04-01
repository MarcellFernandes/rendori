'use client'

import type { ProductResult } from '@/lib/types'

function formatBRL(value: number): string {
  return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
}

interface SummaryPanelProps {
  results: ProductResult[]
  totalInvestido: number
}

export default function SummaryPanel({ results, totalInvestido }: SummaryPanelProps) {
  if (results.length === 0 || totalInvestido === 0) return null

  const sorted = [...results].sort((a, b) => b.valorLiquido - a.valorLiquido)
  const best   = sorted[0]
  const worst  = sorted[sorted.length - 1]
  const poupanca = results.find((r) => r.config.id === 'poupanca')

  const diffVsPoupanca = poupanca
    ? best.valorLiquido - poupanca.valorLiquido
    : null

  const diffBestWorst = best.valorLiquido - worst.valorLiquido
  const bestReturn = ((best.valorLiquido / totalInvestido - 1) * 100).toFixed(2).replace('.', ',')

  return (
    <div className="bg-[#16161f] border border-[#c8f064]/20 rounded-2xl p-6 shadow-[0_0_40px_rgba(200,240,100,0.05)]">
      <h2 className="text-base font-bold text-[#f0f0f0] mb-5 flex items-center gap-2">
        <span>📊</span> Resumo Comparativo
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
        {/* Melhor investimento */}
        <div className="bg-[rgba(200,240,100,0.06)] border border-[rgba(200,240,100,0.2)] rounded-xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <span>🏆</span>
            <span className="text-xs font-semibold text-[#c8f064] uppercase tracking-wider">
              Melhor Opção
            </span>
          </div>
          <p className="font-bold text-[#f0f0f0] text-base mb-1">{best.config.nome}</p>
          <p className="font-mono-financial text-[#c8f064] text-2xl font-bold">
            {formatBRL(best.valorLiquido)}
          </p>
          <p className="text-xs text-[#6b7280] mt-1">+{bestReturn}% de retorno líquido</p>
        </div>

        {/* Estatísticas */}
        <div className="space-y-3">
          <div className="bg-[#1a1a28] rounded-xl p-3">
            <p className="text-xs text-[#6b7280] mb-1">Total investido</p>
            <p className="font-mono-financial text-[#f0f0f0] font-semibold">
              {formatBRL(totalInvestido)}
            </p>
          </div>

          {diffVsPoupanca !== null && diffVsPoupanca > 0 && (
            <div className="bg-[rgba(200,240,100,0.05)] border border-[rgba(200,240,100,0.12)] rounded-xl p-3">
              <p className="text-xs text-[#6b7280] mb-1">Ganho vs Poupança</p>
              <p className="font-mono-financial text-[#c8f064] font-semibold">
                +{formatBRL(diffVsPoupanca)}
              </p>
            </div>
          )}

          <div className="bg-[#1a1a28] rounded-xl p-3">
            <p className="text-xs text-[#6b7280] mb-1">
              Diferença entre melhor e pior
            </p>
            <p className="font-mono-financial text-[#f0f0f0] font-semibold">
              {formatBRL(diffBestWorst)}
            </p>
            <p className="text-[10px] text-[#4a4a5e] mt-0.5">
              Pior: {worst.config.nome}
            </p>
          </div>
        </div>
      </div>

      {/* Pódio dos 3 primeiros */}
      <div>
        <p className="text-xs font-semibold text-[#4a4a5e] uppercase tracking-wider mb-3">
          Top 5 por rendimento líquido
        </p>
        <div className="space-y-1.5">
          {sorted.slice(0, 5).map((r, i) => {
            const pct = totalInvestido > 0
              ? ((r.valorLiquido / totalInvestido - 1) * 100).toFixed(2).replace('.', ',')
              : '0,00'
            const isNeg = r.rendimentoLiquido < 0
            return (
              <div
                key={r.config.id}
                className="flex items-center gap-3 py-2 px-3 rounded-lg bg-[#1a1a28]"
              >
                <span className="text-xs font-bold text-[#4a4a5e] w-5 shrink-0">
                  {i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : `${i + 1}º`}
                </span>
                <span className="flex-1 text-sm text-[#f0f0f0] truncate">{r.config.nome}</span>
                <span className="text-[10px] text-[#4a4a5e] shrink-0">{r.config.categoria}</span>
                <span className={`font-mono-financial text-sm font-semibold shrink-0 ${isNeg ? 'text-[#ef4444]' : 'text-[#c8f064]'}`}>
                  {isNeg ? '' : '+'}{pct}%
                </span>
                <span className={`font-mono-financial text-sm shrink-0 ${isNeg ? 'text-[#ef4444]' : 'text-[#f0f0f0]'}`}>
                  {formatBRL(r.valorLiquido)}
                </span>
              </div>
            )
          })}
        </div>
      </div>

      <p className="text-[10px] text-[#3a3a5e] mt-4 text-center">
        ⚠ Projeções de renda fixa com taxas atuais · Renda variável e commodities baseados em dados reais de 2025.
        Investimentos passados não garantem retornos futuros.
      </p>
    </div>
  )
}
