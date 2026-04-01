// ============================================================
// app/api/taxas/route.ts — Fetch de taxas via BrasilAPI (server-side)
// ============================================================
// Endpoint: https://brasilapi.com.br/api/taxas/v1
// Retorna array: [{ nome: "Selic", valor: 15 }, { nome: "CDI", valor: 14.9 }, ...]
// Cache: 1 hora (revalidate = 3600 segundos)
// ============================================================

import { NextResponse } from 'next/server'

// force-dynamic: rota executa a cada requisição, sem cache estático
// Isso garante que se a API falhar (sem internet), o fallback vermelho aparece
export const dynamic = 'force-dynamic'

const FALLBACK = {
  selic: 15.0,
  ipca: 4.5,
  cdi: 14.9,
  poupanca: 10.5,
}

interface TaxasResponse {
  selic: number
  ipca: number
  cdi: number
  poupanca: number
  source: 'api' | 'fallback'
  fetchedAt: string
}

interface BrasilAPITaxa {
  nome: string
  valor: number
}

export async function GET(): Promise<NextResponse<TaxasResponse>> {
  try {
    const res = await fetch('https://brasilapi.com.br/api/taxas/v1', {
      cache: 'no-store', // sem cache — tenta a API real a cada vez
    })

    if (!res.ok) throw new Error(`BrasilAPI status ${res.status}`)

    const data: BrasilAPITaxa[] = await res.json()

    // Extrai por nome (case-insensitive)
    const find = (nome: string) =>
      data.find((t) => t.nome.toLowerCase() === nome.toLowerCase())?.valor

    const selic = find('selic')
    const cdi   = find('cdi')
    const ipca  = find('ipca')

    if (selic == null || isNaN(selic)) throw new Error('Selic não encontrada na resposta')

    const selicVal   = parseFloat(selic.toFixed(2))
    const cdiVal     = cdi != null ? parseFloat(cdi.toFixed(2)) : parseFloat((selicVal - 0.1).toFixed(2))
    const ipcaVal    = ipca != null ? parseFloat(ipca.toFixed(2)) : FALLBACK.ipca
    const poupanca   = selicVal > 8.5 ? selicVal * 0.70 : 6.17

    return NextResponse.json({
      selic: selicVal,
      cdi: cdiVal,
      ipca: ipcaVal,
      poupanca: parseFloat(poupanca.toFixed(2)),
      source: 'api',
      fetchedAt: new Date().toISOString(),
    })
  } catch {
    const cdi      = FALLBACK.selic - 0.1
    const poupanca = FALLBACK.selic > 8.5 ? FALLBACK.selic * 0.70 : 6.17

    return NextResponse.json({
      ...FALLBACK,
      cdi,
      poupanca,
      source: 'fallback',
      fetchedAt: new Date().toISOString(),
    })
  }
}
