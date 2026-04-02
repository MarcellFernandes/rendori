# Catálogo de produtos

Todos os 30 produtos disponíveis no Rendori, suas categorias, perfis de risco, método de cálculo e regras fiscais.

---

## Renda Fixa — Projeção

Calculados com as taxas atuais de mercado (Selic, CDI, IPCA). IR regressivo conforme prazo.

| Produto | Perfil | Taxa base | IR | FGC | Observações |
|---|---|---|---|---|---|
| Poupança | Conservador | 70% Selic (se Selic > 8,5%) | Isento | Sim | Rende 0,5%/mês + TR se Selic ≤ 8,5% |
| Tesouro Selic | Conservador | Selic − 0,05% | Regressivo | Não | Custódia B3: 0,20% a.a. |
| Fundos DI | Conservador | CDI − taxa adm. | Regressivo | Não | Taxa adm. configurável (padrão: 0,5% a.a.) |
| CDB 100% CDI | Conservador | % CDI configurável | Regressivo | Sim | Padrão: 100% CDI |
| CDB 110% CDI | Mod. Conservador | 110% CDI | Regressivo | Sim | Taxa fixa de 110% |
| LCI / LCA 90% CDI | Mod. Conservador | % CDI configurável | Isento | Sim | Padrão: 90% CDI. Prazo mín. 90 dias |
| LIG 90% CDI | Mod. Conservador | % CDI configurável | Isento | Não | Padrão: 90% CDI. Garantia de carteira imobiliária |
| CRI / CRA 110% CDI | Moderado | % CDI configurável | Isento* | Não | *Emissões pós-jan/2025: 5% de IR |
| Debêntures Incentivadas | Moderado | CDI + spread | Isento* | Não | *Emissões pós-jan/2025: 5% de IR |
| Tesouro IPCA+ | Moderado | IPCA + spread real | Regressivo | Não | Spread configurável (padrão: 7,5% a.a.). Custódia B3 |
| Letra Financeira | Moderado | CDI + spread | Regressivo | Não | Prazo mín. 2 anos. Ticket mín. R$ 50.000. IR sempre 15% |
| Tesouro Prefixado | Mod. Arrojado | Taxa fixa | Regressivo | Não | Taxa configurável (padrão: 14,5% a.a.). Custódia B3 |
| PGBL | Conservador | CDI − taxa adm. | Regressivo previdência | Não | IR incide sobre VALOR TOTAL resgatado |
| VGBL | Conservador | CDI − taxa adm. | Regressivo previdência | Não | IR incide apenas sobre ganho |
| COE (Capital Protegido) | Moderado | ~85% CDI | Regressivo | Não | Simulação simplificada |

**IR regressivo renda fixa:**
- Até 180 dias: 22,5%
- 181 a 360 dias: 20%
- 361 a 720 dias: 17,5%
- Acima de 720 dias: 15%

**IR regressivo previdência:**
- Menos de 2 anos: 35%
- 2 a 4 anos: 30%
- 4 a 6 anos: 25%
- 6 a 8 anos: 20%
- 8 a 10 anos: 15%
- Acima de 10 anos: 10%

---

## Renda Variável — Histórico

Calculados com dados reais do ano selecionado. IR de 15% sobre o ganho (20% para FIIs).

| Produto | Perfil | Categoria | IR | FGC |
|---|---|---|---|---|
| BOVA11 — Ibovespa ETF | Arrojado | ETF | 15% sobre ganho | Não |
| IVVB11 — S&P 500 BRL | Arrojado | ETF | 15% sobre ganho | Não |
| FIIs — IFIX | Mod. Arrojado | Fundo Imobiliário | 20% sobre ganho | Não |
| Ações BR (PETR4/VALE3/ITUB4) | Arrojado | Renda Variável | 15% sobre ganho | Não |
| BDRs (cesta global) | Arrojado | ETF | 15% sobre ganho | Não |
| Imóvel (FipeZap) | Moderado | Imóvel | 15% sobre ganho de capital | Não |

---

## Commodities — Histórico

| Produto | Perfil | IR | FGC |
|---|---|---|---|
| Ouro | Arrojado | 15% sobre ganho | Não |
| Boi Gordo | Mod. Arrojado | 15% sobre ganho | Não |
| Soja | Mod. Arrojado | 15% sobre ganho | Não |
| Petróleo (Brent) | Muito Arrojado | 15% sobre ganho | Não |
| Café Arábica | Mod. Arrojado | 15% sobre ganho | Não |
| Milho | Mod. Arrojado | 15% sobre ganho | Não |
| Açúcar (NY11) | Mod. Arrojado | 15% sobre ganho | Não |

---

## Criptomoedas — Histórico

| Produto | Perfil | IR | FGC | Observações |
|---|---|---|---|---|
| Bitcoin (BTC) | Muito Arrojado | 15% sobre ganho | Não | Ganhos até R$ 35k/mês são isentos (regra BR) |
| Ethereum (ETH) | Muito Arrojado | 15% sobre ganho | Não | Alta volatilidade histórica |

---

## Perfis de risco

| Perfil | Cor do badge | Características típicas |
|---|---|---|
| Conservador | Azul | Capital garantido ou muito baixo risco de perda |
| Mod. Conservador | Índigo | FGC ou garantia equivalente, liquidez razoável |
| Moderado | Roxo | Sem FGC mas com lastro sólido, ou indexado à inflação |
| Mod. Arrojado | Laranja | Volatilidade moderada, pode ter período de perda |
| Arrojado | Vermelho claro | Volatilidade alta, perdas significativas possíveis |
| Muito Arrojado | Vermelho | Volatilidade extrema, risco de perda total em janelas curtas |
