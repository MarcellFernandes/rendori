# Juros compostos e números astronômicos

Esta página explica por que o sistema pode gerar resultados na casa dos trilhões para cenários históricos em períodos longos, e por que isso é matematicamente correto.

---

## O que são juros compostos

Em juros simples, você ganha sempre sobre o valor original:
```
R$ 100 a 10% ao ano por 3 anos: 100 + 10 + 10 + 10 = R$ 130
```

Em juros compostos, você ganha sobre o valor acumulado — incluindo os juros anteriores:
```
R$ 100 a 10% ao ano por 3 anos:
Ano 1: 100 × 1,10 = R$ 110
Ano 2: 110 × 1,10 = R$ 121
Ano 3: 121 × 1,10 = R$ 133,10
```

A diferença parece pequena aqui. Mas ela cresce de forma não-linear com o tempo e com a taxa.

---

## Como ler uma taxa de retorno

**435% de retorno anual não significa multiplicar por 4,35.**

Significa que ao final do ano você recupera o capital original (100%) mais o ganho (435%):

```
fator = 1 + 4,35 = 5,35×
```

Aplicando 5,35× repetidamente:

| Ano | Valor (capital: R$ 100.000) |
|---|---|
| 0 | R$ 100.000 |
| 1 | R$ 535.000 |
| 2 | R$ 2.862.250 |
| 3 | R$ 15.313.038 |
| 5 | R$ 437.893.890 |
| 10 | R$ 1.917.863.500.000 |

Ao décimo ano, R$ 100.000 vira quase R$ 2 trilhões. O número é real para a hipótese assumida.

---

## Por que o Rendori permite isso

Quando você seleciona o ano de 2021 (ETH: +435% a.a.) e um período de 10 anos, o sistema responde à pergunta:

> "Se o Ethereum repetisse o retorno de 2021 todos os anos por 10 anos seguidos, qual seria o resultado?"

A resposta matemática é ~R$ 2 trilhões para cada R$ 100.000 investidos. O card exibe o aviso:

> ⚠ Hipótese: e se 2021 se repetisse a cada ano? Cenário educacional — retornos reais variam a cada período.

O objetivo não é projetar o futuro do Ethereum. É mostrar o mecanismo dos juros compostos de forma concreta e impactante.

---

## A assimetria das taxas

A intuição humana tende a tratar taxas como lineares. Não são.

| Taxa a.a. | Multiplicador em 10 anos |
|---|---|
| 5% | 1,63× |
| 10% | 2,59× |
| 15% | 4,05× |
| 50% | 57,7× |
| 100% | 1.024× |
| 200% | 59.049× |
| 435% | ~19.200.000× |

A diferença entre 15% a.a. (boa renda fixa) e 435% a.a. (ETH em 2021) não é 29 vezes — é **4,7 milhões de vezes** em 10 anos.

Isso explica por que Warren Buffett, com "apenas" 20% a.a. consistentes por 60 anos, acumulou uma das maiores fortunas do mundo.

---

## O outro lado: quedas também se compõem

O mesmo mecanismo funciona na direção contrária. Ethereum em 2022: −70%.

```
fator = 1 − 0,70 = 0,30×

Ano 1: R$ 100.000 × 0,30 = R$ 30.000
Ano 2: R$ 30.000 × 0,30 = R$ 9.000
Ano 3: R$ 9.000 × 0,30 = R$ 2.700
```

Três anos de −70% ao ano transformam R$ 100.000 em R$ 2.700. Selecione 2022 no Rendori e defina um período longo para ver esse cenário.

---

## Implicação prática

Os números astronômicos que aparecem ao selecionar cripto em anos de alta com períodos longos servem para ilustrar um ponto crucial: **consistência bate volatilidade**.

15% ao ano por 30 anos transforma R$ 100.000 em R$ 6,6 milhões.  
Mas um ano de −70% no meio do caminho pode destruir anos de ganhos.

O Rendori não é um previsor de retornos. É uma ferramenta para entender o comportamento matemático dos investimentos — inclusive nos extremos.
