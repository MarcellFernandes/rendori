# Como simular aportes mensais

Use este guia quando quiser simular uma estratégia de investimento contínua — por exemplo, aplicar R$ 1.000 todo mês durante 5 anos.

---

## Ativar o modo recorrente

No topo do painel esquerdo, clique em **Recorrente** no toggle **Tipo de aporte**. O toggle muda de "Único" para "Recorrente".

Um novo campo aparece na seção **Valores**: **Aporte mensal**.

---

## Preencher os valores

1. No campo **Valor inicial**, informe o valor que você tem disponível hoje (pode ser zero se quiser simular apenas aportes mensais)
2. No campo **Aporte mensal**, informe o valor que você aplicaria todo mês
3. Ajuste o **Período** para o horizonte desejado
4. Clique em **⚡ Calcular**

**Exemplo:** R$ 5.000 iniciais + R$ 500 por mês por 10 anos.

---

## Como o total investido é calculado

```
Total investido = Valor inicial + (Aporte mensal × número de meses)
```

Para o exemplo acima: `5.000 + (500 × 120) = R$ 65.000`

---

## Como o rendimento é calculado

O sistema trata cada aporte mensal como um investimento independente que fica aplicado pelo tempo restante até o fim do período.

O aporte do mês 1 fica investido por 120 meses. O aporte do mês 2 fica por 119 meses. O aporte do mês 120 fica por apenas 1 mês. Todos crescem com a mesma taxa composta.

Matematicamente, para produtos de projeção:

```
Montante = Principal × (1+i)^n + Aporte × ((1+i)^n − 1) / i
```

Onde `i` é a taxa mensal e `n` é o número de meses.

---

## O campo "Rendimento médio por mês"

No final de cada card, há uma linha:

> Rendimento médio por mês: **+R$ X,XX**

Esse valor é simplesmente o rendimento líquido total dividido pelo número de meses. Não é o rendimento do último mês — é uma média para facilitar a leitura.

---

## Aportes recorrentes em produtos históricos

Para produtos de cálculo histórico (ações, commodities, cripto), cada aporte mensal é ponderado pelo retorno proporcional ao tempo que ficaria investido naquele ano.

O sistema limita a ponderação a 12 meses por ano (um único conjunto de dados históricos). Para períodos maiores, o retorno anual é composto, com o aviso de hipótese exibido no card.

---

## Comparando único vs. recorrente

Para entender o impacto do aporte contínuo:

1. Configure R$ 50.000 no modo **Único**, período 5 anos, calcule
2. Anote o valor líquido da Poupança
3. Mude para **Recorrente**, coloque R$ 0 inicial e R$ 833 por mês (≈ R$ 50.000 ÷ 60 meses)
4. Recalcule

O resultado mostrará que o valor final do modo recorrente é menor — porque os aportes do início ficam menos tempo investidos e os do final quase não rendem. Mas, do ponto de vista de fluxo de caixa, o recorrente é mais viável para quem não tem o montante disponível de imediato.
