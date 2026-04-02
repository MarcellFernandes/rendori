# Rendori — Calculadora de Investimentos

Compare mais de 30 produtos de investimento lado a lado, com taxas de mercado em tempo real e dados históricos de 2020 a 2025.

---

## O que faz

- **Projeção de renda fixa** — Poupança, Tesouro Direto, CDB, LCI/LCA, CRI/CRA, Debêntures, LIG, Letra Financeira, Fundos DI, PGBL, VGBL, COE
- **Histórico de renda variável** — BOVA11, IVVB11, FIIs, Ações BR, BDRs, Imóvel (FipeZap)
- **Histórico de commodities** — Ouro, Boi Gordo, Soja, Petróleo Brent, Café Arábica, Milho, Açúcar
- **Histórico de criptomoedas** — Bitcoin, Ethereum
- Selecione qualquer ano de **2020 a 2025** para ver como cada ativo se comportou naquele período
- Taxas ao vivo via **BrasilAPI** (Selic, CDI, IPCA, Poupança) com fallback automático
- Cálculo correto de **IR regressivo, IOF, custódia B3 e isenções**
- Modos **aporte único** e **aportes mensais recorrentes**
- Dark mode e light mode

---

## Rodando localmente

**Pré-requisitos:** Node.js 18+ e npm

```bash
# 1. Instalar dependências
npm install

# 2. Iniciar em modo desenvolvimento
npm run dev

# 3. Abrir no navegador
# http://localhost:3000
```

---

## Scripts disponíveis

| Comando | O que faz |
|---|---|
| `npm run dev` | Servidor de desenvolvimento com hot reload |
| `npm run build` | Compila para produção |
| `npm run start` | Inicia o servidor de produção (requer build) |

---

## Stack

- **Next.js 16** (App Router)
- **React 19** + **TypeScript 5**
- **Tailwind CSS v4**
- **BrasilAPI** — taxas de mercado públicas e gratuitas

---

> Ferramenta educacional. Não constitui recomendação de investimento.
> Retornos passados não garantem retornos futuros.
