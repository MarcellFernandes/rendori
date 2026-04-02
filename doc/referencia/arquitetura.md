# Arquitetura do código

Mapa da estrutura do projeto e do fluxo de dados.

---

## Estrutura de pastas

```
RendOri/
├── app/
│   ├── api/taxas/route.ts     # Endpoint server-side que busca taxas da BrasilAPI
│   ├── layout.tsx             # Layout raiz: fontes, metadata, ThemeProvider
│   ├── page.tsx               # Página principal — estado global e composição
│   └── globals.css            # Design tokens, componentes CSS, light mode
├── components/
│   ├── InputPanel.tsx         # Campos de valor, slider de período, botão Calcular
│   ├── RatesPanel.tsx         # Painel de taxas e parâmetros configuráveis
│   ├── ResultCard.tsx         # Card individual de um produto
│   ├── SummaryPanel.tsx       # Painel de resumo geral (totais, médias)
│   ├── ModeToggle.tsx         # Toggle Único / Recorrente
│   ├── PeriodToggle.tsx       # Toggle Mensal / Anual
│   ├── YearSelector.tsx       # Seletor de ano histórico (2020–2025)
│   ├── ThemeProvider.tsx      # Contexto de tema dark/light + localStorage
│   ├── ThemeToggle.tsx        # Botão ☀️/🌙 no header
│   └── Logo.tsx               # Logotipo Rendori
├── lib/
│   ├── types.ts               # Interfaces TypeScript globais
│   ├── calculations.ts        # Funções puras de cálculo financeiro
│   ├── historicalData.ts      # Dados históricos 2020–2025 + catálogo de produtos
│   └── productInfo.ts         # Textos educativos por produto
└── doc/                       # Esta documentação
```

---

## Fluxo de dados

```
BrasilAPI
    ↓ fetch (server-side)
app/api/taxas/route.ts
    ↓ JSON
page.tsx (useEffect)
    ↓ setRates()
[rates: MarketRates]
    ↓
calcularTodosProdutos(input, rates, userConfig, anoHistorico)
    ↓
[results: ProductResult[]]
    ↓ sort por valorLiquido
ResultCard × N
```

---

## Estado em `page.tsx`

Todo o estado da aplicação vive em `page.tsx`. Não há gerenciador de estado externo (Redux, Zustand, etc).

| Estado | Tipo | Descrição |
|---|---|---|
| `mode` | `'unico' \| 'recorrente'` | Modo de aporte |
| `periodUnit` | `'mensal' \| 'anual'` | Exibição dos percentuais |
| `anoHistorico` | `number` | Ano selecionado (2020–2025) |
| `meses` | `number` | Período em meses (slider) |
| `committedPrincipal` | `number` | Valor inicial confirmado (ao clicar Calcular) |
| `committedAporte` | `number` | Aporte mensal confirmado |
| `rates` | `MarketRates \| null` | Taxas carregadas da API |
| `ratesLoading` | `boolean` | Estado de loading das taxas |
| `userConfig` | `UserRateConfig` | Todos os parâmetros configuráveis pelo usuário |

### Valores "committed" vs. valores "raw"

O `InputPanel` mantém estado local de digitação (`rawPrincipal`, `rawAporte`). O cálculo só é disparado quando o usuário clica em **Calcular** ou pressiona **Enter**, que atualiza `committedPrincipal` e `committedAporte` em `page.tsx`. Isso evita recalcular a cada tecla digitada.

---

## Camada de cálculo (`lib/calculations.ts`)

Todas as funções são **puras** — sem efeitos colaterais, sem acesso a estado externo, sem chamadas de API. Recebem parâmetros e retornam valores.

| Função | Descrição |
|---|---|
| `anualizarParaMensal(pct)` | Converte taxa anual para mensal |
| `mensalParaAnual(i)` | Converte taxa mensal para anual |
| `calcularIOF(rendimento, meses)` | IOF sobre rendimento de renda fixa |
| `aliquotaIRRendaFixa(dias)` | Alíquota IR regressiva para renda fixa |
| `aliquotaIRVariavel(id, rend)` | Alíquota IR para renda variável |
| `aliquotaIRPrevidencia(meses)` | Alíquota IR regressiva para PGBL/VGBL |
| `calcularAporteUnico(PV, i, n)` | Montante aporte único |
| `calcularAportesRecorrentes(PV, PMT, i, n)` | Montante aportes recorrentes |
| `resolverTaxaBruta(id, rates, config)` | Deriva taxa bruta por produto |
| `calcularProjecao(input, config, taxa)` | Cálculo completo de renda fixa |
| `calcularHistorico(input, config, retorno)` | Cálculo completo de histórico |
| `calcularTodosProdutos(input, rates, config, ano)` | Dispatcher principal |

---

## Theming

O tema é gerenciado por `ThemeProvider` (contexto React) que:
1. Lê `localStorage.getItem('rendori-theme')` na montagem
2. Aplica `data-theme="dark"` ou `data-theme="light"` no `<html>`
3. Salva a preferência no `localStorage` ao mudar

O CSS em `globals.css` usa seletores `[data-theme="light"]` para sobrescrever as cores do dark mode. Não há biblioteca de theming externa.

---

## Dados históricos (`lib/historicalData.ts`)

Estrutura principal:

```typescript
HISTORICAL_DATA: Record<number, Record<string, HistoricalAsset>>
// ano → id_produto → { retornoAnual, fonte, estimado, categoria }
```

`HISTORICAL_2025` é um alias de `HISTORICAL_DATA[2025]` mantido por compatibilidade com o `RatesPanel`.

O `PRODUCT_CATALOG` define todos os produtos, seus metadados e o tipo de cálculo (`'projecao'` ou `'historico'`).
