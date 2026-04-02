// ============================================================
// calculations.ts — Funções puras de cálculo financeiro
// ============================================================
// Todas as funções são puras (sem efeitos colaterais) e testáveis
// isoladamente. Importadas pelos componentes via useMemo.
// ============================================================

import type {
  InvestmentInput,
  ProductConfig,
  ProductResult,
  UserRateConfig,
  MarketRates,
} from './types'
import { HISTORICAL_DATA, PRODUCT_CATALOG } from './historicalData'

// ────────────────────────────────────────────────────────────
// CONVERSÃO DE TAXAS
// ────────────────────────────────────────────────────────────

/**
 * Converte taxa anual nominal para taxa mensal equivalente
 * usando capitalização composta: (1 + i_a)^(1/12) - 1
 */
export function anualizarParaMensal(taxaAnualPct: number): number {
  return Math.pow(1 + taxaAnualPct / 100, 1 / 12) - 1
}

/**
 * Converte taxa mensal para taxa anual equivalente
 * usando capitalização composta: (1 + i_m)^12 - 1
 */
export function mensalParaAnual(taxaMensal: number): number {
  return Math.pow(1 + taxaMensal, 12) - 1
}

// ────────────────────────────────────────────────────────────
// TABELAS DE TRIBUTOS
// ────────────────────────────────────────────────────────────

/**
 * Tabela de IOF regressiva para investimentos de renda fixa.
 * Índice = número de dias (1 a 29). Valor = % sobre o rendimento.
 * Dia >= 30: IOF = 0%.
 * Base legal: Decreto 6.306/2007.
 */
export const IOF_TABLE: number[] = [
  0,  // dia 0 (não aplicável)
  96, 93, 90, 87, 84, 81, 78, 75, 72, 69, // dias 1–10
  66, 63, 60, 57, 54, 51, 48, 45, 42, 39, // dias 11–20
  36, 33, 30, 27, 24, 21, 18, 15, 12, 9,  // dias 21–30
  0,  // dia 31+ (segurança)
]

/**
 * Calcula o IOF sobre o rendimento bruto de renda fixa.
 * @param rendimentoBruto - Rendimento bruto em R$
 * @param meses - Período em meses (converte para dias × 30)
 */
export function calcularIOF(rendimentoBruto: number, meses: number): number {
  const dias = Math.round(meses * 30)
  if (dias >= 30) return 0
  if (rendimentoBruto <= 0) return 0
  const tableIndex = Math.min(Math.max(dias, 0), IOF_TABLE.length - 1)
  const aliquota = IOF_TABLE[tableIndex] / 100
  return rendimentoBruto * aliquota
}

/**
 * Alíquota de IR regressiva para renda fixa (tabela regressiva).
 * Base legal: Lei 11.033/2004.
 * @param dias - Prazo total em dias
 * @returns Alíquota decimal (ex: 0.225 para 22.5%)
 */
export function aliquotaIRRendaFixa(dias: number): number {
  if (dias <= 180) return 0.225
  if (dias <= 360) return 0.20
  if (dias <= 720) return 0.175
  return 0.15
}

/**
 * Alíquota de IR para renda variável.
 * FIIs: 20% | ETFs/Ações/Commodities/Cripto: 15% | Perda: 0%
 */
export function aliquotaIRVariavel(produtoId: string, rendimento: number): number {
  if (rendimento <= 0) return 0
  if (produtoId === 'fiis') return 0.20
  return 0.15
}

/**
 * Tabela regressiva de IR para previdência privada (PGBL/VGBL).
 * Difere da tabela de renda fixa — alíquotas mais altas no início,
 * mas chegam a 10% para prazos superiores a 10 anos.
 * Base legal: Lei 11.053/2004.
 * @param meses - Prazo de acumulação em meses
 * @returns Alíquota decimal (ex: 0.15 para 15%)
 */
export function aliquotaIRPrevidencia(meses: number): number {
  if (meses < 24)  return 0.35  // < 2 anos
  if (meses < 48)  return 0.30  // 2–4 anos
  if (meses < 72)  return 0.25  // 4–6 anos
  if (meses < 96)  return 0.20  // 6–8 anos
  if (meses < 120) return 0.15  // 8–10 anos
  return 0.10                    // > 10 anos
}

// ────────────────────────────────────────────────────────────
// CÁLCULOS DE MONTANTE
// ────────────────────────────────────────────────────────────

/**
 * Calcula o montante de um aporte único com juros compostos.
 * M = PV × (1 + i)^n
 */
export function calcularAporteUnico(
  principal: number,
  taxaMensal: number,
  meses: number
): number {
  return principal * Math.pow(1 + taxaMensal, meses)
}

/**
 * Calcula o montante com aportes recorrentes mensais (fluxo de caixa).
 * M = PV × (1 + i)^n + PMT × ((1 + i)^n - 1) / i
 * Onde PV = principal, PMT = aporte mensal, i = taxa mensal, n = meses.
 */
export function calcularAportesRecorrentes(
  principal: number,
  aporteMensal: number,
  taxaMensal: number,
  meses: number
): number {
  const fatorPrincipal = principal * Math.pow(1 + taxaMensal, meses)
  if (taxaMensal === 0) {
    // Caso degenerado: sem rendimento
    return fatorPrincipal + aporteMensal * meses
  }
  const fatorAportes =
    aporteMensal * ((Math.pow(1 + taxaMensal, meses) - 1) / taxaMensal)
  return fatorPrincipal + fatorAportes
}

// ────────────────────────────────────────────────────────────
// DERIVAÇÃO DE TAXAS A PARTIR DAS CONFIGURAÇÕES
// ────────────────────────────────────────────────────────────

/**
 * Resolve a taxa anual bruta de cada produto com base nas taxas de mercado
 * e nas configurações do usuário.
 * @returns Taxa bruta anual em % (ex: 14.5 para 14.5% a.a.)
 */
export function resolverTaxaBruta(
  produtoId: string,
  rates: MarketRates,
  userConfig: UserRateConfig
): number {
  const selic = userConfig.selicManualEnabled ? userConfig.selicManual : rates.selic
  const ipca = userConfig.ipcaManualEnabled ? userConfig.ipcaManual : rates.ipca
  const cdi = selic - 0.1

  switch (produtoId) {
    case 'poupanca':
      // Regra da poupança: 70% Selic se Selic > 8.5%, senão 0.5%/mês + TR ≈ 6.17% a.a.
      return selic > 8.5 ? selic * 0.70 : 6.17

    case 'tesouro-selic':
      // Selic − 0.05% (spread mínimo cobrado pelo Tesouro)
      // A taxa de custódia B3 (0.20% a.a.) é descontada separadamente na carteira
      return Math.max(0, selic - 0.05)

    case 'fundos-di':
      // CDI líquido após taxa de administração
      return Math.max(0, cdi - userConfig.fundosDIAdm)

    case 'cdb-100':
      return (userConfig.cdbPctCDI / 100) * cdi

    case 'lci-lca':
      return (userConfig.lciPctCDI / 100) * cdi

    case 'cdb-110':
      // CDB 110% CDI usa o parâmetro cdbPctCDI separado
      return 1.10 * cdi

    case 'cri-cra':
      return (userConfig.criPctCDI / 100) * cdi

    case 'debentures':
      return cdi + userConfig.debenSpread

    case 'tesouro-ipca': {
      // IPCA + spread real (ex: IPCA + 7.5% a.a.)
      // Capitalização composta: (1 + IPCA) × (1 + spread) - 1
      const ipcaDec = ipca / 100
      const spreadDec = userConfig.ipca_spread / 100
      return ((1 + ipcaDec) * (1 + spreadDec) - 1) * 100
    }

    case 'tesouro-pre':
      return userConfig.prefixado

    case 'lig':
      return (userConfig.ligPctCDI / 100) * cdi

    case 'letra-financeira':
      return cdi + userConfig.lfSpread

    case 'pgbl':
    case 'vgbl':
      // CDI líquido após taxa de administração da seguradora
      return Math.max(0, cdi - userConfig.previdenciaAdm)

    case 'coe':
      // COE capital-protegido simplificado: equivale a ~85% do CDI
      // Estruturas reais variam significativamente
      return cdi * 0.85

    default:
      return 0
  }
}

// ────────────────────────────────────────────────────────────
// CÁLCULO COMPLETO — PROJEÇÃO (Renda Fixa)
// ────────────────────────────────────────────────────────────

export function calcularProjecao(
  input: InvestmentInput,
  config: ProductConfig,
  taxaBrutaAnualPct: number
): ProductResult {
  const { principal, aporteMensal, meses, mode } = input
  const taxaMensal = anualizarParaMensal(taxaBrutaAnualPct)
  const totalInvestido = principal + (mode === 'recorrente' ? aporteMensal * meses : 0)

  // Montante bruto
  let valorBruto: number
  if (mode === 'unico') {
    valorBruto = calcularAporteUnico(principal, taxaMensal, meses)
  } else {
    valorBruto = calcularAportesRecorrentes(principal, aporteMensal, taxaMensal, meses)
  }

  const rendimentoBruto = Math.max(0, valorBruto - totalInvestido)
  const dias = meses * 30

  // IOF (apenas renda fixa sujeita a IR — poupança e produtos isentos ficam em 0)
  const iof = config.isIsento ? 0 : calcularIOF(rendimentoBruto, meses)
  const rendimentoAposIOF = Math.max(0, rendimentoBruto - iof)

  // IR — lógica especial para previdência
  let aliqIR: number
  let ir: number
  if (config.irSobreTotal) {
    // PGBL: IR incide sobre o VALOR BRUTO TOTAL (principal + ganho)
    aliqIR = aliquotaIRPrevidencia(meses)
    ir = valorBruto * aliqIR
  } else if (config.id === 'vgbl') {
    // VGBL: IR incide apenas sobre o ganho, mas usa tabela regressiva de previdência
    aliqIR = aliquotaIRPrevidencia(meses)
    ir = rendimentoAposIOF * aliqIR
  } else {
    aliqIR = config.isIsento ? 0 : aliquotaIRRendaFixa(dias)
    ir = rendimentoAposIOF * aliqIR
  }

  // Custódia B3 para Tesouro Direto (0.20% a.a. sobre o saldo médio — simplificado)
  let custodia = 0
  if (config.hasCustodia) {
    // Aproximação: 0.20% a.a. incidindo sobre o valor médio entre principal e valor bruto
    const custodiaAnual = 0.002 // 0.20% a.a.
    const anos = meses / 12
    custodia = ((principal + valorBruto) / 2) * custodiaAnual * anos
  }

  const valorLiquido = Math.max(0, valorBruto - iof - ir - custodia)
  const rendimentoLiquido = valorLiquido - totalInvestido

  // Taxa líquida equivalente anual
  const taxaLiquidaAnual = totalInvestido > 0 && meses > 0
    ? (Math.pow(valorLiquido / totalInvestido, 12 / meses) - 1) * 100
    : 0
  const taxaLiquidaMensal = (Math.pow(1 + taxaLiquidaAnual / 100, 1 / 12) - 1) * 100

  return {
    config,
    taxaBrutaAnual: taxaBrutaAnualPct,
    taxaLiquidaMensal: Math.max(0, taxaLiquidaMensal),
    taxaLiquidaAnual: Math.max(0, taxaLiquidaAnual),
    totalInvestido,
    valorBruto,
    iof,
    ir,
    valorLiquido,
    rendimentoLiquido,
    aliquotaIR: aliqIR,
    custodia: config.hasCustodia ? custodia : undefined,
  }
}

// ────────────────────────────────────────────────────────────
// CÁLCULO COMPLETO — HISTÓRICO (Renda Variável / Commodity)
// ────────────────────────────────────────────────────────────

/**
 * Calcula o resultado histórico de um dado ano para renda variável.
 *
 * Para aporte único: principal × (1 + retornoAnual)
 * Para aportes recorrentes: cada aporte mensal é ponderado
 * pelo tempo restante no ano (retorno proporcional ao período).
 */
export function calcularHistorico(
  input: InvestmentInput,
  config: ProductConfig,
  retornoAnual: number,
  fonteOriginal?: string
): ProductResult {
  const { principal, aporteMensal, meses, mode } = input
  const totalInvestido = principal + (mode === 'recorrente' ? aporteMensal * meses : 0)
  // Para períodos > 12 meses: hipótese de que o mesmo retorno anual se repetiria a cada ano.
  const retornoNoPeriodo = Math.pow(1 + retornoAnual, meses / 12) - 1

  let valorBruto: number
  if (mode === 'unico') {
    valorBruto = principal * (1 + retornoNoPeriodo)
  } else {
    const valorPrincipal = principal * (1 + retornoNoPeriodo)
    let valorAportes = 0
    for (let i = 0; i < meses; i++) {
      const mesesRestantes = meses - i
      const retornoAporte = Math.pow(1 + retornoAnual, mesesRestantes / 12) - 1
      valorAportes += aporteMensal * (1 + retornoAporte)
    }
    valorBruto = valorPrincipal + valorAportes
  }

  const rendimentoBruto = valorBruto - totalInvestido
  const aliqIR = aliquotaIRVariavel(config.id, rendimentoBruto)
  const ir = rendimentoBruto > 0 ? rendimentoBruto * aliqIR : 0

  const valorLiquido = Math.max(totalInvestido + rendimentoBruto - ir, 0)
  const rendimentoLiquido = valorLiquido - totalInvestido

  const taxaBrutaAnual = retornoAnual * 100
  const taxaLiquidaAnual = totalInvestido > 0 && meses > 0
    ? (Math.pow(valorLiquido / totalInvestido, 12 / meses) - 1) * 100
    : 0
  const taxaLiquidaMensal = (Math.pow(1 + taxaLiquidaAnual / 100, 1 / 12) - 1) * 100

  return {
    config,
    taxaBrutaAnual,
    taxaLiquidaMensal,
    taxaLiquidaAnual,
    totalInvestido,
    valorBruto,
    iof: 0,
    ir,
    valorLiquido,
    rendimentoLiquido,
    aliquotaIR: aliqIR,
    fonteHistorico: fonteOriginal,
  }
}

// ────────────────────────────────────────────────────────────
// DISPATCHER — calcula todos os 18 produtos de uma vez
// ────────────────────────────────────────────────────────────

export function calcularTodosProdutos(
  input: InvestmentInput,
  rates: MarketRates,
  userConfig: UserRateConfig,
  anoHistorico: number = 2025
): ProductResult[] {
  const historicalMap = HISTORICAL_DATA[anoHistorico] ?? HISTORICAL_DATA[2025]

  return PRODUCT_CATALOG.map((config) => {
    if (config.calcType === 'projecao') {
      const taxaBruta = resolverTaxaBruta(config.id, rates, userConfig)
      return calcularProjecao(input, config, taxaBruta)
    } else {
      const historical = historicalMap[config.id]
      const retorno = userConfig.historico[config.id] !== undefined
        ? userConfig.historico[config.id] / 100
        : (historical?.retornoAnual ?? 0)
      return calcularHistorico(input, config, retorno, historical?.fonte)
    }
  })
}
