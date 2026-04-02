# Tutorial: comparando investimentos

Neste tutorial você vai simular R$ 50.000 por 3 anos nos modos histórico e projeção, aprender a usar o seletor de ano e entender o que os rankings revelam.

**O que você vai aprender:**
- A diferença entre cards de Projeção e Histórico
- Como o ano selecionado muda os resultados de renda variável
- Por que produtos isentos de IR às vezes perdem para tributados

---

## Passo 1 — Configure a simulação

1. No campo **Valor inicial**, digite `50000`
2. No slider, selecione **3 anos**
3. Clique em **⚡ Calcular**

Os resultados aparecem ordenados do maior para o menor rendimento líquido.

---

## Passo 2 — Identifique os dois tipos de card

Cada card tem um badge colorido:

- **Projeção** (verde) — calculado com taxas atuais de mercado. Representa o que *deve acontecer* se as taxas se mantiverem.
- **📅 Histórico [ano]** (âmbar) — calculado com dados reais daquele ano. Representa o que *aconteceu de fato*.

Produtos de renda fixa sempre usam Projeção. Ações, ETFs, commodities e cripto sempre usam Histórico.

---

## Passo 3 — Mude o ano histórico

No painel esquerdo, localize a seção **Ano de referência histórica**. Você verá seis botões: 2020, 2021, 2022, 2023, 2024, 2025.

**Experimente 2021:**

Clique em **2021**. Os cards históricos atualizam imediatamente. Veja o contexto do ano que aparece abaixo dos botões: *"Commodities explodem · juros sobem"*.

Observe o **Petróleo Brent**: em 2021 ele rendeu aproximadamente +61% em BRL. Isso aconteceu porque o Brent subiu 50% em USD (recuperação pós-COVID) e o dólar subiu 7% contra o real.

**Experimente 2022:**

Clique em **2022**. O contexto muda para *"Bear cripto · inflação global"*. Agora o Bitcoin aparece com -67% e o Ethereum com -70%. Esses foram anos de forte destruição de valor para criptomoedas.

**Experimente 2020:**

Contexto: *"Pandemia · dólar dispara +29%"*. O IVVB11 (S&P 500 em BRL) aparece com +53% — não porque o S&P 500 subiu muito em dólares, mas porque o dólar valorizou 29% contra o real, amplificando o ganho para o investidor brasileiro.

---

## Passo 4 — Entenda a isenção de IR

Encontre o card da **LCI/LCA**. Ele mostra o badge "Isento de IR". Mesmo sem pagar IR, ele pode aparecer abaixo de um CDB 110% CDI no ranking. Por quê?

A taxa bruta da LCI é menor (ex: 90% do CDI). A isenção compensa parcialmente, mas dependendo do prazo e da diferença de taxa, o CDB tributado ainda vence. O Rendori faz esse cálculo automaticamente — você não precisa fazer a conta na mão.

**Regra prática:** para prazos curtos (abaixo de 180 dias), a isenção da LCI vale mais, pois o IR do CDB estaria em 22,5%. Para prazos longos (acima de 2 anos), o CDB paga apenas 15% de IR e a diferença de rentabilidade bruta pode superar a vantagem da isenção.

---

## Passo 5 — Observe o efeito dos 3 anos no IR

Compare os cards do **Tesouro Selic** e da **Poupança** agora com 3 anos (36 meses):

- O Tesouro Selic paga IR de **15%** (acima de 720 dias) — a alíquota mais baixa da tabela regressiva
- A Poupança é **isenta** de IR

Para prazos longos, a diferença da alíquota de IR diminui e a taxa bruta superior do Tesouro Selic passa a vencer com mais folga.

---

## Próximos passos

- Leia o guia [Usar dados históricos](../guias/escolher-ano-historico.md) para entender a metodologia por trás dos anos
- Leia a explicação [Histórico vs. Projeção](../explicacao/historico-vs-projecao.md) para entender por que os dois modos existem
- Experimente o modo de aportes mensais: veja o guia [Simular aportes mensais](../guias/modo-recorrente.md)
