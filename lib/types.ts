// ============================================================
// types.ts — Interfaces e tipos globais da Calculadora
// ============================================================

/** Modo de aporte: único (valor inicial só) ou recorrente (inicial + mensais) */
export type InvestmentMode = 'unico' | 'recorrente'

/** Unidade do período exibido ao usuário */
export type PeriodUnit = 'mensal' | 'anual'

/** Origem da taxa de mercado */
export type RateSource = 'api' | 'fallback' | 'manual'

/** Tipo de cálculo do produto */
export type CalcType = 'projecao' | 'historico2025'

/** Perfil de risco do produto */
export type RiskLevel =
  | 'conservador'
  | 'mod-conservador'
  | 'moderado'
  | 'mod-arrojado'
  | 'arrojado'
  | 'muito-arrojado'

// ------------------------------------------------------------
// Taxas de mercado carregadas da BrasilAPI
// ------------------------------------------------------------
export interface MarketRates {
  selic: number    // % a.a.
  cdi: number      // % a.a.
  ipca: number     // % a.a.
  poupanca: number // % a.a.
  source: RateSource
  fetchedAt: string
}

// ------------------------------------------------------------
// Configuração estática de cada produto (catálogo)
// ------------------------------------------------------------
export interface ProductConfig {
  id: string
  nome: string
  categoria: string
  perfil: RiskLevel
  calcType: CalcType
  isIsento: boolean    // isento de IR?
  fgcProtected: boolean
  /** Nota fiscal especial a exibir no card (ex: CRI/CRA 2025) */
  taxNote?: string
  /** Mostra linha de custódia B3 (Tesouro Direto) */
  hasCustodia?: boolean
  /** PGBL: IR incide sobre o TOTAL retirado, não só sobre o ganho */
  irSobreTotal?: boolean
}

// ------------------------------------------------------------
// Entrada do usuário para cálculo
// ------------------------------------------------------------
export interface InvestmentInput {
  principal: number      // valor inicial em R$
  aporteMensal: number   // aportes mensais em R$ (0 se mode=unico)
  meses: number          // período em meses
  mode: InvestmentMode
}

// ------------------------------------------------------------
// Taxas configuráveis pelo usuário no RatesPanel
// ------------------------------------------------------------
export interface UserRateConfig {
  /** Selic override manual */
  selicManual: number
  selicManualEnabled: boolean
  /** IPCA override manual */
  ipcaManual: number
  ipcaManualEnabled: boolean
  /** % CDI para CDB (ex: 100 = 100% CDI) */
  cdbPctCDI: number
  /** % CDI para LCI/LCA (ex: 90) */
  lciPctCDI: number
  /** % CDI para CRI/CRA (ex: 110) */
  criPctCDI: number
  /** Spread Debêntures sobre CDI em % a.a. (ex: 2) */
  debenSpread: number
  /** Spread real do Tesouro IPCA+ em % a.a. (ex: 7.5) */
  ipca_spread: number
  /** Taxa Tesouro Prefixado em % a.a. (ex: 14.5) */
  prefixado: number
  /** Taxa de administração Fundos DI em % a.a. (ex: 0.5) */
  fundosDIAdm: number
  /** % CDI para LIG (ex: 90) */
  ligPctCDI: number
  /** Spread Letra Financeira sobre CDI em % a.a. (ex: 1.0) */
  lfSpread: number
  /** Taxa de administração PGBL/VGBL em % a.a. (ex: 1.0) */
  previdenciaAdm: number
  /** Retornos históricos 2025 — editáveis pelo usuário */
  historico: Record<string, number>
}

// ------------------------------------------------------------
// Resultado calculado de um produto
// ------------------------------------------------------------
export interface ProductResult {
  config: ProductConfig
  /** Taxa bruta anual do produto (para exibição) */
  taxaBrutaAnual: number
  /** Taxa líquida mensal (para exibição no toggle mensal) */
  taxaLiquidaMensal: number
  /** Taxa líquida anual (para exibição no toggle anual) */
  taxaLiquidaAnual: number
  /** Total investido pelo usuário (principal + aportes) */
  totalInvestido: number
  /** Valor bruto sem descontos */
  valorBruto: number
  /** IOF descontado em R$ (renda fixa apenas) */
  iof: number
  /** IR descontado em R$ */
  ir: number
  /** Valor líquido final = valorBruto - iof - ir */
  valorLiquido: number
  /** Rendimento líquido = valorLiquido - totalInvestido */
  rendimentoLiquido: number
  /** Alíquota de IR aplicada (0–0.225) */
  aliquotaIR: number
  /** Custódia B3 em R$ (Tesouro Direto) */
  custodia?: number
  /** Fonte do dado histórico (apenas calcType=historico2025) */
  fonteHistorico?: string
}
