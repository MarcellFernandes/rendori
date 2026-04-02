# Como interpretar os resultados

Referência rápida para entender cada campo exibido nos cards de resultado.

---

## Cabeçalho do card

| Elemento | Descrição |
|---|---|
| Nome do produto | Identificação comercial (ex: "Tesouro Selic") |
| Categoria | Tipo do produto (ex: Tesouro Direto, ETF, Commodity) |
| Perfil de risco | Conservador → Muito Arrojado |
| Badge de tipo | **Projeção** (taxa atual) ou **📅 Histórico [ano]** (dado real) |
| **#1 / #2 / #3** | Ranking pelo valor líquido final |
| 🏆 | Primeiro lugar no ranking |

---

## Linha de período

```
Simulação para  [1 mês]  usando dados reais de 2025
```

Sempre indica exatamente o período simulado. Para projeção, não aparece o ano.

---

## Rentabilidade

| Campo | Descrição |
|---|---|
| **Rentabilidade bruta** | Taxa antes de impostos. Para projeção: % a.a. ou % a.m. conforme o toggle. Para histórico: sempre % a.a. do ano de referência. |
| **Rentabilidade líquida** | Taxa após todos os descontos (IR, IOF, custódia). Reflete o ganho real. |
| **IR (X%)** | Alíquota aplicada e o critério (ex: "22,5% — até 180 dias") |
| **Tributação: Isento de IR** | Produto não paga IR (poupança, LCI/LCA, LIG, debêntures — regras de 2024 e anteriores) |
| **IOF** | Aparece apenas para aplicações de renda fixa com prazo inferior a 30 dias |

---

## Proteção FGC

O **Fundo Garantidor de Créditos** garante até **R$ 250.000 por CPF por instituição financeira** em caso de falência do banco.

- ✓ **Sim** — Poupança, CDB, LCI/LCA, LIG
- ✗ **Não** — Tesouro Direto (garantido pelo governo, não pelo FGC), CRI/CRA, Debêntures, fundos, ETFs, cripto

---

## Fonte e avisos

| Elemento | Descrição |
|---|---|
| **Fonte:** | Para produtos históricos, indica de onde veio o dado (ex: "CEPEA 2025") |
| **⚠ Estimado** | O retorno foi calculado a partir de dados primários (ex: retorno USD × variação cambial) |
| **⚠ Aviso fiscal** | Nota sobre regras tributárias especiais (ex: CRI/CRA pós-2025, PGBL) |

---

## Resumo financeiro

| Campo | Fórmula |
|---|---|
| **Total investido** | Valor inicial + (Aporte mensal × meses) |
| **Valor bruto final** | Montante antes de qualquer imposto |
| **IOF descontado** | Apenas se prazo < 30 dias e produto de renda fixa |
| **IR descontado** | Imposto de Renda calculado sobre o rendimento (ou valor total no caso do PGBL) |
| **Custódia B3** | Taxa de 0,20% a.a. cobrada pelo Tesouro Direto |
| **Valor líquido em X** | Valor bruto − IOF − IR − Custódia |

---

## Destaque verde (ou vermelho)

O bloco no final do card mostra:

```
Valor líquido em [período]
R$ XXX.XXX,XX
+R$ X.XXX,XX em [período]
Rendimento médio por mês: +R$ XX,XX
```

- **Verde** → rendimento positivo
- **Vermelho** → rendimento negativo (possível em ativos históricos em anos de queda)
- **Rendimento médio por mês** → total líquido ÷ número de meses (média, não o rendimento do último mês)

---

## O toggle Mensal / Anual

O toggle no topo do painel direito controla apenas **como os percentuais são exibidos**. Os valores em reais não mudam.

- **Anual** → "10,32% ao ano"
- **Mensal** → "0,82% ao mês"

Ambos representam a mesma taxa, apenas convertidas entre si por capitalização composta.
