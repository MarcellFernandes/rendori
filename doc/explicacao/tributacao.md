# Tributação de investimentos no Brasil

Esta página explica a lógica por trás dos impostos calculados pelo Rendori.

---

## IOF — Imposto sobre Operações Financeiras

O IOF é cobrado apenas em resgates de renda fixa realizados em **menos de 30 dias**. A alíquota cai linearmente de 96% (no primeiro dia) a 0% (a partir do 30º dia).

O IOF incide sobre o **rendimento**, não sobre o capital. Se você aplicou R$ 10.000 e resgatou em 15 dias com R$ 100 de rendimento, o IOF incide sobre os R$ 100.

**Consequência prática:** para investimentos de curtíssimo prazo (menos de 1 mês), o IOF pode consumir quase todo o rendimento. O Rendori calcula e exibe o IOF quando o período simulado for inferior a 30 dias.

---

## IR — Tabela regressiva de renda fixa

A tabela regressiva incentiva prazos mais longos: quanto mais tempo você mantém o investimento, menor a alíquota de IR sobre o rendimento.

| Prazo | Alíquota |
|---|---|
| Até 180 dias (6 meses) | 22,5% |
| 181 a 360 dias (até 1 ano) | 20,0% |
| 361 a 720 dias (até 2 anos) | 17,5% |
| Acima de 720 dias (mais de 2 anos) | 15,0% |

O IR incide sobre o rendimento **após o desconto do IOF**.

**Exemplo:** R$ 100 de rendimento, 15 dias de prazo.
- IOF: 96% × (30−15)/30 × ... → calculado pela tabela diária
- IR: 22,5% sobre (rendimento − IOF)

---

## IR — Renda variável

Ações, ETFs, FIIs, commodities e criptomoedas têm tributação diferente:

| Tipo | Alíquota |
|---|---|
| Ações, ETFs, commodities, cripto | 15% sobre o ganho de capital |
| FIIs (Fundos Imobiliários) | 20% sobre o ganho de capital |

Não há tabela regressiva — a alíquota é fixa independentemente do prazo.

**Observação sobre cripto:** ganhos mensais abaixo de R$ 35.000 são isentos de IR. O Rendori não implementa essa isenção por mês porque opera com períodos agregados, mas o aviso aparece no card.

---

## Produtos isentos de IR

Pessoas físicas não pagam IR sobre rendimentos de:

- **Poupança** — sempre isenta
- **LCI** (Letra de Crédito Imobiliário) — direcionamento para o setor imobiliário
- **LCA** (Letra de Crédito do Agronegócio) — direcionamento para o agronegócio
- **LIG** (Letra Imobiliária Garantida) — similar à LCI
- **CRI** e **CRA** — antes de 2025 (ver abaixo)
- **Debêntures Incentivadas** — antes de 2025 (ver abaixo)

### Mudança de 2025

A partir de janeiro de 2025, novas emissões de CRI, CRA e Debêntures Incentivadas passaram a ter incidência de **5% de IR** sobre os rendimentos. Emissões anteriores mantêm a isenção.

O Rendori exibe um aviso `⚠` nos cards afetados por essa mudança.

---

## PGBL vs. VGBL

São os dois tipos de previdência privada, e têm tributação muito diferente:

**PGBL:**
- IR incide sobre o **valor total resgatado** (principal + ganho)
- Alíquota da tabela regressiva de previdência (35% a 10%)
- Vantagem: dedução de até 12% da renda bruta tributável na declaração (não simulada no Rendori)
- Indicado para quem declara pelo formulário completo do IR

**VGBL:**
- IR incide apenas sobre o **ganho** (como na renda fixa)
- Mesma tabela regressiva de previdência
- Sem benefício de dedução na declaração
- Indicado para declarantes pelo simplificado ou para quem já atingiu o limite do PGBL

### Tabela regressiva de previdência

| Prazo de acumulação | Alíquota |
|---|---|
| Menos de 2 anos | 35% |
| 2 a 4 anos | 30% |
| 4 a 6 anos | 25% |
| 6 a 8 anos | 20% |
| 8 a 10 anos | 15% |
| Acima de 10 anos | 10% |

Para prazos muito longos (10+ anos), a previdência pode ter tributação mais baixa que a renda fixa convencional.

---

## Custódia B3 — Tesouro Direto

Além do IR, o Tesouro Direto cobra uma taxa de custódia de **0,20% ao ano** sobre o valor do título. Essa taxa é cobrada pela B3 (bolsa brasileira) e incide sobre o valor total investido, não só sobre o rendimento.

O Rendori aproxima a custódia como 0,20% ao ano sobre a média entre o valor inicial e o valor final.

Títulos com valor acima de R$ 1.500.000 têm isenção parcial — não modelada no Rendori.

---

## FGC — Fundo Garantidor de Créditos

O FGC não é um imposto, mas é um elemento relevante na comparação de produtos.

Garante até **R$ 250.000 por CPF por instituição financeira** (não por produto) em caso de intervenção ou liquidação do banco.

**Inclui:** Poupança, CDB, LCI, LCA, LIG, LC (Letra de Câmbio)  
**Não inclui:** Tesouro Direto, CRI, CRA, Debêntures, Fundos, ETFs, Cripto, Imóvel

O Tesouro Direto, apesar de não ter FGC, é considerado o investimento mais seguro do Brasil por ser garantido pelo próprio governo federal.
