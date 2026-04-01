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
        retornoAnual: 0.2158,
        fonte: 'Ibovespa — B3 2025 (jan–dez)',
        categoria: 'ETF'
    },
    'ivvb11': {
        retornoAnual: 0.075,
        fonte: 'S&P 500 em BRL — estimado 2025 (S&P +25% USD, dólar −14%)',
        categoria: 'ETF',
        estimado: true
    },
    'fiis': {
        retornoAnual: 0.183,
        fonte: 'IFIX — B3 2025 (jan–dez)',
        categoria: 'Renda Variável'
    },
    'acoes-br': {
        retornoAnual: 0.15,
        fonte: 'Basket PETR4/VALE3/ITUB4 — média ponderada 2025',
        categoria: 'Renda Variável',
        estimado: true
    },
    'ouro': {
        retornoAnual: 0.4719,
        fonte: 'Ouro BRL — B3/XAUUSD×USDBRL 2025',
        categoria: 'Commodity'
    },
    'boi-gordo': {
        retornoAnual: 0.106,
        fonte: 'Boi Gordo — CEPEA/IBGE 2025',
        categoria: 'Commodity'
    },
    'soja': {
        retornoAnual: 0.126,
        fonte: 'Soja Paranaguá PR — CEPEA 2025',
        categoria: 'Commodity'
    },
    'petroleo': {
        retornoAnual: -0.145,
        fonte: 'Petróleo Brent BRL — 2025 (Brent USD −14.5%)',
        categoria: 'Commodity'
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
    // IR
    const aliqIR = config.isIsento ? 0 : aliquotaIRRendaFixa(dias);
    const ir = rendimentoAposIOF * aliqIR;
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
                                label: "CRI/CRA % CDI",
                                sublabel: "Percentual do CDI para CRI/CRA",
                                value: userConfig.criPctCDI,
                                unit: "% CDI",
                                onValueChange: (v)=>set('criPctCDI', v)
                            }, void 0, false, {
                                fileName: "[project]/components/RatesPanel.tsx",
                                lineNumber: 198,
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
                                lineNumber: 199,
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
                                lineNumber: 200,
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
                                lineNumber: 201,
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
                                lineNumber: 202,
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
                                lineNumber: 213,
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
                                        lineNumber: 217,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-[#4a4a5e] text-xs",
                                        children: collapsed.historico ? '▼' : '▲'
                                    }, void 0, false, {
                                        fileName: "[project]/components/RatesPanel.tsx",
                                        lineNumber: 218,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/RatesPanel.tsx",
                                lineNumber: 216,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/RatesPanel.tsx",
                        lineNumber: 209,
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
                                lineNumber: 223,
                                columnNumber: 13
                            }, this),
                            Object.entries(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$historicalData$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["HISTORICAL_2025"]).map(([id, data])=>{
                                const currentVal = userConfig.historico[id] !== undefined ? userConfig.historico[id] : data.retornoAnual * 100;
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(RateRow, {
                                    label: id === 'bova11' ? 'BOVA11 (Ibovespa)' : id === 'ivvb11' ? 'IVVB11 (S&P 500 BRL)' : id === 'fiis' ? 'FIIs — IFIX' : id === 'acoes-br' ? 'Ações BR (basket)' : id === 'ouro' ? 'Ouro' : id === 'boi-gordo' ? 'Boi Gordo' : id === 'soja' ? 'Soja' : 'Petróleo (Brent)',
                                    sublabel: data.fonte,
                                    value: currentVal,
                                    unit: "% a.a.",
                                    source: data.estimado ? 'fallback' : 'manual',
                                    color: data.estimado ? 'amber' : 'default',
                                    onValueChange: (v)=>setHistorico(id, v)
                                }, id, false, {
                                    fileName: "[project]/components/RatesPanel.tsx",
                                    lineNumber: 231,
                                    columnNumber: 17
                                }, this);
                            })
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/RatesPanel.tsx",
                        lineNumber: 222,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/RatesPanel.tsx",
                lineNumber: 208,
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
                lineNumber: 256,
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
"[project]/components/ResultCard.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ResultCard
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
'use client';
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
                lineNumber: 60,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: `font-mono-financial text-sm font-semibold ${highlight ? 'text-[#c8f064] text-base' : danger ? 'text-[#ef4444]' : dim ? 'text-[#4a4a5e]' : 'text-[#f0f0f0]'}`,
                children: value
            }, void 0, false, {
                fileName: "[project]/components/ResultCard.tsx",
                lineNumber: 61,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/ResultCard.tsx",
        lineNumber: 59,
        columnNumber: 5
    }, this);
}
function ResultCard({ result, periodUnit, rank, isEmpty }) {
    const { config } = result;
    const isHistorico = config.calcType === 'historico2025';
    const isNegative = result.rendimentoLiquido < 0;
    const liqAnimate = useNumAnimate(result.valorLiquido);
    const rendAnimate = useNumAnimate(result.rendimentoLiquido);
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
                                lineNumber: 110,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-xs text-[#4a4a5e]",
                                children: config.categoria
                            }, void 0, false, {
                                fileName: "[project]/components/ResultCard.tsx",
                                lineNumber: 111,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/ResultCard.tsx",
                        lineNumber: 109,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/components/ResultCard.tsx",
                    lineNumber: 108,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "text-center py-8 text-[#3a3a5e] text-sm",
                    children: "Digite um valor acima para ver a simulação"
                }, void 0, false, {
                    fileName: "[project]/components/ResultCard.tsx",
                    lineNumber: 114,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/ResultCard.tsx",
            lineNumber: 107,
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
                                        lineNumber: 127,
                                        columnNumber: 28
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        className: "font-bold text-[#f0f0f0] text-base leading-tight",
                                        children: config.nome
                                    }, void 0, false, {
                                        fileName: "[project]/components/ResultCard.tsx",
                                        lineNumber: 128,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/ResultCard.tsx",
                                lineNumber: 126,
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
                                        lineNumber: 131,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: `text-[11px] px-2 py-0.5 rounded-full border font-semibold ${RISK_LABELS[config.perfil].color}`,
                                        children: RISK_LABELS[config.perfil].label
                                    }, void 0, false, {
                                        fileName: "[project]/components/ResultCard.tsx",
                                        lineNumber: 134,
                                        columnNumber: 13
                                    }, this),
                                    isHistorico ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-[11px] px-2 py-0.5 rounded-full bg-[rgba(240,192,64,0.1)] text-[#f0c040] border border-[rgba(240,192,64,0.25)] font-semibold",
                                        children: "📅 Histórico 2025"
                                    }, void 0, false, {
                                        fileName: "[project]/components/ResultCard.tsx",
                                        lineNumber: 138,
                                        columnNumber: 15
                                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-[11px] px-2 py-0.5 rounded-full bg-[rgba(200,240,100,0.1)] text-[#c8f064] border border-[rgba(200,240,100,0.2)] font-semibold",
                                        children: periodUnit === 'mensal' ? 'ao mês' : 'ao ano'
                                    }, void 0, false, {
                                        fileName: "[project]/components/ResultCard.tsx",
                                        lineNumber: 142,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/ResultCard.tsx",
                                lineNumber: 130,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/ResultCard.tsx",
                        lineNumber: 125,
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
                        lineNumber: 151,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/ResultCard.tsx",
                lineNumber: 124,
                columnNumber: 7
            }, this),
            isHistorico && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "text-[11px] text-[#4a4a5e] mb-3 leading-snug",
                children: "Se você tivesse investido em jan/2025, ao final do ano teria:"
            }, void 0, false, {
                fileName: "[project]/components/ResultCard.tsx",
                lineNumber: 159,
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
                        lineNumber: 166,
                        columnNumber: 9
                    }, this),
                    !config.isIsento && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(MetricRow, {
                        label: "Rentabilidade líquida",
                        value: isNegative ? '—' : taxaDisplay
                    }, void 0, false, {
                        fileName: "[project]/components/ResultCard.tsx",
                        lineNumber: 168,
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
                                lineNumber: 175,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-[11px] px-2 py-0.5 rounded-full bg-[rgba(34,197,94,0.12)] text-[#22c55e] border border-[rgba(34,197,94,0.25)] font-semibold",
                                children: "Isento de IR"
                            }, void 0, false, {
                                fileName: "[project]/components/ResultCard.tsx",
                                lineNumber: 176,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/ResultCard.tsx",
                        lineNumber: 174,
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
                                lineNumber: 183,
                                columnNumber: 13
                            }, this),
                            result.iof > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(MetricRow, {
                                label: "IOF",
                                value: formatBRL(result.iof),
                                danger: true,
                                dim: true
                            }, void 0, false, {
                                fileName: "[project]/components/ResultCard.tsx",
                                lineNumber: 194,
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
                        lineNumber: 199,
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
                                lineNumber: 207,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: `text-xs font-semibold ${config.fgcProtected ? 'text-[#22c55e]' : 'text-[#4a4a5e]'}`,
                                children: config.fgcProtected ? '✓ Sim (até R$ 250 mil)' : '✗ Não'
                            }, void 0, false, {
                                fileName: "[project]/components/ResultCard.tsx",
                                lineNumber: 208,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/ResultCard.tsx",
                        lineNumber: 206,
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
                        lineNumber: 214,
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
                        lineNumber: 217,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/ResultCard.tsx",
                lineNumber: 165,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "border-t border-[#1a1a28] mb-3"
            }, void 0, false, {
                fileName: "[project]/components/ResultCard.tsx",
                lineNumber: 222,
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
                        lineNumber: 226,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(MetricRow, {
                        label: "Valor bruto final",
                        value: formatBRL(result.valorBruto)
                    }, void 0, false, {
                        fileName: "[project]/components/ResultCard.tsx",
                        lineNumber: 227,
                        columnNumber: 9
                    }, this),
                    result.iof > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(MetricRow, {
                        label: "IOF",
                        value: `− ${formatBRL(result.iof)}`,
                        danger: true
                    }, void 0, false, {
                        fileName: "[project]/components/ResultCard.tsx",
                        lineNumber: 229,
                        columnNumber: 11
                    }, this),
                    result.ir > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(MetricRow, {
                        label: "IR descontado",
                        value: `− ${formatBRL(result.ir)}`,
                        danger: true
                    }, void 0, false, {
                        fileName: "[project]/components/ResultCard.tsx",
                        lineNumber: 232,
                        columnNumber: 11
                    }, this),
                    result.custodia !== undefined && result.custodia > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(MetricRow, {
                        label: "Custódia B3 (0,20% a.a.)",
                        value: `− ${formatBRL(result.custodia)}`,
                        danger: true
                    }, void 0, false, {
                        fileName: "[project]/components/ResultCard.tsx",
                        lineNumber: 235,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/ResultCard.tsx",
                lineNumber: 225,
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
                            lineNumber: 242,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/ResultCard.tsx",
                        lineNumber: 241,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: `font-mono-financial text-2xl font-bold ${liqAnimate} ${isNegative ? 'text-[#ef4444]' : 'text-[#c8f064]'}`,
                        children: formatBRL(result.valorLiquido)
                    }, void 0, false, {
                        fileName: "[project]/components/ResultCard.tsx",
                        lineNumber: 246,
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
                                lineNumber: 251,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/ResultCard.tsx",
                        lineNumber: 249,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/ResultCard.tsx",
                lineNumber: 240,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/ResultCard.tsx",
        lineNumber: 122,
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
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                        className: "text-xl font-extrabold text-[#f0f0f0] tracking-tight",
                                        style: {
                                            fontFamily: 'var(--font-syne)'
                                        },
                                        children: [
                                            "Calculadora de ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-[#c8f064]",
                                                children: "Investimentos"
                                            }, void 0, false, {
                                                fileName: "[project]/app/page.tsx",
                                                lineNumber: 123,
                                                columnNumber: 30
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 119,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-xs text-[#4a4a5e] mt-0.5",
                                        children: "18 produtos · taxas ao vivo · dados históricos de 2025"
                                    }, void 0, false, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 125,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/page.tsx",
                                lineNumber: 118,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-1.5 text-xs shrink-0",
                                children: ratesLoading ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "text-[#4a4a5e] text-[11px]",
                                    children: "Carregando taxas…"
                                }, void 0, false, {
                                    fileName: "[project]/app/page.tsx",
                                    lineNumber: 132,
                                    columnNumber: 15
                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: `w-2 h-2 rounded-full shrink-0 ${effectiveRates.source === 'api' ? 'bg-[#22c55e] shadow-[0_0_6px_rgba(34,197,94,0.6)]' : 'bg-[#ef4444] shadow-[0_0_6px_rgba(239,68,68,0.6)]'}`
                                        }, void 0, false, {
                                            fileName: "[project]/app/page.tsx",
                                            lineNumber: 135,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: `font-semibold text-[11px] ${effectiveRates.source === 'api' ? 'text-[#22c55e]' : 'text-[#ef4444]'}`,
                                            children: effectiveRates.source === 'api' ? 'API ao vivo' : 'Valor local'
                                        }, void 0, false, {
                                            fileName: "[project]/app/page.tsx",
                                            lineNumber: 140,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true)
                            }, void 0, false, {
                                fileName: "[project]/app/page.tsx",
                                lineNumber: 130,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 117,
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
                                        lineNumber: 156,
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
                                                lineNumber: 180,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-[#6b7280] text-[11px] font-medium",
                                                children: label
                                            }, void 0, false, {
                                                fileName: "[project]/app/page.tsx",
                                                lineNumber: 185,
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
                                                lineNumber: 186,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, label, true, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 168,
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
                                    lineNumber: 201,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/page.tsx",
                            lineNumber: 152,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 151,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 115,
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
                                            lineNumber: 218,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ModeToggle$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                            value: mode,
                                            onChange: handleModeChange
                                        }, void 0, false, {
                                            fileName: "[project]/app/page.tsx",
                                            lineNumber: 221,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/page.tsx",
                                    lineNumber: 217,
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
                                            lineNumber: 225,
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
                                            lineNumber: 228,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/page.tsx",
                                    lineNumber: 224,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                            className: "text-xs font-semibold text-[#4a4a5e] uppercase tracking-widest mb-3",
                                            children: "Taxas e parâmetros"
                                        }, void 0, false, {
                                            fileName: "[project]/app/page.tsx",
                                            lineNumber: 239,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$RatesPanel$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                            rates: rates,
                                            loading: ratesLoading,
                                            userConfig: userConfig,
                                            onUserConfigChange: setUserConfig
                                        }, void 0, false, {
                                            fileName: "[project]/app/page.tsx",
                                            lineNumber: 242,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/page.tsx",
                                    lineNumber: 238,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/page.tsx",
                            lineNumber: 215,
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
                                                    lineNumber: 255,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-[11px] text-[#3a3a5e]",
                                                    children: "Altera como os percentuais são exibidos nos cards"
                                                }, void 0, false, {
                                                    fileName: "[project]/app/page.tsx",
                                                    lineNumber: 258,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/page.tsx",
                                            lineNumber: 254,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$PeriodToggle$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                            value: periodUnit,
                                            onChange: setPeriodUnit
                                        }, void 0, false, {
                                            fileName: "[project]/app/page.tsx",
                                            lineNumber: 262,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/page.tsx",
                                    lineNumber: 253,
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
                                            lineNumber: 267,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-[#4a4a5e] text-lg font-semibold",
                                            children: "Digite um valor e clique em Calcular"
                                        }, void 0, false, {
                                            fileName: "[project]/app/page.tsx",
                                            lineNumber: 268,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-[#3a3a5e] text-sm mt-2",
                                            children: "Compare 18 opções de investimento"
                                        }, void 0, false, {
                                            fileName: "[project]/app/page.tsx",
                                            lineNumber: 271,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/page.tsx",
                                    lineNumber: 266,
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
                                                    lineNumber: 281,
                                                    columnNumber: 21
                                                }, this))
                                        }, void 0, false, {
                                            fileName: "[project]/app/page.tsx",
                                            lineNumber: 279,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$SummaryPanel$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                            results: sortedResults,
                                            totalInvestido: totalInvestido
                                        }, void 0, false, {
                                            fileName: "[project]/app/page.tsx",
                                            lineNumber: 289,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/page.tsx",
                            lineNumber: 252,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/page.tsx",
                    lineNumber: 212,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 211,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("footer", {
                className: "border-t border-[#1e1e2e] mt-16 py-6 text-center",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "text-xs text-[#3a3a5e]",
                    children: [
                        "Calculadora educacional · Não constitui recomendação de investimento · Taxas de mercado via ",
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "text-[#4a4a5e]",
                            children: "BrasilAPI"
                        }, void 0, false, {
                            fileName: "[project]/app/page.tsx",
                            lineNumber: 299,
                            columnNumber: 32
                        }, this),
                        ' · ',
                        "Dados históricos de 2025 baseados em fontes públicas"
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/page.tsx",
                    lineNumber: 297,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 296,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/page.tsx",
        lineNumber: 113,
        columnNumber: 5
    }, this);
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__986f1ad4._.js.map