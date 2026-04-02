# Fórmulas e metodologia de cálculo

Documentação técnica das fórmulas usadas em `lib/calculations.ts`.

---

## Conversão de taxas

**Anual para mensal (capitalização composta):**
```
i_mensal = (1 + i_anual)^(1/12) − 1
```

**Mensal para anual:**
```
i_anual = (1 + i_mensal)^12 − 1
```

O Rendori usa sempre capitalização composta. Taxas nominais simples não são utilizadas.

---

## Montante — Projeção

**Aporte único:**
```
M = PV × (1 + i)^n
```

**Aportes recorrentes:**
```
M = PV × (1 + i)^n + PMT × ((1 + i)^n − 1) / i
```

Onde:
- `PV` = valor inicial (principal)
- `PMT` = aporte mensal
- `i` = taxa mensal equivalente
- `n` = número de meses

---

## Montante — Histórico

O retorno anual é convertido para o período usando capitalização composta:

```
retornoNoPeriodo = (1 + retornoAnual)^(meses/12) − 1
```

**Aporte único:**
```
M = PV × (1 + retornoNoPeriodo)
```

**Aportes recorrentes:** cada aporte `i` fica investido pelos meses restantes:
```
M = PV × (1 + retornoAnual)^(meses/12) + Σ [PMT × (1 + retornoAnual)^((meses − i)/12)]
  para i de 0 até meses−1
```

Para períodos maiores que 12 meses, o retorno anual é composto repetidamente. O card exibe um aviso de hipótese educacional.

---

## IOF — Imposto sobre Operações Financeiras

Aplica-se apenas a produtos de renda fixa tributados, para resgates em menos de 30 dias.

| Dia | Alíquota sobre o rendimento |
|---|---|
| 1 | 96% |
| 2 | 93% |
| ... | ... |
| 29 | 9% |
| 30+ | 0% |

A tabela completa segue o Decreto 6.306/2007. O cálculo:
```
IOF = rendimentoBruto × aliquotaIOF[dia]
```

O dia é calculado como `meses × 30` (arredondado).

---

## IR — Imposto de Renda

### Renda fixa (tabela regressiva)

| Prazo | Alíquota |
|---|---|
| Até 180 dias | 22,5% |
| 181 a 360 dias | 20,0% |
| 361 a 720 dias | 17,5% |
| Acima de 720 dias | 15,0% |

```
IR = (rendimentoBruto − IOF) × aliquotaIR
valorLiquido = valorBruto − IOF − IR
```

### Renda variável (taxa fixa)

```
IR = rendimentoBruto × 0,15    (geral)
IR = rendimentoBruto × 0,20    (FIIs)
IR = 0                          (rendimento ≤ 0)
```

### Previdência privada (tabela regressiva especial)

| Prazo de acumulação | Alíquota |
|---|---|
| Menos de 2 anos | 35% |
| 2 a 4 anos | 30% |
| 4 a 6 anos | 25% |
| 6 a 8 anos | 20% |
| 8 a 10 anos | 15% |
| Acima de 10 anos | 10% |

**PGBL:** IR incide sobre o valor bruto total (principal + ganho).
**VGBL:** IR incide apenas sobre o ganho.

---

## Custódia B3 (Tesouro Direto)

Taxa de 0,20% ao ano, cobrada pelo Tesouro Direto sobre o valor do título. Aproximada como:

```
custódia = ((PV + valorBruto) / 2) × 0,002 × (meses / 12)
```

Usa a média entre o valor inicial e o valor final como base. É uma aproximação conservadora — o valor real varia diariamente.

---

## Taxa de derivação do CDI

O CDI é sempre calculado como `Selic − 0,10%`. Não é carregado separadamente da API.

---

## Taxa líquida equivalente

Após calcular o valor líquido, o sistema deriva a taxa equivalente para exibição:

```
taxaLiquidaAnual = (valorLiquido / totalInvestido)^(12/meses) − 1   [em decimal]
taxaLiquidaMensal = (1 + taxaLiquidaAnual)^(1/12) − 1
```

Isso garante que a taxa exibida seja matematicamente consistente com os valores em reais mostrados no card — 7,66% ao mês de R$ 100.000 é exatamente R$ 7.660.

---

## Poupança — regra especial

```
se Selic > 8,5%:  taxaBruta = Selic × 0,70
senão:            taxaBruta = 6,17%  (≈ 0,5%/mês + TR ≈ 0)
```

A poupança é isenta de IR e IOF.
