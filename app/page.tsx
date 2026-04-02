'use client'

import { useState, useEffect, useMemo, useCallback } from 'react'
import type { InvestmentMode, PeriodUnit, MarketRates, UserRateConfig, ProductResult } from '@/lib/types'
import { calcularTodosProdutos } from '@/lib/calculations'
import { HISTORICAL_DATA } from '@/lib/historicalData'
import ModeToggle from '@/components/ModeToggle'
import YearSelector from '@/components/YearSelector'
import InputPanel, { PERIOD_STOPS } from '@/components/InputPanel'
import RatesPanel from '@/components/RatesPanel'
import PeriodToggle from '@/components/PeriodToggle'
import ResultCard from '@/components/ResultCard'
import SummaryPanel from '@/components/SummaryPanel'
import Logo from '@/components/Logo'
import ThemeToggle from '@/components/ThemeToggle'

function buildDefaultConfig(ano: number): UserRateConfig {
  const yearData = HISTORICAL_DATA[ano] ?? HISTORICAL_DATA[2025]
  return {
    selicManual: 15.0,
    selicManualEnabled: false,
    ipcaManual: 4.5,
    ipcaManualEnabled: false,
    cdbPctCDI: 100,
    lciPctCDI: 90,
    criPctCDI: 110,
    debenSpread: 2.0,
    ipca_spread: 7.5,
    prefixado: 14.5,
    fundosDIAdm: 0.5,
    ligPctCDI: 90,
    lfSpread: 1.0,
    previdenciaAdm: 1.0,
    historico: Object.fromEntries(
      Object.entries(yearData).map(([id, d]) => [id, d.retornoAnual * 100])
    ),
  }
}

export default function Home() {
  const [mode, setMode] = useState<InvestmentMode>('unico')
  const [periodUnit, setPeriodUnit] = useState<PeriodUnit>('anual')
  const [anoHistorico, setAnoHistorico] = useState(2025)

  // ── Slider (auto-atualiza) ────────────────────────────────
  const [meses, setMeses] = useState(PERIOD_STOPS[8]) // 36 meses default

  // ── Valores commitados (atualizados só ao clicar Calcular) ─
  const [committedPrincipal, setCommittedPrincipal] = useState(0)
  const [committedAporte, setCommittedAporte] = useState(0)

  // ── Taxas de mercado ──────────────────────────────────────
  const [rates, setRates] = useState<MarketRates | null>(null)
  const [ratesLoading, setRatesLoading] = useState(true)
  const [userConfig, setUserConfig] = useState<UserRateConfig>(() => buildDefaultConfig(2025))

  useEffect(() => {
    async function fetchRates() {
      setRatesLoading(true)
      try {
        const res = await fetch('/api/taxas')
        const data: MarketRates = await res.json()
        setRates(data)
        setUserConfig((prev) => ({
          ...prev,
          selicManual: data.selic,
          ipcaManual: data.ipca,
        }))
      } catch {
        // usa fallback padrão
      } finally {
        setRatesLoading(false)
      }
    }
    fetchRates()
  }, [])

  // Ao trocar o ano histórico, reinicia os retornos variáveis para os dados daquele ano
  useEffect(() => {
    const yearData = HISTORICAL_DATA[anoHistorico] ?? HISTORICAL_DATA[2025]
    setUserConfig((prev) => ({
      ...prev,
      historico: Object.fromEntries(
        Object.entries(yearData).map(([id, d]) => [id, d.retornoAnual * 100])
      ),
    }))
  }, [anoHistorico])

  const effectiveRates: MarketRates = rates ?? {
    selic: 15.0,
    cdi: 14.9,
    ipca: 4.5,
    poupanca: 10.5,
    source: 'fallback',
    fetchedAt: new Date().toISOString(),
  }

  // ── Cálculo: depende dos valores COMMITADOS + slider + taxas ─
  const results: ProductResult[] = useMemo(() => {
    if (committedPrincipal <= 0) return []
    const input = {
      principal: committedPrincipal,
      aporteMensal: committedAporte,
      meses,
      mode,
    }
    return calcularTodosProdutos(input, effectiveRates, userConfig, anoHistorico)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [committedPrincipal, committedAporte, meses, mode, rates, userConfig, anoHistorico])

  const sortedResults = useMemo(
    () => [...results].sort((a, b) => b.valorLiquido - a.valorLiquido),
    [results]
  )

  const totalInvestido = useMemo(
    () => committedPrincipal + (mode === 'recorrente' ? committedAporte * meses : 0),
    [committedPrincipal, committedAporte, meses, mode]
  )

  const handleCalculate = useCallback((principal: number, aporteMensal: number) => {
    setCommittedPrincipal(principal)
    setCommittedAporte(aporteMensal)
  }, [])

  const handleModeChange = useCallback((m: InvestmentMode) => {
    setMode(m)
    if (m === 'unico') setCommittedAporte(0)
  }, [])

  const isEmpty = committedPrincipal <= 0

  return (
    <div className="min-h-screen lg:h-screen lg:overflow-hidden lg:flex lg:flex-col bg-[#0a0a0f]">
      {/* ── Header ─────────────────────────────────────────── */}
      <header className="sticky top-0 lg:static lg:shrink-0 z-40 bg-[rgba(10,10,15,0.95)] backdrop-blur-md border-b border-[#1e1e2e]">
        {/* Linha 1: título */}
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 pt-4 pb-3 flex items-center justify-between">
          <div>
            <Logo />
            <p className="text-xs text-[#4a4a5e] mt-1.5 ml-0.5">
              30 produtos · taxas ao vivo · dados históricos de 2025
            </p>
          </div>
          {/* Indicador de origem + theme toggle */}
          <div className="flex items-center gap-3 text-xs shrink-0">
          <ThemeToggle />
            {ratesLoading ? (
              <span className="text-[#4a4a5e] text-[11px]">Carregando taxas…</span>
            ) : (
              <>
                <span className={`w-2 h-2 rounded-full shrink-0 ${
                  effectiveRates.source === 'api'
                    ? 'bg-[#22c55e] shadow-[0_0_6px_rgba(34,197,94,0.6)]'
                    : 'bg-[#ef4444] shadow-[0_0_6px_rgba(239,68,68,0.6)]'
                }`} />
                <span className={`font-semibold text-[11px] ${
                  effectiveRates.source === 'api' ? 'text-[#22c55e]' : 'text-[#ef4444]'
                }`}>
                  {effectiveRates.source === 'api' ? 'API ao vivo' : 'Valor local'}
                </span>
              </>
            )}
          </div>
        </div>

        {/* Linha 2: barra de taxas */}
        <div className="border-t border-[#141420] rates-bar-bg">
          <div className="max-w-screen-xl mx-auto px-4 sm:px-6 py-2 flex items-center gap-1 overflow-x-auto scrollbar-none">
            {ratesLoading ? (
              /* Skeletons enquanto carrega */
              Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="skeleton h-6 w-24 rounded-full shrink-0" />
              ))
            ) : (
              /* Pílulas de cada taxa */
              [
                { label: 'Selic', value: effectiveRates.selic, unit: '% a.a.' },
                { label: 'CDI',   value: effectiveRates.cdi,   unit: '% a.a.' },
                { label: 'IPCA',  value: effectiveRates.ipca,  unit: '% a.a.' },
                { label: 'Poupança', value: effectiveRates.poupanca, unit: '% a.a.' },
              ].map(({ label, value, unit }) => {
                const fromAPI = effectiveRates.source === 'api'
                return (
                  <div
                    key={label}
                    title={fromAPI
                      ? `Taxa carregada da BrasilAPI em ${new Date(effectiveRates.fetchedAt).toLocaleString('pt-BR')}`
                      : 'Taxa local — não foi possível conectar à BrasilAPI'}
                    className={`flex items-center gap-1.5 px-3 py-1 rounded-full border shrink-0 cursor-default select-none ${
                      fromAPI
                        ? 'border-[rgba(34,197,94,0.2)] bg-[rgba(34,197,94,0.05)]'
                        : 'border-[rgba(239,68,68,0.2)] bg-[rgba(239,68,68,0.05)]'
                    }`}
                  >
                    {/* Bolinha indicadora */}
                    <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                      fromAPI
                        ? 'bg-[#22c55e] shadow-[0_0_4px_rgba(34,197,94,0.8)]'
                        : 'bg-[#ef4444] shadow-[0_0_4px_rgba(239,68,68,0.8)]'
                    }`} />
                    <span className="text-[#6b7280] text-[11px] font-medium">{label}</span>
                    <span
                      className={`text-[11px] font-bold tabular-nums ${
                        fromAPI ? 'text-[#f0f0f0]' : 'text-[#ef4444]'
                      }`}
                      style={{ fontFamily: 'var(--font-dm-mono, monospace)' }}
                    >
                      {value.toFixed(2)}{unit}
                    </span>
                  </div>
                )
              })
            )}

            {/* Separador + timestamp */}
            {!ratesLoading && (
              <span className="text-[10px] text-[#2a2a3e] ml-auto shrink-0 whitespace-nowrap pl-2">
                {effectiveRates.source === 'api'
                  ? `atualizado ${new Date(effectiveRates.fetchedAt).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}`
                  : '⚠ usando valores locais'}
              </span>
            )}
          </div>
        </div>

        {/* Linha 3: aviso histórico */}
        <div className="border-t border-[#141420] bg-[rgba(240,192,64,0.04)]">
          <div className="max-w-screen-xl mx-auto px-4 sm:px-6 py-1.5 flex items-center gap-2">
            <span className="text-[#f0c040] text-[10px] shrink-0">⚠</span>
            <p className="text-[10px] text-[#4a4a5e] leading-snug">
              Dados históricos referentes ao ano de {anoHistorico}. Retornos passados não garantem retornos futuros — oscilações dependem de cenários econômicos, geopolíticos e de mercado. Simulação educacional, não constitui recomendação de investimento.
            </p>
          </div>
        </div>
      </header>

      <main className="max-w-screen-xl mx-auto px-4 sm:px-6 py-8 lg:py-0 lg:flex-1 lg:overflow-hidden w-full">
        <div className="grid grid-cols-1 lg:grid-cols-[360px_1fr] gap-8 items-start lg:items-stretch lg:h-full">

          {/* ── Painel esquerdo ───────────────────────────────── */}
          <aside className="space-y-6 lg:overflow-y-auto lg:py-8">

            <section>
              <h2 className="text-xs font-semibold text-[#4a4a5e] uppercase tracking-widest mb-3">
                Tipo de aporte
              </h2>
              <ModeToggle value={mode} onChange={handleModeChange} />
            </section>

            <section className="bg-[#16161f] border border-[#1e1e2e] rounded-2xl p-5">
              <h2 className="text-xs font-semibold text-[#4a4a5e] uppercase tracking-widest mb-4">
                Valores
              </h2>
              <InputPanel
                mode={mode}
                committedPrincipal={committedPrincipal}
                committedAporte={committedAporte}
                meses={meses}
                onMesesChange={setMeses}
                onCalculate={handleCalculate}
              />
            </section>

            <section className="bg-[#16161f] border border-[#1e1e2e] rounded-2xl p-5">
              <h2 className="text-xs font-semibold text-[#4a4a5e] uppercase tracking-widest mb-4">
                Ano de referência histórica
              </h2>
              <YearSelector value={anoHistorico} onChange={setAnoHistorico} />
            </section>

            <section>
              <h2 className="text-xs font-semibold text-[#4a4a5e] uppercase tracking-widest mb-3">
                Taxas e parâmetros
              </h2>
              <RatesPanel
                rates={rates}
                loading={ratesLoading}
                userConfig={userConfig}
                onUserConfigChange={setUserConfig}
              />
            </section>
          </aside>

          {/* ── Painel direito: Resultados ────────────────────── */}
          <section className="lg:overflow-y-auto lg:py-8">
            <div className="flex items-center justify-between flex-wrap gap-3 mb-6 p-4 bg-[#16161f] border border-[#1e1e2e] rounded-2xl">
              <div>
                <p className="text-xs font-semibold text-[#4a4a5e] uppercase tracking-widest mb-0.5">
                  Perspectiva de visualização
                </p>
                <p className="text-[11px] text-[#3a3a5e]">
                  Altera como os percentuais são exibidos nos cards
                </p>
              </div>
              <PeriodToggle value={periodUnit} onChange={setPeriodUnit} />
            </div>

            {isEmpty && (
              <div className="text-center py-20">
                <div className="text-5xl mb-4">💰</div>
                <p className="text-[#4a4a5e] text-lg font-semibold">
                  Digite um valor e clique em Calcular
                </p>
                <p className="text-[#3a3a5e] text-sm mt-2">
                  Compare 18 opções de investimento
                </p>
              </div>
            )}

            {!isEmpty && sortedResults.length > 0 && (
              <>
                <div className={`grid grid-cols-1 gap-4 mb-8 ${
                  sortedResults.some(r => Math.abs(r.valorLiquido) >= 1e8)
                    ? 'sm:grid-cols-2'
                    : 'sm:grid-cols-2 xl:grid-cols-3'
                }`}>
                  {sortedResults.map((result, i) => (
                    <ResultCard
                      key={result.config.id}
                      result={result}
                      periodUnit={periodUnit}
                      rank={i + 1}
                      meses={meses}
                      anoHistorico={anoHistorico}
                    />
                  ))}
                </div>
                <SummaryPanel results={sortedResults} totalInvestido={totalInvestido} />
              </>
            )}

            <footer className="border-t border-[#1e1e2e] mt-16 py-8">
              <div className="flex flex-col items-center gap-3">
                <Logo size="sm" />
                <p className="text-xs text-[#3a3a5e] text-center max-w-lg leading-relaxed">
                  Ferramenta educacional · Não constitui recomendação de investimento ·
                  Taxas via <span className="text-[#4a4a5e]">BrasilAPI</span> ·
                  Dados históricos de 2025 baseados em fontes públicas
                </p>
                <p className="text-[10px] text-[#2a2a3e]">
                  © {new Date().getFullYear()} Rendori
                </p>
              </div>
            </footer>
          </section>
        </div>
      </main>
    </div>
  )
}
