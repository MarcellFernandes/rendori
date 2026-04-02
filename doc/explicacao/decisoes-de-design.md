# Decisões de design

Esta página registra as principais decisões de arquitetura e produto do Rendori, e o raciocínio por trás delas.

---

## Por que o cálculo só dispara ao clicar em Calcular

O campo de valor tem dois estados: o que o usuário está digitando ("raw") e o valor usado nos cálculos ("committed"). O cálculo só acontece ao clicar em **Calcular** ou pressionar **Enter**.

**Por quê:** recalcular a cada tecla geraria 30+ resultados simultâneos a cada caractere digitado. Com 30 produtos e cálculos envolvendo loops de meses, isso seria perceptivelmente lento. O modelo "commit ao calcular" dá controle ao usuário e elimina recálculos desnecessários.

**Exceção:** o slider de período atualiza os cálculos em tempo real, pois seu custo é mais baixo (não envolve nova digitação) e o feedback imediato é valioso.

---

## Por que não há backend de banco de dados

O Rendori não persiste nenhum dado do usuário. Não há contas, histórico de simulações ou preferências salvas no servidor.

**Por quê:**
- Elimina completamente riscos de privacidade e LGPD
- Reduz a complexidade de infraestrutura para zero
- O único dado que faz sentido persistir (preferência de tema) vai para o `localStorage`
- Os dados de cálculo são determinísticos — os mesmos inputs sempre produzem os mesmos outputs

---

## Por que usar anos específicos em vez de médias históricas

Seria mais "estatisticamente correto" usar a média de 10 anos para cada ativo. Optou-se por anos individuais.

**Por quê:**
- Transparência: o usuário sabe exatamente o que está vendo
- Contexto: cada ano tem uma história econômica — 2020 foi pandemia, 2022 foi bear cripto
- Educação: comparar o Petróleo em 2021 (+61%) vs. 2022 (+4%) vs. 2025 (−14%) ensina mais sobre o ativo do que uma média apagaria
- Honestidade: a média do Bitcoin mascara volatilidade brutal; mostrar anos individuais é mais honesto

---

## Por que o período do slider não é linear

O slider vai de 1 mês a 30 anos, mas os intervalos são não-lineares. Os stops são: 1, 2, 3, 4, 5, 6, 12, 24, 36, 48, 60, 120, 180, 240, 360 meses.

**Por quê:** a maioria das decisões de investimento acontece nos primeiros 5 anos. Um slider linear de 1 mês a 360 meses teria os stops de curto prazo comprimidos em 1,3% do comprimento total, tornando-os impossíveis de selecionar com precisão. A escala não-linear dá mais resolução onde o usuário mais precisa.

---

## Por que o IR regressivo usa dias e não meses

A legislação brasileira define a tabela regressiva em dias corridos (180, 360, 720), não em meses. O sistema converte meses para dias usando `meses × 30`.

**Por quê:** usar meses exatos (6, 12, 24) criaria discrepâncias com a lei, pois meses têm 28 a 31 dias. A aproximação `× 30` é conservadora e adotada pela maioria das instituições financeiras para fins de simulação.

---

## Por que o CDI é derivado da Selic e não carregado da API

A BrasilAPI fornece o CDI separadamente, mas o sistema o calcula como `Selic − 0,10%`.

**Por quê:** o CDI e a Selic são praticamente iguais por definição operacional. A diferença de 0,10% é estrutural e estável. Usar sempre `Selic − 0,10%` garante consistência interna — se o usuário sobrescreve a Selic manualmente, o CDI atualiza junto automaticamente, o que é o comportamento correto.

---

## Por que a poupança ainda está no catálogo

A poupança é historicamente o pior investimento de renda fixa em termos de rentabilidade real. Mas:

**Por quê incluir:**
- É o investimento mais popular do Brasil
- Comparar a poupança com alternativas é o argumento mais poderoso para educar sobre finanças
- Ver a poupança em último lugar no ranking, ao lado do Tesouro Selic com valor líquido superior, é mais impactante do que qualquer texto explicativo

---

## Por que o layout usa dois painéis com scroll independente

O painel esquerdo (configuração) e o painel direito (resultados) têm barras de scroll independentes no desktop.

**Por quê:** o painel de taxas e parâmetros pode ser longo, especialmente quando todos os grupos estão expandidos. Sem scroll independente, o usuário precisaria rolar a página inteira até o fim dos resultados antes de poder mexer no slider ou nas taxas — o que quebra o fluxo de uso.

---

## Por que o aviso educacional aparece em cards com hipótese de longo prazo

Quando o período é maior que 12 meses e o produto é histórico, o card exibe:
> ⚠ Hipótese: e se [ano] se repetisse a cada ano?

**Por quê:** sem esse aviso, um usuário desavisado poderia interpretar "R$ 2 trilhões em 10 anos com Ethereum" como uma projeção realista. O aviso torna explícito que é um exercício matemático de juros compostos, não uma expectativa de mercado. Transparência sobre as limitações do modelo é mais importante do que omitir números que parecem absurdos.
