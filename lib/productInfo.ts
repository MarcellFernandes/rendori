// ============================================================
// productInfo.ts — Textos educativos por produto
// ============================================================

export interface ProductInfo {
  resumo: string       // 1-2 frases de abertura
  comoFunciona: string // explicação do mecanismo
  paraQuem: string     // perfil ideal
  atencao?: string     // riscos ou ressalvas importantes
}

export const PRODUCT_INFO: Record<string, ProductInfo> = {
  'poupanca': {
    resumo: 'A caderneta de poupança é o investimento mais antigo e popular do Brasil — e também um dos menos eficientes.',
    comoFunciona: 'Quando a Selic está acima de 8,5% ao ano, a poupança rende 70% da Selic mais a Taxa Referencial (TR), que hoje é praticamente zero. Abaixo disso, rende 0,5% ao mês + TR. O rendimento só é creditado na data de aniversário da aplicação — se você sacar antes, perde o rendimento daquele período.',
    paraQuem: 'Para quem tem medo de qualquer risco e precisa de uma reserva de emergência de fácil acesso. Protegida pelo FGC até R$ 250 mil por CPF por instituição.',
    atencao: 'Historicamente, a poupança perde para a inflação em muitos períodos. Existem alternativas igualmente seguras (como o Tesouro Selic) que rendem mais com a mesma liquidez.',
  },

  'tesouro-selic': {
    resumo: 'O Tesouro Selic é o título do governo federal mais conservador — e provavelmente o melhor substituto para a poupança.',
    comoFunciona: 'Você empresta dinheiro para o governo brasileiro e recebe a taxa Selic em troca, que é definida pelo Banco Central. O título segue a Selic diariamente, então se a taxa sobe, seu rendimento sobe junto. Possui liquidez diária — é possível resgatar em D+1 a qualquer momento sem perda de rentabilidade.',
    paraQuem: 'Ideal para reserva de emergência e objetivos de curto prazo. É considerado o investimento mais seguro do Brasil, pois é garantido pelo Tesouro Nacional.',
    atencao: 'Incide IR regressivo (começa em 22,5% e chega a 15% após 2 anos) e taxa de custódia B3 de 0,20% ao ano — por isso o rendimento líquido fica ligeiramente abaixo da Selic bruta.',
  },

  'fundos-di': {
    resumo: 'Fundos DI são fundos de investimento que aplicam quase todo o patrimônio em títulos pós-fixados atrelados ao CDI, como o Tesouro Selic e CDBs.',
    comoFunciona: 'Você compra cotas do fundo, e o gestor aloca o dinheiro em ativos de baixíssimo risco. A rentabilidade acompanha o CDI menos a taxa de administração. A grande vantagem é a praticidade: tudo dentro de um único produto, com liquidez diária na maioria dos fundos.',
    paraQuem: 'Bom para quem quer praticidade e já investe por plataformas de banco ou corretora. Fundos com taxa de administração abaixo de 0,5% a.a. costumam ser competitivos.',
    atencao: 'A taxa de administração corrói o rendimento. Fundos de grandes bancos tradicionais costumam cobrar 1% a.a. ou mais, o que os torna piores que a poupança. Compare sempre a taxa antes de investir.',
  },

  'cdb-100': {
    resumo: 'O CDB (Certificado de Depósito Bancário) é o jeito dos bancos captarem dinheiro do público — e é um dos investimentos mais acessíveis do mercado.',
    comoFunciona: 'Você empresta dinheiro ao banco e ele te paga juros, geralmente expressos como percentual do CDI (ex: 100% do CDI). O banco usa esse dinheiro para financiar empréstimos. Quanto maior o prazo e menor o banco, maior tende a ser a taxa oferecida.',
    paraQuem: 'Adequado para perfis conservadores a moderados. Protegido pelo FGC até R$ 250 mil por CPF por instituição financeira — o que torna CDBs de bancos menores relativamente seguros dentro desse limite.',
    atencao: 'Alguns CDBs têm carência, ou seja, não permitem resgate antes do vencimento. Verifique a liquidez antes de aplicar. O IR é regressivo — quanto maior o prazo, menor a alíquota.',
  },

  'lci-lca': {
    resumo: 'LCI e LCA são letras de crédito emitidas por bancos para financiar os setores imobiliário (LCI) e do agronegócio (LCA) — e são isentas de IR para pessoas físicas.',
    comoFunciona: 'Funcionam como um CDB, mas os recursos captados são direcionados para financiamentos de imóveis ou do campo. Por conta dessa destinação social/estratégica, o governo concede isenção de Imposto de Renda. O rendimento costuma ser expresso como percentual do CDI (ex: 90% do CDI isento = equivale a ~112% do CDI tributado para alíquota de 20%).',
    paraQuem: 'Excelente para objetivos de médio prazo (acima de 90 dias, que é o prazo mínimo de carência). Protegidas pelo FGC. São muito populares em plataformas como XP, BTG e Rico.',
    atencao: 'A isenção de IR é uma grande vantagem, mas compare sempre a taxa líquida equivalente. Uma LCI a 88% do CDI pode render menos que um CDB a 110% do CDI para determinados prazos.',
  },

  'cdb-110': {
    resumo: 'CDBs que pagam acima de 100% do CDI são geralmente emitidos por bancos médios e pequenos que precisam captar recursos com taxas mais atrativas.',
    comoFunciona: 'O mecanismo é idêntico ao CDB convencional, mas a taxa maior compensa o fato de o emissor ser um banco menor. O FGC garante até R$ 250 mil por CPF por instituição, então o risco efetivo é baixo dentro desse limite. Plataformas digitais como XP, BTG e Nubank concentram boas opções.',
    paraQuem: 'Para quem quer extrair mais rendimento da renda fixa sem abrir mão da proteção do FGC. Ideal para valores abaixo do limite do FGC e prazos definidos.',
    atencao: 'Muitos CDBs de alta taxa têm liquidez apenas no vencimento. Planeje o prazo com cuidado. Distribua entre diferentes instituições para não ultrapassar o limite do FGC.',
  },

  'cri-cra': {
    resumo: 'CRI (Certificado de Recebíveis Imobiliários) e CRA (do Agronegócio) são títulos de renda fixa emitidos por securitizadoras — não por bancos — e isentos de IR.',
    comoFunciona: 'Uma securitizadora agrupa recebíveis (parcelas de imóveis, contratos agrícolas) e emite títulos lastreados nesses fluxos de caixa. Quem compra o CRI/CRA recebe os juros desses contratos. As taxas costumam ser superiores às do CDB por conta do risco maior e da ausência de garantia do FGC.',
    paraQuem: 'Para investidores moderados a arrojados com horizonte de médio a longo prazo. Geralmente acessível a partir de R$ 1.000 em plataformas como XP, BTG, e Rico.',
    atencao: 'NÃO tem proteção do FGC. O risco depende da qualidade dos recebíveis e da securitizadora. Desde 2025, novas emissões passaram a ter incidência de 5% de IR sobre os rendimentos — verifique a data de emissão antes de investir.',
  },

  'debentures': {
    resumo: 'Debêntures são títulos de dívida emitidos por empresas para financiar projetos — uma forma da empresa tomar empréstimo diretamente do mercado.',
    comoFunciona: 'A empresa emite o título, o investidor compra e recebe juros periódicos. As debêntures incentivadas (ou infraestrutura) são emitidas para projetos de rodovias, energia, saneamento e têm isenção de IR para pessoas físicas. A rentabilidade costuma ser CDI + spread ou IPCA + spread.',
    paraQuem: 'Para investidores moderados a arrojados dispostos a analisar o emissor. Permitem diversificar além dos bancos, financiando diretamente a economia real.',
    atencao: 'Sem proteção do FGC. O principal risco é o crédito da empresa emissora — uma empresa pode não honrar o pagamento. Verifique a nota de crédito (rating) da emissão. Desde 2025, algumas emissões passaram a ter tributação de 5%.',
  },

  'tesouro-ipca': {
    resumo: 'O Tesouro IPCA+ é o guardião do seu poder de compra: ele garante que seu dinheiro sempre crescerá acima da inflação.',
    comoFunciona: 'A rentabilidade é composta de duas partes: a inflação do período (IPCA) mais uma taxa de juros real definida no momento da compra (ex: IPCA + 7,5% a.a.). Mesmo que a inflação dispare, você sempre terá o juro real garantido acima dela. É negociado no Tesouro Direto e pode ser comprado a partir de R$ 30.',
    paraQuem: 'Perfeito para objetivos de longo prazo: aposentadoria, educação dos filhos, compra de imóvel em 10 anos. Quanto mais longo o prazo, mais poderoso esse título se torna.',
    atencao: 'No curto prazo, o preço do título oscila bastante (marcação a mercado) — se precisar vender antes do vencimento, pode ter perda. O ideal é carregar até o vencimento. Incide IR regressivo.',
  },

  'tesouro-pre': {
    resumo: 'O Tesouro Prefixado é uma aposta na queda dos juros: você trava hoje uma taxa fixa para receber no futuro, independente do que aconteça com a Selic.',
    comoFunciona: 'Na compra, a taxa é definida (ex: 14,5% a.a.) e não muda. Se a Selic cair ao longo do tempo, seu título se valoriza — pois pagará mais que o mercado. Se a Selic subir, o título desvaloriza na marcação a mercado. No vencimento, você sempre recebe exatamente a taxa contratada.',
    paraQuem: 'Para quem acredita que os juros vão cair no futuro e quer travar uma taxa alta hoje. Exige maior tolerância à volatilidade intermediária.',
    atencao: 'É o título com maior risco de mercado entre os do Tesouro Direto. Vender antes do vencimento pode gerar prejuízo significativo se os juros subirem. Só invista o que não precisará antes do prazo.',
  },

  'bova11': {
    resumo: 'BOVA11 é o maior ETF do Brasil — um fundo de índice que replica exatamente o desempenho do Ibovespa, comprando as mesmas ações no mesmo peso.',
    comoFunciona: 'Ao comprar uma cota de BOVA11, você investe indiretamente em mais de 80 empresas listadas na B3, como Petrobras, Vale, Itaú, Bradesco e WEG. O fundo rebalanceia a carteira automaticamente quando o índice muda. É negociado em bolsa como uma ação comum, com taxas muito baixas (cerca de 0,10% a.a.).',
    paraQuem: 'Excelente para quem quer exposição à bolsa brasileira de forma diversificada e barata, sem precisar escolher ações individualmente. Ideal para o longo prazo.',
    atencao: 'Os dados exibidos aqui são o retorno real de 2025 (histórico). Renda variável tem volatilidade — houve anos em que o Ibovespa caiu 40%. O horizonte de investimento deve ser de pelo menos 5 anos.',
  },

  'ivvb11': {
    resumo: 'IVVB11 traz o S&P 500 americano para a bolsa brasileira — você investe nas 500 maiores empresas dos EUA (Apple, Microsoft, Amazon, Google) comprando cotas em reais.',
    comoFunciona: 'O fundo replica o índice S&P 500 convertido para BRL. O retorno em reais depende de dois fatores: o desempenho das ações americanas em dólar + a variação do câmbio USD/BRL. Se o dólar sobe, o retorno em reais aumenta; se cai, diminui. Funciona como uma proteção cambial natural.',
    paraQuem: 'Para diversificação internacional sem precisar abrir conta em corretora estrangeira. Complementa bem uma carteira com ativos brasileiros.',
    atencao: 'O câmbio adiciona uma camada de imprevisibilidade. Em 2025, o dólar caiu ~14% frente ao real, o que reduziu o retorno em BRL mesmo com o S&P subindo em dólar. Dados exibidos são estimados para 2025.',
  },

  'fiis': {
    resumo: 'Fundos de Investimento Imobiliário (FIIs) permitem investir em imóveis de grande porte — shoppings, galpões logísticos, lajes corporativas, hospitais — a partir de R$ 10.',
    comoFunciona: 'O fundo capta dinheiro de vários investidores, compra ou desenvolve imóveis, e distribui os aluguéis mensalmente como dividendos. Os FIIs são obrigados por lei a distribuir pelo menos 95% do lucro semestral. São negociados na B3 como ações, com liquidez diária.',
    paraQuem: 'Perfeito para quem quer renda passiva mensal e exposição ao mercado imobiliário sem a dor de cabeça de ser proprietário. Em 2025, o IFIX (índice dos FIIs) rendeu +18,3%, com dividendos mensais.',
    atencao: 'Os dividendos são isentos de IR para pessoas físicas, mas o ganho de capital na venda das cotas é tributado em 20%. O valor das cotas oscila com as taxas de juros — quando a Selic sobe, FIIs tendem a cair.',
  },

  'acoes-br': {
    resumo: 'Investir em ações significa se tornar sócio de empresas reais — com direito a participar dos lucros e da valorização do negócio.',
    comoFunciona: 'Este card simula um portfólio das três ações mais negociadas da B3: Petrobras (PETR4), Vale (VALE3) e Itaú (ITUB4). Cada empresa pertence a um setor diferente — energia, mineração e financeiro — oferecendo diversificação básica. O retorno inclui dividendos e valorização das cotas.',
    paraQuem: 'Para investidores com perfil arrojado e horizonte de longo prazo. Ações exigem estômago para oscilações: não é raro ver uma carteira cair 30% em momentos de crise.',
    atencao: 'Os dados exibidos são históricos de 2025. Ações não têm garantia de retorno. Selecionar ações individualmente requer pesquisa aprofundada. Para a maioria dos investidores, ETFs como o BOVA11 são uma alternativa mais segura.',
  },

  'ouro': {
    resumo: 'O ouro é o ativo de proteção mais antigo da humanidade — uma reserva de valor que existe há mais de 5.000 anos e continua relevante no século XXI.',
    comoFunciona: 'No Brasil, é possível investir em ouro via contratos na B3 (OZ1D), ETFs de ouro ou fundos. O preço é cotado em dólar no mercado internacional e convertido para reais. Em 2025, o ouro disparou +47% em BRL — combinação de alta no preço em USD e valorização do dólar frente ao real no período de maior tensão.',
    paraQuem: 'Funciona como seguro de portfólio: quando o mundo entra em crise (guerras, recessões, incertezas geopolíticas), o ouro sobe enquanto outros ativos caem. Recomenda-se manter entre 5% e 10% da carteira.',
    atencao: 'Ouro não paga dividendos nem juros — só ganha quem vende por mais do que comprou. Pode ficar anos sem valorizar em períodos de estabilidade. O retorno de 2025 foi excepcional e não deve ser tomado como referência futura.',
  },

  'boi-gordo': {
    resumo: 'O Brasil é o maior exportador de carne bovina do mundo — e o Boi Gordo é a commodity que movimenta esse mercado, negociada na B3 via contratos futuros.',
    comoFunciona: 'O preço do boi gordo é cotado em reais por arroba (@) e reflete a oferta e demanda de gado pronto para abate. Investidores individuais acessam essa exposição via ETFs, fundos de commodities ou contratos na B3. Em 2025, o preço subiu +10,6% impulsionado pela forte demanda interna e das exportações.',
    paraQuem: 'Interessante para diversificação em ativos reais com baixa correlação com a bolsa. Também serve como proteção contra inflação de alimentos.',
    atencao: 'Alta volatilidade por fatores difíceis de prever: clima, doenças, políticas de exportação, câmbio. Não é um investimento para iniciantes. Dados exibidos são históricos de 2025.',
  },

  'soja': {
    resumo: 'O Brasil é o maior produtor de soja do mundo — uma posição que torna essa commodity estratégica para o agronegócio e para investidores que buscam diversificação.',
    comoFunciona: 'A soja é negociada em bolsas internacionais (CBOT em Chicago) e no mercado físico brasileiro. O preço em reais é influenciado pelo preço em dólar na CBOT + câmbio + logística interna. Investidores acessam via fundos de commodities, ETFs ou contratos futuros. Em 2025, a soja subiu +12,6% em BRL.',
    paraQuem: 'Para investidores que querem exposição ao agronegócio brasileiro e à dinâmica de oferta e demanda global de alimentos. Funciona bem como componente de diversificação.',
    atencao: 'O preço da soja é altamente dependente do clima (El Niño, La Niña), das decisões de plantio nos EUA e das compras da China. Ciclos de superprodução podem deprimir os preços por anos seguidos.',
  },

  'petroleo': {
    resumo: 'O petróleo (Brent) é a commodity mais negociada do mundo — e em 2025 foi um dos piores investimentos, com queda de -14,5% em BRL.',
    comoFunciona: 'O preço do barril Brent é cotado em dólar e impacta diretamente a Petrobras, os combustíveis e boa parte da inflação global. Investidores acessam via ETFs de energia, fundos de commodities ou ações de petroleiras. O resultado em BRL em 2025 foi agravado pela valorização do real frente ao dólar.',
    paraQuem: 'Especuladores de curto prazo e investidores institucionais que precisam de hedge de energia. Não é recomendado como investimento de longo prazo para o investidor comum.',
    atencao: 'Petróleo é um dos ativos mais voláteis do mundo: influenciado por guerras, decisões da OPEP, transição energética e ciclos econômicos globais. A tendência estrutural de longo prazo aponta para declínio com a expansão das energias renováveis. Os -14,5% de 2025 são dados reais — incluídos aqui para mostrar que nem todo investimento sobe.',
  },

  // ── RENDA FIXA ADICIONAL ──────────────────────────────────

  'lig': {
    resumo: 'A LIG (Letra Imobiliária Garantida) é um título de renda fixa emitido por bancos, isento de IR para pessoas físicas, com garantia especial lastreada em crédito imobiliário.',
    comoFunciona: 'Funciona de forma similar à LCI, mas tem uma camada extra de proteção: o banco separa uma carteira de crédito imobiliário especificamente para garantir o pagamento da LIG. Essa carteira fica segregada do patrimônio do banco — mesmo em caso de falência, os investidores da LIG têm prioridade sobre esses ativos. Prazo mínimo: 12 meses.',
    paraQuem: 'Investidores conservadores a moderados que buscam isenção de IR com proteção reforçada. Alternativa ao LCI/LCA com rating de crédito potencialmente mais robusto.',
    atencao: 'Não é coberta pelo FGC, mas possui garantia própria segregada. Verifique a qualidade da carteira de garantias e do banco emissor. Menor liquidez que alguns CDBs — verifique o prazo antes de investir.',
  },

  'letra-financeira': {
    resumo: 'A Letra Financeira (LF) é um título de dívida emitido por instituições financeiras para captação de longo prazo — com taxas mais altas em troca de um prazo mínimo de 2 anos.',
    comoFunciona: 'O banco emite a LF para captar recursos de médio e longo prazo. O investidor empresta dinheiro por no mínimo 2 anos e recebe CDI + spread (geralmente 0,5% a 2% a.a.). Por ter prazo mínimo de 24 meses, o IR é sempre de 15% — a alíquota mais baixa da tabela regressiva. Ticket mínimo: R$ 50.000.',
    paraQuem: 'Investidores com capital acima de R$ 50.000 que não precisam de liquidez no curto prazo e querem extrair rentabilidade acima do CDI com prazo definido.',
    atencao: 'Sem cobertura do FGC. O risco é o banco emissor. Não tem liquidez antes do vencimento na maioria dos casos. Distribua entre diferentes emissores para reduzir o risco de concentração.',
  },

  // ── PREVIDÊNCIA ───────────────────────────────────────────

  'pgbl': {
    resumo: 'O PGBL (Plano Gerador de Benefício Livre) é o plano de previdência privada mais indicado para quem faz declaração completa do IR — permite deduzir as contribuições da base de cálculo do imposto.',
    comoFunciona: 'Você aplica periodicamente e o dinheiro é investido em um fundo (geralmente atrelado ao CDI ou renda fixa). O grande diferencial: as contribuições podem ser deduzidas do IR anual, em até 12% da renda bruta tributável. Na saída, o IR incide sobre o valor total resgatado (principal + rendimentos), com a tabela regressiva de previdência: começa em 35% para resgates em menos de 2 anos e chega a 10% para mais de 10 anos.',
    paraQuem: 'Ideal para quem faz declaração completa do IR, tem renda tributável alta e pretende manter o investimento por mais de 10 anos. O benefício de "diferimento fiscal" é poderoso: você investe o dinheiro que pagaria de IR hoje e só recolhe no futuro, com alíquota menor.',
    atencao: 'Atenção: o IR recai sobre o TOTAL do saque, não apenas os ganhos. Para prazos curtos (menos de 4 anos) e tabela regressiva, isso pode ser desvantajoso. A simulação aqui não inclui o benefício da dedução na declaração anual. Analise com um planejador financeiro.',
  },

  'vgbl': {
    resumo: 'O VGBL (Vida Gerador de Benefício Livre) é o plano de previdência para quem declara pelo modelo simplificado ou já usa o limite do PGBL — o IR incide somente sobre os rendimentos, não sobre o total.',
    comoFunciona: 'Funciona como o PGBL, mas sem a dedução de IR nas contribuições. A vantagem está na saída: o imposto incide apenas sobre os rendimentos, usando a mesma tabela regressiva de previdência (35% a 10%). Isso o torna mais eficiente que fundos convencionais para horizontes longos, especialmente acima de 10 anos (alíquota de 10%).',
    paraQuem: 'Recomendado para quem declara pelo modelo simplificado, autônomos com renda variável ou quem já atingiu o limite de dedução do PGBL. Também indicado para planejamento sucessório, pois o saldo de previdência não entra em inventário.',
    atencao: 'A taxa de administração corrói o rendimento — prefira planos com taxa abaixo de 1% a.a. Compare com outras alternativas de renda fixa para o mesmo prazo. Fundos de previdência com alocação agressiva têm risco adicional de mercado.',
  },

  // ── ESTRUTURADO ───────────────────────────────────────────

  'coe': {
    resumo: 'O COE (Certificado de Operações Estruturadas) combina proteção de capital com participação em algum ativo de risco — você não perde o principal, mas tem um teto de ganho.',
    comoFunciona: 'O banco estrutura o produto usando derivativos: uma parte do capital é investida em renda fixa (para garantir o retorno do principal), e o restante fica em uma opção sobre algum ativo (S&P 500, Ibovespa, câmbio, etc.). Se o ativo sobe, você participa dos ganhos até um cap. Se cai, você recebe de volta o principal nominal. Esta simulação modela um COE típico de capital protegido equivalente a ~85% do CDI.',
    paraQuem: 'Para investidores moderados que querem alguma exposição ao mercado sem risco de perda do principal. Bom para quem está começando a sair da renda fixa ou quer diversificar sem assumir risco integral.',
    atencao: 'Proteção de capital é nominal — não protege contra inflação. O cap de ganho pode ser baixo dependendo da estrutura. Liquidez geralmente zero antes do vencimento. Leia o prospecto com atenção, pois cada COE tem condições diferentes. IR de 15% a 22,5% sobre o ganho conforme o prazo.',
  },

  // ── CRIPTOMOEDAS ──────────────────────────────────────────

  'bitcoin': {
    resumo: 'Bitcoin é a maior criptomoeda do mundo — uma moeda digital descentralizada criada em 2009 que se tornou uma reserva de valor global, com volatilidade extrema e retornos históricos impressionantes.',
    comoFunciona: 'Bitcoin funciona em uma rede peer-to-peer sem banco central. Seu fornecimento é limitado a 21 milhões de unidades. No Brasil, é negociado em corretoras de criptoativos (Mercado Bitcoin, Binance, Coinbase) ou via ETFs de Bitcoin na B3 (BITH11, HASH11). Em 2025, o BTC subiu ~120% em dólar — mas a valorização do real reduziu o retorno em BRL para ~89% (estimado).',
    paraQuem: 'Para investidores com perfil muito arrojado e horizonte de longo prazo, que entendem e aceitam a volatilidade extrema. Recomenda-se alocar no máximo 1% a 5% da carteira total em criptoativos.',
    atencao: 'Extremamente volátil: quedas de 50% a 80% são históricas e se repetem. Regulamentação em evolução no Brasil e no mundo. Risco de custódia (exchange hackeada, chave perdida). IR de 15% sobre ganho de capital para operações acima de R$ 35 mil/mês. Dado exibido é estimado.',
  },

  'ethereum': {
    resumo: 'Ethereum é a segunda maior criptomoeda — uma plataforma de contratos inteligentes que viabiliza DeFi, NFTs e Web3, mas que em 2025 teve um dos piores desempenhos entre os grandes ativos.',
    comoFunciona: 'Diferente do Bitcoin, o Ethereum é uma plataforma de programação descentralizada. O ETH é o "combustível" (gas) que paga as transações na rede. É negociado nas mesmas corretoras de cripto e via ETFs na B3. Em 2025, o ETH caiu cerca de ~40% em USD, agravado pela valorização do real — resultado em BRL estimado em aproximadamente −48%.',
    paraQuem: 'Investidores com perfil muito arrojado e alta tolerância a perdas. O ETH tem ciclos de alta e baixa mais pronunciados que o Bitcoin, com menor adoção como reserva de valor.',
    atencao: 'Em 2025, o ETH registrou performance muito negativa, incluída aqui para ilustrar que criptomoedas podem tanto multiplicar quanto destruir capital rapidamente. Dado estimado — a volatilidade real pode ser ainda maior.',
  },

  // ── COMMODITIES ADICIONAIS ────────────────────────────────

  'cafe-arabica': {
    resumo: 'O café arábica foi uma das commodities de maior destaque em 2025, impulsionado por quebras de safra no Brasil e demanda global aquecida.',
    comoFunciona: 'O café arábica é negociado na ICE Futures US (bolsa de Nova York) em centavos de dólar por libra. O preço em BRL é influenciado pelo preço internacional + câmbio. Investidores acessam via ETFs de commodities, fundos específicos ou contratos futuros. O Brasil é o maior produtor mundial, mas exporta em dólar — então o câmbio impacta o retorno local.',
    paraQuem: 'Para quem quer diversificar em commodities agrícolas. O café tem baixa correlação com ações e renda fixa, sendo um componente de diversificação interessante.',
    atencao: 'Alta volatilidade determinada por clima (geadas, secas), pragas e política de estoques. O retorno de 2025 foi excepcional e não representa uma tendência de longo prazo. Dado estimado.',
  },

  'milho': {
    resumo: 'O milho é uma das commodities agrícolas mais importantes do mundo — usado como ração animal, biocombustível e alimento — mas teve performance negativa em 2025.',
    comoFunciona: 'Negociado na CBOT (Chicago) em dólares por bushel e no mercado físico brasileiro pela CEPEA. O preço em BRL é afetado pelo dólar e pelas safras do Brasil e dos EUA. Investidores acessam via fundos de commodities ou contratos futuros na B3. Em 2025, a supersafra global pressionou os preços para baixo.',
    paraQuem: 'Para diversificação em commodities agrícolas com exposição ao ciclo do agronegócio. Mais correlacionado com clima e ciclos de produção que com os mercados financeiros tradicionais.',
    atencao: 'Ciclos de supersafra podem manter os preços baixos por vários anos. Altamente dependente do câmbio BRL/USD. Dado de 2025 estimado — incluído para mostrar que nem toda commodity sobe.',
  },

  'acucar': {
    resumo: 'O açúcar (contrato NY11) é uma das commodities mais antigas do mundo — e em 2025 teve queda moderada pressionada pelo excesso de oferta global.',
    comoFunciona: 'O açúcar bruto é negociado na ICE Futures US (contrato NY11) em centavos de dólar por libra. O Brasil, maior exportador mundial, é o principal formador de preços. O preço em BRL é afetado pelo câmbio e pela competição com etanol (quando o petróleo sobe, usinas desviam cana para etanol, reduzindo oferta de açúcar). Em 2025, o excesso de produção pressionou os preços.',
    paraQuem: 'Para diversificação em commodities com conexão ao agronegócio brasileiro e ao mercado energético. Tem baixa correlação com ativos financeiros tradicionais.',
    atencao: 'O mercado de açúcar é influenciado por fatores complexos: energia (etanol), câmbio, clima e demanda asiática. Volatilidade moderada a alta. Dado de 2025 estimado.',
  },

  // ── INTERNACIONAL ─────────────────────────────────────────

  'bdrs': {
    resumo: 'BDRs (Brazilian Depositary Receipts) permitem investir em ações de empresas estrangeiras — como Apple, Amazon, Tesla e Microsoft — diretamente pela bolsa brasileira, em reais.',
    comoFunciona: 'Um banco depositário emite certificados lastreados em ações estrangeiras. Cada BDR representa uma fração de uma ação lá fora. O retorno combina o desempenho da ação no exterior + variação cambial. Na B3, existem BDRs de centenas de empresas americanas, europeias e asiáticas. O retorno em 2025 acompanhou aproximadamente o IVVB11 para carteiras diversificadas.',
    paraQuem: 'Para quem quer diversificação internacional sem abrir conta em corretora estrangeira. Complementa bem uma carteira concentrada em ativos brasileiros.',
    atencao: 'O retorno em BRL depende muito do câmbio. Com o real apreciado em 2025, os ganhos em dólar foram parcialmente corroídos. Há custos adicionais de câmbio e algumas BDRs têm baixa liquidez. Dado estimado para 2025.',
  },

  // ── IMÓVEL ────────────────────────────────────────────────

  'imovel-fipezap': {
    resumo: '⚠ Esta simulação é baseada no Índice FipeZap de valorização de imóveis residenciais — uma média nacional. Não representa um imóvel específico, e os custos reais são muito maiores.',
    comoFunciona: 'O FipeZap mede a variação dos preços de anúncios de imóveis residenciais em dezenas de cidades brasileiras. Em 2025, a média nacional foi de aproximadamente +8,5%. A simulação mostra apenas a valorização do índice — sem considerar renda de aluguel (que pode adicionar 4–6% a.a. brutos) nem os custos envolvidos.',
    paraQuem: 'Proprietários de imóveis que querem comparar com outras alternativas de investimento. Ou investidores avaliando se comprar imóvel faz sentido frente à renda fixa e renda variável.',
    atencao: 'ATENÇÃO — Esta simulação NÃO reflete a realidade de comprar um imóvel: (1) ITBI: ~3% do valor na compra; (2) corretagem: 5–6% na venda; (3) IPTU e condomínio: custos anuais; (4) manutenção e vacância; (5) IR de 15% sobre o ganho de capital na venda (com isenção apenas para imóveis até R$ 440 mil ou reinvestimento). Imóvel tem alta iliquidez — vender pode levar meses. Compare com cautela.',
  },
}
