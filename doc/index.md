# Documentação — Rendori

Rendori é uma calculadora educacional de investimentos para o mercado brasileiro. Esta documentação segue o framework [Diátaxis](https://diataxis.fr), organizado em quatro seções com propósitos distintos.

---

## Tutoriais — aprender fazendo

Para quem está usando o Rendori pela primeira vez.

- [Sua primeira simulação](tutoriais/primeira-simulacao.md) — simule R$ 10.000 na poupança e no Tesouro Selic em 5 minutos
- [Comparando investimentos](tutoriais/comparando-investimentos.md) — entenda como ler e comparar os cards de resultado

---

## Guias — resolver tarefas específicas

Para quem já sabe o básico e quer fazer algo concreto.

- [Configurar taxas e parâmetros](guias/configurar-taxas.md) — sobrescrever Selic, IPCA e spreads manualmente
- [Usar dados históricos](guias/escolher-ano-historico.md) — selecionar um ano e interpretar o cenário
- [Simular aportes mensais](guias/modo-recorrente.md) — ativar o modo recorrente e entender o resultado
- [Interpretar os resultados](guias/interpretar-resultados.md) — o que significa cada campo do card

---

## Referência — consulta técnica

Para quem precisa de informação precisa sobre como o sistema funciona.

- [Catálogo de produtos](referencia/produtos.md) — todos os 30 produtos, categorias, perfis de risco e regras fiscais
- [Fórmulas e metodologia de cálculo](referencia/calculos.md) — juros compostos, IR, IOF, custódia
- [API de taxas](referencia/api-taxas.md) — endpoint `/api/taxas`, fallback e formato de resposta
- [Arquitetura do código](referencia/arquitetura.md) — estrutura de pastas, componentes e fluxo de dados

---

## Explicação — entender o porquê

Para quem quer entender as decisões por trás do sistema.

- [Juros compostos e números astronômicos](explicacao/juros-compostos.md) — por que o ETH em 2021 por 10 anos gera trilhões
- [Tributação de investimentos no Brasil](explicacao/tributacao.md) — IR regressivo, IOF, isenções e casos especiais
- [Histórico vs. Projeção](explicacao/historico-vs-projecao.md) — a diferença entre os dois modos de cálculo
- [Decisões de design](explicacao/decisoes-de-design.md) — por que o sistema foi construído assim
