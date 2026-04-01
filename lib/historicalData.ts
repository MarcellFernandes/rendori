// ============================================================
// historicalData.ts — Retornos históricos reais de 2025
// ============================================================
// Esses dados representam o que ACONTECEU em 2025.
// São usados para o modo "se eu tivesse investido", não projeção.
// Fontes: B3, CEPEA, Investing.com, InfoMoney (referência: dez/2025)
// ============================================================

export interface HistoricalAsset {
  /** Nome de exibição no painel de taxas */
  nome: string
  /** Retorno anual de 2025 (ex: 0.2158 = 21.58%) */
  retornoAnual: number
  /** Fonte dos dados */
  fonte: string
  /** True se o dado é estimado/aproximado */
  estimado?: boolean
  /** Categoria para exibição */
  categoria: 'Renda Variável' | 'Commodity' | 'ETF' | 'Criptomoeda' | 'Imóvel'
}

/** Retornos históricos verificados de 2025 */
export const HISTORICAL_2025: Record<string, HistoricalAsset> = {
  'bova11': {
    nome: 'BOVA11 (Ibovespa)',
    retornoAnual: 0.2158,
    fonte: 'Ibovespa — B3 2025 (jan–dez)',
    categoria: 'ETF',
  },
  'ivvb11': {
    nome: 'IVVB11 (S&P 500 BRL)',
    retornoAnual: 0.075,
    fonte: 'S&P 500 em BRL — estimado 2025 (S&P +25% USD, dólar −14%)',
    categoria: 'ETF',
    estimado: true,
  },
  'fiis': {
    nome: 'FIIs — IFIX',
    retornoAnual: 0.183,
    fonte: 'IFIX — B3 2025 (jan–dez)',
    categoria: 'Renda Variável',
  },
  'acoes-br': {
    nome: 'Ações BR (basket)',
    retornoAnual: 0.15,
    fonte: 'Basket PETR4/VALE3/ITUB4 — média ponderada 2025',
    categoria: 'Renda Variável',
    estimado: true,
  },
  'ouro': {
    nome: 'Ouro',
    retornoAnual: 0.4719,
    fonte: 'Ouro BRL — B3/XAUUSD×USDBRL 2025',
    categoria: 'Commodity',
  },
  'boi-gordo': {
    nome: 'Boi Gordo',
    retornoAnual: 0.106,
    fonte: 'Boi Gordo — CEPEA/IBGE 2025',
    categoria: 'Commodity',
  },
  'soja': {
    nome: 'Soja',
    retornoAnual: 0.126,
    fonte: 'Soja Paranaguá PR — CEPEA 2025',
    categoria: 'Commodity',
  },
  'petroleo': {
    nome: 'Petróleo (Brent)',
    retornoAnual: -0.145,
    fonte: 'Petróleo Brent BRL — 2025 (Brent USD −14.5%)',
    categoria: 'Commodity',
  },
  // ── CRIPTOMOEDAS ─────────────────────────────────────────
  'bitcoin': {
    nome: 'Bitcoin (BTC)',
    retornoAnual: 0.892,
    fonte: 'BTC em BRL — estimado 2025 (BTC +120% USD × câmbio, dólar −14%)',
    categoria: 'Criptomoeda',
    estimado: true,
  },
  'ethereum': {
    nome: 'Ethereum (ETH)',
    retornoAnual: -0.484,
    fonte: 'ETH em BRL — estimado 2025 (ETH −40% USD, dólar −14%)',
    categoria: 'Criptomoeda',
    estimado: true,
  },
  // ── COMMODITIES ADICIONAIS ────────────────────────────────
  'cafe-arabica': {
    nome: 'Café Arábica',
    retornoAnual: 0.30,
    fonte: 'Café Arábica BRL — estimado 2025 (ICE Futures, câmbio incluído)',
    categoria: 'Commodity',
    estimado: true,
  },
  'milho': {
    nome: 'Milho',
    retornoAnual: -0.15,
    fonte: 'Milho BRL — estimado 2025 (CBOT + câmbio)',
    categoria: 'Commodity',
    estimado: true,
  },
  'acucar': {
    nome: 'Açúcar (NY11)',
    retornoAnual: -0.10,
    fonte: 'Açúcar Bruto NY BRL — estimado 2025 (ICE Futures + câmbio)',
    categoria: 'Commodity',
    estimado: true,
  },
  // ── ETF INTERNACIONAL ─────────────────────────────────────
  'bdrs': {
    nome: 'BDRs (cesta global)',
    retornoAnual: 0.065,
    fonte: 'BDRs — estimado 2025 (mix ações internacionais em BRL)',
    categoria: 'ETF',
    estimado: true,
  },
  // ── IMÓVEL ───────────────────────────────────────────────
  'imovel-fipezap': {
    nome: 'Imóvel (FipeZap)',
    retornoAnual: 0.085,
    fonte: 'Índice FipeZap de valorização nacional — média 2025 (residencial)',
    categoria: 'Imóvel',
    estimado: true,
  },
}

/** Catálogo completo de produtos de investimento */
import type { ProductConfig } from './types'

export const PRODUCT_CATALOG: ProductConfig[] = [
  // ── RENDA FIXA — PROJEÇÃO ──────────────────────────────
  {
    id: 'poupanca',
    nome: 'Poupança',
    categoria: 'Renda Fixa',
    perfil: 'conservador',
    calcType: 'projecao',
    isIsento: true,
    fgcProtected: true,
  },
  {
    id: 'tesouro-selic',
    nome: 'Tesouro Selic',
    categoria: 'Tesouro Direto',
    perfil: 'conservador',
    calcType: 'projecao',
    isIsento: false,
    fgcProtected: false,
    hasCustodia: true,
  },
  {
    id: 'fundos-di',
    nome: 'Fundos DI',
    categoria: 'Fundo de Investimento',
    perfil: 'conservador',
    calcType: 'projecao',
    isIsento: false,
    fgcProtected: false,
  },
  {
    id: 'cdb-100',
    nome: 'CDB 100% CDI',
    categoria: 'Renda Fixa',
    perfil: 'conservador',
    calcType: 'projecao',
    isIsento: false,
    fgcProtected: true,
  },
  {
    id: 'lci-lca',
    nome: 'LCI / LCA 90% CDI',
    categoria: 'Renda Fixa',
    perfil: 'mod-conservador',
    calcType: 'projecao',
    isIsento: true,
    fgcProtected: true,
  },
  {
    id: 'cdb-110',
    nome: 'CDB 110% CDI',
    categoria: 'Renda Fixa',
    perfil: 'mod-conservador',
    calcType: 'projecao',
    isIsento: false,
    fgcProtected: true,
  },
  {
    id: 'cri-cra',
    nome: 'CRI / CRA 110% CDI',
    categoria: 'Renda Fixa',
    perfil: 'moderado',
    calcType: 'projecao',
    isIsento: true,
    fgcProtected: false,
    taxNote: 'Nova lei 2025: emissões a partir de jan/2025 sujeitas a 5% de IR',
  },
  {
    id: 'debentures',
    nome: 'Debêntures Incentivadas',
    categoria: 'Renda Fixa',
    perfil: 'moderado',
    calcType: 'projecao',
    isIsento: true,
    fgcProtected: false,
    taxNote: 'Nova lei 2025: emissões a partir de jan/2025 sujeitas a 5% de IR',
  },
  {
    id: 'tesouro-ipca',
    nome: 'Tesouro IPCA+',
    categoria: 'Tesouro Direto',
    perfil: 'moderado',
    calcType: 'projecao',
    isIsento: false,
    fgcProtected: false,
    hasCustodia: true,
  },
  {
    id: 'tesouro-pre',
    nome: 'Tesouro Prefixado',
    categoria: 'Tesouro Direto',
    perfil: 'mod-arrojado',
    calcType: 'projecao',
    isIsento: false,
    fgcProtected: false,
    hasCustodia: true,
  },
  // ── RENDA VARIÁVEL — HISTÓRICO 2025 ──────────────────────
  {
    id: 'bova11',
    nome: 'BOVA11 — Ibovespa ETF',
    categoria: 'ETF',
    perfil: 'arrojado',
    calcType: 'historico2025',
    isIsento: false,
    fgcProtected: false,
  },
  {
    id: 'ivvb11',
    nome: 'IVVB11 — S&P 500 BRL',
    categoria: 'ETF',
    perfil: 'arrojado',
    calcType: 'historico2025',
    isIsento: false,
    fgcProtected: false,
  },
  {
    id: 'fiis',
    nome: 'FIIs — IFIX',
    categoria: 'Fundo Imobiliário',
    perfil: 'mod-arrojado',
    calcType: 'historico2025',
    isIsento: false,
    fgcProtected: false,
  },
  {
    id: 'acoes-br',
    nome: 'Ações BR (PETR4/VALE3/ITUB4)',
    categoria: 'Renda Variável',
    perfil: 'arrojado',
    calcType: 'historico2025',
    isIsento: false,
    fgcProtected: false,
  },
  // ── COMMODITIES — HISTÓRICO 2025 ─────────────────────────
  {
    id: 'ouro',
    nome: 'Ouro',
    categoria: 'Commodity',
    perfil: 'arrojado',
    calcType: 'historico2025',
    isIsento: false,
    fgcProtected: false,
  },
  {
    id: 'boi-gordo',
    nome: 'Boi Gordo',
    categoria: 'Commodity',
    perfil: 'mod-arrojado',
    calcType: 'historico2025',
    isIsento: false,
    fgcProtected: false,
  },
  {
    id: 'soja',
    nome: 'Soja',
    categoria: 'Commodity',
    perfil: 'mod-arrojado',
    calcType: 'historico2025',
    isIsento: false,
    fgcProtected: false,
  },
  {
    id: 'petroleo',
    nome: 'Petróleo (Brent)',
    categoria: 'Commodity',
    perfil: 'muito-arrojado',
    calcType: 'historico2025',
    isIsento: false,
    fgcProtected: false,
  },
  // ── RENDA FIXA ADICIONAL — PROJEÇÃO ──────────────────────
  {
    id: 'lig',
    nome: 'LIG 90% CDI',
    categoria: 'Renda Fixa',
    perfil: 'mod-conservador',
    calcType: 'projecao',
    isIsento: true,
    fgcProtected: false,
    taxNote: 'Não coberta pelo FGC, mas garantida por carteira de crédito imobiliário separada do patrimônio do banco. Prazo mínimo: 12 meses.',
  },
  {
    id: 'letra-financeira',
    nome: 'Letra Financeira',
    categoria: 'Renda Fixa',
    perfil: 'moderado',
    calcType: 'projecao',
    isIsento: false,
    fgcProtected: false,
    taxNote: 'Sem cobertura do FGC. Prazo mínimo de 2 anos (IR sempre 15%). Ticket mínimo: R$ 50.000.',
  },
  // ── PREVIDÊNCIA — PROJEÇÃO ────────────────────────────────
  {
    id: 'pgbl',
    nome: 'PGBL (Prev. Privada)',
    categoria: 'Previdência',
    perfil: 'conservador',
    calcType: 'projecao',
    isIsento: false,
    fgcProtected: false,
    irSobreTotal: true,
    taxNote: 'IR incide sobre o TOTAL resgatado (principal + ganho). Benefício fiscal de dedução de até 12% da renda bruta tributável na declaração não está incluído nesta simulação.',
  },
  {
    id: 'vgbl',
    nome: 'VGBL (Prev. Privada)',
    categoria: 'Previdência',
    perfil: 'conservador',
    calcType: 'projecao',
    isIsento: false,
    fgcProtected: false,
    taxNote: 'IR incide somente sobre o ganho (tabela regressiva de previdência: de 35% a 10%). Indicado para declarantes pelo simplificado ou quem já usa o limite do PGBL.',
  },
  // ── ESTRUTURADO — PROJEÇÃO ────────────────────────────────
  {
    id: 'coe',
    nome: 'COE (Capital Protegido)',
    categoria: 'Estruturado',
    perfil: 'moderado',
    calcType: 'projecao',
    isIsento: false,
    fgcProtected: false,
    taxNote: 'Simulação simplificada: retorno equivalente a ~85% do CDI com proteção de capital. Estruturas reais variam — podem incluir participação em índices com cap de ganho.',
  },
  // ── CRIPTOMOEDAS — HISTÓRICO 2025 ─────────────────────────
  {
    id: 'bitcoin',
    nome: 'Bitcoin (BTC)',
    categoria: 'Criptomoeda',
    perfil: 'muito-arrojado',
    calcType: 'historico2025',
    isIsento: false,
    fgcProtected: false,
    taxNote: 'Dado estimado. IR de 15% sobre ganho (regras de criptoativos no Brasil). Ganhos até R$35 mil/mês são isentos de IR neste mercado.',
  },
  {
    id: 'ethereum',
    nome: 'Ethereum (ETH)',
    categoria: 'Criptomoeda',
    perfil: 'muito-arrojado',
    calcType: 'historico2025',
    isIsento: false,
    fgcProtected: false,
    taxNote: 'Dado estimado. Em 2025, ETH sofreu forte queda em USD agravada pela valorização do real.',
  },
  // ── COMMODITIES ADICIONAIS — HISTÓRICO 2025 ───────────────
  {
    id: 'cafe-arabica',
    nome: 'Café Arábica',
    categoria: 'Commodity',
    perfil: 'mod-arrojado',
    calcType: 'historico2025',
    isIsento: false,
    fgcProtected: false,
  },
  {
    id: 'milho',
    nome: 'Milho',
    categoria: 'Commodity',
    perfil: 'mod-arrojado',
    calcType: 'historico2025',
    isIsento: false,
    fgcProtected: false,
  },
  {
    id: 'acucar',
    nome: 'Açúcar (NY11)',
    categoria: 'Commodity',
    perfil: 'mod-arrojado',
    calcType: 'historico2025',
    isIsento: false,
    fgcProtected: false,
  },
  // ── INTERNACIONAL — HISTÓRICO 2025 ───────────────────────
  {
    id: 'bdrs',
    nome: 'BDRs (cesta global)',
    categoria: 'ETF',
    perfil: 'arrojado',
    calcType: 'historico2025',
    isIsento: false,
    fgcProtected: false,
    taxNote: 'Dado estimado. BDRs têm IR de 15% sobre ganho de capital na venda.',
  },
  // ── IMÓVEL — HISTÓRICO 2025 ───────────────────────────────
  {
    id: 'imovel-fipezap',
    nome: 'Imóvel (FipeZap)',
    categoria: 'Imóvel',
    perfil: 'moderado',
    calcType: 'historico2025',
    isIsento: false,
    fgcProtected: false,
    taxNote: '⚠ Baseado no Índice FipeZap nacional (média de cidades). NÃO representa um imóvel específico. Não inclui: ITBI (3%), corretagem (5–6%), IPTU, manutenção, vacância, nem IR de 15% sobre ganho de capital na venda.',
  },
]
