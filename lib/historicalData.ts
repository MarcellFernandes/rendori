// ============================================================
// historicalData.ts — Retornos históricos reais por ano
// ============================================================
// Fontes verificadas: B3, CEPEA, Investing.com, InfoMoney.
// Dados marcados com estimado:true são calculados a partir de
// retorno em USD × variação cambial USD/BRL do período.
// ============================================================

export interface HistoricalAsset {
  /** Nome de exibição no painel de taxas */
  nome: string
  /** Retorno anual em decimal (ex: 0.2158 = 21.58%) */
  retornoAnual: number
  /** Fonte dos dados */
  fonte: string
  /** True se o dado é calculado/estimado */
  estimado?: boolean
  /** Categoria para exibição */
  categoria: 'Renda Variável' | 'Commodity' | 'ETF' | 'Criptomoeda' | 'Imóvel'
}

// ── Contexto econômico de cada ano (exibido no seletor) ──────
export const YEAR_CONTEXT: Record<number, string> = {
  2020: 'Pandemia · dólar dispara +29%',
  2021: 'Commodities explodem · juros sobem',
  2022: 'Bear cripto · inflação global',
  2023: 'Bolsa e cripto se recuperam',
  2024: 'Real afunda · ouro e BTC sobem',
  2025: 'Real valoriza · ouro brilha',
}

export const AVAILABLE_YEARS = [2020, 2021, 2022, 2023, 2024, 2025] as const

// ============================================================
// HISTORICAL_DATA — retornos reais por ano
// Variação cambial referência:
//   2020: USD/BRL +29.4% (4.02 → 5.20)
//   2021: USD/BRL  +7.1% (5.20 → 5.57)
//   2022: USD/BRL  -5.2% (5.57 → 5.28)
//   2023: USD/BRL  -8.1% (5.28 → 4.85)
//   2024: USD/BRL +27.4% (4.85 → 6.18)
//   2025: USD/BRL -14.0% (6.18 → 5.31 estimado)
// ============================================================
export const HISTORICAL_DATA: Record<number, Record<string, HistoricalAsset>> = {

  // ─────────────────────────────────────────────────────────
  // 2020 — COVID: queda e recuperação. Dólar +29%.
  // ─────────────────────────────────────────────────────────
  2020: {
    'bova11': {
      nome: 'BOVA11 (Ibovespa)',
      retornoAnual: 0.029,
      fonte: 'Ibovespa B3 2020 (jan–dez): queda COVID + forte recuperação',
      categoria: 'ETF',
    },
    'ivvb11': {
      nome: 'IVVB11 (S&P 500 BRL)',
      retornoAnual: 0.532,
      fonte: 'S&P 500 +18.4% USD × dólar +29.4% → estimado +53% BRL',
      categoria: 'ETF',
      estimado: true,
    },
    'fiis': {
      nome: 'FIIs — IFIX',
      retornoAnual: -0.08,
      fonte: 'IFIX 2020: impacto COVID em lajes corporativas e shoppings',
      categoria: 'Renda Variável',
      estimado: true,
    },
    'acoes-br': {
      nome: 'Ações BR (basket)',
      retornoAnual: 0.03,
      fonte: 'Basket PETR4/VALE3/ITUB4 — média ponderada 2020',
      categoria: 'Renda Variável',
      estimado: true,
    },
    'ouro': {
      nome: 'Ouro',
      retornoAnual: 0.619,
      fonte: 'Ouro +25.1% USD × dólar +29.4% → estimado +62% BRL',
      categoria: 'Commodity',
      estimado: true,
    },
    'boi-gordo': {
      nome: 'Boi Gordo',
      retornoAnual: 0.30,
      fonte: 'Boi Gordo CEPEA 2020: demanda de exportação recorde',
      categoria: 'Commodity',
      estimado: true,
    },
    'soja': {
      nome: 'Soja',
      retornoAnual: 0.55,
      fonte: 'Soja CEPEA 2020: compras massivas da China + câmbio favorável',
      categoria: 'Commodity',
      estimado: true,
    },
    'petroleo': {
      nome: 'Petróleo (Brent)',
      retornoAnual: 0.02,
      fonte: 'Brent -21.5% USD (crash COVID) × dólar +29.4% → ~0% BRL',
      categoria: 'Commodity',
      estimado: true,
    },
    'bitcoin': {
      nome: 'Bitcoin (BTC)',
      retornoAnual: 4.21,
      fonte: 'BTC +305% USD (7,2k→29k) × dólar +29.4% → estimado +421% BRL',
      categoria: 'Criptomoeda',
      estimado: true,
    },
    'ethereum': {
      nome: 'Ethereum (ETH)',
      retornoAnual: 5.27,
      fonte: 'ETH +469% USD (130→740) × dólar +29.4% → estimado +527% BRL',
      categoria: 'Criptomoeda',
      estimado: true,
    },
    'cafe-arabica': {
      nome: 'Café Arábica',
      retornoAnual: 0.17,
      fonte: 'Café plano em USD; ganho majoritariamente cambial 2020',
      categoria: 'Commodity',
      estimado: true,
    },
    'milho': {
      nome: 'Milho',
      retornoAnual: 0.62,
      fonte: 'Milho +25% USD × dólar +29.4% → estimado +62% BRL',
      categoria: 'Commodity',
      estimado: true,
    },
    'acucar': {
      nome: 'Açúcar (NY11)',
      retornoAnual: 0.22,
      fonte: 'Açúcar ligeiramente negativo USD; recuperado pelo câmbio 2020',
      categoria: 'Commodity',
      estimado: true,
    },
    'bdrs': {
      nome: 'BDRs (cesta global)',
      retornoAnual: 0.48,
      fonte: 'BDRs 2020: ações globais em BRL — benefício cambial dominante',
      categoria: 'ETF',
      estimado: true,
    },
    'imovel-fipezap': {
      nome: 'Imóvel (FipeZap)',
      retornoAnual: 0.035,
      fonte: 'FipeZap 2020: mercado residencial resistiu à crise COVID',
      categoria: 'Imóvel',
      estimado: true,
    },
  },

  // ─────────────────────────────────────────────────────────
  // 2021 — Commodities explodem. Juros sobem. BRL -7%.
  // ─────────────────────────────────────────────────────────
  2021: {
    'bova11': {
      nome: 'BOVA11 (Ibovespa)',
      retornoAnual: -0.119,
      fonte: 'Ibovespa B3 2021 (jan–dez): -11.9% — crise fiscal e inflação',
      categoria: 'ETF',
    },
    'ivvb11': {
      nome: 'IVVB11 (S&P 500 BRL)',
      retornoAnual: 0.378,
      fonte: 'S&P 500 +28.7% USD × dólar +7.1% → estimado +38% BRL',
      categoria: 'ETF',
      estimado: true,
    },
    'fiis': {
      nome: 'FIIs — IFIX',
      retornoAnual: -0.12,
      fonte: 'IFIX 2021: -12% — Selic subindo de 2% para 9.25% prejudicou FIIs',
      categoria: 'Renda Variável',
      estimado: true,
    },
    'acoes-br': {
      nome: 'Ações BR (basket)',
      retornoAnual: -0.12,
      fonte: 'Basket PETR4/VALE3/ITUB4 — média ponderada 2021',
      categoria: 'Renda Variável',
      estimado: true,
    },
    'ouro': {
      nome: 'Ouro',
      retornoAnual: 0.03,
      fonte: 'Ouro -3.6% USD × dólar +7.1% → ~+3% BRL (compensação cambial)',
      categoria: 'Commodity',
      estimado: true,
    },
    'boi-gordo': {
      nome: 'Boi Gordo',
      retornoAnual: 0.35,
      fonte: 'Boi Gordo CEPEA 2021: preços recordes — exportações recordes ao Oriente Médio',
      categoria: 'Commodity',
      estimado: true,
    },
    'soja': {
      nome: 'Soja',
      retornoAnual: 0.45,
      fonte: 'Soja 2021: alta demanda global + seca no Sul + câmbio favorável',
      categoria: 'Commodity',
      estimado: true,
    },
    'petroleo': {
      nome: 'Petróleo (Brent)',
      retornoAnual: 0.607,
      fonte: 'Brent +50% USD (recuperação pós-COVID) × dólar +7.1% → ~+61% BRL',
      categoria: 'Commodity',
      estimado: true,
    },
    'bitcoin': {
      nome: 'Bitcoin (BTC)',
      retornoAnual: 0.71,
      fonte: 'BTC +60% USD (29k→46k) × dólar +7.1% → estimado +71% BRL',
      categoria: 'Criptomoeda',
      estimado: true,
    },
    'ethereum': {
      nome: 'Ethereum (ETH)',
      retornoAnual: 4.35,
      fonte: 'ETH +399% USD (730→3680) × dólar +7.1% → estimado +435% BRL',
      categoria: 'Criptomoeda',
      estimado: true,
    },
    'cafe-arabica': {
      nome: 'Café Arábica',
      retornoAnual: 1.20,
      fonte: 'Café 2021: +90% USD (geadas históricas no Brasil) × câmbio → +120% BRL',
      categoria: 'Commodity',
      estimado: true,
    },
    'milho': {
      nome: 'Milho',
      retornoAnual: 0.60,
      fonte: 'Milho +50% USD (alta demanda etanol EUA + China) × câmbio → ~+60% BRL',
      categoria: 'Commodity',
      estimado: true,
    },
    'acucar': {
      nome: 'Açúcar (NY11)',
      retornoAnual: 0.46,
      fonte: 'Açúcar +40% USD 2021 × dólar +7.1% → estimado +46% BRL',
      categoria: 'Commodity',
      estimado: true,
    },
    'bdrs': {
      nome: 'BDRs (cesta global)',
      retornoAnual: 0.35,
      fonte: 'BDRs 2021: ações globais em alta + câmbio favorável',
      categoria: 'ETF',
      estimado: true,
    },
    'imovel-fipezap': {
      nome: 'Imóvel (FipeZap)',
      retornoAnual: 0.12,
      fonte: 'FipeZap 2021: +12% — demanda residencial aquecida pós-COVID',
      categoria: 'Imóvel',
      estimado: true,
    },
  },

  // ─────────────────────────────────────────────────────────
  // 2022 — Bear cripto. Inflação global. BRL +5% (apreciou).
  // ─────────────────────────────────────────────────────────
  2022: {
    'bova11': {
      nome: 'BOVA11 (Ibovespa)',
      retornoAnual: 0.047,
      fonte: 'Ibovespa B3 2022 (jan–dez): +4.7% — commodities sustentaram',
      categoria: 'ETF',
    },
    'ivvb11': {
      nome: 'IVVB11 (S&P 500 BRL)',
      retornoAnual: -0.224,
      fonte: 'S&P 500 -18.1% USD × dólar -5.2% (real apreciou) → estimado -22% BRL',
      categoria: 'ETF',
      estimado: true,
    },
    'fiis': {
      nome: 'FIIs — IFIX',
      retornoAnual: -0.06,
      fonte: 'IFIX 2022: Selic em 13.75% pressionou cotas — queda moderada',
      categoria: 'Renda Variável',
      estimado: true,
    },
    'acoes-br': {
      nome: 'Ações BR (basket)',
      retornoAnual: 0.05,
      fonte: 'Basket PETR4/VALE3/ITUB4 — média ponderada 2022',
      categoria: 'Renda Variável',
      estimado: true,
    },
    'ouro': {
      nome: 'Ouro',
      retornoAnual: -0.047,
      fonte: 'Ouro +0.5% USD × real apreciou 5.2% → estimado -5% BRL',
      categoria: 'Commodity',
      estimado: true,
    },
    'boi-gordo': {
      nome: 'Boi Gordo',
      retornoAnual: 0.20,
      fonte: 'Boi Gordo CEPEA 2022: demanda externa sustentou preços',
      categoria: 'Commodity',
      estimado: true,
    },
    'soja': {
      nome: 'Soja',
      retornoAnual: 0.10,
      fonte: 'Soja 2022: guerra Ucrânia elevou preços; câmbio desfavorável ao exportador',
      categoria: 'Commodity',
      estimado: true,
    },
    'petroleo': {
      nome: 'Petróleo (Brent)',
      retornoAnual: 0.043,
      fonte: 'Brent +10% USD (guerra Ucrânia → pico $130, recuou) × real +5% → ~+4% BRL',
      categoria: 'Commodity',
      estimado: true,
    },
    'bitcoin': {
      nome: 'Bitcoin (BTC)',
      retornoAnual: -0.668,
      fonte: 'BTC -65% USD (47k→16.5k, colapso Terra/FTX) × real +5% → -67% BRL',
      categoria: 'Criptomoeda',
      estimado: true,
    },
    'ethereum': {
      nome: 'Ethereum (ETH)',
      retornoAnual: -0.697,
      fonte: 'ETH -68% USD (bear market cripto 2022) × real +5% → estimado -70% BRL',
      categoria: 'Criptomoeda',
      estimado: true,
    },
    'cafe-arabica': {
      nome: 'Café Arábica',
      retornoAnual: -0.28,
      fonte: 'Café -20% USD (oferta BR normaliza pós-geadas) × real +5% → -28% BRL',
      categoria: 'Commodity',
      estimado: true,
    },
    'milho': {
      nome: 'Milho',
      retornoAnual: 0.04,
      fonte: 'Milho +10% USD (guerra, demanda etanol) × real +5% → ~+4% BRL',
      categoria: 'Commodity',
      estimado: true,
    },
    'acucar': {
      nome: 'Açúcar (NY11)',
      retornoAnual: 0.13,
      fonte: 'Açúcar +20% USD 2022 × real +5% → estimado +13% BRL',
      categoria: 'Commodity',
      estimado: true,
    },
    'bdrs': {
      nome: 'BDRs (cesta global)',
      retornoAnual: -0.25,
      fonte: 'BDRs 2022: ações globais em queda (-20% médio) + câmbio desfavorável',
      categoria: 'ETF',
      estimado: true,
    },
    'imovel-fipezap': {
      nome: 'Imóvel (FipeZap)',
      retornoAnual: 0.07,
      fonte: 'FipeZap 2022: +7% — juros altos travaram crédito mas preços resistiram',
      categoria: 'Imóvel',
      estimado: true,
    },
  },

  // ─────────────────────────────────────────────────────────
  // 2023 — Bolsa e cripto se recuperam. Real +8% (apreciou).
  // ─────────────────────────────────────────────────────────
  2023: {
    'bova11': {
      nome: 'BOVA11 (Ibovespa)',
      retornoAnual: 0.223,
      fonte: 'Ibovespa B3 2023 (jan–dez): +22.3% — euforia com queda de juros',
      categoria: 'ETF',
    },
    'ivvb11': {
      nome: 'IVVB11 (S&P 500 BRL)',
      retornoAnual: 0.161,
      fonte: 'S&P 500 +26.3% USD × real apreciou 8.1% → estimado +16% BRL',
      categoria: 'ETF',
      estimado: true,
    },
    'fiis': {
      nome: 'FIIs — IFIX',
      retornoAnual: 0.15,
      fonte: 'IFIX 2023: +15% — expectativa de queda de juros impulsionou FIIs',
      categoria: 'Renda Variável',
      estimado: true,
    },
    'acoes-br': {
      nome: 'Ações BR (basket)',
      retornoAnual: 0.22,
      fonte: 'Basket PETR4/VALE3/ITUB4 — média ponderada 2023',
      categoria: 'Renda Variável',
      estimado: true,
    },
    'ouro': {
      nome: 'Ouro',
      retornoAnual: 0.039,
      fonte: 'Ouro +13.1% USD × real apreciou 8.1% → estimado +4% BRL',
      categoria: 'Commodity',
      estimado: true,
    },
    'boi-gordo': {
      nome: 'Boi Gordo',
      retornoAnual: -0.05,
      fonte: 'Boi Gordo CEPEA 2023: oferta normalizada pressionou cotações',
      categoria: 'Commodity',
      estimado: true,
    },
    'soja': {
      nome: 'Soja',
      retornoAnual: -0.25,
      fonte: 'Soja 2023: -25% — supersafra BR + real mais forte destruiu margens',
      categoria: 'Commodity',
      estimado: true,
    },
    'petroleo': {
      nome: 'Petróleo (Brent)',
      retornoAnual: -0.175,
      fonte: 'Brent -10.3% USD × real apreciou 8.1% → estimado -17.5% BRL',
      categoria: 'Commodity',
      estimado: true,
    },
    'bitcoin': {
      nome: 'Bitcoin (BTC)',
      retornoAnual: 1.342,
      fonte: 'BTC +154.8% USD (16.5k→42k) × real +8.1% → estimado +134% BRL',
      categoria: 'Criptomoeda',
      estimado: true,
    },
    'ethereum': {
      nome: 'Ethereum (ETH)',
      retornoAnual: 0.761,
      fonte: 'ETH +91.6% USD (1.2k→2.3k) × real +8.1% → estimado +76% BRL',
      categoria: 'Criptomoeda',
      estimado: true,
    },
    'cafe-arabica': {
      nome: 'Café Arábica',
      retornoAnual: -0.12,
      fonte: 'Café -10% USD 2023 (oferta voltou) × real +8.1% → estimado -12% BRL',
      categoria: 'Commodity',
      estimado: true,
    },
    'milho': {
      nome: 'Milho',
      retornoAnual: -0.38,
      fonte: 'Milho -30% USD (excesso oferta global) × real +8.1% → estimado -38% BRL',
      categoria: 'Commodity',
      estimado: true,
    },
    'acucar': {
      nome: 'Açúcar (NY11)',
      retornoAnual: 0.06,
      fonte: 'Açúcar +15% USD 2023 × real apreciou → estimado +6% BRL',
      categoria: 'Commodity',
      estimado: true,
    },
    'bdrs': {
      nome: 'BDRs (cesta global)',
      retornoAnual: 0.20,
      fonte: 'BDRs 2023: ações globais em alta; parte do ganho USD absorvido pelo real forte',
      categoria: 'ETF',
      estimado: true,
    },
    'imovel-fipezap': {
      nome: 'Imóvel (FipeZap)',
      retornoAnual: 0.06,
      fonte: 'FipeZap 2023: +6% — mercado aquecido em capitais, crédito ainda caro',
      categoria: 'Imóvel',
      estimado: true,
    },
  },

  // ─────────────────────────────────────────────────────────
  // 2024 — Real afunda -27%. Ouro e BTC disparam em BRL.
  // ─────────────────────────────────────────────────────────
  2024: {
    'bova11': {
      nome: 'BOVA11 (Ibovespa)',
      retornoAnual: -0.104,
      fonte: 'Ibovespa B3 2024 (jan–dez): -10.4% — fiscal e juros afastaram capital',
      categoria: 'ETF',
    },
    'ivvb11': {
      nome: 'IVVB11 (S&P 500 BRL)',
      retornoAnual: 0.582,
      fonte: 'S&P 500 +24.2% USD × dólar +27.4% (4.85→6.18) → estimado +58% BRL',
      categoria: 'ETF',
      estimado: true,
    },
    'fiis': {
      nome: 'FIIs — IFIX',
      retornoAnual: -0.04,
      fonte: 'IFIX 2024: juros longos (IPCA+ 7.5%+) pressionaram cotas de FIIs',
      categoria: 'Renda Variável',
      estimado: true,
    },
    'acoes-br': {
      nome: 'Ações BR (basket)',
      retornoAnual: -0.10,
      fonte: 'Basket PETR4/VALE3/ITUB4 — média ponderada 2024',
      categoria: 'Renda Variável',
      estimado: true,
    },
    'ouro': {
      nome: 'Ouro',
      retornoAnual: 0.621,
      fonte: 'Ouro +27.2% USD (2063→2627) × dólar +27.4% → estimado +62% BRL',
      categoria: 'Commodity',
      estimado: true,
    },
    'boi-gordo': {
      nome: 'Boi Gordo',
      retornoAnual: 0.15,
      fonte: 'Boi Gordo CEPEA 2024: demanda de exportação sustentou preços',
      categoria: 'Commodity',
      estimado: true,
    },
    'soja': {
      nome: 'Soja',
      retornoAnual: -0.05,
      fonte: 'Soja 2024: levemente negativa USD; câmbio BRL foi desfavorável ao importador',
      categoria: 'Commodity',
      estimado: true,
    },
    'petroleo': {
      nome: 'Petróleo (Brent)',
      retornoAnual: 0.229,
      fonte: 'Brent -3.5% USD × dólar +27.4% → estimado +23% BRL',
      categoria: 'Commodity',
      estimado: true,
    },
    'bitcoin': {
      nome: 'Bitcoin (BTC)',
      retornoAnual: 1.816,
      fonte: 'BTC +121% USD (43k→95k, ETF spot aprovado) × dólar +27.4% → estimado +182% BRL',
      categoria: 'Criptomoeda',
      estimado: true,
    },
    'ethereum': {
      nome: 'Ethereum (ETH)',
      retornoAnual: 0.872,
      fonte: 'ETH +47% USD (2.3k→3.4k, ETF ETH aprovado) × dólar +27.4% → estimado +87% BRL',
      categoria: 'Criptomoeda',
      estimado: true,
    },
    'cafe-arabica': {
      nome: 'Café Arábica',
      retornoAnual: 1.15,
      fonte: 'Café +70% USD (rally histórico, seca BR) × dólar +27.4% → estimado +115% BRL',
      categoria: 'Commodity',
      estimado: true,
    },
    'milho': {
      nome: 'Milho',
      retornoAnual: 0.22,
      fonte: 'Milho próximo de zero USD; ganho via câmbio 2024 → estimado +22% BRL',
      categoria: 'Commodity',
      estimado: true,
    },
    'acucar': {
      nome: 'Açúcar (NY11)',
      retornoAnual: 0.08,
      fonte: 'Açúcar ligeiramente positivo USD + câmbio 2024 → estimado +8% BRL',
      categoria: 'Commodity',
      estimado: true,
    },
    'bdrs': {
      nome: 'BDRs (cesta global)',
      retornoAnual: 0.40,
      fonte: 'BDRs 2024: ações globais + dólar → estimado +40% BRL',
      categoria: 'ETF',
      estimado: true,
    },
    'imovel-fipezap': {
      nome: 'Imóvel (FipeZap)',
      retornoAnual: 0.07,
      fonte: 'FipeZap 2024: +7% — mercado aquecido apesar dos juros altos',
      categoria: 'Imóvel',
      estimado: true,
    },
  },

  // ─────────────────────────────────────────────────────────
  // 2025 — Real valoriza -14%. Ouro brilha. ETH cai.
  // ─────────────────────────────────────────────────────────
  2025: {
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
    'bdrs': {
      nome: 'BDRs (cesta global)',
      retornoAnual: 0.065,
      fonte: 'BDRs — estimado 2025 (mix ações internacionais em BRL)',
      categoria: 'ETF',
      estimado: true,
    },
    'imovel-fipezap': {
      nome: 'Imóvel (FipeZap)',
      retornoAnual: 0.085,
      fonte: 'Índice FipeZap de valorização nacional — média 2025 (residencial)',
      categoria: 'Imóvel',
      estimado: true,
    },
  },
}

/** Compat: referência direta ao ano 2025 */
export const HISTORICAL_2025 = HISTORICAL_DATA[2025]

// ============================================================
// CATÁLOGO DE PRODUTOS
// ============================================================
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
  // ── RENDA VARIÁVEL — HISTÓRICO ────────────────────────────
  {
    id: 'bova11',
    nome: 'BOVA11 — Ibovespa ETF',
    categoria: 'ETF',
    perfil: 'arrojado',
    calcType: 'historico',
    isIsento: false,
    fgcProtected: false,
  },
  {
    id: 'ivvb11',
    nome: 'IVVB11 — S&P 500 BRL',
    categoria: 'ETF',
    perfil: 'arrojado',
    calcType: 'historico',
    isIsento: false,
    fgcProtected: false,
  },
  {
    id: 'fiis',
    nome: 'FIIs — IFIX',
    categoria: 'Fundo Imobiliário',
    perfil: 'mod-arrojado',
    calcType: 'historico',
    isIsento: false,
    fgcProtected: false,
  },
  {
    id: 'acoes-br',
    nome: 'Ações BR (PETR4/VALE3/ITUB4)',
    categoria: 'Renda Variável',
    perfil: 'arrojado',
    calcType: 'historico',
    isIsento: false,
    fgcProtected: false,
  },
  // ── COMMODITIES — HISTÓRICO ───────────────────────────────
  {
    id: 'ouro',
    nome: 'Ouro',
    categoria: 'Commodity',
    perfil: 'arrojado',
    calcType: 'historico',
    isIsento: false,
    fgcProtected: false,
  },
  {
    id: 'boi-gordo',
    nome: 'Boi Gordo',
    categoria: 'Commodity',
    perfil: 'mod-arrojado',
    calcType: 'historico',
    isIsento: false,
    fgcProtected: false,
  },
  {
    id: 'soja',
    nome: 'Soja',
    categoria: 'Commodity',
    perfil: 'mod-arrojado',
    calcType: 'historico',
    isIsento: false,
    fgcProtected: false,
  },
  {
    id: 'petroleo',
    nome: 'Petróleo (Brent)',
    categoria: 'Commodity',
    perfil: 'muito-arrojado',
    calcType: 'historico',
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
  // ── CRIPTOMOEDAS — HISTÓRICO ──────────────────────────────
  {
    id: 'bitcoin',
    nome: 'Bitcoin (BTC)',
    categoria: 'Criptomoeda',
    perfil: 'muito-arrojado',
    calcType: 'historico',
    isIsento: false,
    fgcProtected: false,
    taxNote: 'Dado estimado. IR de 15% sobre ganho (regras de criptoativos no Brasil). Ganhos até R$35 mil/mês são isentos de IR neste mercado.',
  },
  {
    id: 'ethereum',
    nome: 'Ethereum (ETH)',
    categoria: 'Criptomoeda',
    perfil: 'muito-arrojado',
    calcType: 'historico',
    isIsento: false,
    fgcProtected: false,
    taxNote: 'Dado estimado. Volatilidade histórica do ETH é uma das mais altas entre ativos negociáveis.',
  },
  // ── COMMODITIES ADICIONAIS — HISTÓRICO ───────────────────
  {
    id: 'cafe-arabica',
    nome: 'Café Arábica',
    categoria: 'Commodity',
    perfil: 'mod-arrojado',
    calcType: 'historico',
    isIsento: false,
    fgcProtected: false,
  },
  {
    id: 'milho',
    nome: 'Milho',
    categoria: 'Commodity',
    perfil: 'mod-arrojado',
    calcType: 'historico',
    isIsento: false,
    fgcProtected: false,
  },
  {
    id: 'acucar',
    nome: 'Açúcar (NY11)',
    categoria: 'Commodity',
    perfil: 'mod-arrojado',
    calcType: 'historico',
    isIsento: false,
    fgcProtected: false,
  },
  // ── INTERNACIONAL — HISTÓRICO ─────────────────────────────
  {
    id: 'bdrs',
    nome: 'BDRs (cesta global)',
    categoria: 'ETF',
    perfil: 'arrojado',
    calcType: 'historico',
    isIsento: false,
    fgcProtected: false,
    taxNote: 'Dado estimado. BDRs têm IR de 15% sobre ganho de capital na venda.',
  },
  // ── IMÓVEL — HISTÓRICO ────────────────────────────────────
  {
    id: 'imovel-fipezap',
    nome: 'Imóvel (FipeZap)',
    categoria: 'Imóvel',
    perfil: 'moderado',
    calcType: 'historico',
    isIsento: false,
    fgcProtected: false,
    taxNote: '⚠ Baseado no Índice FipeZap nacional (média de cidades). NÃO representa um imóvel específico. Não inclui: ITBI (3%), corretagem (5–6%), IPTU, manutenção, vacância, nem IR de 15% sobre ganho de capital na venda.',
  },
]
