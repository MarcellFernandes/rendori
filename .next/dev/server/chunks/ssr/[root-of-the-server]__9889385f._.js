module.exports = [
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[project]/lib/historicalData.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// ============================================================
// historicalData.ts — Retornos históricos reais de 2025
// ============================================================
// Esses dados representam o que ACONTECEU em 2025.
// São usados para o modo "se eu tivesse investido", não projeção.
// Fontes: B3, CEPEA, Investing.com, InfoMoney (referência: dez/2025)
// ============================================================
__turbopack_context__.s([
    "HISTORICAL_2025",
    ()=>HISTORICAL_2025,
    "PRODUCT_CATALOG",
    ()=>PRODUCT_CATALOG
]);
const HISTORICAL_2025 = {
    'bova11': {
        nome: 'BOVA11 (Ibovespa)',
        retornoAnual: 0.2158,
        fonte: 'Ibovespa — B3 2025 (jan–dez)',
        categoria: 'ETF'
    },
    'ivvb11': {
        nome: 'IVVB11 (S&P 500 BRL)',
        retornoAnual: 0.075,
        fonte: 'S&P 500 em BRL — estimado 2025 (S&P +25% USD, dólar −14%)',
        categoria: 'ETF',
        estimado: true
    },
    'fiis': {
        nome: 'FIIs — IFIX',
        retornoAnual: 0.183,
        fonte: 'IFIX — B3 2025 (jan–dez)',
        categoria: 'Renda Variável'
    },
    'acoes-br': {
        nome: 'Ações BR (basket)',
        retornoAnual: 0.15,
        fonte: 'Basket PETR4/VALE3/ITUB4 — média ponderada 2025',
        categoria: 'Renda Variável',
        estimado: true
    },
    'ouro': {
        nome: 'Ouro',
        retornoAnual: 0.4719,
        fonte: 'Ouro BRL — B3/XAUUSD×USDBRL 2025',
        categoria: 'Commodity'
    },
    'boi-gordo': {
        nome: 'Boi Gordo',
        retornoAnual: 0.106,
        fonte: 'Boi Gordo — CEPEA/IBGE 2025',
        categoria: 'Commodity'
    },
    'soja': {
        nome: 'Soja',
        retornoAnual: 0.126,
        fonte: 'Soja Paranaguá PR — CEPEA 2025',
        categoria: 'Commodity'
    },
    'petroleo': {
        nome: 'Petróleo (Brent)',
        retornoAnual: -0.145,
        fonte: 'Petróleo Brent BRL — 2025 (Brent USD −14.5%)',
        categoria: 'Commodity'
    },
    // ── CRIPTOMOEDAS ─────────────────────────────────────────
    'bitcoin': {
        nome: 'Bitcoin (BTC)',
        retornoAnual: 0.892,
        fonte: 'BTC em BRL — estimado 2025 (BTC +120% USD × câmbio, dólar −14%)',
        categoria: 'Criptomoeda',
        estimado: true
    },
    'ethereum': {
        nome: 'Ethereum (ETH)',
        retornoAnual: -0.484,
        fonte: 'ETH em BRL — estimado 2025 (ETH −40% USD, dólar −14%)',
        categoria: 'Criptomoeda',
        estimado: true
    },
    // ── COMMODITIES ADICIONAIS ────────────────────────────────
    'cafe-arabica': {
        nome: 'Café Arábica',
        retornoAnual: 0.30,
        fonte: 'Café Arábica BRL — estimado 2025 (ICE Futures, câmbio incluído)',
        categoria: 'Commodity',
        estimado: true
    },
    'milho': {
        nome: 'Milho',
        retornoAnual: -0.15,
        fonte: 'Milho BRL — estimado 2025 (CBOT + câmbio)',
        categoria: 'Commodity',
        estimado: true
    },
    'acucar': {
        nome: 'Açúcar (NY11)',
        retornoAnual: -0.10,
        fonte: 'Açúcar Bruto NY BRL — estimado 2025 (ICE Futures + câmbio)',
        categoria: 'Commodity',
        estimado: true
    },
    // ── ETF INTERNACIONAL ─────────────────────────────────────
    'bdrs': {
        nome: 'BDRs (cesta global)',
        retornoAnual: 0.065,
        fonte: 'BDRs — estimado 2025 (mix ações internacionais em BRL)',
        categoria: 'ETF',
        estimado: true
    },
    // ── IMÓVEL ───────────────────────────────────────────────
    'imovel-fipezap': {
        nome: 'Imóvel (FipeZap)',
        retornoAnual: 0.085,
        fonte: 'Índice FipeZap de valorização nacional — média 2025 (residencial)',
        categoria: 'Imóvel',
        estimado: true
    }
};
const PRODUCT_CATALOG = [
    // ── RENDA FIXA — PROJEÇÃO ──────────────────────────────
    {
        id: 'poupanca',
        nome: 'Poupança',
        categoria: 'Renda Fixa',
        perfil: 'conservador',
        calcType: 'projecao',
        isIsento: true,
        fgcProtected: true
    },
    {
        id: 'tesouro-selic',
        nome: 'Tesouro Selic',
        categoria: 'Tesouro Direto',
        perfil: 'conservador',
        calcType: 'projecao',
        isIsento: false,
        fgcProtected: false,
        hasCustodia: true
    },
    {
        id: 'fundos-di',
        nome: 'Fundos DI',
        categoria: 'Fundo de Investimento',
        perfil: 'conservador',
        calcType: 'projecao',
        isIsento: false,
        fgcProtected: false
    },
    {
        id: 'cdb-100',
        nome: 'CDB 100% CDI',
        categoria: 'Renda Fixa',
        perfil: 'conservador',
        calcType: 'projecao',
        isIsento: false,
        fgcProtected: true
    },
    {
        id: 'lci-lca',
        nome: 'LCI / LCA 90% CDI',
        categoria: 'Renda Fixa',
        perfil: 'mod-conservador',
        calcType: 'projecao',
        isIsento: true,
        fgcProtected: true
    },
    {
        id: 'cdb-110',
        nome: 'CDB 110% CDI',
        categoria: 'Renda Fixa',
        perfil: 'mod-conservador',
        calcType: 'projecao',
        isIsento: false,
        fgcProtected: true
    },
    {
        id: 'cri-cra',
        nome: 'CRI / CRA 110% CDI',
        categoria: 'Renda Fixa',
        perfil: 'moderado',
        calcType: 'projecao',
        isIsento: true,
        fgcProtected: false,
        taxNote: 'Nova lei 2025: emissões a partir de jan/2025 sujeitas a 5% de IR'
    },
    {
        id: 'debentures',
        nome: 'Debêntures Incentivadas',
        categoria: 'Renda Fixa',
        perfil: 'moderado',
        calcType: 'projecao',
        isIsento: true,
        fgcProtected: false,
        taxNote: 'Nova lei 2025: emissões a partir de jan/2025 sujeitas a 5% de IR'
    },
    {
        id: 'tesouro-ipca',
        nome: 'Tesouro IPCA+',
        categoria: 'Tesouro Direto',
        perfil: 'moderado',
        calcType: 'projecao',
        isIsento: false,
        fgcProtected: false,
        hasCustodia: true
    },
    {
        id: 'tesouro-pre',
        nome: 'Tesouro Prefixado',
        categoria: 'Tesouro Direto',
        perfil: 'mod-arrojado',
        calcType: 'projecao',
        isIsento: false,
        fgcProtected: false,
        hasCustodia: true
    },
    // ── RENDA VARIÁVEL — HISTÓRICO 2025 ──────────────────────
    {
        id: 'bova11',
        nome: 'BOVA11 — Ibovespa ETF',
        categoria: 'ETF',
        perfil: 'arrojado',
        calcType: 'historico2025',
        isIsento: false,
        fgcProtected: false
    },
    {
        id: 'ivvb11',
        nome: 'IVVB11 — S&P 500 BRL',
        categoria: 'ETF',
        perfil: 'arrojado',
        calcType: 'historico2025',
        isIsento: false,
        fgcProtected: false
    },
    {
        id: 'fiis',
        nome: 'FIIs — IFIX',
        categoria: 'Fundo Imobiliário',
        perfil: 'mod-arrojado',
        calcType: 'historico2025',
        isIsento: false,
        fgcProtected: false
    },
    {
        id: 'acoes-br',
        nome: 'Ações BR (PETR4/VALE3/ITUB4)',
        categoria: 'Renda Variável',
        perfil: 'arrojado',
        calcType: 'historico2025',
        isIsento: false,
        fgcProtected: false
    },
    // ── COMMODITIES — HISTÓRICO 2025 ─────────────────────────
    {
        id: 'ouro',
        nome: 'Ouro',
        categoria: 'Commodity',
        perfil: 'arrojado',
        calcType: 'historico2025',
        isIsento: false,
        fgcProtected: false
    },
    {
        id: 'boi-gordo',
        nome: 'Boi Gordo',
        categoria: 'Commodity',
        perfil: 'mod-arrojado',
        calcType: 'historico2025',
        isIsento: false,
        fgcProtected: false
    },
    {
        id: 'soja',
        nome: 'Soja',
        categoria: 'Commodity',
        perfil: 'mod-arrojado',
        calcType: 'historico2025',
        isIsento: false,
        fgcProtected: false
    },
    {
        id: 'petroleo',
        nome: 'Petróleo (Brent)',
        categoria: 'Commodity',
        perfil: 'muito-arrojado',
        calcType: 'historico2025',
        isIsento: false,
        fgcProtected: false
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
        taxNote: 'Não coberta pelo FGC, mas garantida por carteira de crédito imobiliário separada do patrimônio do banco. Prazo mínimo: 12 meses.'
    },
    {
        id: 'letra-financeira',
        nome: 'Letra Financeira',
        categoria: 'Renda Fixa',
        perfil: 'moderado',
        calcType: 'projecao',
        isIsento: false,
        fgcProtected: false,
        taxNote: 'Sem cobertura do FGC. Prazo mínimo de 2 anos (IR sempre 15%). Ticket mínimo: R$ 50.000.'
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
        taxNote: 'IR incide sobre o TOTAL resgatado (principal + ganho). Benefício fiscal de dedução de até 12% da renda bruta tributável na declaração não está incluído nesta simulação.'
    },
    {
        id: 'vgbl',
        nome: 'VGBL (Prev. Privada)',
        categoria: 'Previdência',
        perfil: 'conservador',
        calcType: 'projecao',
        isIsento: false,
        fgcProtected: false,
        taxNote: 'IR incide somente sobre o ganho (tabela regressiva de previdência: de 35% a 10%). Indicado para declarantes pelo simplificado ou quem já usa o limite do PGBL.'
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
        taxNote: 'Simulação simplificada: retorno equivalente a ~85% do CDI com proteção de capital. Estruturas reais variam — podem incluir participação em índices com cap de ganho.'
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
        taxNote: 'Dado estimado. IR de 15% sobre ganho (regras de criptoativos no Brasil). Ganhos até R$35 mil/mês são isentos de IR neste mercado.'
    },
    {
        id: 'ethereum',
        nome: 'Ethereum (ETH)',
        categoria: 'Criptomoeda',
        perfil: 'muito-arrojado',
        calcType: 'historico2025',
        isIsento: false,
        fgcProtected: false,
        taxNote: 'Dado estimado. Em 2025, ETH sofreu forte queda em USD agravada pela valorização do real.'
    },
    // ── COMMODITIES ADICIONAIS — HISTÓRICO 2025 ───────────────
    {
        id: 'cafe-arabica',
        nome: 'Café Arábica',
        categoria: 'Commodity',
        perfil: 'mod-arrojado',
        calcType: 'historico2025',
        isIsento: false,
        fgcProtected: false
    },
    {
        id: 'milho',
        nome: 'Milho',
        categoria: 'Commodity',
        perfil: 'mod-arrojado',
        calcType: 'historico2025',
        isIsento: false,
        fgcProtected: false
    },
    {
        id: 'acucar',
        nome: 'Açúcar (NY11)',
        categoria: 'Commodity',
        perfil: 'mod-arrojado',
        calcType: 'historico2025',
        isIsento: false,
        fgcProtected: false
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
        taxNote: 'Dado estimado. BDRs têm IR de 15% sobre ganho de capital na venda.'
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
        taxNote: '⚠ Baseado no Índice FipeZap nacional (média de cidades). NÃO representa um imóvel específico. Não inclui: ITBI (3%), corretagem (5–6%), IPTU, manutenção, vacância, nem IR de 15% sobre ganho de capital na venda.'
    }
];
}),
"[project]/lib/calculations.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// ============================================================
// calculations.ts — Funções puras de cálculo financeiro
// ============================================================
// Todas as funções são puras (sem efeitos colaterais) e testáveis
// isoladamente. Importadas pelos componentes via useMemo.
// ============================================================
__turbopack_context__.s([
    "IOF_TABLE",
    ()=>IOF_TABLE,
    "aliquotaIRPrevidencia",
    ()=>aliquotaIRPrevidencia,
    "aliquotaIRRendaFixa",
    ()=>aliquotaIRRendaFixa,
    "aliquotaIRVariavel",
    ()=>aliquotaIRVariavel,
    "anualizarParaMensal",
    ()=>anualizarParaMensal,
    "calcularAporteUnico",
    ()=>calcularAporteUnico,
    "calcularAportesRecorrentes",
    ()=>calcularAportesRecorrentes,
    "calcularHistorico2025",
    ()=>calcularHistorico2025,
    "calcularIOF",
    ()=>calcularIOF,
    "calcularProjecao",
    ()=>calcularProjecao,
    "calcularTodosProdutos",
    ()=>calcularTodosProdutos,
    "mensalParaAnual",
    ()=>mensalParaAnual,
    "resolverTaxaBruta",
    ()=>resolverTaxaBruta
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$historicalData$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/historicalData.ts [app-ssr] (ecmascript)");
;
function anualizarParaMensal(taxaAnualPct) {
    return Math.pow(1 + taxaAnualPct / 100, 1 / 12) - 1;
}
function mensalParaAnual(taxaMensal) {
    return Math.pow(1 + taxaMensal, 12) - 1;
}
const IOF_TABLE = [
    0,
    96,
    93,
    90,
    87,
    84,
    81,
    78,
    75,
    72,
    69,
    66,
    63,
    60,
    57,
    54,
    51,
    48,
    45,
    42,
    39,
    36,
    33,
    30,
    27,
    24,
    21,
    18,
    15,
    12,
    9,
    0
];
function calcularIOF(rendimentoBruto, meses) {
    const dias = Math.round(meses * 30);
    if (dias >= 30) return 0;
    if (rendimentoBruto <= 0) return 0;
    const tableIndex = Math.min(Math.max(dias, 0), IOF_TABLE.length - 1);
    const aliquota = IOF_TABLE[tableIndex] / 100;
    return rendimentoBruto * aliquota;
}
function aliquotaIRRendaFixa(dias) {
    if (dias <= 180) return 0.225;
    if (dias <= 360) return 0.20;
    if (dias <= 720) return 0.175;
    return 0.15;
}
function aliquotaIRVariavel(produtoId, rendimento) {
    if (rendimento <= 0) return 0;
    if (produtoId === 'fiis') return 0.20;
    return 0.15;
}
function aliquotaIRPrevidencia(meses) {
    if (meses < 24) return 0.35 // < 2 anos
    ;
    if (meses < 48) return 0.30 // 2–4 anos
    ;
    if (meses < 72) return 0.25 // 4–6 anos
    ;
    if (meses < 96) return 0.20 // 6–8 anos
    ;
    if (meses < 120) return 0.15 // 8–10 anos
    ;
    return 0.10 // > 10 anos
    ;
}
function calcularAporteUnico(principal, taxaMensal, meses) {
    return principal * Math.pow(1 + taxaMensal, meses);
}
function calcularAportesRecorrentes(principal, aporteMensal, taxaMensal, meses) {
    const fatorPrincipal = principal * Math.pow(1 + taxaMensal, meses);
    if (taxaMensal === 0) {
        // Caso degenerado: sem rendimento
        return fatorPrincipal + aporteMensal * meses;
    }
    const fatorAportes = aporteMensal * ((Math.pow(1 + taxaMensal, meses) - 1) / taxaMensal);
    return fatorPrincipal + fatorAportes;
}
function resolverTaxaBruta(produtoId, rates, userConfig) {
    const selic = userConfig.selicManualEnabled ? userConfig.selicManual : rates.selic;
    const ipca = userConfig.ipcaManualEnabled ? userConfig.ipcaManual : rates.ipca;
    const cdi = selic - 0.1;
    switch(produtoId){
        case 'poupanca':
            // Regra da poupança: 70% Selic se Selic > 8.5%, senão 0.5%/mês + TR ≈ 6.17% a.a.
            return selic > 8.5 ? selic * 0.70 : 6.17;
        case 'tesouro-selic':
            // Selic − 0.05% (spread mínimo cobrado pelo Tesouro)
            // A taxa de custódia B3 (0.20% a.a.) é descontada separadamente na carteira
            return Math.max(0, selic - 0.05);
        case 'fundos-di':
            // CDI líquido após taxa de administração
            return Math.max(0, cdi - userConfig.fundosDIAdm);
        case 'cdb-100':
            return userConfig.cdbPctCDI / 100 * cdi;
        case 'lci-lca':
            return userConfig.lciPctCDI / 100 * cdi;
        case 'cdb-110':
            // CDB 110% CDI usa o parâmetro cdbPctCDI separado
            return 1.10 * cdi;
        case 'cri-cra':
            return userConfig.criPctCDI / 100 * cdi;
        case 'debentures':
            return cdi + userConfig.debenSpread;
        case 'tesouro-ipca':
            {
                // IPCA + spread real (ex: IPCA + 7.5% a.a.)
                // Capitalização composta: (1 + IPCA) × (1 + spread) - 1
                const ipcaDec = ipca / 100;
                const spreadDec = userConfig.ipca_spread / 100;
                return ((1 + ipcaDec) * (1 + spreadDec) - 1) * 100;
            }
        case 'tesouro-pre':
            return userConfig.prefixado;
        case 'lig':
            return userConfig.ligPctCDI / 100 * cdi;
        case 'letra-financeira':
            return cdi + userConfig.lfSpread;
        case 'pgbl':
        case 'vgbl':
            // CDI líquido após taxa de administração da seguradora
            return Math.max(0, cdi - userConfig.previdenciaAdm);
        case 'coe':
            // COE capital-protegido simplificado: equivale a ~85% do CDI
            // Estruturas reais variam significativamente
            return cdi * 0.85;
        default:
            return 0;
    }
}
function calcularProjecao(input, config, taxaBrutaAnualPct) {
    const { principal, aporteMensal, meses, mode } = input;
    const taxaMensal = anualizarParaMensal(taxaBrutaAnualPct);
    const totalInvestido = principal + (mode === 'recorrente' ? aporteMensal * meses : 0);
    // Montante bruto
    let valorBruto;
    if (mode === 'unico') {
        valorBruto = calcularAporteUnico(principal, taxaMensal, meses);
    } else {
        valorBruto = calcularAportesRecorrentes(principal, aporteMensal, taxaMensal, meses);
    }
    const rendimentoBruto = Math.max(0, valorBruto - totalInvestido);
    const dias = meses * 30;
    // IOF (apenas renda fixa sujeita a IR — poupança e produtos isentos ficam em 0)
    const iof = config.isIsento ? 0 : calcularIOF(rendimentoBruto, meses);
    const rendimentoAposIOF = Math.max(0, rendimentoBruto - iof);
    // IR — lógica especial para previdência
    let aliqIR;
    let ir;
    if (config.irSobreTotal) {
        // PGBL: IR incide sobre o VALOR BRUTO TOTAL (principal + ganho)
        aliqIR = aliquotaIRPrevidencia(meses);
        ir = valorBruto * aliqIR;
    } else if (config.id === 'vgbl') {
        // VGBL: IR incide apenas sobre o ganho, mas usa tabela regressiva de previdência
        aliqIR = aliquotaIRPrevidencia(meses);
        ir = rendimentoAposIOF * aliqIR;
    } else {
        aliqIR = config.isIsento ? 0 : aliquotaIRRendaFixa(dias);
        ir = rendimentoAposIOF * aliqIR;
    }
    // Custódia B3 para Tesouro Direto (0.20% a.a. sobre o saldo médio — simplificado)
    let custodia = 0;
    if (config.hasCustodia) {
        // Aproximação: 0.20% a.a. incidindo sobre o valor médio entre principal e valor bruto
        const custodiaAnual = 0.002 // 0.20% a.a.
        ;
        const anos = meses / 12;
        custodia = (principal + valorBruto) / 2 * custodiaAnual * anos;
    }
    const valorLiquido = Math.max(0, valorBruto - iof - ir - custodia);
    const rendimentoLiquido = valorLiquido - totalInvestido;
    // Taxa líquida equivalente anual
    const taxaLiquidaAnual = totalInvestido > 0 && meses > 0 ? (Math.pow(valorLiquido / totalInvestido, 12 / meses) - 1) * 100 : 0;
    const taxaLiquidaMensal = (Math.pow(1 + taxaLiquidaAnual / 100, 1 / 12) - 1) * 100;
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
        custodia: config.hasCustodia ? custodia : undefined
    };
}
function calcularHistorico2025(input, config, retornoAnual) {
    const { principal, aporteMensal, meses, mode } = input;
    const totalInvestido = principal + (mode === 'recorrente' ? aporteMensal * meses : 0);
    let valorBruto;
    if (mode === 'unico') {
        // Aporte único: aplica retorno anual de 2025
        valorBruto = principal * (1 + retornoAnual);
    } else {
        // Aportes recorrentes: cada aporte mensal fica investido por fração do ano
        // Aporte do mês i fica (meses - i) / 12 do ano investido
        const n = Math.min(meses, 12) // cap em 12 meses para dados de 2025
        ;
        let valorAportes = 0;
        for(let i = 0; i < n; i++){
            const fracaoAno = (n - i) / 12;
            valorAportes += aporteMensal * (1 + retornoAnual * fracaoAno);
        }
        valorBruto = principal * (1 + retornoAnual) + valorAportes;
    }
    const rendimentoBruto = valorBruto - totalInvestido;
    const aliqIR = aliquotaIRVariavel(config.id, rendimentoBruto);
    const ir = rendimentoBruto > 0 ? rendimentoBruto * aliqIR : 0;
    const valorLiquido = Math.max(totalInvestido + rendimentoBruto - ir, 0);
    const rendimentoLiquido = valorLiquido - totalInvestido;
    const historical = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$historicalData$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["HISTORICAL_2025"][config.id];
    const taxaBrutaAnual = retornoAnual * 100;
    const taxaLiquidaAnual = totalInvestido > 0 ? (valorLiquido / totalInvestido - 1) * 100 : 0;
    const taxaLiquidaMensal = (Math.pow(1 + taxaLiquidaAnual / 100, 1 / 12) - 1) * 100;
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
        fonteHistorico: historical?.fonte
    };
}
function calcularTodosProdutos(input, rates, userConfig) {
    return __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$historicalData$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PRODUCT_CATALOG"].map((config)=>{
        if (config.calcType === 'projecao') {
            const taxaBruta = resolverTaxaBruta(config.id, rates, userConfig);
            return calcularProjecao(input, config, taxaBruta);
        } else {
            const historical = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$historicalData$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["HISTORICAL_2025"][config.id];
            const retorno = userConfig.historico[config.id] !== undefined ? userConfig.historico[config.id] / 100 : historical?.retornoAnual ?? 0;
            return calcularHistorico2025(input, config, retorno);
        }
    });
}
}),
"[project]/components/ModeToggle.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ModeToggle
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
'use client';
;
function ModeToggle({ value, onChange }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "grid grid-cols-2 gap-3",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                onClick: ()=>onChange('unico'),
                className: `relative p-5 rounded-2xl border text-left transition-all duration-200 ${value === 'unico' ? 'border-[#c8f064] bg-[rgba(200,240,100,0.06)] shadow-[0_0_20px_rgba(200,240,100,0.1)]' : 'border-[#1e1e2e] bg-[#16161f] hover:border-[#2a2a3e]'}`,
                children: [
                    value === 'unico' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "absolute top-3 right-3 w-2 h-2 rounded-full bg-[#c8f064]"
                    }, void 0, false, {
                        fileName: "[project]/components/ModeToggle.tsx",
                        lineNumber: 23,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "text-2xl mb-2",
                        children: "💰"
                    }, void 0, false, {
                        fileName: "[project]/components/ModeToggle.tsx",
                        lineNumber: 25,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                        className: `font-bold text-base mb-1 ${value === 'unico' ? 'text-[#c8f064]' : 'text-[#f0f0f0]'}`,
                        children: "Aporte Único"
                    }, void 0, false, {
                        fileName: "[project]/components/ModeToggle.tsx",
                        lineNumber: 26,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-xs text-[#6b7280] leading-snug",
                        children: "Invisto um valor hoje e deixo crescer"
                    }, void 0, false, {
                        fileName: "[project]/components/ModeToggle.tsx",
                        lineNumber: 33,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/ModeToggle.tsx",
                lineNumber: 14,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                onClick: ()=>onChange('recorrente'),
                className: `relative p-5 rounded-2xl border text-left transition-all duration-200 ${value === 'recorrente' ? 'border-[#c8f064] bg-[rgba(200,240,100,0.06)] shadow-[0_0_20px_rgba(200,240,100,0.1)]' : 'border-[#1e1e2e] bg-[#16161f] hover:border-[#2a2a3e]'}`,
                children: [
                    value === 'recorrente' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "absolute top-3 right-3 w-2 h-2 rounded-full bg-[#c8f064]"
                    }, void 0, false, {
                        fileName: "[project]/components/ModeToggle.tsx",
                        lineNumber: 48,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "text-2xl mb-2",
                        children: "📅"
                    }, void 0, false, {
                        fileName: "[project]/components/ModeToggle.tsx",
                        lineNumber: 50,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                        className: `font-bold text-base mb-1 ${value === 'recorrente' ? 'text-[#c8f064]' : 'text-[#f0f0f0]'}`,
                        children: "Aportes Recorrentes"
                    }, void 0, false, {
                        fileName: "[project]/components/ModeToggle.tsx",
                        lineNumber: 51,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-xs text-[#6b7280] leading-snug",
                        children: "Valor inicial + aportes mensais regulares"
                    }, void 0, false, {
                        fileName: "[project]/components/ModeToggle.tsx",
                        lineNumber: 58,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/ModeToggle.tsx",
                lineNumber: 39,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/ModeToggle.tsx",
        lineNumber: 12,
        columnNumber: 5
    }, this);
}
}),
"[project]/components/InputPanel.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "PERIOD_STOPS",
    ()=>PERIOD_STOPS,
    "default",
    ()=>InputPanel
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
'use client';
;
;
const PERIOD_STOPS = [
    1,
    2,
    3,
    4,
    5,
    6,
    12,
    24,
    36,
    48,
    60,
    120,
    180,
    240,
    360
];
function formatPeriodLabel(meses) {
    if (meses < 12) return `${meses} ${meses === 1 ? 'mês' : 'meses'}`;
    const anos = meses / 12;
    return `${anos} ${anos === 1 ? 'ano' : 'anos'}`;
}
function formatPeriodConversion(meses) {
    if (meses < 12) return `${meses} ${meses === 1 ? 'mês' : 'meses'}`;
    const anos = meses / 12;
    if (meses % 12 === 0) return `${meses} meses = ${anos} ${anos === 1 ? 'ano' : 'anos'}`;
    return `${meses} meses`;
}
/**
 * Parseia string digitada pelo usuário para número.
 * Aceita tanto vírgula quanto ponto como separador decimal.
 * Remove R$, espaços e pontos de milhar.
 */ function parseMoney(raw) {
    // Remove tudo que não seja dígito, vírgula ou ponto
    let s = raw.replace(/[R$\s]/g, '');
    // Se tiver vírgula: assume BR (1.234,56 ou 1234,56)
    if (s.includes(',')) {
        s = s.replace(/\./g, '').replace(',', '.');
    }
    const n = parseFloat(s);
    return isNaN(n) || n < 0 ? 0 : n;
}
/**
 * Formata número para exibição no campo após blur.
 * Ex: 15950 → "15.950,00"
 */ function formatDisplay(value) {
    if (value === 0) return '';
    return value.toLocaleString('pt-BR', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}
function InputPanel({ mode, committedPrincipal, committedAporte, meses, onMesesChange, onCalculate }) {
    // Estado local de digitação — completamente desvinculado dos cálculos
    const [rawPrincipal, setRawPrincipal] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(committedPrincipal > 0 ? formatDisplay(committedPrincipal) : '');
    const [rawAporte, setRawAporte] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(committedAporte > 0 ? formatDisplay(committedAporte) : '');
    // Sincroniza se o pai mudar os valores commitados externamente (ex: reset)
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (committedPrincipal === 0 && rawPrincipal !== '') setRawPrincipal('');
    }, [
        committedPrincipal
    ]); // eslint-disable-line react-hooks/exhaustive-deps
    const sliderIndex = PERIOD_STOPS.indexOf(meses) === -1 ? 0 : PERIOD_STOPS.indexOf(meses);
    /** Formata o campo ao sair do foco */ const handlePrincipalBlur = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(()=>{
        const val = parseMoney(rawPrincipal);
        setRawPrincipal(val > 0 ? formatDisplay(val) : '');
    }, [
        rawPrincipal
    ]);
    const handleAporteBlur = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(()=>{
        const val = parseMoney(rawAporte);
        setRawAporte(val > 0 ? formatDisplay(val) : '');
    }, [
        rawAporte
    ]);
    /** Dispara o cálculo */ const handleCalculate = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(()=>{
        const p = parseMoney(rawPrincipal);
        const a = mode === 'recorrente' ? parseMoney(rawAporte) : 0;
        // Formata os campos ao calcular
        setRawPrincipal(p > 0 ? formatDisplay(p) : '');
        if (mode === 'recorrente') setRawAporte(a > 0 ? formatDisplay(a) : '');
        onCalculate(p, a);
    }, [
        rawPrincipal,
        rawAporte,
        mode,
        onCalculate
    ]);
    /** Enter em qualquer campo dispara o cálculo */ const handleKeyDown = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((e)=>{
        if (e.key === 'Enter') handleCalculate();
    }, [
        handleCalculate
    ]);
    const handleSlider = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((e)=>{
        onMesesChange(PERIOD_STOPS[parseInt(e.target.value)]);
    }, [
        onMesesChange
    ]);
    const hasDraft = parseMoney(rawPrincipal) !== committedPrincipal || mode === 'recorrente' && parseMoney(rawAporte) !== committedAporte;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "space-y-5",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        className: "block text-sm font-semibold text-[#a1a1aa] mb-2",
                        children: "Valor inicial"
                    }, void 0, false, {
                        fileName: "[project]/components/InputPanel.tsx",
                        lineNumber: 125,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "relative",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "absolute left-3 top-1/2 -translate-y-1/2 text-[#6b7280] text-sm select-none pointer-events-none",
                                style: {
                                    fontFamily: 'var(--font-dm-mono, monospace)'
                                },
                                children: "R$"
                            }, void 0, false, {
                                fileName: "[project]/components/InputPanel.tsx",
                                lineNumber: 129,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                type: "text",
                                inputMode: "numeric",
                                className: "input-money pl-10",
                                placeholder: "0",
                                value: rawPrincipal,
                                onChange: (e)=>setRawPrincipal(e.target.value),
                                onBlur: handlePrincipalBlur,
                                onKeyDown: handleKeyDown,
                                autoComplete: "off"
                            }, void 0, false, {
                                fileName: "[project]/components/InputPanel.tsx",
                                lineNumber: 133,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/InputPanel.tsx",
                        lineNumber: 128,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-[10px] text-[#3a3a5e] mt-1",
                        children: "Digite o valor (ex: 15000) e pressione Calcular ou Enter"
                    }, void 0, false, {
                        fileName: "[project]/components/InputPanel.tsx",
                        lineNumber: 145,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/InputPanel.tsx",
                lineNumber: 124,
                columnNumber: 7
            }, this),
            mode === 'recorrente' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        className: "block text-sm font-semibold text-[#a1a1aa] mb-2",
                        children: "Aporte mensal"
                    }, void 0, false, {
                        fileName: "[project]/components/InputPanel.tsx",
                        lineNumber: 153,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "relative",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "absolute left-3 top-1/2 -translate-y-1/2 text-[#6b7280] text-sm select-none pointer-events-none",
                                style: {
                                    fontFamily: 'var(--font-dm-mono, monospace)'
                                },
                                children: "R$"
                            }, void 0, false, {
                                fileName: "[project]/components/InputPanel.tsx",
                                lineNumber: 157,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                type: "text",
                                inputMode: "numeric",
                                className: "input-money pl-10",
                                placeholder: "0",
                                value: rawAporte,
                                onChange: (e)=>setRawAporte(e.target.value),
                                onBlur: handleAporteBlur,
                                onKeyDown: handleKeyDown,
                                autoComplete: "off"
                            }, void 0, false, {
                                fileName: "[project]/components/InputPanel.tsx",
                                lineNumber: 161,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/InputPanel.tsx",
                        lineNumber: 156,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/InputPanel.tsx",
                lineNumber: 152,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                onClick: handleCalculate,
                className: `w-full py-3 rounded-xl font-bold text-sm transition-all duration-200 ${hasDraft ? 'bg-[#c8f064] text-[#0a0a0f] shadow-[0_0_20px_rgba(200,240,100,0.3)] hover:bg-[#d4f57a] hover:shadow-[0_0_28px_rgba(200,240,100,0.45)]' : 'bg-[rgba(200,240,100,0.12)] text-[#c8f064] border border-[rgba(200,240,100,0.25)] hover:bg-[rgba(200,240,100,0.18)]'}`,
                children: hasDraft ? '⚡ Calcular' : '✓ Calculado'
            }, void 0, false, {
                fileName: "[project]/components/InputPanel.tsx",
                lineNumber: 177,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "pt-1",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center justify-between mb-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                className: "text-sm font-semibold text-[#a1a1aa]",
                                children: "Período"
                            }, void 0, false, {
                                fileName: "[project]/components/InputPanel.tsx",
                                lineNumber: 191,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-[#c8f064] text-sm font-semibold",
                                style: {
                                    fontFamily: 'var(--font-dm-mono, monospace)'
                                },
                                children: formatPeriodLabel(meses)
                            }, void 0, false, {
                                fileName: "[project]/components/InputPanel.tsx",
                                lineNumber: 192,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/InputPanel.tsx",
                        lineNumber: 190,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                        type: "range",
                        min: 0,
                        max: PERIOD_STOPS.length - 1,
                        step: 1,
                        value: sliderIndex,
                        onChange: handleSlider,
                        className: "w-full",
                        style: {
                            background: `linear-gradient(to right, #c8f064 0%, #c8f064 ${sliderIndex / (PERIOD_STOPS.length - 1) * 100}%, #2a2a3e ${sliderIndex / (PERIOD_STOPS.length - 1) * 100}%, #2a2a3e 100%)`
                        }
                    }, void 0, false, {
                        fileName: "[project]/components/InputPanel.tsx",
                        lineNumber: 197,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex justify-between mt-1.5 px-0.5",
                        children: [
                            0,
                            4,
                            8,
                            11,
                            14
                        ].map((idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: ()=>onMesesChange(PERIOD_STOPS[idx]),
                                className: `text-[10px] transition-colors ${sliderIndex === idx ? 'text-[#c8f064]' : 'text-[#4a4a5e] hover:text-[#6b7280]'}`,
                                children: formatPeriodLabel(PERIOD_STOPS[idx])
                            }, idx, false, {
                                fileName: "[project]/components/InputPanel.tsx",
                                lineNumber: 214,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/components/InputPanel.tsx",
                        lineNumber: 212,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-[11px] text-[#4a4a5e] mt-1 text-center",
                        children: formatPeriodConversion(meses)
                    }, void 0, false, {
                        fileName: "[project]/components/InputPanel.tsx",
                        lineNumber: 225,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/InputPanel.tsx",
                lineNumber: 189,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/InputPanel.tsx",
        lineNumber: 122,
        columnNumber: 5
    }, this);
}
}),
"[project]/components/RatesPanel.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>RatesPanel
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$historicalData$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/historicalData.ts [app-ssr] (ecmascript)");
'use client';
;
;
;
function Badge({ label, color }) {
    const styles = {
        green: 'bg-[rgba(34,197,94,0.15)] text-[#22c55e] border-[rgba(34,197,94,0.3)]',
        amber: 'bg-[rgba(240,192,64,0.15)] text-[#f0c040] border-[rgba(240,192,64,0.3)]',
        gray: 'bg-[rgba(107,114,128,0.15)] text-[#6b7280] border-[rgba(107,114,128,0.3)]'
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: `text-[10px] px-1.5 py-0.5 rounded border font-semibold ${styles[color]}`,
        children: label
    }, void 0, false, {
        fileName: "[project]/components/RatesPanel.tsx",
        lineNumber: 21,
        columnNumber: 5
    }, this);
}
function RateRow({ label, sublabel, value, unit, source, manualEnabled, onToggle, onValueChange, disabled = false, loading = false, color = 'default', tooltip }) {
    const isEditable = manualEnabled !== undefined;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex items-center gap-3 py-2.5 border-b border-[#1a1a28] last:border-0",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex-1 min-w-0",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-2 flex-wrap",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-sm text-[#f0f0f0] font-medium",
                                children: label
                            }, void 0, false, {
                                fileName: "[project]/components/RatesPanel.tsx",
                                lineNumber: 52,
                                columnNumber: 11
                            }, this),
                            source === 'api' && !manualEnabled && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Badge, {
                                label: "API",
                                color: "green"
                            }, void 0, false, {
                                fileName: "[project]/components/RatesPanel.tsx",
                                lineNumber: 53,
                                columnNumber: 50
                            }, this),
                            source === 'fallback' && !manualEnabled && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Badge, {
                                label: "Estimado",
                                color: "amber"
                            }, void 0, false, {
                                fileName: "[project]/components/RatesPanel.tsx",
                                lineNumber: 54,
                                columnNumber: 55
                            }, this),
                            (manualEnabled || source === 'manual') && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Badge, {
                                label: "Manual",
                                color: "gray"
                            }, void 0, false, {
                                fileName: "[project]/components/RatesPanel.tsx",
                                lineNumber: 55,
                                columnNumber: 54
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/RatesPanel.tsx",
                        lineNumber: 51,
                        columnNumber: 9
                    }, this),
                    sublabel && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-[11px] text-[#4a4a5e] mt-0.5",
                        children: sublabel
                    }, void 0, false, {
                        fileName: "[project]/components/RatesPanel.tsx",
                        lineNumber: 57,
                        columnNumber: 22
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/RatesPanel.tsx",
                lineNumber: 50,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center gap-2 shrink-0",
                children: [
                    loading ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "skeleton w-16 h-5 rounded"
                    }, void 0, false, {
                        fileName: "[project]/components/RatesPanel.tsx",
                        lineNumber: 62,
                        columnNumber: 11
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                        children: [
                            isEditable && !manualEnabled ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: `font-mono-financial text-sm font-semibold ${color === 'amber' || source === 'fallback' ? 'text-[#f0c040]' : 'text-[#c8f064]'}`,
                                title: tooltip,
                                children: value.toFixed(2)
                            }, void 0, false, {
                                fileName: "[project]/components/RatesPanel.tsx",
                                lineNumber: 66,
                                columnNumber: 15
                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                type: "number",
                                className: "input-rate",
                                value: value,
                                step: "0.1",
                                min: "0",
                                max: "100",
                                disabled: disabled || isEditable && !manualEnabled,
                                onChange: (e)=>onValueChange?.(parseFloat(e.target.value) || 0)
                            }, void 0, false, {
                                fileName: "[project]/components/RatesPanel.tsx",
                                lineNumber: 75,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-[11px] text-[#4a4a5e] w-10 shrink-0",
                                children: unit
                            }, void 0, false, {
                                fileName: "[project]/components/RatesPanel.tsx",
                                lineNumber: 86,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true),
                    isEditable && onToggle && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        className: "toggle-switch",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                type: "checkbox",
                                checked: !manualEnabled,
                                onChange: onToggle
                            }, void 0, false, {
                                fileName: "[project]/components/RatesPanel.tsx",
                                lineNumber: 92,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "toggle-slider"
                            }, void 0, false, {
                                fileName: "[project]/components/RatesPanel.tsx",
                                lineNumber: 97,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/RatesPanel.tsx",
                        lineNumber: 91,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/RatesPanel.tsx",
                lineNumber: 60,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/RatesPanel.tsx",
        lineNumber: 49,
        columnNumber: 5
    }, this);
}
function RatesPanel({ rates, loading, userConfig, onUserConfigChange }) {
    const [collapsed, setCollapsed] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({
        base: false,
        rendaFixa: true,
        historico: true
    });
    const set = (key, val)=>onUserConfigChange({
            ...userConfig,
            [key]: val
        });
    const setHistorico = (id, val)=>onUserConfigChange({
            ...userConfig,
            historico: {
                ...userConfig.historico,
                [id]: val
            }
        });
    const toggle = (group)=>setCollapsed((prev)=>({
                ...prev,
                [group]: !prev[group]
            }));
    const selic = userConfig.selicManualEnabled ? userConfig.selicManual : rates?.selic ?? 15;
    const ipca = userConfig.ipcaManualEnabled ? userConfig.ipcaManual : rates?.ipca ?? 4.5;
    const cdi = selic - 0.1;
    const source = rates?.source ?? (loading ? 'api' : 'fallback');
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "space-y-3",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "bg-[#16161f] border border-[#1e1e2e] rounded-2xl overflow-hidden",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: ()=>toggle('base'),
                        className: "w-full flex items-center justify-between px-4 py-3 hover:bg-[#1c1c28] transition-colors",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-sm font-bold text-[#f0f0f0]",
                                children: "Indicadores Base"
                            }, void 0, false, {
                                fileName: "[project]/components/RatesPanel.tsx",
                                lineNumber: 140,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-[#4a4a5e] text-xs",
                                children: collapsed.base ? '▼' : '▲'
                            }, void 0, false, {
                                fileName: "[project]/components/RatesPanel.tsx",
                                lineNumber: 141,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/RatesPanel.tsx",
                        lineNumber: 136,
                        columnNumber: 9
                    }, this),
                    !collapsed.base && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "px-4 pb-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(RateRow, {
                                label: "Selic",
                                sublabel: "Taxa básica de juros (Banco Central)",
                                value: userConfig.selicManualEnabled ? userConfig.selicManual : rates?.selic ?? 15,
                                unit: "% a.a.",
                                source: userConfig.selicManualEnabled ? 'manual' : source,
                                manualEnabled: userConfig.selicManualEnabled,
                                onToggle: ()=>set('selicManualEnabled', !userConfig.selicManualEnabled),
                                onValueChange: (v)=>set('selicManual', v),
                                loading: loading && !userConfig.selicManualEnabled,
                                color: source === 'fallback' && !userConfig.selicManualEnabled ? 'amber' : 'default',
                                tooltip: source === 'fallback' ? 'Não foi possível conectar à BrasilAPI. Usando valor estimado de referência.' : undefined
                            }, void 0, false, {
                                fileName: "[project]/components/RatesPanel.tsx",
                                lineNumber: 145,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(RateRow, {
                                label: "CDI",
                                sublabel: "Selic − 0,10% (derivado)",
                                value: cdi,
                                unit: "% a.a.",
                                source: userConfig.selicManualEnabled ? 'manual' : source,
                                loading: loading && !userConfig.selicManualEnabled,
                                color: source === 'fallback' && !userConfig.selicManualEnabled ? 'amber' : 'default',
                                disabled: true
                            }, void 0, false, {
                                fileName: "[project]/components/RatesPanel.tsx",
                                lineNumber: 158,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(RateRow, {
                                label: "IPCA",
                                sublabel: "Inflação acumulada 12 meses",
                                value: userConfig.ipcaManualEnabled ? userConfig.ipcaManual : rates?.ipca ?? 4.5,
                                unit: "% a.a.",
                                source: userConfig.ipcaManualEnabled ? 'manual' : source,
                                manualEnabled: userConfig.ipcaManualEnabled,
                                onToggle: ()=>set('ipcaManualEnabled', !userConfig.ipcaManualEnabled),
                                onValueChange: (v)=>set('ipcaManual', v),
                                loading: loading && !userConfig.ipcaManualEnabled,
                                color: source === 'fallback' && !userConfig.ipcaManualEnabled ? 'amber' : 'default',
                                tooltip: source === 'fallback' ? 'Não foi possível conectar à BrasilAPI. Usando valor estimado de referência.' : undefined
                            }, void 0, false, {
                                fileName: "[project]/components/RatesPanel.tsx",
                                lineNumber: 168,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/RatesPanel.tsx",
                        lineNumber: 144,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/RatesPanel.tsx",
                lineNumber: 135,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "bg-[#16161f] border border-[#1e1e2e] rounded-2xl overflow-hidden",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: ()=>toggle('rendaFixa'),
                        className: "w-full flex items-center justify-between px-4 py-3 hover:bg-[#1c1c28] transition-colors",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-sm font-bold text-[#f0f0f0]",
                                children: "Parâmetros Renda Fixa"
                            }, void 0, false, {
                                fileName: "[project]/components/RatesPanel.tsx",
                                lineNumber: 191,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-[#4a4a5e] text-xs",
                                children: collapsed.rendaFixa ? '▼' : '▲'
                            }, void 0, false, {
                                fileName: "[project]/components/RatesPanel.tsx",
                                lineNumber: 192,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/RatesPanel.tsx",
                        lineNumber: 187,
                        columnNumber: 9
                    }, this),
                    !collapsed.rendaFixa && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "px-4 pb-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(RateRow, {
                                label: "CDB % CDI",
                                sublabel: "Percentual do CDI para CDB 100%",
                                value: userConfig.cdbPctCDI,
                                unit: "% CDI",
                                onValueChange: (v)=>set('cdbPctCDI', v)
                            }, void 0, false, {
                                fileName: "[project]/components/RatesPanel.tsx",
                                lineNumber: 196,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(RateRow, {
                                label: "LCI/LCA % CDI",
                                sublabel: "Percentual do CDI para LCI/LCA",
                                value: userConfig.lciPctCDI,
                                unit: "% CDI",
                                onValueChange: (v)=>set('lciPctCDI', v)
                            }, void 0, false, {
                                fileName: "[project]/components/RatesPanel.tsx",
                                lineNumber: 197,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(RateRow, {
                                label: "LIG % CDI",
                                sublabel: "Percentual do CDI para LIG",
                                value: userConfig.ligPctCDI,
                                unit: "% CDI",
                                onValueChange: (v)=>set('ligPctCDI', v)
                            }, void 0, false, {
                                fileName: "[project]/components/RatesPanel.tsx",
                                lineNumber: 198,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(RateRow, {
                                label: "CRI/CRA % CDI",
                                sublabel: "Percentual do CDI para CRI/CRA",
                                value: userConfig.criPctCDI,
                                unit: "% CDI",
                                onValueChange: (v)=>set('criPctCDI', v)
                            }, void 0, false, {
                                fileName: "[project]/components/RatesPanel.tsx",
                                lineNumber: 199,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(RateRow, {
                                label: "Debêntures spread",
                                sublabel: "Spread sobre CDI",
                                value: userConfig.debenSpread,
                                unit: "% a.a.",
                                onValueChange: (v)=>set('debenSpread', v)
                            }, void 0, false, {
                                fileName: "[project]/components/RatesPanel.tsx",
                                lineNumber: 200,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(RateRow, {
                                label: "Letra Financeira spread",
                                sublabel: "Spread sobre CDI (mín. 2 anos)",
                                value: userConfig.lfSpread,
                                unit: "% a.a.",
                                onValueChange: (v)=>set('lfSpread', v)
                            }, void 0, false, {
                                fileName: "[project]/components/RatesPanel.tsx",
                                lineNumber: 201,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(RateRow, {
                                label: "Tesouro IPCA+ spread",
                                sublabel: "Juro real acima da inflação",
                                value: userConfig.ipca_spread,
                                unit: "% a.a.",
                                onValueChange: (v)=>set('ipca_spread', v)
                            }, void 0, false, {
                                fileName: "[project]/components/RatesPanel.tsx",
                                lineNumber: 202,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(RateRow, {
                                label: "Tesouro Prefixado",
                                sublabel: "Taxa fixa anual",
                                value: userConfig.prefixado,
                                unit: "% a.a.",
                                onValueChange: (v)=>set('prefixado', v)
                            }, void 0, false, {
                                fileName: "[project]/components/RatesPanel.tsx",
                                lineNumber: 203,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(RateRow, {
                                label: "Fundos DI (taxa adm.)",
                                sublabel: "Taxa de administração anual",
                                value: userConfig.fundosDIAdm,
                                unit: "% a.a.",
                                onValueChange: (v)=>set('fundosDIAdm', v)
                            }, void 0, false, {
                                fileName: "[project]/components/RatesPanel.tsx",
                                lineNumber: 204,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(RateRow, {
                                label: "PGBL/VGBL (taxa adm.)",
                                sublabel: "Taxa de administração da seguradora",
                                value: userConfig.previdenciaAdm,
                                unit: "% a.a.",
                                onValueChange: (v)=>set('previdenciaAdm', v)
                            }, void 0, false, {
                                fileName: "[project]/components/RatesPanel.tsx",
                                lineNumber: 205,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/RatesPanel.tsx",
                        lineNumber: 195,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/RatesPanel.tsx",
                lineNumber: 186,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "bg-[#16161f] border border-[#1e1e2e] rounded-2xl overflow-hidden",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: ()=>toggle('historico'),
                        className: "w-full flex items-center justify-between px-4 py-3 hover:bg-[#1c1c28] transition-colors",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-sm font-bold text-[#f0f0f0]",
                                children: "Retornos Históricos 2025"
                            }, void 0, false, {
                                fileName: "[project]/components/RatesPanel.tsx",
                                lineNumber: 216,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Badge, {
                                        label: "Histórico",
                                        color: "amber"
                                    }, void 0, false, {
                                        fileName: "[project]/components/RatesPanel.tsx",
                                        lineNumber: 220,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-[#4a4a5e] text-xs",
                                        children: collapsed.historico ? '▼' : '▲'
                                    }, void 0, false, {
                                        fileName: "[project]/components/RatesPanel.tsx",
                                        lineNumber: 221,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/RatesPanel.tsx",
                                lineNumber: 219,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/RatesPanel.tsx",
                        lineNumber: 212,
                        columnNumber: 9
                    }, this),
                    !collapsed.historico && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "px-4 pb-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-[11px] text-[#4a4a5e] py-2",
                                children: "Dados reais de 2025. Editáveis para simulações alternativas."
                            }, void 0, false, {
                                fileName: "[project]/components/RatesPanel.tsx",
                                lineNumber: 226,
                                columnNumber: 13
                            }, this),
                            Object.entries(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$historicalData$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["HISTORICAL_2025"]).map(([id, data])=>{
                                const currentVal = userConfig.historico[id] !== undefined ? userConfig.historico[id] : data.retornoAnual * 100;
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(RateRow, {
                                    label: data.nome,
                                    sublabel: data.fonte,
                                    value: currentVal,
                                    unit: "% a.a.",
                                    source: data.estimado ? 'fallback' : 'manual',
                                    color: data.estimado ? 'amber' : 'default',
                                    onValueChange: (v)=>setHistorico(id, v)
                                }, id, false, {
                                    fileName: "[project]/components/RatesPanel.tsx",
                                    lineNumber: 234,
                                    columnNumber: 17
                                }, this);
                            })
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/RatesPanel.tsx",
                        lineNumber: 225,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/RatesPanel.tsx",
                lineNumber: 211,
                columnNumber: 7
            }, this),
            rates && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "text-[10px] text-[#3a3a5e] text-center",
                children: [
                    "Taxas atualizadas em",
                    ' ',
                    new Date(rates.fetchedAt).toLocaleString('pt-BR'),
                    rates.source === 'fallback' && ' · ⚠ usando valores estimados'
                ]
            }, void 0, true, {
                fileName: "[project]/components/RatesPanel.tsx",
                lineNumber: 252,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/RatesPanel.tsx",
        lineNumber: 133,
        columnNumber: 5
    }, this);
}
}),
"[project]/components/PeriodToggle.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>PeriodToggle
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
'use client';
;
function PeriodToggle({ value, onChange }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex items-center gap-3",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "text-xs text-[#6b7280] uppercase tracking-widest font-semibold",
                children: "Visualizar por"
            }, void 0, false, {
                fileName: "[project]/components/PeriodToggle.tsx",
                lineNumber: 13,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex p-1 gap-1 bg-[#0d0d14] border border-[#1e1e2e] rounded-xl",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: ()=>onChange('mensal'),
                        className: `px-4 py-1.5 rounded-lg text-sm font-semibold transition-all duration-200 ${value === 'mensal' ? 'bg-[#c8f064] text-[#0a0a0f] shadow-[0_0_12px_rgba(200,240,100,0.3)]' : 'text-[#6b7280] hover:text-[#f0f0f0]'}`,
                        children: "Mensal"
                    }, void 0, false, {
                        fileName: "[project]/components/PeriodToggle.tsx",
                        lineNumber: 17,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: ()=>onChange('anual'),
                        className: `px-4 py-1.5 rounded-lg text-sm font-semibold transition-all duration-200 ${value === 'anual' ? 'bg-[#c8f064] text-[#0a0a0f] shadow-[0_0_12px_rgba(200,240,100,0.3)]' : 'text-[#6b7280] hover:text-[#f0f0f0]'}`,
                        children: "Anual"
                    }, void 0, false, {
                        fileName: "[project]/components/PeriodToggle.tsx",
                        lineNumber: 27,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/PeriodToggle.tsx",
                lineNumber: 16,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/PeriodToggle.tsx",
        lineNumber: 12,
        columnNumber: 5
    }, this);
}
}),
"[project]/lib/productInfo.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// ============================================================
// productInfo.ts — Textos educativos por produto
// ============================================================
__turbopack_context__.s([
    "PRODUCT_INFO",
    ()=>PRODUCT_INFO
]);
const PRODUCT_INFO = {
    'poupanca': {
        resumo: 'A caderneta de poupança é o investimento mais antigo e popular do Brasil — e também um dos menos eficientes.',
        comoFunciona: 'Quando a Selic está acima de 8,5% ao ano, a poupança rende 70% da Selic mais a Taxa Referencial (TR), que hoje é praticamente zero. Abaixo disso, rende 0,5% ao mês + TR. O rendimento só é creditado na data de aniversário da aplicação — se você sacar antes, perde o rendimento daquele período.',
        paraQuem: 'Para quem tem medo de qualquer risco e precisa de uma reserva de emergência de fácil acesso. Protegida pelo FGC até R$ 250 mil por CPF por instituição.',
        atencao: 'Historicamente, a poupança perde para a inflação em muitos períodos. Existem alternativas igualmente seguras (como o Tesouro Selic) que rendem mais com a mesma liquidez.'
    },
    'tesouro-selic': {
        resumo: 'O Tesouro Selic é o título do governo federal mais conservador — e provavelmente o melhor substituto para a poupança.',
        comoFunciona: 'Você empresta dinheiro para o governo brasileiro e recebe a taxa Selic em troca, que é definida pelo Banco Central. O título segue a Selic diariamente, então se a taxa sobe, seu rendimento sobe junto. Possui liquidez diária — é possível resgatar em D+1 a qualquer momento sem perda de rentabilidade.',
        paraQuem: 'Ideal para reserva de emergência e objetivos de curto prazo. É considerado o investimento mais seguro do Brasil, pois é garantido pelo Tesouro Nacional.',
        atencao: 'Incide IR regressivo (começa em 22,5% e chega a 15% após 2 anos) e taxa de custódia B3 de 0,20% ao ano — por isso o rendimento líquido fica ligeiramente abaixo da Selic bruta.'
    },
    'fundos-di': {
        resumo: 'Fundos DI são fundos de investimento que aplicam quase todo o patrimônio em títulos pós-fixados atrelados ao CDI, como o Tesouro Selic e CDBs.',
        comoFunciona: 'Você compra cotas do fundo, e o gestor aloca o dinheiro em ativos de baixíssimo risco. A rentabilidade acompanha o CDI menos a taxa de administração. A grande vantagem é a praticidade: tudo dentro de um único produto, com liquidez diária na maioria dos fundos.',
        paraQuem: 'Bom para quem quer praticidade e já investe por plataformas de banco ou corretora. Fundos com taxa de administração abaixo de 0,5% a.a. costumam ser competitivos.',
        atencao: 'A taxa de administração corrói o rendimento. Fundos de grandes bancos tradicionais costumam cobrar 1% a.a. ou mais, o que os torna piores que a poupança. Compare sempre a taxa antes de investir.'
    },
    'cdb-100': {
        resumo: 'O CDB (Certificado de Depósito Bancário) é o jeito dos bancos captarem dinheiro do público — e é um dos investimentos mais acessíveis do mercado.',
        comoFunciona: 'Você empresta dinheiro ao banco e ele te paga juros, geralmente expressos como percentual do CDI (ex: 100% do CDI). O banco usa esse dinheiro para financiar empréstimos. Quanto maior o prazo e menor o banco, maior tende a ser a taxa oferecida.',
        paraQuem: 'Adequado para perfis conservadores a moderados. Protegido pelo FGC até R$ 250 mil por CPF por instituição financeira — o que torna CDBs de bancos menores relativamente seguros dentro desse limite.',
        atencao: 'Alguns CDBs têm carência, ou seja, não permitem resgate antes do vencimento. Verifique a liquidez antes de aplicar. O IR é regressivo — quanto maior o prazo, menor a alíquota.'
    },
    'lci-lca': {
        resumo: 'LCI e LCA são letras de crédito emitidas por bancos para financiar os setores imobiliário (LCI) e do agronegócio (LCA) — e são isentas de IR para pessoas físicas.',
        comoFunciona: 'Funcionam como um CDB, mas os recursos captados são direcionados para financiamentos de imóveis ou do campo. Por conta dessa destinação social/estratégica, o governo concede isenção de Imposto de Renda. O rendimento costuma ser expresso como percentual do CDI (ex: 90% do CDI isento = equivale a ~112% do CDI tributado para alíquota de 20%).',
        paraQuem: 'Excelente para objetivos de médio prazo (acima de 90 dias, que é o prazo mínimo de carência). Protegidas pelo FGC. São muito populares em plataformas como XP, BTG e Rico.',
        atencao: 'A isenção de IR é uma grande vantagem, mas compare sempre a taxa líquida equivalente. Uma LCI a 88% do CDI pode render menos que um CDB a 110% do CDI para determinados prazos.'
    },
    'cdb-110': {
        resumo: 'CDBs que pagam acima de 100% do CDI são geralmente emitidos por bancos médios e pequenos que precisam captar recursos com taxas mais atrativas.',
        comoFunciona: 'O mecanismo é idêntico ao CDB convencional, mas a taxa maior compensa o fato de o emissor ser um banco menor. O FGC garante até R$ 250 mil por CPF por instituição, então o risco efetivo é baixo dentro desse limite. Plataformas digitais como XP, BTG e Nubank concentram boas opções.',
        paraQuem: 'Para quem quer extrair mais rendimento da renda fixa sem abrir mão da proteção do FGC. Ideal para valores abaixo do limite do FGC e prazos definidos.',
        atencao: 'Muitos CDBs de alta taxa têm liquidez apenas no vencimento. Planeje o prazo com cuidado. Distribua entre diferentes instituições para não ultrapassar o limite do FGC.'
    },
    'cri-cra': {
        resumo: 'CRI (Certificado de Recebíveis Imobiliários) e CRA (do Agronegócio) são títulos de renda fixa emitidos por securitizadoras — não por bancos — e isentos de IR.',
        comoFunciona: 'Uma securitizadora agrupa recebíveis (parcelas de imóveis, contratos agrícolas) e emite títulos lastreados nesses fluxos de caixa. Quem compra o CRI/CRA recebe os juros desses contratos. As taxas costumam ser superiores às do CDB por conta do risco maior e da ausência de garantia do FGC.',
        paraQuem: 'Para investidores moderados a arrojados com horizonte de médio a longo prazo. Geralmente acessível a partir de R$ 1.000 em plataformas como XP, BTG, e Rico.',
        atencao: 'NÃO tem proteção do FGC. O risco depende da qualidade dos recebíveis e da securitizadora. Desde 2025, novas emissões passaram a ter incidência de 5% de IR sobre os rendimentos — verifique a data de emissão antes de investir.'
    },
    'debentures': {
        resumo: 'Debêntures são títulos de dívida emitidos por empresas para financiar projetos — uma forma da empresa tomar empréstimo diretamente do mercado.',
        comoFunciona: 'A empresa emite o título, o investidor compra e recebe juros periódicos. As debêntures incentivadas (ou infraestrutura) são emitidas para projetos de rodovias, energia, saneamento e têm isenção de IR para pessoas físicas. A rentabilidade costuma ser CDI + spread ou IPCA + spread.',
        paraQuem: 'Para investidores moderados a arrojados dispostos a analisar o emissor. Permitem diversificar além dos bancos, financiando diretamente a economia real.',
        atencao: 'Sem proteção do FGC. O principal risco é o crédito da empresa emissora — uma empresa pode não honrar o pagamento. Verifique a nota de crédito (rating) da emissão. Desde 2025, algumas emissões passaram a ter tributação de 5%.'
    },
    'tesouro-ipca': {
        resumo: 'O Tesouro IPCA+ é o guardião do seu poder de compra: ele garante que seu dinheiro sempre crescerá acima da inflação.',
        comoFunciona: 'A rentabilidade é composta de duas partes: a inflação do período (IPCA) mais uma taxa de juros real definida no momento da compra (ex: IPCA + 7,5% a.a.). Mesmo que a inflação dispare, você sempre terá o juro real garantido acima dela. É negociado no Tesouro Direto e pode ser comprado a partir de R$ 30.',
        paraQuem: 'Perfeito para objetivos de longo prazo: aposentadoria, educação dos filhos, compra de imóvel em 10 anos. Quanto mais longo o prazo, mais poderoso esse título se torna.',
        atencao: 'No curto prazo, o preço do título oscila bastante (marcação a mercado) — se precisar vender antes do vencimento, pode ter perda. O ideal é carregar até o vencimento. Incide IR regressivo.'
    },
    'tesouro-pre': {
        resumo: 'O Tesouro Prefixado é uma aposta na queda dos juros: você trava hoje uma taxa fixa para receber no futuro, independente do que aconteça com a Selic.',
        comoFunciona: 'Na compra, a taxa é definida (ex: 14,5% a.a.) e não muda. Se a Selic cair ao longo do tempo, seu título se valoriza — pois pagará mais que o mercado. Se a Selic subir, o título desvaloriza na marcação a mercado. No vencimento, você sempre recebe exatamente a taxa contratada.',
        paraQuem: 'Para quem acredita que os juros vão cair no futuro e quer travar uma taxa alta hoje. Exige maior tolerância à volatilidade intermediária.',
        atencao: 'É o título com maior risco de mercado entre os do Tesouro Direto. Vender antes do vencimento pode gerar prejuízo significativo se os juros subirem. Só invista o que não precisará antes do prazo.'
    },
    'bova11': {
        resumo: 'BOVA11 é o maior ETF do Brasil — um fundo de índice que replica exatamente o desempenho do Ibovespa, comprando as mesmas ações no mesmo peso.',
        comoFunciona: 'Ao comprar uma cota de BOVA11, você investe indiretamente em mais de 80 empresas listadas na B3, como Petrobras, Vale, Itaú, Bradesco e WEG. O fundo rebalanceia a carteira automaticamente quando o índice muda. É negociado em bolsa como uma ação comum, com taxas muito baixas (cerca de 0,10% a.a.).',
        paraQuem: 'Excelente para quem quer exposição à bolsa brasileira de forma diversificada e barata, sem precisar escolher ações individualmente. Ideal para o longo prazo.',
        atencao: 'Os dados exibidos aqui são o retorno real de 2025 (histórico). Renda variável tem volatilidade — houve anos em que o Ibovespa caiu 40%. O horizonte de investimento deve ser de pelo menos 5 anos.'
    },
    'ivvb11': {
        resumo: 'IVVB11 traz o S&P 500 americano para a bolsa brasileira — você investe nas 500 maiores empresas dos EUA (Apple, Microsoft, Amazon, Google) comprando cotas em reais.',
        comoFunciona: 'O fundo replica o índice S&P 500 convertido para BRL. O retorno em reais depende de dois fatores: o desempenho das ações americanas em dólar + a variação do câmbio USD/BRL. Se o dólar sobe, o retorno em reais aumenta; se cai, diminui. Funciona como uma proteção cambial natural.',
        paraQuem: 'Para diversificação internacional sem precisar abrir conta em corretora estrangeira. Complementa bem uma carteira com ativos brasileiros.',
        atencao: 'O câmbio adiciona uma camada de imprevisibilidade. Em 2025, o dólar caiu ~14% frente ao real, o que reduziu o retorno em BRL mesmo com o S&P subindo em dólar. Dados exibidos são estimados para 2025.'
    },
    'fiis': {
        resumo: 'Fundos de Investimento Imobiliário (FIIs) permitem investir em imóveis de grande porte — shoppings, galpões logísticos, lajes corporativas, hospitais — a partir de R$ 10.',
        comoFunciona: 'O fundo capta dinheiro de vários investidores, compra ou desenvolve imóveis, e distribui os aluguéis mensalmente como dividendos. Os FIIs são obrigados por lei a distribuir pelo menos 95% do lucro semestral. São negociados na B3 como ações, com liquidez diária.',
        paraQuem: 'Perfeito para quem quer renda passiva mensal e exposição ao mercado imobiliário sem a dor de cabeça de ser proprietário. Em 2025, o IFIX (índice dos FIIs) rendeu +18,3%, com dividendos mensais.',
        atencao: 'Os dividendos são isentos de IR para pessoas físicas, mas o ganho de capital na venda das cotas é tributado em 20%. O valor das cotas oscila com as taxas de juros — quando a Selic sobe, FIIs tendem a cair.'
    },
    'acoes-br': {
        resumo: 'Investir em ações significa se tornar sócio de empresas reais — com direito a participar dos lucros e da valorização do negócio.',
        comoFunciona: 'Este card simula um portfólio das três ações mais negociadas da B3: Petrobras (PETR4), Vale (VALE3) e Itaú (ITUB4). Cada empresa pertence a um setor diferente — energia, mineração e financeiro — oferecendo diversificação básica. O retorno inclui dividendos e valorização das cotas.',
        paraQuem: 'Para investidores com perfil arrojado e horizonte de longo prazo. Ações exigem estômago para oscilações: não é raro ver uma carteira cair 30% em momentos de crise.',
        atencao: 'Os dados exibidos são históricos de 2025. Ações não têm garantia de retorno. Selecionar ações individualmente requer pesquisa aprofundada. Para a maioria dos investidores, ETFs como o BOVA11 são uma alternativa mais segura.'
    },
    'ouro': {
        resumo: 'O ouro é o ativo de proteção mais antigo da humanidade — uma reserva de valor que existe há mais de 5.000 anos e continua relevante no século XXI.',
        comoFunciona: 'No Brasil, é possível investir em ouro via contratos na B3 (OZ1D), ETFs de ouro ou fundos. O preço é cotado em dólar no mercado internacional e convertido para reais. Em 2025, o ouro disparou +47% em BRL — combinação de alta no preço em USD e valorização do dólar frente ao real no período de maior tensão.',
        paraQuem: 'Funciona como seguro de portfólio: quando o mundo entra em crise (guerras, recessões, incertezas geopolíticas), o ouro sobe enquanto outros ativos caem. Recomenda-se manter entre 5% e 10% da carteira.',
        atencao: 'Ouro não paga dividendos nem juros — só ganha quem vende por mais do que comprou. Pode ficar anos sem valorizar em períodos de estabilidade. O retorno de 2025 foi excepcional e não deve ser tomado como referência futura.'
    },
    'boi-gordo': {
        resumo: 'O Brasil é o maior exportador de carne bovina do mundo — e o Boi Gordo é a commodity que movimenta esse mercado, negociada na B3 via contratos futuros.',
        comoFunciona: 'O preço do boi gordo é cotado em reais por arroba (@) e reflete a oferta e demanda de gado pronto para abate. Investidores individuais acessam essa exposição via ETFs, fundos de commodities ou contratos na B3. Em 2025, o preço subiu +10,6% impulsionado pela forte demanda interna e das exportações.',
        paraQuem: 'Interessante para diversificação em ativos reais com baixa correlação com a bolsa. Também serve como proteção contra inflação de alimentos.',
        atencao: 'Alta volatilidade por fatores difíceis de prever: clima, doenças, políticas de exportação, câmbio. Não é um investimento para iniciantes. Dados exibidos são históricos de 2025.'
    },
    'soja': {
        resumo: 'O Brasil é o maior produtor de soja do mundo — uma posição que torna essa commodity estratégica para o agronegócio e para investidores que buscam diversificação.',
        comoFunciona: 'A soja é negociada em bolsas internacionais (CBOT em Chicago) e no mercado físico brasileiro. O preço em reais é influenciado pelo preço em dólar na CBOT + câmbio + logística interna. Investidores acessam via fundos de commodities, ETFs ou contratos futuros. Em 2025, a soja subiu +12,6% em BRL.',
        paraQuem: 'Para investidores que querem exposição ao agronegócio brasileiro e à dinâmica de oferta e demanda global de alimentos. Funciona bem como componente de diversificação.',
        atencao: 'O preço da soja é altamente dependente do clima (El Niño, La Niña), das decisões de plantio nos EUA e das compras da China. Ciclos de superprodução podem deprimir os preços por anos seguidos.'
    },
    'petroleo': {
        resumo: 'O petróleo (Brent) é a commodity mais negociada do mundo — e em 2025 foi um dos piores investimentos, com queda de -14,5% em BRL.',
        comoFunciona: 'O preço do barril Brent é cotado em dólar e impacta diretamente a Petrobras, os combustíveis e boa parte da inflação global. Investidores acessam via ETFs de energia, fundos de commodities ou ações de petroleiras. O resultado em BRL em 2025 foi agravado pela valorização do real frente ao dólar.',
        paraQuem: 'Especuladores de curto prazo e investidores institucionais que precisam de hedge de energia. Não é recomendado como investimento de longo prazo para o investidor comum.',
        atencao: 'Petróleo é um dos ativos mais voláteis do mundo: influenciado por guerras, decisões da OPEP, transição energética e ciclos econômicos globais. A tendência estrutural de longo prazo aponta para declínio com a expansão das energias renováveis. Os -14,5% de 2025 são dados reais — incluídos aqui para mostrar que nem todo investimento sobe.'
    },
    // ── RENDA FIXA ADICIONAL ──────────────────────────────────
    'lig': {
        resumo: 'A LIG (Letra Imobiliária Garantida) é um título de renda fixa emitido por bancos, isento de IR para pessoas físicas, com garantia especial lastreada em crédito imobiliário.',
        comoFunciona: 'Funciona de forma similar à LCI, mas tem uma camada extra de proteção: o banco separa uma carteira de crédito imobiliário especificamente para garantir o pagamento da LIG. Essa carteira fica segregada do patrimônio do banco — mesmo em caso de falência, os investidores da LIG têm prioridade sobre esses ativos. Prazo mínimo: 12 meses.',
        paraQuem: 'Investidores conservadores a moderados que buscam isenção de IR com proteção reforçada. Alternativa ao LCI/LCA com rating de crédito potencialmente mais robusto.',
        atencao: 'Não é coberta pelo FGC, mas possui garantia própria segregada. Verifique a qualidade da carteira de garantias e do banco emissor. Menor liquidez que alguns CDBs — verifique o prazo antes de investir.'
    },
    'letra-financeira': {
        resumo: 'A Letra Financeira (LF) é um título de dívida emitido por instituições financeiras para captação de longo prazo — com taxas mais altas em troca de um prazo mínimo de 2 anos.',
        comoFunciona: 'O banco emite a LF para captar recursos de médio e longo prazo. O investidor empresta dinheiro por no mínimo 2 anos e recebe CDI + spread (geralmente 0,5% a 2% a.a.). Por ter prazo mínimo de 24 meses, o IR é sempre de 15% — a alíquota mais baixa da tabela regressiva. Ticket mínimo: R$ 50.000.',
        paraQuem: 'Investidores com capital acima de R$ 50.000 que não precisam de liquidez no curto prazo e querem extrair rentabilidade acima do CDI com prazo definido.',
        atencao: 'Sem cobertura do FGC. O risco é o banco emissor. Não tem liquidez antes do vencimento na maioria dos casos. Distribua entre diferentes emissores para reduzir o risco de concentração.'
    },
    // ── PREVIDÊNCIA ───────────────────────────────────────────
    'pgbl': {
        resumo: 'O PGBL (Plano Gerador de Benefício Livre) é o plano de previdência privada mais indicado para quem faz declaração completa do IR — permite deduzir as contribuições da base de cálculo do imposto.',
        comoFunciona: 'Você aplica periodicamente e o dinheiro é investido em um fundo (geralmente atrelado ao CDI ou renda fixa). O grande diferencial: as contribuições podem ser deduzidas do IR anual, em até 12% da renda bruta tributável. Na saída, o IR incide sobre o valor total resgatado (principal + rendimentos), com a tabela regressiva de previdência: começa em 35% para resgates em menos de 2 anos e chega a 10% para mais de 10 anos.',
        paraQuem: 'Ideal para quem faz declaração completa do IR, tem renda tributável alta e pretende manter o investimento por mais de 10 anos. O benefício de "diferimento fiscal" é poderoso: você investe o dinheiro que pagaria de IR hoje e só recolhe no futuro, com alíquota menor.',
        atencao: 'Atenção: o IR recai sobre o TOTAL do saque, não apenas os ganhos. Para prazos curtos (menos de 4 anos) e tabela regressiva, isso pode ser desvantajoso. A simulação aqui não inclui o benefício da dedução na declaração anual. Analise com um planejador financeiro.'
    },
    'vgbl': {
        resumo: 'O VGBL (Vida Gerador de Benefício Livre) é o plano de previdência para quem declara pelo modelo simplificado ou já usa o limite do PGBL — o IR incide somente sobre os rendimentos, não sobre o total.',
        comoFunciona: 'Funciona como o PGBL, mas sem a dedução de IR nas contribuições. A vantagem está na saída: o imposto incide apenas sobre os rendimentos, usando a mesma tabela regressiva de previdência (35% a 10%). Isso o torna mais eficiente que fundos convencionais para horizontes longos, especialmente acima de 10 anos (alíquota de 10%).',
        paraQuem: 'Recomendado para quem declara pelo modelo simplificado, autônomos com renda variável ou quem já atingiu o limite de dedução do PGBL. Também indicado para planejamento sucessório, pois o saldo de previdência não entra em inventário.',
        atencao: 'A taxa de administração corrói o rendimento — prefira planos com taxa abaixo de 1% a.a. Compare com outras alternativas de renda fixa para o mesmo prazo. Fundos de previdência com alocação agressiva têm risco adicional de mercado.'
    },
    // ── ESTRUTURADO ───────────────────────────────────────────
    'coe': {
        resumo: 'O COE (Certificado de Operações Estruturadas) combina proteção de capital com participação em algum ativo de risco — você não perde o principal, mas tem um teto de ganho.',
        comoFunciona: 'O banco estrutura o produto usando derivativos: uma parte do capital é investida em renda fixa (para garantir o retorno do principal), e o restante fica em uma opção sobre algum ativo (S&P 500, Ibovespa, câmbio, etc.). Se o ativo sobe, você participa dos ganhos até um cap. Se cai, você recebe de volta o principal nominal. Esta simulação modela um COE típico de capital protegido equivalente a ~85% do CDI.',
        paraQuem: 'Para investidores moderados que querem alguma exposição ao mercado sem risco de perda do principal. Bom para quem está começando a sair da renda fixa ou quer diversificar sem assumir risco integral.',
        atencao: 'Proteção de capital é nominal — não protege contra inflação. O cap de ganho pode ser baixo dependendo da estrutura. Liquidez geralmente zero antes do vencimento. Leia o prospecto com atenção, pois cada COE tem condições diferentes. IR de 15% a 22,5% sobre o ganho conforme o prazo.'
    },
    // ── CRIPTOMOEDAS ──────────────────────────────────────────
    'bitcoin': {
        resumo: 'Bitcoin é a maior criptomoeda do mundo — uma moeda digital descentralizada criada em 2009 que se tornou uma reserva de valor global, com volatilidade extrema e retornos históricos impressionantes.',
        comoFunciona: 'Bitcoin funciona em uma rede peer-to-peer sem banco central. Seu fornecimento é limitado a 21 milhões de unidades. No Brasil, é negociado em corretoras de criptoativos (Mercado Bitcoin, Binance, Coinbase) ou via ETFs de Bitcoin na B3 (BITH11, HASH11). Em 2025, o BTC subiu ~120% em dólar — mas a valorização do real reduziu o retorno em BRL para ~89% (estimado).',
        paraQuem: 'Para investidores com perfil muito arrojado e horizonte de longo prazo, que entendem e aceitam a volatilidade extrema. Recomenda-se alocar no máximo 1% a 5% da carteira total em criptoativos.',
        atencao: 'Extremamente volátil: quedas de 50% a 80% são históricas e se repetem. Regulamentação em evolução no Brasil e no mundo. Risco de custódia (exchange hackeada, chave perdida). IR de 15% sobre ganho de capital para operações acima de R$ 35 mil/mês. Dado exibido é estimado.'
    },
    'ethereum': {
        resumo: 'Ethereum é a segunda maior criptomoeda — uma plataforma de contratos inteligentes que viabiliza DeFi, NFTs e Web3, mas que em 2025 teve um dos piores desempenhos entre os grandes ativos.',
        comoFunciona: 'Diferente do Bitcoin, o Ethereum é uma plataforma de programação descentralizada. O ETH é o "combustível" (gas) que paga as transações na rede. É negociado nas mesmas corretoras de cripto e via ETFs na B3. Em 2025, o ETH caiu cerca de ~40% em USD, agravado pela valorização do real — resultado em BRL estimado em aproximadamente −48%.',
        paraQuem: 'Investidores com perfil muito arrojado e alta tolerância a perdas. O ETH tem ciclos de alta e baixa mais pronunciados que o Bitcoin, com menor adoção como reserva de valor.',
        atencao: 'Em 2025, o ETH registrou performance muito negativa, incluída aqui para ilustrar que criptomoedas podem tanto multiplicar quanto destruir capital rapidamente. Dado estimado — a volatilidade real pode ser ainda maior.'
    },
    // ── COMMODITIES ADICIONAIS ────────────────────────────────
    'cafe-arabica': {
        resumo: 'O café arábica foi uma das commodities de maior destaque em 2025, impulsionado por quebras de safra no Brasil e demanda global aquecida.',
        comoFunciona: 'O café arábica é negociado na ICE Futures US (bolsa de Nova York) em centavos de dólar por libra. O preço em BRL é influenciado pelo preço internacional + câmbio. Investidores acessam via ETFs de commodities, fundos específicos ou contratos futuros. O Brasil é o maior produtor mundial, mas exporta em dólar — então o câmbio impacta o retorno local.',
        paraQuem: 'Para quem quer diversificar em commodities agrícolas. O café tem baixa correlação com ações e renda fixa, sendo um componente de diversificação interessante.',
        atencao: 'Alta volatilidade determinada por clima (geadas, secas), pragas e política de estoques. O retorno de 2025 foi excepcional e não representa uma tendência de longo prazo. Dado estimado.'
    },
    'milho': {
        resumo: 'O milho é uma das commodities agrícolas mais importantes do mundo — usado como ração animal, biocombustível e alimento — mas teve performance negativa em 2025.',
        comoFunciona: 'Negociado na CBOT (Chicago) em dólares por bushel e no mercado físico brasileiro pela CEPEA. O preço em BRL é afetado pelo dólar e pelas safras do Brasil e dos EUA. Investidores acessam via fundos de commodities ou contratos futuros na B3. Em 2025, a supersafra global pressionou os preços para baixo.',
        paraQuem: 'Para diversificação em commodities agrícolas com exposição ao ciclo do agronegócio. Mais correlacionado com clima e ciclos de produção que com os mercados financeiros tradicionais.',
        atencao: 'Ciclos de supersafra podem manter os preços baixos por vários anos. Altamente dependente do câmbio BRL/USD. Dado de 2025 estimado — incluído para mostrar que nem toda commodity sobe.'
    },
    'acucar': {
        resumo: 'O açúcar (contrato NY11) é uma das commodities mais antigas do mundo — e em 2025 teve queda moderada pressionada pelo excesso de oferta global.',
        comoFunciona: 'O açúcar bruto é negociado na ICE Futures US (contrato NY11) em centavos de dólar por libra. O Brasil, maior exportador mundial, é o principal formador de preços. O preço em BRL é afetado pelo câmbio e pela competição com etanol (quando o petróleo sobe, usinas desviam cana para etanol, reduzindo oferta de açúcar). Em 2025, o excesso de produção pressionou os preços.',
        paraQuem: 'Para diversificação em commodities com conexão ao agronegócio brasileiro e ao mercado energético. Tem baixa correlação com ativos financeiros tradicionais.',
        atencao: 'O mercado de açúcar é influenciado por fatores complexos: energia (etanol), câmbio, clima e demanda asiática. Volatilidade moderada a alta. Dado de 2025 estimado.'
    },
    // ── INTERNACIONAL ─────────────────────────────────────────
    'bdrs': {
        resumo: 'BDRs (Brazilian Depositary Receipts) permitem investir em ações de empresas estrangeiras — como Apple, Amazon, Tesla e Microsoft — diretamente pela bolsa brasileira, em reais.',
        comoFunciona: 'Um banco depositário emite certificados lastreados em ações estrangeiras. Cada BDR representa uma fração de uma ação lá fora. O retorno combina o desempenho da ação no exterior + variação cambial. Na B3, existem BDRs de centenas de empresas americanas, europeias e asiáticas. O retorno em 2025 acompanhou aproximadamente o IVVB11 para carteiras diversificadas.',
        paraQuem: 'Para quem quer diversificação internacional sem abrir conta em corretora estrangeira. Complementa bem uma carteira concentrada em ativos brasileiros.',
        atencao: 'O retorno em BRL depende muito do câmbio. Com o real apreciado em 2025, os ganhos em dólar foram parcialmente corroídos. Há custos adicionais de câmbio e algumas BDRs têm baixa liquidez. Dado estimado para 2025.'
    },
    // ── IMÓVEL ────────────────────────────────────────────────
    'imovel-fipezap': {
        resumo: '⚠ Esta simulação é baseada no Índice FipeZap de valorização de imóveis residenciais — uma média nacional. Não representa um imóvel específico, e os custos reais são muito maiores.',
        comoFunciona: 'O FipeZap mede a variação dos preços de anúncios de imóveis residenciais em dezenas de cidades brasileiras. Em 2025, a média nacional foi de aproximadamente +8,5%. A simulação mostra apenas a valorização do índice — sem considerar renda de aluguel (que pode adicionar 4–6% a.a. brutos) nem os custos envolvidos.',
        paraQuem: 'Proprietários de imóveis que querem comparar com outras alternativas de investimento. Ou investidores avaliando se comprar imóvel faz sentido frente à renda fixa e renda variável.',
        atencao: 'ATENÇÃO — Esta simulação NÃO reflete a realidade de comprar um imóvel: (1) ITBI: ~3% do valor na compra; (2) corretagem: 5–6% na venda; (3) IPTU e condomínio: custos anuais; (4) manutenção e vacância; (5) IR de 15% sobre o ganho de capital na venda (com isenção apenas para imóveis até R$ 440 mil ou reinvestimento). Imóvel tem alta iliquidez — vender pode levar meses. Compare com cautela.'
    }
};
}),
"[project]/components/ResultCard.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ResultCard
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$productInfo$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/productInfo.ts [app-ssr] (ecmascript)");
'use client';
;
;
;
function formatBRL(value) {
    return value.toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    });
}
function formatPct(value, digits = 2) {
    return value.toFixed(digits).replace('.', ',') + '%';
}
const RISK_LABELS = {
    conservador: {
        label: 'Conservador',
        color: 'text-[#3b82f6] bg-[rgba(59,130,246,0.12)] border-[rgba(59,130,246,0.25)]'
    },
    'mod-conservador': {
        label: 'Mod. Conservador',
        color: 'text-[#6366f1] bg-[rgba(99,102,241,0.12)] border-[rgba(99,102,241,0.25)]'
    },
    moderado: {
        label: 'Moderado',
        color: 'text-[#8b5cf6] bg-[rgba(139,92,246,0.12)] border-[rgba(139,92,246,0.25)]'
    },
    'mod-arrojado': {
        label: 'Mod. Arrojado',
        color: 'text-[#f97316] bg-[rgba(249,115,22,0.12)] border-[rgba(249,115,22,0.25)]'
    },
    arrojado: {
        label: 'Arrojado',
        color: 'text-[#ef4444] bg-[rgba(239,68,68,0.12)] border-[rgba(239,68,68,0.25)]'
    },
    'muito-arrojado': {
        label: 'Muito Arrojado',
        color: 'text-[#dc2626] bg-[rgba(220,38,38,0.12)] border-[rgba(220,38,38,0.25)]'
    }
};
/** Hook para animar número ao mudar */ function useNumAnimate(value) {
    const [cls, setCls] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('');
    const prev = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(value);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (prev.current !== value) {
            setCls('num-animate');
            const t = setTimeout(()=>setCls(''), 300);
            prev.current = value;
            return ()=>clearTimeout(t);
        }
    }, [
        value
    ]);
    return cls;
}
function MetricRow({ label, value, highlight = false, danger = false, dim = false }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: `flex items-center justify-between py-1.5 ${highlight ? 'border-t border-[#1e1e2e] mt-1 pt-3' : ''}`,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: `text-sm ${dim ? 'text-[#4a4a5e]' : 'text-[#6b7280]'}`,
                children: label
            }, void 0, false, {
                fileName: "[project]/components/ResultCard.tsx",
                lineNumber: 61,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: `font-mono-financial text-sm font-semibold ${highlight ? 'text-[#c8f064] text-base' : danger ? 'text-[#ef4444]' : dim ? 'text-[#4a4a5e]' : 'text-[#f0f0f0]'}`,
                children: value
            }, void 0, false, {
                fileName: "[project]/components/ResultCard.tsx",
                lineNumber: 62,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/ResultCard.tsx",
        lineNumber: 60,
        columnNumber: 5
    }, this);
}
function ResultCard({ result, periodUnit, rank, isEmpty }) {
    const { config } = result;
    const isHistorico = config.calcType === 'historico2025';
    const isNegative = result.rendimentoLiquido < 0;
    const liqAnimate = useNumAnimate(result.valorLiquido);
    const rendAnimate = useNumAnimate(result.rendimentoLiquido);
    const [infoOpen, setInfoOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const info = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$productInfo$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PRODUCT_INFO"][config.id];
    const taxaDisplay = periodUnit === 'mensal' ? formatPct(result.taxaLiquidaMensal) + ' ao mês' : formatPct(result.taxaLiquidaAnual) + ' ao ano';
    const taxaBrutaDisplay = isHistorico ? formatPct(result.taxaBrutaAnual) + ' ao ano (2025)' : periodUnit === 'mensal' ? formatPct(result.taxaBrutaAnual > 0 ? (Math.pow(1 + result.taxaBrutaAnual / 100, 1 / 12) - 1) * 100 : 0) + ' ao mês' : formatPct(result.taxaBrutaAnual) + ' ao ano';
    const rankColors = [
        'border-[#c8f064] shadow-[0_0_20px_rgba(200,240,100,0.12)]',
        'border-[#a1a1aa]',
        'border-[#b87333]'
    ];
    const borderClass = rank <= 3 ? rankColors[rank - 1] : 'border-[#1e1e2e]';
    if (isEmpty) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: `card p-5 border ${borderClass}`,
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-start justify-between mb-4",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                className: "font-bold text-[#f0f0f0] text-base",
                                children: config.nome
                            }, void 0, false, {
                                fileName: "[project]/components/ResultCard.tsx",
                                lineNumber: 114,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-xs text-[#4a4a5e]",
                                children: config.categoria
                            }, void 0, false, {
                                fileName: "[project]/components/ResultCard.tsx",
                                lineNumber: 115,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/ResultCard.tsx",
                        lineNumber: 113,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/components/ResultCard.tsx",
                    lineNumber: 112,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "text-center py-8 text-[#3a3a5e] text-sm",
                    children: "Digite um valor acima para ver a simulação"
                }, void 0, false, {
                    fileName: "[project]/components/ResultCard.tsx",
                    lineNumber: 118,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/ResultCard.tsx",
            lineNumber: 111,
            columnNumber: 7
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: `card p-5 border ${borderClass} transition-all duration-200`,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-start justify-between mb-4 gap-2",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "min-w-0",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-2 flex-wrap mb-1",
                                children: [
                                    rank === 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-base leading-none",
                                        children: "🏆"
                                    }, void 0, false, {
                                        fileName: "[project]/components/ResultCard.tsx",
                                        lineNumber: 131,
                                        columnNumber: 28
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        className: "font-bold text-[#f0f0f0] text-base leading-tight",
                                        children: config.nome
                                    }, void 0, false, {
                                        fileName: "[project]/components/ResultCard.tsx",
                                        lineNumber: 132,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/ResultCard.tsx",
                                lineNumber: 130,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-1.5 flex-wrap",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-[11px] text-[#4a4a5e] bg-[#1a1a28] px-2 py-0.5 rounded-full",
                                        children: config.categoria
                                    }, void 0, false, {
                                        fileName: "[project]/components/ResultCard.tsx",
                                        lineNumber: 135,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: `text-[11px] px-2 py-0.5 rounded-full border font-semibold ${RISK_LABELS[config.perfil].color}`,
                                        children: RISK_LABELS[config.perfil].label
                                    }, void 0, false, {
                                        fileName: "[project]/components/ResultCard.tsx",
                                        lineNumber: 138,
                                        columnNumber: 13
                                    }, this),
                                    isHistorico ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-[11px] px-2 py-0.5 rounded-full bg-[rgba(240,192,64,0.1)] text-[#f0c040] border border-[rgba(240,192,64,0.25)] font-semibold",
                                        children: "📅 Histórico 2025"
                                    }, void 0, false, {
                                        fileName: "[project]/components/ResultCard.tsx",
                                        lineNumber: 142,
                                        columnNumber: 15
                                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-[11px] px-2 py-0.5 rounded-full bg-[rgba(200,240,100,0.1)] text-[#c8f064] border border-[rgba(200,240,100,0.2)] font-semibold",
                                        children: periodUnit === 'mensal' ? 'ao mês' : 'ao ano'
                                    }, void 0, false, {
                                        fileName: "[project]/components/ResultCard.tsx",
                                        lineNumber: 146,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/ResultCard.tsx",
                                lineNumber: 134,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/ResultCard.tsx",
                        lineNumber: 129,
                        columnNumber: 9
                    }, this),
                    rank <= 3 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "shrink-0 text-[11px] font-bold text-[#6b7280]",
                        children: [
                            "#",
                            rank
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/ResultCard.tsx",
                        lineNumber: 155,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/ResultCard.tsx",
                lineNumber: 128,
                columnNumber: 7
            }, this),
            isHistorico && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "text-[11px] text-[#4a4a5e] mb-3 leading-snug",
                children: "Se você tivesse investido em jan/2025, ao final do ano teria:"
            }, void 0, false, {
                fileName: "[project]/components/ResultCard.tsx",
                lineNumber: 163,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "space-y-0.5 mb-4",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(MetricRow, {
                        label: "Rentabilidade bruta",
                        value: taxaBrutaDisplay
                    }, void 0, false, {
                        fileName: "[project]/components/ResultCard.tsx",
                        lineNumber: 170,
                        columnNumber: 9
                    }, this),
                    !config.isIsento && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(MetricRow, {
                        label: "Rentabilidade líquida",
                        value: isNegative ? '—' : taxaDisplay
                    }, void 0, false, {
                        fileName: "[project]/components/ResultCard.tsx",
                        lineNumber: 172,
                        columnNumber: 11
                    }, this),
                    config.isIsento && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center justify-between py-1.5",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-sm text-[#6b7280]",
                                children: "Tributação"
                            }, void 0, false, {
                                fileName: "[project]/components/ResultCard.tsx",
                                lineNumber: 179,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-[11px] px-2 py-0.5 rounded-full bg-[rgba(34,197,94,0.12)] text-[#22c55e] border border-[rgba(34,197,94,0.25)] font-semibold",
                                children: "Isento de IR"
                            }, void 0, false, {
                                fileName: "[project]/components/ResultCard.tsx",
                                lineNumber: 180,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/ResultCard.tsx",
                        lineNumber: 178,
                        columnNumber: 11
                    }, this),
                    !config.isIsento && !isHistorico && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(MetricRow, {
                                label: `IR (${(result.aliquotaIR * 100).toFixed(1)}%)`,
                                value: `${(result.aliquotaIR * 100).toFixed(1)}% — ${result.aliquotaIR === 0.225 ? 'até 180 dias' : result.aliquotaIR === 0.20 ? 'até 360 dias' : result.aliquotaIR === 0.175 ? 'até 720 dias' : 'acima de 720 dias'}`,
                                dim: true
                            }, void 0, false, {
                                fileName: "[project]/components/ResultCard.tsx",
                                lineNumber: 187,
                                columnNumber: 13
                            }, this),
                            result.iof > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(MetricRow, {
                                label: "IOF",
                                value: formatBRL(result.iof),
                                danger: true,
                                dim: true
                            }, void 0, false, {
                                fileName: "[project]/components/ResultCard.tsx",
                                lineNumber: 198,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true),
                    !config.isIsento && isHistorico && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(MetricRow, {
                        label: `IR (${(result.aliquotaIR * 100).toFixed(0)}%)`,
                        value: config.id === 'fiis' ? '20% sobre ganho' : '15% sobre ganho',
                        dim: true
                    }, void 0, false, {
                        fileName: "[project]/components/ResultCard.tsx",
                        lineNumber: 203,
                        columnNumber: 11
                    }, this),
                    config.fgcProtected !== undefined && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center justify-between py-1.5",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-sm text-[#6b7280]",
                                children: "Proteção FGC"
                            }, void 0, false, {
                                fileName: "[project]/components/ResultCard.tsx",
                                lineNumber: 211,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: `text-xs font-semibold ${config.fgcProtected ? 'text-[#22c55e]' : 'text-[#4a4a5e]'}`,
                                children: config.fgcProtected ? '✓ Sim (até R$ 250 mil)' : '✗ Não'
                            }, void 0, false, {
                                fileName: "[project]/components/ResultCard.tsx",
                                lineNumber: 212,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/ResultCard.tsx",
                        lineNumber: 210,
                        columnNumber: 11
                    }, this),
                    result.fonteHistorico && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-[10px] text-[#3a3a5e] mt-1",
                        children: [
                            "Fonte: ",
                            result.fonteHistorico
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/ResultCard.tsx",
                        lineNumber: 218,
                        columnNumber: 11
                    }, this),
                    config.taxNote && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-[10px] text-[#f0c040] mt-1 leading-snug",
                        children: [
                            "⚠ ",
                            config.taxNote
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/ResultCard.tsx",
                        lineNumber: 221,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/ResultCard.tsx",
                lineNumber: 169,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "border-t border-[#1a1a28] mb-3"
            }, void 0, false, {
                fileName: "[project]/components/ResultCard.tsx",
                lineNumber: 226,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "space-y-0.5",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(MetricRow, {
                        label: "Total investido",
                        value: formatBRL(result.totalInvestido)
                    }, void 0, false, {
                        fileName: "[project]/components/ResultCard.tsx",
                        lineNumber: 230,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(MetricRow, {
                        label: "Valor bruto final",
                        value: formatBRL(result.valorBruto)
                    }, void 0, false, {
                        fileName: "[project]/components/ResultCard.tsx",
                        lineNumber: 231,
                        columnNumber: 9
                    }, this),
                    result.iof > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(MetricRow, {
                        label: "IOF",
                        value: `− ${formatBRL(result.iof)}`,
                        danger: true
                    }, void 0, false, {
                        fileName: "[project]/components/ResultCard.tsx",
                        lineNumber: 233,
                        columnNumber: 11
                    }, this),
                    result.ir > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(MetricRow, {
                        label: "IR descontado",
                        value: `− ${formatBRL(result.ir)}`,
                        danger: true
                    }, void 0, false, {
                        fileName: "[project]/components/ResultCard.tsx",
                        lineNumber: 236,
                        columnNumber: 11
                    }, this),
                    result.custodia !== undefined && result.custodia > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(MetricRow, {
                        label: "Custódia B3 (0,20% a.a.)",
                        value: `− ${formatBRL(result.custodia)}`,
                        danger: true
                    }, void 0, false, {
                        fileName: "[project]/components/ResultCard.tsx",
                        lineNumber: 239,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/ResultCard.tsx",
                lineNumber: 229,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: `mt-3 p-4 rounded-xl ${isNegative ? 'bg-[rgba(239,68,68,0.08)]' : 'bg-[rgba(200,240,100,0.08)]'}`,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center justify-between mb-1",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "text-sm font-semibold text-[#a1a1aa]",
                            children: isHistorico ? 'Valor líquido em dez/2025' : 'Valor líquido final'
                        }, void 0, false, {
                            fileName: "[project]/components/ResultCard.tsx",
                            lineNumber: 246,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/ResultCard.tsx",
                        lineNumber: 245,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: `font-mono-financial text-2xl font-bold ${liqAnimate} ${isNegative ? 'text-[#ef4444]' : 'text-[#c8f064]'}`,
                        children: formatBRL(result.valorLiquido)
                    }, void 0, false, {
                        fileName: "[project]/components/ResultCard.tsx",
                        lineNumber: 250,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: `font-mono-financial text-sm mt-1 ${rendAnimate} ${isNegative ? 'text-[#ef4444]' : 'text-[#c8f064]'}`,
                        children: [
                            result.rendimentoLiquido >= 0 ? '+' : '',
                            formatBRL(result.rendimentoLiquido),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-[#6b7280] font-normal ml-1",
                                children: "de rendimento líquido"
                            }, void 0, false, {
                                fileName: "[project]/components/ResultCard.tsx",
                                lineNumber: 255,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/ResultCard.tsx",
                        lineNumber: 253,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/ResultCard.tsx",
                lineNumber: 244,
                columnNumber: 7
            }, this),
            info && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mt-3",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: ()=>setInfoOpen((v)=>!v),
                        className: "flex items-center gap-1.5 text-[11px] font-semibold text-[#c8f064] opacity-60 hover:opacity-100 transition-opacity duration-150 w-full justify-center py-1",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: `transition-transform duration-200 ${infoOpen ? 'rotate-180' : ''}`,
                                children: "▾"
                            }, void 0, false, {
                                fileName: "[project]/components/ResultCard.tsx",
                                lineNumber: 266,
                                columnNumber: 13
                            }, this),
                            infoOpen ? 'Menos informações' : 'Mais informações'
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/ResultCard.tsx",
                        lineNumber: 262,
                        columnNumber: 11
                    }, this),
                    infoOpen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-2 rounded-xl border border-[#1e1e2e] bg-[#0f0f18] p-4 space-y-3 text-[12px] leading-relaxed",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-[#c8f064] font-semibold leading-snug",
                                children: info.resumo
                            }, void 0, false, {
                                fileName: "[project]/components/ResultCard.tsx",
                                lineNumber: 274,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-[10px] font-bold text-[#4a4a5e] uppercase tracking-widest mb-1",
                                        children: "Como funciona"
                                    }, void 0, false, {
                                        fileName: "[project]/components/ResultCard.tsx",
                                        lineNumber: 278,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-[#a1a1aa]",
                                        children: info.comoFunciona
                                    }, void 0, false, {
                                        fileName: "[project]/components/ResultCard.tsx",
                                        lineNumber: 279,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/ResultCard.tsx",
                                lineNumber: 277,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-[10px] font-bold text-[#4a4a5e] uppercase tracking-widest mb-1",
                                        children: "Para quem é"
                                    }, void 0, false, {
                                        fileName: "[project]/components/ResultCard.tsx",
                                        lineNumber: 284,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-[#a1a1aa]",
                                        children: info.paraQuem
                                    }, void 0, false, {
                                        fileName: "[project]/components/ResultCard.tsx",
                                        lineNumber: 285,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/ResultCard.tsx",
                                lineNumber: 283,
                                columnNumber: 15
                            }, this),
                            info.atencao && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "border-t border-[#1e1e2e] pt-3",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-[10px] font-bold text-[#f0c040] uppercase tracking-widest mb-1",
                                        children: "⚠ Atenção"
                                    }, void 0, false, {
                                        fileName: "[project]/components/ResultCard.tsx",
                                        lineNumber: 291,
                                        columnNumber: 19
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-[#8a7a5a]",
                                        children: info.atencao
                                    }, void 0, false, {
                                        fileName: "[project]/components/ResultCard.tsx",
                                        lineNumber: 292,
                                        columnNumber: 19
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/ResultCard.tsx",
                                lineNumber: 290,
                                columnNumber: 17
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/ResultCard.tsx",
                        lineNumber: 272,
                        columnNumber: 13
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/ResultCard.tsx",
                lineNumber: 261,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/ResultCard.tsx",
        lineNumber: 126,
        columnNumber: 5
    }, this);
}
}),
"[project]/components/SummaryPanel.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>SummaryPanel
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
'use client';
;
function formatBRL(value) {
    return value.toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    });
}
function SummaryPanel({ results, totalInvestido }) {
    if (results.length === 0 || totalInvestido === 0) return null;
    const sorted = [
        ...results
    ].sort((a, b)=>b.valorLiquido - a.valorLiquido);
    const best = sorted[0];
    const worst = sorted[sorted.length - 1];
    const poupanca = results.find((r)=>r.config.id === 'poupanca');
    const diffVsPoupanca = poupanca ? best.valorLiquido - poupanca.valorLiquido : null;
    const diffBestWorst = best.valorLiquido - worst.valorLiquido;
    const bestReturn = ((best.valorLiquido / totalInvestido - 1) * 100).toFixed(2).replace('.', ',');
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "bg-[#16161f] border border-[#c8f064]/20 rounded-2xl p-6 shadow-[0_0_40px_rgba(200,240,100,0.05)]",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                className: "text-base font-bold text-[#f0f0f0] mb-5 flex items-center gap-2",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: "📊"
                    }, void 0, false, {
                        fileName: "[project]/components/SummaryPanel.tsx",
                        lineNumber: 32,
                        columnNumber: 9
                    }, this),
                    " Resumo Comparativo"
                ]
            }, void 0, true, {
                fileName: "[project]/components/SummaryPanel.tsx",
                lineNumber: 31,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "bg-[rgba(200,240,100,0.06)] border border-[rgba(200,240,100,0.2)] rounded-xl p-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-2 mb-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "🏆"
                                    }, void 0, false, {
                                        fileName: "[project]/components/SummaryPanel.tsx",
                                        lineNumber: 39,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-xs font-semibold text-[#c8f064] uppercase tracking-wider",
                                        children: "Melhor Opção"
                                    }, void 0, false, {
                                        fileName: "[project]/components/SummaryPanel.tsx",
                                        lineNumber: 40,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/SummaryPanel.tsx",
                                lineNumber: 38,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "font-bold text-[#f0f0f0] text-base mb-1",
                                children: best.config.nome
                            }, void 0, false, {
                                fileName: "[project]/components/SummaryPanel.tsx",
                                lineNumber: 44,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "font-mono-financial text-[#c8f064] text-2xl font-bold",
                                children: formatBRL(best.valorLiquido)
                            }, void 0, false, {
                                fileName: "[project]/components/SummaryPanel.tsx",
                                lineNumber: 45,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-xs text-[#6b7280] mt-1",
                                children: [
                                    "+",
                                    bestReturn,
                                    "% de retorno líquido"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/SummaryPanel.tsx",
                                lineNumber: 48,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/SummaryPanel.tsx",
                        lineNumber: 37,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "space-y-3",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "bg-[#1a1a28] rounded-xl p-3",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-xs text-[#6b7280] mb-1",
                                        children: "Total investido"
                                    }, void 0, false, {
                                        fileName: "[project]/components/SummaryPanel.tsx",
                                        lineNumber: 54,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "font-mono-financial text-[#f0f0f0] font-semibold",
                                        children: formatBRL(totalInvestido)
                                    }, void 0, false, {
                                        fileName: "[project]/components/SummaryPanel.tsx",
                                        lineNumber: 55,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/SummaryPanel.tsx",
                                lineNumber: 53,
                                columnNumber: 11
                            }, this),
                            diffVsPoupanca !== null && diffVsPoupanca > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "bg-[rgba(200,240,100,0.05)] border border-[rgba(200,240,100,0.12)] rounded-xl p-3",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-xs text-[#6b7280] mb-1",
                                        children: "Ganho vs Poupança"
                                    }, void 0, false, {
                                        fileName: "[project]/components/SummaryPanel.tsx",
                                        lineNumber: 62,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "font-mono-financial text-[#c8f064] font-semibold",
                                        children: [
                                            "+",
                                            formatBRL(diffVsPoupanca)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/SummaryPanel.tsx",
                                        lineNumber: 63,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/SummaryPanel.tsx",
                                lineNumber: 61,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "bg-[#1a1a28] rounded-xl p-3",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-xs text-[#6b7280] mb-1",
                                        children: "Diferença entre melhor e pior"
                                    }, void 0, false, {
                                        fileName: "[project]/components/SummaryPanel.tsx",
                                        lineNumber: 70,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "font-mono-financial text-[#f0f0f0] font-semibold",
                                        children: formatBRL(diffBestWorst)
                                    }, void 0, false, {
                                        fileName: "[project]/components/SummaryPanel.tsx",
                                        lineNumber: 73,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-[10px] text-[#4a4a5e] mt-0.5",
                                        children: [
                                            "Pior: ",
                                            worst.config.nome
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/SummaryPanel.tsx",
                                        lineNumber: 76,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/SummaryPanel.tsx",
                                lineNumber: 69,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/SummaryPanel.tsx",
                        lineNumber: 52,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/SummaryPanel.tsx",
                lineNumber: 35,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-xs font-semibold text-[#4a4a5e] uppercase tracking-wider mb-3",
                        children: "Top 5 por rendimento líquido"
                    }, void 0, false, {
                        fileName: "[project]/components/SummaryPanel.tsx",
                        lineNumber: 85,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "space-y-1.5",
                        children: sorted.slice(0, 5).map((r, i)=>{
                            const pct = totalInvestido > 0 ? ((r.valorLiquido / totalInvestido - 1) * 100).toFixed(2).replace('.', ',') : '0,00';
                            const isNeg = r.rendimentoLiquido < 0;
                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-3 py-2 px-3 rounded-lg bg-[#1a1a28]",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-xs font-bold text-[#4a4a5e] w-5 shrink-0",
                                        children: i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : `${i + 1}º`
                                    }, void 0, false, {
                                        fileName: "[project]/components/SummaryPanel.tsx",
                                        lineNumber: 99,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "flex-1 text-sm text-[#f0f0f0] truncate",
                                        children: r.config.nome
                                    }, void 0, false, {
                                        fileName: "[project]/components/SummaryPanel.tsx",
                                        lineNumber: 102,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-[10px] text-[#4a4a5e] shrink-0",
                                        children: r.config.categoria
                                    }, void 0, false, {
                                        fileName: "[project]/components/SummaryPanel.tsx",
                                        lineNumber: 103,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: `font-mono-financial text-sm font-semibold shrink-0 ${isNeg ? 'text-[#ef4444]' : 'text-[#c8f064]'}`,
                                        children: [
                                            isNeg ? '' : '+',
                                            pct,
                                            "%"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/SummaryPanel.tsx",
                                        lineNumber: 104,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: `font-mono-financial text-sm shrink-0 ${isNeg ? 'text-[#ef4444]' : 'text-[#f0f0f0]'}`,
                                        children: formatBRL(r.valorLiquido)
                                    }, void 0, false, {
                                        fileName: "[project]/components/SummaryPanel.tsx",
                                        lineNumber: 107,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, r.config.id, true, {
                                fileName: "[project]/components/SummaryPanel.tsx",
                                lineNumber: 95,
                                columnNumber: 15
                            }, this);
                        })
                    }, void 0, false, {
                        fileName: "[project]/components/SummaryPanel.tsx",
                        lineNumber: 88,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/SummaryPanel.tsx",
                lineNumber: 84,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "text-[10px] text-[#3a3a5e] mt-4 text-center",
                children: "⚠ Projeções de renda fixa com taxas atuais · Renda variável e commodities baseados em dados reais de 2025. Investimentos passados não garantem retornos futuros."
            }, void 0, false, {
                fileName: "[project]/components/SummaryPanel.tsx",
                lineNumber: 116,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/SummaryPanel.tsx",
        lineNumber: 30,
        columnNumber: 5
    }, this);
}
}),
"[project]/components/Logo.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Logo
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
;
function Logo({ size = 'md' }) {
    const scale = size === 'sm' ? 0.75 : size === 'lg' ? 1.4 : 1;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex items-center gap-2.5",
        style: {
            transform: `scale(${scale})`,
            transformOrigin: 'left center'
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                width: "28",
                height: "28",
                viewBox: "0 0 28 28",
                fill: "none",
                xmlns: "http://www.w3.org/2000/svg",
                "aria-hidden": true,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                        width: "28",
                        height: "28",
                        rx: "7",
                        fill: "#c8f064"
                    }, void 0, false, {
                        fileName: "[project]/components/Logo.tsx",
                        lineNumber: 13,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("polyline", {
                        points: "5,20 10,14 16,17 23,8",
                        stroke: "#0a0a0f",
                        strokeWidth: "2.5",
                        strokeLinecap: "round",
                        strokeLinejoin: "round",
                        fill: "none"
                    }, void 0, false, {
                        fileName: "[project]/components/Logo.tsx",
                        lineNumber: 15,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        cx: "23",
                        cy: "8",
                        r: "2.2",
                        fill: "#0a0a0f"
                    }, void 0, false, {
                        fileName: "[project]/components/Logo.tsx",
                        lineNumber: 24,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/Logo.tsx",
                lineNumber: 11,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "text-[22px] font-extrabold tracking-tight leading-none select-none",
                style: {
                    fontFamily: 'var(--font-syne)'
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "text-[#f0f0f0]",
                        children: "Rend"
                    }, void 0, false, {
                        fileName: "[project]/components/Logo.tsx",
                        lineNumber: 32,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "text-[#c8f064]",
                        children: "Ori"
                    }, void 0, false, {
                        fileName: "[project]/components/Logo.tsx",
                        lineNumber: 32,
                        columnNumber: 53
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/Logo.tsx",
                lineNumber: 28,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/Logo.tsx",
        lineNumber: 9,
        columnNumber: 5
    }, this);
}
}),
"[project]/app/page.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Home
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$calculations$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/calculations.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$historicalData$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/historicalData.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ModeToggle$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ModeToggle.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$InputPanel$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/InputPanel.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$RatesPanel$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/RatesPanel.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$PeriodToggle$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/PeriodToggle.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ResultCard$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ResultCard.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$SummaryPanel$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/SummaryPanel.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Logo$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/Logo.tsx [app-ssr] (ecmascript)");
'use client';
;
;
;
;
;
;
;
;
;
;
;
const DEFAULT_USER_CONFIG = {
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
    historico: Object.fromEntries(Object.entries(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$historicalData$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["HISTORICAL_2025"]).map(([id, d])=>[
            id,
            d.retornoAnual * 100
        ]))
};
function Home() {
    const [mode, setMode] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('unico');
    const [periodUnit, setPeriodUnit] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('anual');
    // ── Slider (auto-atualiza) ────────────────────────────────
    const [meses, setMeses] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$InputPanel$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PERIOD_STOPS"][8]) // 36 meses default
    ;
    // ── Valores commitados (atualizados só ao clicar Calcular) ─
    const [committedPrincipal, setCommittedPrincipal] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(0);
    const [committedAporte, setCommittedAporte] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(0);
    // ── Taxas de mercado ──────────────────────────────────────
    const [rates, setRates] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [ratesLoading, setRatesLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(true);
    const [userConfig, setUserConfig] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(DEFAULT_USER_CONFIG);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        async function fetchRates() {
            setRatesLoading(true);
            try {
                const res = await fetch('/api/taxas');
                const data = await res.json();
                setRates(data);
                setUserConfig((prev)=>({
                        ...prev,
                        selicManual: data.selic,
                        ipcaManual: data.ipca
                    }));
            } catch  {
            // usa fallback padrão
            } finally{
                setRatesLoading(false);
            }
        }
        fetchRates();
    }, []);
    const effectiveRates = rates ?? {
        selic: 15.0,
        cdi: 14.9,
        ipca: 4.5,
        poupanca: 10.5,
        source: 'fallback',
        fetchedAt: new Date().toISOString()
    };
    // ── Cálculo: depende dos valores COMMITADOS + slider + taxas ─
    const results = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>{
        if (committedPrincipal <= 0) return [];
        const input = {
            principal: committedPrincipal,
            aporteMensal: committedAporte,
            meses,
            mode
        };
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$calculations$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["calcularTodosProdutos"])(input, effectiveRates, userConfig);
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [
        committedPrincipal,
        committedAporte,
        meses,
        mode,
        rates,
        userConfig
    ]);
    const sortedResults = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>[
            ...results
        ].sort((a, b)=>b.valorLiquido - a.valorLiquido), [
        results
    ]);
    const totalInvestido = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>committedPrincipal + (mode === 'recorrente' ? committedAporte * meses : 0), [
        committedPrincipal,
        committedAporte,
        meses,
        mode
    ]);
    const handleCalculate = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((principal, aporteMensal)=>{
        setCommittedPrincipal(principal);
        setCommittedAporte(aporteMensal);
    }, []);
    const handleModeChange = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((m)=>{
        setMode(m);
        if (m === 'unico') setCommittedAporte(0);
    }, []);
    const isEmpty = committedPrincipal <= 0;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "min-h-screen bg-[#0a0a0f]",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                className: "sticky top-0 z-40 bg-[rgba(10,10,15,0.95)] backdrop-blur-md border-b border-[#1e1e2e]",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "max-w-screen-xl mx-auto px-4 sm:px-6 pt-4 pb-3 flex items-center justify-between",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Logo$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 123,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-xs text-[#4a4a5e] mt-1.5 ml-0.5",
                                        children: "30 produtos · taxas ao vivo · dados históricos de 2025"
                                    }, void 0, false, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 124,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/page.tsx",
                                lineNumber: 122,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-1.5 text-xs shrink-0",
                                children: ratesLoading ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "text-[#4a4a5e] text-[11px]",
                                    children: "Carregando taxas…"
                                }, void 0, false, {
                                    fileName: "[project]/app/page.tsx",
                                    lineNumber: 131,
                                    columnNumber: 15
                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: `w-2 h-2 rounded-full shrink-0 ${effectiveRates.source === 'api' ? 'bg-[#22c55e] shadow-[0_0_6px_rgba(34,197,94,0.6)]' : 'bg-[#ef4444] shadow-[0_0_6px_rgba(239,68,68,0.6)]'}`
                                        }, void 0, false, {
                                            fileName: "[project]/app/page.tsx",
                                            lineNumber: 134,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: `font-semibold text-[11px] ${effectiveRates.source === 'api' ? 'text-[#22c55e]' : 'text-[#ef4444]'}`,
                                            children: effectiveRates.source === 'api' ? 'API ao vivo' : 'Valor local'
                                        }, void 0, false, {
                                            fileName: "[project]/app/page.tsx",
                                            lineNumber: 139,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true)
                            }, void 0, false, {
                                fileName: "[project]/app/page.tsx",
                                lineNumber: 129,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 121,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "border-t border-[#141420] bg-[rgba(10,10,15,0.6)]",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "max-w-screen-xl mx-auto px-4 sm:px-6 py-2 flex items-center gap-1 overflow-x-auto scrollbar-none",
                            children: [
                                ratesLoading ? /* Skeletons enquanto carrega */ Array.from({
                                    length: 4
                                }).map((_, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "skeleton h-6 w-24 rounded-full shrink-0"
                                    }, i, false, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 155,
                                        columnNumber: 17
                                    }, this)) : /* Pílulas de cada taxa */ [
                                    {
                                        label: 'Selic',
                                        value: effectiveRates.selic,
                                        unit: '% a.a.'
                                    },
                                    {
                                        label: 'CDI',
                                        value: effectiveRates.cdi,
                                        unit: '% a.a.'
                                    },
                                    {
                                        label: 'IPCA',
                                        value: effectiveRates.ipca,
                                        unit: '% a.a.'
                                    },
                                    {
                                        label: 'Poupança',
                                        value: effectiveRates.poupanca,
                                        unit: '% a.a.'
                                    }
                                ].map(({ label, value, unit })=>{
                                    const fromAPI = effectiveRates.source === 'api';
                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        title: fromAPI ? `Taxa carregada da BrasilAPI em ${new Date(effectiveRates.fetchedAt).toLocaleString('pt-BR')}` : 'Taxa local — não foi possível conectar à BrasilAPI',
                                        className: `flex items-center gap-1.5 px-3 py-1 rounded-full border shrink-0 cursor-default select-none ${fromAPI ? 'border-[rgba(34,197,94,0.2)] bg-[rgba(34,197,94,0.05)]' : 'border-[rgba(239,68,68,0.2)] bg-[rgba(239,68,68,0.05)]'}`,
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: `w-1.5 h-1.5 rounded-full shrink-0 ${fromAPI ? 'bg-[#22c55e] shadow-[0_0_4px_rgba(34,197,94,0.8)]' : 'bg-[#ef4444] shadow-[0_0_4px_rgba(239,68,68,0.8)]'}`
                                            }, void 0, false, {
                                                fileName: "[project]/app/page.tsx",
                                                lineNumber: 179,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-[#6b7280] text-[11px] font-medium",
                                                children: label
                                            }, void 0, false, {
                                                fileName: "[project]/app/page.tsx",
                                                lineNumber: 184,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: `text-[11px] font-bold tabular-nums ${fromAPI ? 'text-[#f0f0f0]' : 'text-[#ef4444]'}`,
                                                style: {
                                                    fontFamily: 'var(--font-dm-mono, monospace)'
                                                },
                                                children: [
                                                    value.toFixed(2),
                                                    unit
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/page.tsx",
                                                lineNumber: 185,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, label, true, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 167,
                                        columnNumber: 19
                                    }, this);
                                }),
                                !ratesLoading && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "text-[10px] text-[#2a2a3e] ml-auto shrink-0 whitespace-nowrap pl-2",
                                    children: effectiveRates.source === 'api' ? `atualizado ${new Date(effectiveRates.fetchedAt).toLocaleTimeString('pt-BR', {
                                        hour: '2-digit',
                                        minute: '2-digit'
                                    })}` : '⚠ usando valores locais'
                                }, void 0, false, {
                                    fileName: "[project]/app/page.tsx",
                                    lineNumber: 200,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/page.tsx",
                            lineNumber: 151,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 150,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "border-t border-[#141420] bg-[rgba(240,192,64,0.04)]",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "max-w-screen-xl mx-auto px-4 sm:px-6 py-1.5 flex items-center gap-2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "text-[#f0c040] text-[10px] shrink-0",
                                    children: "⚠"
                                }, void 0, false, {
                                    fileName: "[project]/app/page.tsx",
                                    lineNumber: 212,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-[10px] text-[#4a4a5e] leading-snug",
                                    children: "Dados históricos referentes ao ano de 2025. Retornos passados não garantem retornos futuros — oscilações dependem de cenários econômicos, geopolíticos e de mercado. Simulação educacional, não constitui recomendação de investimento."
                                }, void 0, false, {
                                    fileName: "[project]/app/page.tsx",
                                    lineNumber: 213,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/page.tsx",
                            lineNumber: 211,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 210,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 119,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                className: "max-w-screen-xl mx-auto px-4 sm:px-6 py-8",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "grid grid-cols-1 lg:grid-cols-[360px_1fr] gap-8 items-start",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
                            className: "space-y-6 lg:sticky lg:top-24",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                            className: "text-xs font-semibold text-[#4a4a5e] uppercase tracking-widest mb-3",
                                            children: "Tipo de aporte"
                                        }, void 0, false, {
                                            fileName: "[project]/app/page.tsx",
                                            lineNumber: 227,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ModeToggle$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                            value: mode,
                                            onChange: handleModeChange
                                        }, void 0, false, {
                                            fileName: "[project]/app/page.tsx",
                                            lineNumber: 230,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/page.tsx",
                                    lineNumber: 226,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                                    className: "bg-[#16161f] border border-[#1e1e2e] rounded-2xl p-5",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                            className: "text-xs font-semibold text-[#4a4a5e] uppercase tracking-widest mb-4",
                                            children: "Valores"
                                        }, void 0, false, {
                                            fileName: "[project]/app/page.tsx",
                                            lineNumber: 234,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$InputPanel$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                            mode: mode,
                                            committedPrincipal: committedPrincipal,
                                            committedAporte: committedAporte,
                                            meses: meses,
                                            onMesesChange: setMeses,
                                            onCalculate: handleCalculate
                                        }, void 0, false, {
                                            fileName: "[project]/app/page.tsx",
                                            lineNumber: 237,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/page.tsx",
                                    lineNumber: 233,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                            className: "text-xs font-semibold text-[#4a4a5e] uppercase tracking-widest mb-3",
                                            children: "Taxas e parâmetros"
                                        }, void 0, false, {
                                            fileName: "[project]/app/page.tsx",
                                            lineNumber: 248,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$RatesPanel$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                            rates: rates,
                                            loading: ratesLoading,
                                            userConfig: userConfig,
                                            onUserConfigChange: setUserConfig
                                        }, void 0, false, {
                                            fileName: "[project]/app/page.tsx",
                                            lineNumber: 251,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/page.tsx",
                                    lineNumber: 247,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/page.tsx",
                            lineNumber: 224,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-center justify-between flex-wrap gap-3 mb-6 p-4 bg-[#16161f] border border-[#1e1e2e] rounded-2xl",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-xs font-semibold text-[#4a4a5e] uppercase tracking-widest mb-0.5",
                                                    children: "Perspectiva de visualização"
                                                }, void 0, false, {
                                                    fileName: "[project]/app/page.tsx",
                                                    lineNumber: 264,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-[11px] text-[#3a3a5e]",
                                                    children: "Altera como os percentuais são exibidos nos cards"
                                                }, void 0, false, {
                                                    fileName: "[project]/app/page.tsx",
                                                    lineNumber: 267,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/page.tsx",
                                            lineNumber: 263,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$PeriodToggle$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                            value: periodUnit,
                                            onChange: setPeriodUnit
                                        }, void 0, false, {
                                            fileName: "[project]/app/page.tsx",
                                            lineNumber: 271,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/page.tsx",
                                    lineNumber: 262,
                                    columnNumber: 13
                                }, this),
                                isEmpty && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "text-center py-20",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "text-5xl mb-4",
                                            children: "💰"
                                        }, void 0, false, {
                                            fileName: "[project]/app/page.tsx",
                                            lineNumber: 276,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-[#4a4a5e] text-lg font-semibold",
                                            children: "Digite um valor e clique em Calcular"
                                        }, void 0, false, {
                                            fileName: "[project]/app/page.tsx",
                                            lineNumber: 277,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-[#3a3a5e] text-sm mt-2",
                                            children: "Compare 18 opções de investimento"
                                        }, void 0, false, {
                                            fileName: "[project]/app/page.tsx",
                                            lineNumber: 280,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/page.tsx",
                                    lineNumber: 275,
                                    columnNumber: 15
                                }, this),
                                !isEmpty && sortedResults.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 mb-8",
                                            children: sortedResults.map((result, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ResultCard$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                    result: result,
                                                    periodUnit: periodUnit,
                                                    rank: i + 1
                                                }, result.config.id, false, {
                                                    fileName: "[project]/app/page.tsx",
                                                    lineNumber: 290,
                                                    columnNumber: 21
                                                }, this))
                                        }, void 0, false, {
                                            fileName: "[project]/app/page.tsx",
                                            lineNumber: 288,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$SummaryPanel$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                            results: sortedResults,
                                            totalInvestido: totalInvestido
                                        }, void 0, false, {
                                            fileName: "[project]/app/page.tsx",
                                            lineNumber: 298,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/page.tsx",
                            lineNumber: 261,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/page.tsx",
                    lineNumber: 221,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 220,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("footer", {
                className: "border-t border-[#1e1e2e] mt-16 py-8",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "max-w-screen-xl mx-auto px-4 sm:px-6 flex flex-col items-center gap-3",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Logo$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                            size: "sm"
                        }, void 0, false, {
                            fileName: "[project]/app/page.tsx",
                            lineNumber: 307,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-xs text-[#3a3a5e] text-center max-w-lg leading-relaxed",
                            children: [
                                "Ferramenta educacional · Não constitui recomendação de investimento · Taxas via ",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "text-[#4a4a5e]",
                                    children: "BrasilAPI"
                                }, void 0, false, {
                                    fileName: "[project]/app/page.tsx",
                                    lineNumber: 310,
                                    columnNumber: 23
                                }, this),
                                " · Dados históricos de 2025 baseados em fontes públicas"
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/page.tsx",
                            lineNumber: 308,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-[10px] text-[#2a2a3e]",
                            children: [
                                "© ",
                                new Date().getFullYear(),
                                " Rendori"
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/page.tsx",
                            lineNumber: 313,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/page.tsx",
                    lineNumber: 306,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 305,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/page.tsx",
        lineNumber: 117,
        columnNumber: 5
    }, this);
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__9889385f._.js.map