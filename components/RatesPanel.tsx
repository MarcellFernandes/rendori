'use client'

import { useState } from 'react'
import type { MarketRates, UserRateConfig } from '@/lib/types'
import { HISTORICAL_2025 } from '@/lib/historicalData'

interface RatesPanelProps {
  rates: MarketRates | null
  loading: boolean
  userConfig: UserRateConfig
  onUserConfigChange: (cfg: UserRateConfig) => void
}

function Badge({ label, color }: { label: string; color: 'green' | 'amber' | 'gray' }) {
  const styles = {
    green: 'bg-[rgba(34,197,94,0.15)] text-[#22c55e] border-[rgba(34,197,94,0.3)]',
    amber: 'bg-[rgba(240,192,64,0.15)] text-[#f0c040] border-[rgba(240,192,64,0.3)]',
    gray:  'bg-[rgba(107,114,128,0.15)] text-[#6b7280] border-[rgba(107,114,128,0.3)]',
  }
  return (
    <span className={`text-[10px] px-1.5 py-0.5 rounded border font-semibold ${styles[color]}`}>
      {label}
    </span>
  )
}

interface RateRowProps {
  label: string
  sublabel?: string
  value: number
  unit: string
  source?: 'api' | 'fallback' | 'manual'
  manualEnabled?: boolean
  onToggle?: () => void
  onValueChange?: (v: number) => void
  disabled?: boolean
  loading?: boolean
  color?: 'default' | 'amber'
  tooltip?: string
}

function RateRow({
  label, sublabel, value, unit, source, manualEnabled, onToggle, onValueChange,
  disabled = false, loading = false, color = 'default', tooltip,
}: RateRowProps) {
  const isEditable = manualEnabled !== undefined

  return (
    <div className="flex items-center gap-3 py-2.5 border-b border-[#1a1a28] last:border-0">
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-sm text-[#f0f0f0] font-medium">{label}</span>
          {source === 'api' && !manualEnabled && <Badge label="API" color="green" />}
          {source === 'fallback' && !manualEnabled && <Badge label="Estimado" color="amber" />}
          {(manualEnabled || source === 'manual') && <Badge label="Manual" color="gray" />}
        </div>
        {sublabel && <p className="text-[11px] text-[#4a4a5e] mt-0.5">{sublabel}</p>}
      </div>

      <div className="flex items-center gap-2 shrink-0">
        {loading ? (
          <div className="skeleton w-16 h-5 rounded" />
        ) : (
          <>
            {isEditable && !manualEnabled ? (
              <span
                className={`font-mono-financial text-sm font-semibold ${
                  color === 'amber' || source === 'fallback' ? 'text-[#f0c040]' : 'text-[#c8f064]'
                }`}
                title={tooltip}
              >
                {value.toFixed(2)}
              </span>
            ) : (
              <input
                type="number"
                className="input-rate"
                value={value}
                step="0.1"
                min="0"
                max="100"
                disabled={disabled || (isEditable && !manualEnabled)}
                onChange={(e) => onValueChange?.(parseFloat(e.target.value) || 0)}
              />
            )}
            <span className="text-[11px] text-[#4a4a5e] w-10 shrink-0">{unit}</span>
          </>
        )}

        {isEditable && onToggle && (
          <label className="toggle-switch">
            <input
              type="checkbox"
              checked={!manualEnabled}
              onChange={onToggle}
            />
            <span className="toggle-slider" />
          </label>
        )}
      </div>
    </div>
  )
}

export default function RatesPanel({
  rates, loading, userConfig, onUserConfigChange,
}: RatesPanelProps) {
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({
    base: false,
    rendaFixa: true,
    historico: true,
  })

  const set = (key: keyof UserRateConfig, val: unknown) =>
    onUserConfigChange({ ...userConfig, [key]: val })

  const setHistorico = (id: string, val: number) =>
    onUserConfigChange({
      ...userConfig,
      historico: { ...userConfig.historico, [id]: val },
    })

  const toggle = (group: string) =>
    setCollapsed((prev) => ({ ...prev, [group]: !prev[group] }))

  const selic = userConfig.selicManualEnabled ? userConfig.selicManual : (rates?.selic ?? 15)
  const ipca  = userConfig.ipcaManualEnabled  ? userConfig.ipcaManual  : (rates?.ipca  ?? 4.5)
  const cdi   = selic - 0.1

  const source = rates?.source ?? (loading ? 'api' : 'fallback')

  return (
    <div className="space-y-3">
      {/* ── GRUPO 1: Indicadores Base ─────────────── */}
      <div className="bg-[#16161f] border border-[#1e1e2e] rounded-2xl overflow-hidden">
        <button
          onClick={() => toggle('base')}
          className="w-full flex items-center justify-between px-4 py-3 hover:bg-[#1c1c28] transition-colors"
        >
          <span className="text-sm font-bold text-[#f0f0f0]">Indicadores Base</span>
          <span className="text-[#4a4a5e] text-xs">{collapsed.base ? '▼' : '▲'}</span>
        </button>
        {!collapsed.base && (
          <div className="px-4 pb-2">
            <RateRow
              label="Selic"
              sublabel="Taxa básica de juros (Banco Central)"
              value={userConfig.selicManualEnabled ? userConfig.selicManual : (rates?.selic ?? 15)}
              unit="% a.a."
              source={userConfig.selicManualEnabled ? 'manual' : source}
              manualEnabled={userConfig.selicManualEnabled}
              onToggle={() => set('selicManualEnabled', !userConfig.selicManualEnabled)}
              onValueChange={(v) => set('selicManual', v)}
              loading={loading && !userConfig.selicManualEnabled}
              color={source === 'fallback' && !userConfig.selicManualEnabled ? 'amber' : 'default'}
              tooltip={source === 'fallback' ? 'Não foi possível conectar à BrasilAPI. Usando valor estimado de referência.' : undefined}
            />
            <RateRow
              label="CDI"
              sublabel="Selic − 0,10% (derivado)"
              value={cdi}
              unit="% a.a."
              source={userConfig.selicManualEnabled ? 'manual' : source}
              loading={loading && !userConfig.selicManualEnabled}
              color={source === 'fallback' && !userConfig.selicManualEnabled ? 'amber' : 'default'}
              disabled
            />
            <RateRow
              label="IPCA"
              sublabel="Inflação acumulada 12 meses"
              value={userConfig.ipcaManualEnabled ? userConfig.ipcaManual : (rates?.ipca ?? 4.5)}
              unit="% a.a."
              source={userConfig.ipcaManualEnabled ? 'manual' : source}
              manualEnabled={userConfig.ipcaManualEnabled}
              onToggle={() => set('ipcaManualEnabled', !userConfig.ipcaManualEnabled)}
              onValueChange={(v) => set('ipcaManual', v)}
              loading={loading && !userConfig.ipcaManualEnabled}
              color={source === 'fallback' && !userConfig.ipcaManualEnabled ? 'amber' : 'default'}
              tooltip={source === 'fallback' ? 'Não foi possível conectar à BrasilAPI. Usando valor estimado de referência.' : undefined}
            />
          </div>
        )}
      </div>

      {/* ── GRUPO 2: Parâmetros Renda Fixa ───────── */}
      <div className="bg-[#16161f] border border-[#1e1e2e] rounded-2xl overflow-hidden">
        <button
          onClick={() => toggle('rendaFixa')}
          className="w-full flex items-center justify-between px-4 py-3 hover:bg-[#1c1c28] transition-colors"
        >
          <span className="text-sm font-bold text-[#f0f0f0]">Parâmetros Renda Fixa</span>
          <span className="text-[#4a4a5e] text-xs">{collapsed.rendaFixa ? '▼' : '▲'}</span>
        </button>
        {!collapsed.rendaFixa && (
          <div className="px-4 pb-2">
            <RateRow label="CDB % CDI" sublabel="Percentual do CDI para CDB 100%" value={userConfig.cdbPctCDI} unit="% CDI" onValueChange={(v) => set('cdbPctCDI', v)} />
            <RateRow label="LCI/LCA % CDI" sublabel="Percentual do CDI para LCI/LCA" value={userConfig.lciPctCDI} unit="% CDI" onValueChange={(v) => set('lciPctCDI', v)} />
            <RateRow label="LIG % CDI" sublabel="Percentual do CDI para LIG" value={userConfig.ligPctCDI} unit="% CDI" onValueChange={(v) => set('ligPctCDI', v)} />
            <RateRow label="CRI/CRA % CDI" sublabel="Percentual do CDI para CRI/CRA" value={userConfig.criPctCDI} unit="% CDI" onValueChange={(v) => set('criPctCDI', v)} />
            <RateRow label="Debêntures spread" sublabel="Spread sobre CDI" value={userConfig.debenSpread} unit="% a.a." onValueChange={(v) => set('debenSpread', v)} />
            <RateRow label="Letra Financeira spread" sublabel="Spread sobre CDI (mín. 2 anos)" value={userConfig.lfSpread} unit="% a.a." onValueChange={(v) => set('lfSpread', v)} />
            <RateRow label="Tesouro IPCA+ spread" sublabel="Juro real acima da inflação" value={userConfig.ipca_spread} unit="% a.a." onValueChange={(v) => set('ipca_spread', v)} />
            <RateRow label="Tesouro Prefixado" sublabel="Taxa fixa anual" value={userConfig.prefixado} unit="% a.a." onValueChange={(v) => set('prefixado', v)} />
            <RateRow label="Fundos DI (taxa adm.)" sublabel="Taxa de administração anual" value={userConfig.fundosDIAdm} unit="% a.a." onValueChange={(v) => set('fundosDIAdm', v)} />
            <RateRow label="PGBL/VGBL (taxa adm.)" sublabel="Taxa de administração da seguradora" value={userConfig.previdenciaAdm} unit="% a.a." onValueChange={(v) => set('previdenciaAdm', v)} />
          </div>
        )}
      </div>

      {/* ── GRUPO 3: Retornos Históricos 2025 ────── */}
      <div className="bg-[#16161f] border border-[#1e1e2e] rounded-2xl overflow-hidden">
        <button
          onClick={() => toggle('historico')}
          className="w-full flex items-center justify-between px-4 py-3 hover:bg-[#1c1c28] transition-colors"
        >
          <span className="text-sm font-bold text-[#f0f0f0]">
            Retornos Históricos 2025
          </span>
          <div className="flex items-center gap-2">
            <Badge label="Histórico" color="amber" />
            <span className="text-[#4a4a5e] text-xs">{collapsed.historico ? '▼' : '▲'}</span>
          </div>
        </button>
        {!collapsed.historico && (
          <div className="px-4 pb-2">
            <p className="text-[11px] text-[#4a4a5e] py-2">
              Dados reais de 2025. Editáveis para simulações alternativas.
            </p>
            {Object.entries(HISTORICAL_2025).map(([id, data]) => {
              const currentVal = userConfig.historico[id] !== undefined
                ? userConfig.historico[id]
                : data.retornoAnual * 100
              return (
                <RateRow
                  key={id}
                  label={data.nome}
                  sublabel={data.fonte}
                  value={currentVal}
                  unit="% a.a."
                  source={data.estimado ? 'fallback' : 'manual'}
                  color={data.estimado ? 'amber' : 'default'}
                  onValueChange={(v) => setHistorico(id, v)}
                />
              )
            })}
          </div>
        )}
      </div>

      {/* Timestamp */}
      {rates && (
        <p className="text-[10px] text-[#3a3a5e] text-center">
          Taxas atualizadas em{' '}
          {new Date(rates.fetchedAt).toLocaleString('pt-BR')}
          {rates.source === 'fallback' && ' · ⚠ usando valores estimados'}
        </p>
      )}
    </div>
  )
}
