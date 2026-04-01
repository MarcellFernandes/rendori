module.exports = [
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[project]/app/api/taxas/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GET",
    ()=>GET,
    "dynamic",
    ()=>dynamic
]);
// ============================================================
// app/api/taxas/route.ts — Fetch de taxas via BrasilAPI (server-side)
// ============================================================
// Endpoint: https://brasilapi.com.br/api/taxas/v1
// Retorna array: [{ nome: "Selic", valor: 15 }, { nome: "CDI", valor: 14.9 }, ...]
// Cache: 1 hora (revalidate = 3600 segundos)
// ============================================================
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
;
const dynamic = 'force-dynamic';
const FALLBACK = {
    selic: 15.0,
    ipca: 4.5,
    cdi: 14.9,
    poupanca: 10.5
};
async function GET() {
    try {
        const res = await fetch('https://brasilapi.com.br/api/taxas/v1', {
            cache: 'no-store'
        });
        if (!res.ok) throw new Error(`BrasilAPI status ${res.status}`);
        const data = await res.json();
        // Extrai por nome (case-insensitive)
        const find = (nome)=>data.find((t)=>t.nome.toLowerCase() === nome.toLowerCase())?.valor;
        const selic = find('selic');
        const cdi = find('cdi');
        const ipca = find('ipca');
        if (selic == null || isNaN(selic)) throw new Error('Selic não encontrada na resposta');
        const selicVal = parseFloat(selic.toFixed(2));
        const cdiVal = cdi != null ? parseFloat(cdi.toFixed(2)) : parseFloat((selicVal - 0.1).toFixed(2));
        const ipcaVal = ipca != null ? parseFloat(ipca.toFixed(2)) : FALLBACK.ipca;
        const poupanca = selicVal > 8.5 ? selicVal * 0.70 : 6.17;
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            selic: selicVal,
            cdi: cdiVal,
            ipca: ipcaVal,
            poupanca: parseFloat(poupanca.toFixed(2)),
            source: 'api',
            fetchedAt: new Date().toISOString()
        });
    } catch  {
        const cdi = FALLBACK.selic - 0.1;
        const poupanca = FALLBACK.selic > 8.5 ? FALLBACK.selic * 0.70 : 6.17;
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            ...FALLBACK,
            cdi,
            poupanca,
            source: 'fallback',
            fetchedAt: new Date().toISOString()
        });
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__48462507._.js.map