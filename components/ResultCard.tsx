'use client'

import { useRef, useEffect, useState } from 'react'
import type { ProductResult, PeriodUnit, RiskLevel } from '@/lib/types'
import { PRODUCT_INFO } from '@/lib/productInfo'

function formatBRL(value: number): string {
  return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
}

function formatPct(value: number, digits = 2): string {
  return value.toFixed(digits).replace('.', ',') + '%'
}

const RISK_LABELS: Record<RiskLevel, { label: string; color: string }> = {
  conservador:     { label: 'Conservador',    color: 'text-[#3b82f6] bg-[rgba(59,130,246,0.12)] border-[rgba(59,130,246,0.25)]' },
  'mod-conservador': { label: 'Mod. Conservador', color: 'text-[#6366f1] bg-[rgba(99,102,241,0.12)] border-[rgba(99,102,241,0.25)]' },
  moderado:        { label: 'Moderado',       color: 'text-[#8b5cf6] bg-[rgba(139,92,246,0.12)] border-[rgba(139,92,246,0.25)]' },
  'mod-arrojado':  { label: 'Mod. Arrojado',  color: 'text-[#f97316] bg-[rgba(249,115,22,0.12)] border-[rgba(249,115,22,0.25)]' },
  arrojado:        { label: 'Arrojado',       color: 'text-[#ef4444] bg-[rgba(239,68,68,0.12)] border-[rgba(239,68,68,0.25)]' },
  'muito-arrojado':{ label: 'Muito Arrojado', color: 'text-[#dc2626] bg-[rgba(220,38,38,0.12)] border-[rgba(220,38,38,0.25)]' },
}

interface ResultCardProps {
  result: ProductResult
  periodUnit: PeriodUnit
  rank: number
  meses: number
  anoHistorico: number
  isEmpty?: boolean
}

function formatPeriodo(meses: number): string {
  if (meses < 12) return meses === 1 ? '1 mês' : `${meses} meses`
  const anos = meses / 12
  return Number.isInteger(anos)
    ? `${anos} ${anos === 1 ? 'ano' : 'anos'}`
    : `${meses} meses`
}

/** Hook para animar número ao mudar */
function useNumAnimate(value: number) {
  const [cls, setCls] = useState('')
  const prev = useRef(value)
  useEffect(() => {
    if (prev.current !== value) {
      setCls('num-animate')
      const t = setTimeout(() => setCls(''), 300)
      prev.current = value
      return () => clearTimeout(t)
    }
  }, [value])
  return cls
}

function MetricRow({
  label,
  value,
  highlight = false,
  danger = false,
  dim = false,
}: {
  label: string
  value: string
  highlight?: boolean
  danger?: boolean
  dim?: boolean
}) {
  return (
    <div className={`flex items-start justify-between gap-2 py-1.5 ${highlight ? 'border-t border-[#1e1e2e] mt-1 pt-3' : ''}`}>
      <span className={`text-sm shrink-0 ${dim ? 'text-[#4a4a5e]' : 'text-[#6b7280]'}`}>{label}</span>
      <span
        className={`font-mono-financial text-sm font-semibold text-right ${
          highlight
            ? 'text-[#c8f064] text-base'
            : danger
            ? 'text-[#ef4444]'
            : dim
            ? 'text-[#4a4a5e]'
            : 'text-[#f0f0f0]'
        }`}
      >
        {value}
      </span>
    </div>
  )
}

export default function ResultCard({ result, periodUnit, rank, meses, anoHistorico, isEmpty }: ResultCardProps) {
  const { config } = result
  const isHistorico = config.calcType === 'historico'
  const isNegative  = result.rendimentoLiquido < 0

  const liqAnimate  = useNumAnimate(result.valorLiquido)
  const rendAnimate = useNumAnimate(result.rendimentoLiquido)

  const [infoOpen, setInfoOpen] = useState(false)
  const info = PRODUCT_INFO[config.id]

  const taxaDisplay =
    periodUnit === 'mensal'
      ? formatPct(result.taxaLiquidaMensal) + ' ao mês'
      : formatPct(result.taxaLiquidaAnual)  + ' ao ano'

  const taxaBrutaDisplay = isHistorico
    ? formatPct(result.taxaBrutaAnual) + ` ao ano (${anoHistorico})`
    : periodUnit === 'mensal'
    ? formatPct(result.taxaBrutaAnual > 0 ? ((Math.pow(1 + result.taxaBrutaAnual / 100, 1 / 12) - 1) * 100) : 0) + ' ao mês'
    : formatPct(result.taxaBrutaAnual) + ' ao ano'

  const rankColors = [
    'border-[#c8f064] shadow-[0_0_20px_rgba(200,240,100,0.12)]', // 1º
    'border-[#a1a1aa]',  // 2º
    'border-[#b87333]',  // 3º
  ]

  const borderClass = rank <= 3 ? rankColors[rank - 1] : 'border-[#1e1e2e]'

  if (isEmpty) {
    return (
      <div className={`card p-5 border ${borderClass}`}>
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="font-bold text-[#f0f0f0] text-base">{config.nome}</h3>
            <span className="text-xs text-[#4a4a5e]">{config.categoria}</span>
          </div>
        </div>
        <div className="text-center py-8 text-[#3a3a5e] text-sm">
          Digite um valor acima para ver a simulação
        </div>
      </div>
    )
  }

  return (
    <div className={`card p-5 border ${borderClass} transition-all duration-200`}>
      {/* ── Cabeçalho ─────────────────────────────── */}
      <div className="flex items-start justify-between mb-4 gap-2">
        <div className="min-w-0">
          <div className="flex items-center gap-2 flex-wrap mb-1">
            {rank === 1 && <span className="text-base leading-none">🏆</span>}
            <h3 className="font-bold text-[#f0f0f0] text-base leading-tight">{config.nome}</h3>
          </div>
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-[11px] text-[#4a4a5e] bg-[#1a1a28] px-2 py-0.5 rounded-full">
              {config.categoria}
            </span>
            <span className={`text-[11px] px-2 py-0.5 rounded-full border font-semibold ${RISK_LABELS[config.perfil].color}`}>
              {RISK_LABELS[config.perfil].label}
            </span>
            {isHistorico ? (
              <span className="text-[11px] px-2 py-0.5 rounded-full bg-[rgba(240,192,64,0.1)] text-[#f0c040] border border-[rgba(240,192,64,0.25)] font-semibold">
                📅 Histórico {anoHistorico}
              </span>
            ) : (
              <span className="text-[11px] px-2 py-0.5 rounded-full bg-[rgba(200,240,100,0.1)] text-[#c8f064] border border-[rgba(200,240,100,0.2)] font-semibold">
                Projeção
              </span>
            )}
          </div>
        </div>

        {/* Rank */}
        {rank <= 3 && (
          <span className="shrink-0 text-[11px] font-bold text-[#6b7280]">
            #{rank}
          </span>
        )}
      </div>

      {/* Período simulado — sempre visível */}
      <div className="flex items-center gap-1.5 mb-1 flex-wrap">
        <span className="text-[11px] text-[#4a4a5e]">Simulação para</span>
        <span className="text-[11px] font-bold text-[#a1a1aa] bg-[#1a1a28] px-2 py-0.5 rounded-full">
          {formatPeriodo(meses)}
        </span>
        {isHistorico && (
          <span className="text-[11px] text-[#4a4a5e]">usando dados reais de {anoHistorico}</span>
        )}
      </div>

      {/* Aviso para períodos > 12 meses em histórico */}
      {isHistorico && meses > 12 && (
        <p className="text-[10px] text-[#f0c040] mb-3 leading-snug">
          ⚠ Hipótese: e se {anoHistorico} se repetisse a cada ano? O retorno anual de {anoHistorico} foi composto por {Math.round(meses / 12)} anos. Cenário educacional — retornos reais variam a cada período.
        </p>
      )}
      {(!isHistorico || meses <= 12) && <div className="mb-3" />}

      {/* ── Rentabilidade ─────────────────────────── */}
      <div className="space-y-0.5 mb-4">
        <MetricRow label="Rentabilidade bruta" value={taxaBrutaDisplay} />
        {!config.isIsento && (
          <MetricRow
            label="Rentabilidade líquida"
            value={isNegative ? '—' : taxaDisplay}
          />
        )}
        {config.isIsento && (
          <div className="flex items-center justify-between py-1.5">
            <span className="text-sm text-[#6b7280]">Tributação</span>
            <span className="text-[11px] px-2 py-0.5 rounded-full bg-[rgba(34,197,94,0.12)] text-[#22c55e] border border-[rgba(34,197,94,0.25)] font-semibold">
              Isento de IR
            </span>
          </div>
        )}
        {!config.isIsento && !isHistorico && (
          <>
            <MetricRow
              label={`IR (${(result.aliquotaIR * 100).toFixed(1)}%)`}
              value={`${(result.aliquotaIR * 100).toFixed(1)}% — ${
                result.aliquotaIR === 0.225 ? 'até 180 dias'
                : result.aliquotaIR === 0.20  ? 'até 360 dias'
                : result.aliquotaIR === 0.175 ? 'até 720 dias'
                : 'acima de 720 dias'
              }`}
              dim
            />
            {result.iof > 0 && (
              <MetricRow label="IOF" value={formatBRL(result.iof)} danger dim />
            )}
          </>
        )}
        {!config.isIsento && isHistorico && (
          <MetricRow
            label={`IR (${(result.aliquotaIR * 100).toFixed(0)}%)`}
            value={config.id === 'fiis' ? '20% sobre ganho' : '15% sobre ganho'}
            dim
          />
        )}
        {config.fgcProtected !== undefined && (
          <div className="flex items-center justify-between py-1.5">
            <span className="text-sm text-[#6b7280]">Proteção FGC</span>
            <span className={`text-xs font-semibold ${config.fgcProtected ? 'text-[#22c55e]' : 'text-[#4a4a5e]'}`}>
              {config.fgcProtected ? '✓ Sim (até R$ 250 mil)' : '✗ Não'}
            </span>
          </div>
        )}
        {result.fonteHistorico && (
          <p className="text-[10px] text-[#3a3a5e] mt-1">Fonte: {result.fonteHistorico}</p>
        )}
        {config.taxNote && (
          <p className="text-[10px] text-[#f0c040] mt-1 leading-snug">⚠ {config.taxNote}</p>
        )}
      </div>

      {/* ── Separador ─────────────────────────────── */}
      <div className="border-t border-[#1a1a28] mb-3" />

      {/* ── Resumo financeiro ─────────────────────── */}
      <div className="space-y-0.5">
        <MetricRow label="Total investido" value={formatBRL(result.totalInvestido)} />
        <MetricRow label="Valor bruto final" value={formatBRL(result.valorBruto)} />
        {result.iof > 0 && (
          <MetricRow label="IOF" value={`− ${formatBRL(result.iof)}`} danger />
        )}
        {result.ir > 0 && (
          <MetricRow label="IR descontado" value={`− ${formatBRL(result.ir)}`} danger />
        )}
        {result.custodia !== undefined && result.custodia > 0 && (
          <MetricRow label="Custódia B3 (0,20% a.a.)" value={`− ${formatBRL(result.custodia)}`} danger />
        )}
      </div>

      {/* ── Valor líquido DESTAQUE ────────────────── */}
      <div className={`mt-3 p-4 rounded-xl ${isNegative ? 'bg-[rgba(239,68,68,0.08)]' : 'bg-[rgba(200,240,100,0.08)]'}`}>
        <div className="flex items-center justify-between mb-1">
          <span className="text-sm font-semibold text-[#a1a1aa]">
            Valor líquido em {formatPeriodo(meses)}
          </span>
        </div>
        <div className={`font-mono-financial text-xl font-bold leading-tight ${liqAnimate} ${isNegative ? 'text-[#ef4444]' : 'text-[#c8f064]'}`}>
          {formatBRL(result.valorLiquido)}
        </div>
        <div className={`font-mono-financial text-sm mt-1 ${rendAnimate} ${isNegative ? 'text-[#ef4444]' : 'text-[#c8f064]'}`}>
          {result.rendimentoLiquido >= 0 ? '+' : ''}{formatBRL(result.rendimentoLiquido)}
          <span className="text-[#6b7280] font-normal ml-1">em {formatPeriodo(meses)}</span>
        </div>
        {meses > 0 && (
          <div className="mt-2 pt-2 border-t border-[rgba(255,255,255,0.05)] flex items-center justify-between">
            <span className="text-[11px] text-[#4a4a5e]">Rendimento médio por mês</span>
            <span className={`font-mono-financial text-[11px] font-semibold ${isNegative ? 'text-[#ef4444]' : 'text-[#a8d44e]'}`}>
              {result.rendimentoLiquido >= 0 ? '+' : ''}{formatBRL(result.rendimentoLiquido / meses)}
            </span>
          </div>
        )}
      </div>

      {/* ── Botão Mais Informações ────────────────── */}
      {info && (
        <div className="mt-3">
          <button
            onClick={() => setInfoOpen((v) => !v)}
            className="flex items-center gap-1.5 text-[11px] font-semibold text-[#c8f064] opacity-60 hover:opacity-100 transition-opacity duration-150 w-full justify-center py-1"
          >
            <span className={`transition-transform duration-200 ${infoOpen ? 'rotate-180' : ''}`}>▾</span>
            {infoOpen ? 'Menos informações' : 'Mais informações'}
          </button>

          {/* Painel expansível */}
          {infoOpen && (
            <div className="mt-2 rounded-xl border border-[#1e1e2e] bg-[#0f0f18] p-4 space-y-3 text-[12px] leading-relaxed">
              {/* Resumo */}
              <p className="text-[#c8f064] font-semibold leading-snug">{info.resumo}</p>

              {/* Como funciona */}
              <div>
                <p className="text-[10px] font-bold text-[#4a4a5e] uppercase tracking-widest mb-1">Como funciona</p>
                <p className="text-[#a1a1aa]">{info.comoFunciona}</p>
              </div>

              {/* Para quem */}
              <div>
                <p className="text-[10px] font-bold text-[#4a4a5e] uppercase tracking-widest mb-1">Para quem é</p>
                <p className="text-[#a1a1aa]">{info.paraQuem}</p>
              </div>

              {/* Atenção */}
              {info.atencao && (
                <div className="border-t border-[#1e1e2e] pt-3">
                  <p className="text-[10px] font-bold text-[#f0c040] uppercase tracking-widest mb-1">⚠ Atenção</p>
                  <p className="text-[#8a7a5a]">{info.atencao}</p>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
