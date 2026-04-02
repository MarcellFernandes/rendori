# Como configurar taxas e parâmetros

Use este guia quando quiser simular cenários alternativos — por exemplo, "e se a Selic cair para 10%?" ou "quero ver um CDB que paga 120% do CDI".

---

## Onde ficam os parâmetros

No painel esquerdo, abaixo do seletor de ano, há três grupos colapsáveis em **Taxas e parâmetros**:

1. **Indicadores Base** — Selic, CDI (derivado) e IPCA
2. **Parâmetros Renda Fixa** — spreads e percentuais de cada produto
3. **Retornos Históricos** — taxas anuais dos produtos variáveis (editáveis)

Clique no nome de cada grupo para expandir ou recolher.

---

## Sobrescrever a Selic

A Selic é carregada automaticamente da BrasilAPI. Para usar um valor diferente:

1. Expanda **Indicadores Base**
2. Localize a linha **Selic**
3. Clique no toggle à direita — ele muda para a posição manual (cinza)
4. O campo de valor torna-se editável
5. Digite o novo valor (ex: `10`)

O CDI é sempre derivado como `Selic − 0,10%` e atualiza automaticamente.

Para voltar ao valor da API, clique no toggle novamente.

> **Quando usar:** simular o impacto de cortes ou aumentos de juros pelo Banco Central. Comparar como cada produto se comporta em ambientes de juros baixos vs. altos.

---

## Sobrescrever o IPCA

O processo é idêntico ao da Selic. O IPCA afeta diretamente o **Tesouro IPCA+**, cujo retorno é calculado como `(1 + IPCA) × (1 + spread real) − 1`.

> **Quando usar:** simular inflação alta (ex: 8%) para ver como o Tesouro IPCA+ protege o poder de compra em comparação com produtos nominais.

---

## Ajustar o percentual do CDI de um produto

Alguns produtos têm taxa expressa como percentual do CDI. Os padrões são:

| Produto | Padrão |
|---|---|
| CDB 100% CDI | 100% do CDI |
| LCI/LCA | 90% do CDI |
| LIG | 90% do CDI |
| CRI/CRA | 110% do CDI |

Para alterar, expanda **Parâmetros Renda Fixa** e edite o campo correspondente.

**Exemplo:** você encontrou uma LCI pagando 95% do CDI. Altere o campo **LCI/LCA % CDI** para `95` e recalcule. O card da LCI/LCA agora reflete essa taxa específica.

---

## Ajustar spreads

Produtos como Debêntures e Letra Financeira têm taxa definida como `CDI + spread`. O spread é configurável:

- **Debêntures spread** — padrão: 2,0% a.a.
- **Letra Financeira spread** — padrão: 1,0% a.a.
- **Tesouro IPCA+ spread** — padrão: 7,5% a.a. (juro real)
- **Tesouro Prefixado** — taxa fixa direta (padrão: 14,5% a.a.)

---

## Editar retornos históricos

Na seção **Retornos Históricos**, cada ativo variável tem sua taxa anual do ano selecionado. Você pode editar qualquer valor para criar cenários hipotéticos.

**Exemplo:** você quer ver o que aconteceria se o Bitcoin tivesse rendido "apenas" 50% em 2021 em vez dos 435% reais. Edite o campo do Bitcoin para `50` e os cards atualizam imediatamente.

> **Atenção:** os valores editados não são salvos entre sessões. Ao recarregar a página ou trocar de ano, os valores voltam ao padrão.

---

## Indicadores de origem

Cada taxa tem um badge que indica sua procedência:

| Badge | Significado |
|---|---|
| **API** (verde) | Carregado da BrasilAPI em tempo real |
| **Estimado** (âmbar) | BrasilAPI indisponível; usando valor de referência |
| **Manual** (cinza) | Sobrescrito pelo usuário |
