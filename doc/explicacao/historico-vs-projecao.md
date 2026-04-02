# Histórico vs. Projeção

Esta página explica por que o Rendori usa dois métodos de cálculo distintos e quando cada um faz sentido.

---

## O problema de comparar ativos diferentes

Renda fixa e renda variável têm naturezas fundamentalmente diferentes:

- **Renda fixa:** a taxa é conhecida *antes* de investir. Um CDB a 110% do CDI vai render exatamente 110% do CDI. Dá para calcular o montante futuro com precisão.

- **Renda variável:** a taxa não é conhecida antecipadamente. O Ibovespa pode subir 22% ou cair 12% — só o tempo dirá.

Se aplicássemos o mesmo método a ambos, teríamos que escolher:
- **Usar taxas históricas para tudo:** a renda fixa perderia sentido (a Selic muda), e a renda variável usaria dados de um único ano sem contexto.
- **Usar projeção para tudo:** inventaríamos uma "taxa esperada" para ações — o que seria desonesto e enganoso.

A solução do Rendori é usar o método correto para cada tipo.

---

## Projeção — para renda fixa

**Quando:** produtos com taxa conhecida ou derivável das condições atuais de mercado.

**Como funciona:** o sistema usa as taxas atuais (Selic, CDI, IPCA) e os parâmetros configuráveis para calcular o montante futuro com juros compostos.

**O que representa:** uma estimativa razoável do que acontecerá *se as condições de mercado se mantiverem*. Para prazos curtos (até 2 anos), é relativamente confiável. Para prazos longos, é uma referência — a Selic pode mudar significativamente.

**Produtos:** Poupança, Tesouro Selic, Tesouro IPCA+, Tesouro Prefixado, CDB, LCI, LCA, LIG, CRI, CRA, Debêntures, Fundos DI, Letra Financeira, PGBL, VGBL, COE.

---

## Histórico — para renda variável

**Quando:** produtos cujo retorno futuro é imprevisível.

**Como funciona:** o sistema usa o retorno real daquele ativo naquele ano específico e calcula o que teria acontecido com o seu dinheiro.

**O que representa:** não é uma projeção. É a resposta à pergunta: *"se eu tivesse investido nesse produto no início de [ano], quanto teria ao final?"*

Para períodos maiores que 12 meses, o sistema compõe o retorno anual repetidamente, respondendo à pergunta hipotética: *"e se esse ano se repetisse?"*

**Produtos:** BOVA11, IVVB11, FIIs, Ações BR, Ouro, Boi Gordo, Soja, Petróleo Brent, Bitcoin, Ethereum, Café Arábica, Milho, Açúcar, BDRs, Imóvel.

---

## Por que não usar médias históricas de longo prazo

Uma alternativa seria usar a média dos últimos 10 ou 20 anos para cada ativo. Isso seria:

1. **Opaco:** o usuário não saberia de onde veio o número
2. **Impreciso:** médias longas mascaram a volatilidade — o desvio-padrão do Bitcoin é tão grande que a "média" tem pouco valor prático
3. **Desatualizado:** mercados mudam; a média 2010–2020 do ouro não é uma boa referência para 2025

A abordagem do Rendori — anos individuais reais — é mais transparente. O usuário sabe exatamente o que está vendo e pode comparar diferentes contextos econômicos.

---

## Limitações de cada abordagem

### Projeção
- Assume que as taxas atuais se mantêm indefinidamente
- Não modela risco de crédito (o banco pode quebrar) além do FGC
- O Tesouro IPCA+ tem marcação a mercado — o valor durante o período pode ser diferente do projetado se o usuário resgatar antes do vencimento

### Histórico
- Um único ano é uma amostra de tamanho 1 — não é estatisticamente representativo
- A composição para múltiplos anos é uma hipótese educacional, não uma projeção
- Dados marcados como "estimado" foram calculados a partir de retornos em USD e variação cambial — podem ter pequenas imprecisões
- Não modela custos de transação (corretagem, spread bid-ask)

---

## A comparação no ranking

O ranking ordena todos os produtos pelo valor líquido final — projeção e histórico juntos. Isso é intencional: a pergunta *"qual produto teria rendido mais?"* é válida tanto para renda fixa quanto para variável.

A diferença está na interpretação:
- Um CDB em #3 diz: "é isso que você vai receber se as taxas se mantiverem"
- Um BOVA11 em #3 diz: "foi isso que você teria recebido em [ano]"

Os badges **Projeção** e **📅 Histórico** existem para manter essa distinção sempre visível.
