# Tutorial: sua primeira simulação

Neste tutorial você vai simular R$ 10.000 aplicados por 1 ano, comparar a poupança com o Tesouro Selic e entender o resultado. Leva cerca de 5 minutos.

**O que você vai aprender:**
- Como inserir um valor e calcular
- Como ler o ranking de resultados
- Como identificar qual investimento rendeu mais no período

---

## Passo 1 — Abra o Rendori

Abra `http://localhost:3000` no navegador. Você verá a tela dividida em dois painéis: o painel de configuração à esquerda e a área de resultados à direita.

No topo da página, observe a barra de taxas. Ela mostra Selic, CDI, IPCA e Poupança carregados automaticamente da BrasilAPI. O indicador verde **API ao vivo** confirma que as taxas estão atualizadas.

---

## Passo 2 — Informe o valor inicial

No painel esquerdo, localize a seção **Valores**.

1. Clique no campo **Valor inicial**
2. Digite `10000`
3. O campo mostrará `R$ | 10000` enquanto você digita

Não pressione Enter ainda.

---

## Passo 3 — Defina o período

Abaixo do campo de valor, existe um slider de **Período**. Arraste-o até a marcação **1 ano** (ou clique diretamente no marcador `1 ano`).

O label acima do slider confirmará: **12 meses = 1 ano**.

---

## Passo 4 — Calcule

Clique no botão **⚡ Calcular**.

O painel direito será preenchido com os resultados de todos os produtos. Os cards aparecem ordenados do maior para o menor rendimento líquido.

---

## Passo 5 — Leia os resultados

Procure os cards da **Poupança** e do **Tesouro Selic**. Para cada um, observe:

| Campo | O que significa |
|---|---|
| Rentabilidade bruta | O percentual antes de descontar impostos |
| Tributação | Se há IR, IOF ou isenção |
| Total investido | O quanto você colocou |
| Valor líquido em 1 ano | O quanto você teria ao final |
| Rendimento líquido | O lucro — já com impostos descontados |
| Rendimento médio por mês | Esse lucro dividido pelos meses do período |

**Exemplo de leitura:**
> "Poupança: investi R$ 10.000, terminei com R$ 11.030. Rendeu R$ 1.030 em 1 ano, ou R$ 85,83 por mês."

---

## Passo 6 — Compare com o Tesouro Selic

Olhe o Tesouro Selic. Ele provavelmente aparece à frente da poupança no ranking. Note que:

- A **rentabilidade bruta** do Tesouro Selic é maior
- Há IR regressivo descontado (22,5% para 1 ano)
- Há taxa de custódia B3 (0,20% a.a.)
- Mesmo assim, o **valor líquido** tende a ser maior que o da poupança

Isso acontece porque a poupança rende apenas 70% da Selic, enquanto o Tesouro Selic rende quase 100% da Selic e, mesmo pagando IR, o resultado líquido é superior.

---

## Próximos passos

- Experimente mudar o período para 2 ou 3 anos e veja como o IR do Tesouro Selic diminui (alíquota regressiva)
- Leia o tutorial [Comparando investimentos](comparando-investimentos.md) para entender os demais cards
- Consulte o guia [Interpretar os resultados](../guias/interpretar-resultados.md) para detalhes de cada campo
