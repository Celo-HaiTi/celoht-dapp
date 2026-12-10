import type { LessonPage, LessonQuestion } from "./lessons.ts";

const references = {
  cfpbToolkit: {
    id: "cfpb-your-money-your-goals-toolkit",
    title: "Your Money, Your Goals toolkit",
    publisher: "Consumer Financial Protection Bureau",
    url: "https://www.consumerfinance.gov/consumer-tools/educator-tools/your-money-your-goals/toolkit/",
    accessedAt: "2026-12-10",
  },
  cfpbSpendingTracker: {
    id: "cfpb-spending-tracker",
    title: "Spending tracker",
    publisher: "Consumer Financial Protection Bureau",
    url: "https://files.consumerfinance.gov/f/documents/cfpb_your-money-your-goals_spending_tracker_2018-11_ADA.pdf",
    accessedAt: "2026-12-10",
  },
  cfpbCashFlowBudget: {
    id: "cfpb-creating-cash-flow-budget",
    title: "Creating a cash flow budget",
    publisher: "Consumer Financial Protection Bureau",
    url: "https://files.consumerfinance.gov/f/documents/cfpb_your-money-your-goals_cash_flow_budget_tool_2018-11_ADA.pdf",
    accessedAt: "2026-12-10",
  },
  fdicMoneySmart: {
    id: "fdic-money-smart",
    title: "Money Smart",
    publisher: "Federal Deposit Insurance Corporation",
    url: "https://www.fdic.gov/consumer-resource-center/money-smart",
    accessedAt: "2026-12-10",
  },
};

const lessonId = "household-budget-design-chapter-1-lesson-1";

const pages: LessonPage[] = [
  {
    id: "",
    title: "Um orçamento familiar é um plano de decisões, não um julgamento",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Definir orçamento familiar e diferenciá-lo de um registro de transações passadas.",
      "Identificar a renda, as contas, os gastos flexíveis, os custos periódicos e os objetivos que um plano utilizável pode incluir.",
      "Explicar as premissas e os limites por trás de uma estimativa de orçamento, sem tratá-la como uma regra universal.",
    ],
    paragraphs: [
      "Um orçamento familiar é um plano limitado a um período de tempo que compara a renda disponível esperada com os usos previstos do dinheiro. Ele pode ajudar uma família a decidir quais contas vencerão, quanto reservar para custos que não chegam todos os meses e se uma meta declarada é viável com base nas informações disponíveis. Um orçamento não avalia o caráter de uma pessoa e não torna a renda previsível. É um documento de trabalho para decisões, que deve ser revisado quando surgirem novas evidências.",
      "Mantenha o plano separado do registro de transações. Um extrato bancário, recibo, caderno de caixa ou lançamento em um controle de gastos descreve o que já aconteceu; um orçamento descreve o que a família espera fazer e pretende fazer a seguir. Comparar os dois pode revelar uma diferença de prazo, um custo subestimado ou uma alteração na renda. O kit Your Money, Your Goals do CFPB inclui ferramentas para acompanhar renda e contas, tomar decisões de gastos e criar um orçamento de fluxo de caixa. Essas ferramentas apoiam um processo de planejamento; não prescrevem uma única divisão que sirva a todas as famílias.",
      "Um plano prático pode listar renda líquida, contas essenciais, custos flexíveis, pagamentos de dívidas, economia ou outras metas e despesas ocasionais, como material escolar, taxas anuais ou reparos. As categorias são rótulos de trabalho, não rótulos morais: a alimentação pode ser necessária, embora a quantidade permaneça ajustável; uma conta fixa ainda pode ser renegociada; e um custo descrito como opcional pode ser importante para o bem-estar da família. Registre a finalidade e a data de vencimento, além do valor, quando esses detalhes afetarem uma decisão.",
      "A primeira pergunta é a qual período o plano se refere. Um orçamento mensal é conveniente para contas mensais, mas pode ocultar ciclos semanais de pagamento ou uma conta vencida antes do próximo salário. Um calendário de fluxo de caixa acrescenta datas e saldos iniciais. Nenhuma visão substitui a outra: o total do período verifica se a renda esperada cobre as saídas previstas, enquanto o calendário verifica se haverá dinheiro disponível nas datas em que os pagamentos vencem. Os integrantes da família também podem manter contas separadas, compartilhadas ou misturadas; o plano deve representar a forma que eles realmente utilizam.",
      "Os exemplos desta lição usam dólares somente para tornar a aritmética visível. São ilustrativos, não recomendações, regras de elegibilidade ou previsões. Impostos sobre renda, benefícios públicos, descontos em folha, proteções ao consumidor, acesso a serviços bancários e calendários de pagamento comuns variam conforme o país e as circunstâncias individuais. Use orientações oficiais locais para esses detalhes. Se uma informação estiver incompleta, identifique as estimativas como estimativas e indique o que mudaria a conclusão, em vez de preencher lacunas com precisão inventada.",
    ],
    definitions: [
      { term: "Orçamento familiar", explanation: "Um plano datado que compara a renda disponível esperada com contas, gastos, reservas e metas planejados para um período definido." },
      { term: "Registro de transações", explanation: "Evidência de um pagamento ou depósito passado, como um recibo ou lançamento na conta; não é, por si só, uma previsão de caixa futuro." },
      { term: "Fluxo de caixa", explanation: "O momento e o valor do dinheiro que entra e sai de uma família ao longo do tempo." },
    ],
    tables: [{
      title: "Separe as perguntas de planejamento",
      headers: ["Visão", "Pergunta respondida", "Evidência típica"],
      rows: [
        ["Orçamento do período", "As entradas esperadas cobrem os usos previstos no período escolhido?", "Registros de pagamento, contas, estimativas e reservas planejadas"],
        ["Calendário de fluxo de caixa", "Haverá dinheiro disponível em cada data de vencimento?", "Datas de pagamento, datas de depósito e saldo inicial"],
        ["Registro de transações", "O que efetivamente entrou ou saiu?", "Recibos, extratos, controle de caixa e confirmações de pagamento"],
      ],
    }],
    exercise: "Escolha uma família fictícia. Escreva o período do orçamento, liste quatro categorias que ela deveria considerar e indique um registro que poderia verificar cada valor esperado. Marque separadamente as estimativas e os fatos observados.",
    references: [references.cfpbToolkit, references.cfpbCashFlowBudget, references.fdicMoneySmart],
  },
  {
    id: "",
    title: "Construa o plano a partir da renda utilizável e das obrigações reais",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Diferenciar renda líquida de salário bruto e explicar por que essa distinção importa para o planejamento de caixa.",
      "Classificar custos regulares, variáveis e periódicos, registrando a incerteza.",
      "Usar registros e um controle de gastos para melhorar as estimativas, sem pressupor que todas as famílias tenham os mesmos documentos.",
    ],
    paragraphs: [
      "Comece pelo valor e pelo momento do dinheiro que realmente pode ser usado com os gastos da família. Para um empregado, o salário bruto é o valor antes dos descontos; o salário líquido é o valor recebido após descontos como impostos ou contribuições a benefícios. Se o orçamento usar o salário bruto, embora as contas devam ser pagas com o salário líquido, ele superestima o caixa disponível. Trabalho autônomo, benefícios, remessas, renda compartilhada e ganhos em dinheiro exigem evidências e prazos diferentes. Use os registros disponíveis à família e indique o que eles não mostram.",
      "Para renda variável, separe uma base confiável de valores incertos. Um histórico recente de depósitos pode ajudar a estimar uma faixa, mas um histórico curto não prova que o próximo mês será igual. Um cenário conservador pode verificar se as contas fixas ainda poderão ser pagas caso a renda variável seja menor. Não transforme silenciosamente o melhor mês em renda mensal garantida. Se a família quiser um único valor de planejamento, registre o método e revise-o em comparação com os depósitos reais.",
      "Classifique os custos pela forma e pelo momento em que ocorrem. Contas regulares se repetem em um cronograma conhecido; custos flexíveis variam conforme o uso ou a escolha; custos periódicos chegam com menos frequência, como seguro anual, despesas sazonais escolares ou manutenção. Esses rótulos ajudam a estimar o prazo, mas não são definições econômicas fixas. Um custo pode ser necessário e variável ao mesmo tempo. Para cada item, registre o valor, a data de vencimento, a forma de pagamento e se o valor é observado, cotado ou estimado.",
      "Um controle de gastos pode tornar as estimativas mais baseadas em evidências. Registre a data, o valor e uma descrição útil; depois, agrupe as transações apenas com o detalhe necessário para uma decisão. Uma compra em dinheiro pode exigir lançamento por escrito; um extrato digital pode omitir o contexto, como qual integrante da família ou finalidade está relacionada à cobrança. Não coletem senhas de contas, números completos de cartão ou dados pessoais desnecessários em uma planilha compartilhada. O CFPB oferece o Spending tracker como uma ferramenta opcional; uma família pode usar um equivalente local acessível.",
      "Converta um custo periódico conhecido em valor de planejamento somente com o período subjacente claramente indicado. Se uma taxa anual for $1,440, dividir por 12 resulta em $120 por mês como meta média de reserva. Isso não altera a data de vencimento da taxa e não significa que $120 já tenham sido economizados. A família deve decidir onde manter a reserva, se os recursos estão disponíveis e como ajustar o plano caso a conta real mude. Se a data de vencimento estiver próxima e não houver reserva, a média mensal por si só não resolve a necessidade imediata de caixa.",
    ],
    definitions: [
      { term: "Renda bruta", explanation: "Renda antes dos descontos que reduzem o valor recebido; seu significado depende da remuneração ou da forma de obtenção da renda." },
      { term: "Renda líquida", explanation: "Dinheiro recebido após os descontos aplicáveis e disponível para o plano de caixa da família." },
      { term: "Custo periódico", explanation: "Um custo que ocorre com menos frequência do que o período do orçamento; seu valor e vencimento devem ser estimados separadamente." },
    ],
    formulas: [{
      expression: "Valor mensal de planejamento para um custo anual regular = custo anual estimado ÷ 12",
      explanation: "Este cálculo distribui uma estimativa anual por doze períodos mensais de planejamento; não prova que a reserva já foi formada nem que o vencimento seja mensal.",
      variables: [
        { symbol: "custo anual", meaning: "O total esperado para um período nominal de doze meses, com base em uma conta, cotação ou estimativa claramente identificada." },
        { symbol: "12", meaning: "O número de meses usado nesta média ilustrativa; outro período de orçamento exige uma conversão diferente." },
      ],
      workedCalculation: "Uma taxa anual ilustrativa de $1,440 corresponde a uma média de $120 por mês para fins de planejamento. Confirme o valor real e a data de vencimento antes de confiar na estimativa.",
    }],
    tables: [{
      title: "Classifique sem ocultar a incerteza",
      headers: ["Item", "Rótulo útil", "Registro a verificar"],
      rows: [
        ["Salário líquido", "Entrada regular", "Recibo de pagamento recente ou registro de depósito"],
        ["Depósito sazonal de trabalho autônomo", "Entrada variável", "Histórico de depósitos e próxima data esperada de pagamento"],
        ["Conta mensal de energia elétrica", "Regular, mas o valor pode variar", "Contas recentes e data de vencimento"],
        ["Custo escolar ou de seguro anual", "Custo periódico", "Conta anterior, cotação atual ou aviso oficial de taxa"],
      ],
    }],
    exercise: "Para uma família fictícia, classifique uma entrada regular, uma entrada variável, uma conta recorrente e um custo periódico. Para cada uma, registre a fonte, o prazo e a incerteza.",
    references: [references.cfpbToolkit, references.cfpbSpendingTracker],
  },
  {
    id: "",
    title: "Exemplo resolvido: um saldo positivo mensal ainda pode ocultar uma diferença de prazo",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Calcular o saldo de um período a partir das entradas e saídas informadas.",
      "Conciliar um orçamento mensal com uma sequência datada de fluxo de caixa.",
      "Explicar por que um saldo positivo no período não garante que todos os pagamentos sejam liquidados no prazo.",
    ],
    paragraphs: [
      "Considere uma família fictícia com $2,500 em salário líquido esperado durante um mês e $160 de renda variável que já foi recebida. As entradas listadas do mês são, portanto, $2,660. A família estima saídas totais planejadas de $2,620, incluindo contas regulares, gastos flexíveis e uma reserva mensal de $120 para um custo anual. A aritmética do período é $2,660 − $2,620 = $40 restantes. Essa é uma margem estimada pequena, não a prova de que a família tenha uma reserva de segurança de $40.",
      "Agora adicione datas. Suponha que o saldo disponível inicial seja $1,100. O aluguel de $900 vence no dia 1, restando $200. Um salário de $1,250 chega no dia 5, elevando o saldo para $1,450. Contas de serviços públicos e $300 em supermercado totalizam $460 no dia 7, restando $990. O depósito variável de $160 chega no dia 12, elevando o saldo para $1,150; o segundo salário de $1,250 chega no dia 15, elevando-o para $2,400. Os demais custos planejados somam $1,260 e vencem no dia 18, restando $1,140. O saldo final é $40 maior que o saldo inicial, o que é consistente com os totais mensais.",
      "A sequência de prazos é importante. Se o salário do dia 5 atrasar, a família poderá enfrentar uma falta temporária de caixa após o aluguel, mesmo que o orçamento do mês inteiro apresente saldo positivo. Uma data de pagamento, de depósito ou um saldo inicial diferente das premissas altera o resultado. Um orçamento de fluxo de caixa, portanto, registra o dinheiro inicial, as entradas datadas e as saídas datadas em ordem; não deve tratar um depósito esperado como recebido antes de ele chegar.",
      "Este cálculo também separa fato observado de plano. A renda variável de $160 é descrita como recebida neste exemplo. Os demais valores de salário e datas de vencimento são premissas do exercício. Em um orçamento real, contracheques, contas e registros bancários ajudariam a confirmar os valores e as datas, sujeitos à privacidade e ao acesso. Se um valor for desconhecido, apresente um cenário de renda menor ou atraso no pagamento, em vez de considerar certa a estimativa.",
      "O exemplo não recomenda usar um saldo, valor de reserva ou estratégia de pagamento específico. Ele demonstra um método: some o período e depois teste a sequência. A família pode escolher outro período orçamentário, ciclo de pagamento, estrutura de categorias ou método de acompanhamento. Se as obrigações forem superiores à renda disponível esperada ou as datas não estiverem alinhadas, o cálculo identifica uma questão de planejamento; não estabelece qual conta deve ser deixada de pagar nem qual produto financeiro deve ser utilizado.",
    ],
    formulas: [{
      expression: "Saldo do período = saldo inicial + entradas datadas − saídas datadas",
      explanation: "Aplique os lançamentos em ordem cronológica para verificar a disponibilidade de caixa no curto prazo; um total apenas no fim do período pode ocultar um saldo negativo temporário.",
      variables: [
        { symbol: "saldo inicial", meaning: "Dinheiro efetivamente disponível no início do período de planejamento escolhido." },
        { symbol: "entradas datadas", meaning: "Depósitos ou outros recebimentos lançados na data em que são esperados ou confirmados, com esse status indicado." },
        { symbol: "saídas datadas", meaning: "Pagamentos registrados na data prevista de vencimento ou transação." },
      ],
      workedCalculation: "O exemplo termina com $1,140 a partir de um saldo inicial de $1,100: $1,100 + $2,660 de entradas − $2,620 de saídas = $1,140.",
    }],
    examples: [{
      title: "Plano mensal ilustrativo e verificação do fluxo de caixa",
      illustrative: true,
      steps: [
        "Liste um salário líquido de $2,500 e renda variável recebida de $160: o total das entradas é $2,660.",
        "Some saídas planejadas de $2,620, incluindo a média mensal de $120 para um custo anual.",
        "Calcule o saldo do período: $2,660 − $2,620 = $40.",
        "Aplique os lançamentos datados ao saldo inicial de $1,100; o saldo final é $1,140.",
        "Altere a data ou o valor de um depósito e calcule novamente antes de considerar o plano viável.",
      ],
      conclusion: "O total do período e a sequência datada de caixa coincidem com as premissas informadas; nenhum dos dois garante renda ou prazo futuro de pagamento.",
    }],
    exercise: "Altere o salário do dia 5 do exemplo para $1,000 e recalcule o saldo após cada evento datado. Identifique se o total no fim do período ou uma data anterior revela primeiro um problema.",
    references: [references.cfpbCashFlowBudget, references.cfpbToolkit],
  },
  {
    id: "",
    title: "Revise compensações, incertezas e erros comuns de orçamento",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Identificar erros comuns causados pela mistura de estimativas, médias e transações confirmadas.",
      "Usar um cenário de renda menor ou custo maior para testar um plano, sem apresentá-lo como previsão.",
      "Proteger a privacidade da família, mantendo evidências suficientes para revisar o plano.",
    ],
    paragraphs: [
      "Um erro comum é contar o mesmo dinheiro duas vezes — por exemplo, registrar um salário como renda e também considerar o limite do cartão de crédito como dinheiro disponível. O empréstimo cria uma obrigação de pagamento; não é renda recebida. Outro erro é descontar um custo periódico como conta mensal e novamente como conta anual. Identifique o valor e o período de cada quantia para que a mesma obrigação apareça uma vez no total do período, enquanto sua reserva e data de vencimento permaneçam visíveis no plano de fluxo de caixa.",
      "Médias são resumos úteis, mas podem ocultar variações. Dividir um custo anual por doze ajuda a compará-lo com a renda mensal, mas o pagamento real pode vencer em um único mês. Fazer a média dos ganhos variáveis pode ajudar a construir um cenário, mas o valor pode não chegar no prazo esperado. Mantenha uma situação de referência, um caso de renda menor ou pagamento atrasado e as evidências de cada uma. Um cenário responde à pergunta “o que aconteceria se estas premissas ocorressem?”; não prevê que elas ocorrerão.",
      "As categorias do orçamento também refletem escolhas e contextos locais. Regras como divisões por percentuais fixos não são requisitos universais e podem não se adequar a renda irregular, custos elevados de moradia, cuidados com dependentes, dívidas ou preços locais. Não trate custos necessários como desperdício nem presuma que uma família consiga reduzir uma conta sem uma alternativa prática. O objetivo é tornar explícitas as compensações, identificar restrições e decidir que informação ou apoio é necessário.",
      "Privacidade e acesso são importantes. Nem todas as famílias têm acesso a serviços bancários pela internet, registros estáveis, um dispositivo privado ou contas no nome de uma única pessoa. Um registro em papel, uma planilha de envelopes em dinheiro ou uma revisão verbal podem funcionar, caso a família os escolha. Não solicite senhas, dados completos de cartão, números de conta, dados migratórios ou identificadores sensíveis em um exercício de sala de aula. Se registros compartilhados forem usados, conversem sobre quem pode vê-los e remova detalhes desnecessários para a decisão.",
      "Quando os números não fecharem, primeiro confira a aritmética e o período. Depois identifique quais informações são confirmadas, estimadas ou ausentes. Uma próxima etapa prática pode ser atualizar o valor de uma conta, ajustar o período de planejamento às datas de renda, conversar sobre uma data de vencimento com o fornecedor ou consultar um serviço local qualificado. Esta lição não determina qual obrigação deve ser adiada, não recomenda empréstimos e não estabelece elegibilidade para benefícios. As regras locais e suas consequências diferem; use informações oficiais locais antes de tomar uma decisão com efeitos relevantes.",
    ],
    definitions: [
      { term: "Cenário", explanation: "Um cálculo condicional que mostra como seria um plano caso as premissas informadas fossem válidas; não é uma previsão." },
      { term: "Reserva", explanation: "Dinheiro deliberadamente separado para uma finalidade futura definida; um lançamento no orçamento, por si só, não confirma que os recursos estão disponíveis." },
      { term: "Saldo disponível", explanation: "Dinheiro que pode ser utilizado em determinado momento, sujeito a transações pendentes, bloqueios, acesso à conta e regras do prestador." },
    ],
    tables: [{
      title: "Erro comum e uma verificação mais segura",
      headers: ["Risco de erro", "Por que induz ao engano", "Etapa de revisão"],
      rows: [
        ["Contar o limite do cartão de crédito como renda", "Adiciona recursos emprestados sem mostrar o pagamento", "Liste o empréstimo separadamente, com seus termos e obrigação de pagamento"],
        ["Usar uma média mensal como o valor do vencimento", "A conta pode chegar como um único pagamento maior", "Registre a data real de vencimento e teste o saldo antes dela"],
        ["Considerar renda incerta como garantida", "Uma falta de caixa pode ocorrer antes de o depósito chegar", "Identifique a estimativa e teste um caso menor ou atrasado"],
        ["Salvar mais dados da conta do que o necessário", "Aumenta a exposição à privacidade e à segurança", "Use registros mínimos, mascarados ou fictícios nos exercícios"],
      ],
    }],
    examples: [{
      title: "Revisão ilustrativa de uma reserva para custo anual",
      illustrative: true,
      steps: [
        "Uma família registra uma taxa anual estimada de $1,440 e um valor mensal de planejamento de $120.",
        "A conta anual vence em um único pagamento, portanto a média mensal não estabelece que $1,440 estejam atualmente disponíveis.",
        "Verifique a data real de vencimento, o valor e o saldo economizado antes de considerar a reserva financiada.",
      ],
      conclusion: "Uma reserva de planejamento e dinheiro que já foi separado são fatos diferentes.",
    }],
    exercise: "Revise o exemplo resolvido e escreva duas premissas que poderiam falhar. Para cada uma, indique a evidência que você verificaria e um cálculo que atualizaria.",
    references: [references.cfpbToolkit, references.cfpbCashFlowBudget, references.fdicMoneySmart],
  },
  {
    id: "",
    title: "Aplique o método: construa, verifique e explique um orçamento",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Preparar um orçamento pequeno e uma verificação datada de fluxo de caixa usando valores fictícios.",
      "Explicar um resultado com suas evidências, premissas e limitações.",
      "Responder às questões de conhecimento e identificar o que mudaria a conclusão.",
    ],
    paragraphs: [
      "Use o método a seguir para uma família fictícia ou um cenário fornecido por um instrutor. Primeiro escolha um período de planejamento e um saldo disponível inicial. Em seguida, liste as entradas líquidas esperadas, com datas e níveis de confiança. Adicione contas, despesas flexíveis, pagamentos de dívidas e reservas para custos periódicos, mostrando o valor e a data de vencimento. Concilie os totais por categoria e depois aplique os lançamentos datados em ordem. Se um valor for incerto, faça um cenário alternativo claramente identificado, em vez de selecionar silenciosamente o valor mais favorável.",
      "Interprete o resultado em duas partes. O saldo do período indica se as entradas planejadas cobrem as saídas listadas de acordo com as premissas. O menor saldo datado indica o momento em que o plano terá menos margem para variações. Nenhum dos dois valores diz à família o que ela deve valorizar nem garante que um depósito futuro seja compensado. Talvez o plano precise ser alterado, receber informações adicionais ou contar com o apoio de um orientador financeiro local de confiança. Não trate um saldo negativo como falha moral.",
      "Use os registros na medida adequada. Um contracheque pode confirmar uma estimativa de renda líquida; contas recentes podem apoiar valores e datas de vencimento; um controle de gastos pode ajudar a identificar padrões que uma pessoa deseja revisar. Um recibo pode comprovar uma compra, mas não um valor mensal recorrente. Quando as fontes divergem, registre a discrepância e consulte a conta ou a conta oficial atual. Mantenha o exercício fictício e minimize dados pessoais.",
      "O kit do CFPB oferece recursos separados para acompanhar renda e contas, gastos e fluxo de caixa, enquanto o programa Money Smart da FDIC disponibiliza materiais de educação financeira. Esses materiais são auxiliares educacionais, não substitutos de orientação jurídica, tributária ou de benefícios local, nem de aconselhamento financeiro individualizado. Este curso os usa como fonte para conceitos de planejamento; não afirma que uma planilha dos EUA seja automaticamente aplicável a todos os países ou famílias.",
      "Antes de apresentar uma conclusão, escreva uma frase para os fatos observados, as premissas, o cálculo e a limitação. Exemplo: “As contas fictícias somam $2,620 e as entradas listadas somam $2,660, restando $40 para o mês; isso pressupõe que ambos os salários cheguem nas datas informadas, e um atraso poderia criar uma diferença de caixa no curto prazo.” Esse formato separa a aritmética da certeza e informa exatamente qual nova evidência poderia alterar a análise.",
    ],
    definitions: [
      { term: "Fato observado", explanation: "Um valor apoiado por um registro identificado ou por observação direta, com data e abrangência claramente indicadas." },
      { term: "Premissa", explanation: "Um valor ou condição usado em um cálculo que não foi confirmado para o cenário." },
      { term: "Limitação", explanation: "Uma fronteira conhecida do que as evidências ou o método disponível conseguem sustentar." },
    ],
    tables: [{
      title: "Uma nota de orçamento que pode ser revisada",
      headers: ["Parte", "O que escrever", "Exemplo"],
      rows: [
        ["Fato", "O que um registro confirma", "O exercício lista $2,500 de renda líquida e $160 de renda variável recebida"],
        ["Premissa", "O que é esperado, mas não confirmado", "Ambos os salários programados chegam nas datas indicadas"],
        ["Cálculo", "O método e o resultado", "$2,660 de entradas − $2,620 de saídas planejadas = $40"],
        ["Limitação", "O que poderia alterar o resultado", "Um depósito atrasado ou conta maior altera o saldo datado"],
      ],
    }],
    exercise: "Crie um orçamento fictício de um mês com pelo menos três entradas, cinco saídas e um custo periódico. Calcule o saldo do período, identifique o menor saldo datado e escreva os fatos, as premissas e a limitação. Não use credenciais reais de contas nem identificadores pessoais.",
    references: [references.cfpbToolkit, references.cfpbSpendingTracker, references.cfpbCashFlowBudget, references.fdicMoneySmart],
  },
];

const questions: Omit<LessonQuestion, "id">[] = [
  {
    type: "multiple-choice",
    prompt: "O que descreve melhor um orçamento familiar?",
    options: [
      "Um plano datado que compara a renda disponível esperada com os usos planejados do dinheiro",
      "Um registro completo de todas as transações passadas",
      "Uma garantia de que a renda e as contas não mudarão",
      "Uma regra universal de percentuais para todas as famílias",
    ],
    answer: "Um plano datado que compara a renda disponível esperada com os usos planejados do dinheiro",
    explanation: "Um orçamento é um plano prospectivo e em constante revisão. Os registros mostram a atividade passada, e o plano precisa ser revisado quando as evidências mudarem.",
  },
  {
    type: "multiple-choice",
    prompt: "Por que um orçamento de caixa deve, em geral, usar o salário líquido em vez do salário bruto?",
    options: [
      "O salário líquido está mais próximo do valor recebido e disponível para o planejamento de caixa da família",
      "O salário bruto é sempre uma dívida da família",
      "O salário líquido garante a próxima data de depósito",
      "O salário bruto inclui apenas os gastos flexíveis",
    ],
    answer: "O salário líquido está mais próximo do valor recebido e disponível para o planejamento de caixa da família",
    explanation: "Os descontos reduzem o salário bruto antes de ele ser recebido. A família ainda deve confirmar sua própria renda e o prazo dos depósitos.",
  },
  {
    type: "number",
    prompt: "No exemplo resolvido, as entradas mensais listadas são $2,660 e as saídas planejadas são $2,620. Qual é o saldo do período?",
    answer: 40,
    explanation: "$2,660 − $2,620 = $40 restantes nas premissas informadas; não é uma reserva de segurança garantida.",
  },
  {
    type: "multiple-choice",
    prompt: "Um custo anual de $1,440 é dividido por 12 para o planejamento mensal. O que significa o valor de $120 resultante?",
    options: [
      "Um valor médio mensal de planejamento, não prova de que $120 já foram economizados",
      "Uma conta que necessariamente vence todos os meses",
      "Uma redução garantida no custo anual",
      "Um saldo confirmado em conta",
    ],
    answer: "Um valor médio mensal de planejamento, não prova de que $120 já foram economizados",
    explanation: "A divisão distribui a estimativa por doze períodos de planejamento. A data real de vencimento, o valor da conta e a reserva disponível devem ser confirmados separadamente.",
  },
  {
    type: "true-false",
    prompt: "Um saldo positivo no orçamento mensal prova que todas as contas poderão ser pagas na data de vencimento.",
    answer: false,
    explanation: "O total mensal pode ser positivo enquanto uma conta vence antes de a renda chegar. A análise datada do fluxo de caixa verifica esse risco de prazo.",
  },
  {
    type: "multiple-choice",
    prompt: "Qual lançamento não deve ser considerado renda recebida pela família?",
    options: [
      "Um limite de cartão de crédito",
      "Um contracheque líquido confirmado",
      "Um pagamento de benefício recebido",
      "Um depósito em dinheiro confirmado",
    ],
    answer: "Um limite de cartão de crédito",
    explanation: "Um limite de crédito é capacidade de empréstimo, não renda; qualquer empréstimo cria uma obrigação cujos termos devem ser considerados separadamente.",
  },
  {
    type: "multiple-choice",
    prompt: "Uma família tem renda variável e uma conta vence antes do próximo depósito esperado. Qual é uma medida adequada de planejamento?",
    options: [
      "Indicar a incerteza da renda e testar um cenário com depósito menor ou atrasado",
      "Supor que o melhor mês histórico se repetirá",
      "Contar o limite do cartão de crédito como depósito",
      "Ignorar a data da conta porque o total no fim do mês é positivo",
    ],
    answer: "Indicar a incerteza da renda e testar um cenário com depósito menor ou atrasado",
    explanation: "Um cenário torna explícitas as premissas e mostra como o saldo datado muda, sem apresentá-lo como previsão.",
  },
  {
    type: "short-answer",
    prompt: "Nomeie um registro que possa confirmar o valor esperado de uma conta e um detalhe que ele pode não estabelecer.",
    answer: "Uma conta recente pode confirmar o valor; ela pode não estabelecer que a próxima conta será idêntica.",
    explanation: "Um registro tem uma data e uma abrangência definidas. As estimativas devem ser atualizadas caso o preço, o uso ou a data de vencimento mude.",
  },
  {
    type: "multiple-choice",
    prompt: "Qual afirmação distingue corretamente um fato observado de uma premissa?",
    options: [
      "Um fato é apoiado por evidência identificada; uma premissa é usada, mas ainda não foi confirmada",
      "Um fato é sempre uma previsão; uma premissa é sempre um recibo",
      "Eles são intercambiáveis sempre que a aritmética estiver correta",
      "Uma premissa não precisa ser identificada quando parece plausível",
    ],
    answer: "Um fato é apoiado por evidência identificada; uma premissa é usada, mas ainda não foi confirmada",
    explanation: "Identificar o status da evidência permite que outra pessoa avalie a incerteza e veja quais informações novas poderiam mudar a conclusão.",
  },
  {
    type: "true-false",
    prompt: "Todas as famílias devem usar a mesma divisão por percentuais fixos para moradia, economia e demais despesas.",
    answer: false,
    explanation: "Renda, custos, responsabilidades, localização e metas das famílias diferem. Regras de percentuais não são requisitos universais nem substitutos de um plano datado.",
  },
];

export const authoredHouseholdBudgetDesignPtBrLesson = {
  courseId: "financial-literacy-household-budget-design",
  lessonId,
  language: "pt-BR" as const,
  pages: pages.map((page, index) => ({
    ...page,
    id: `${lessonId}-authored-page-${index + 1}-pt-BR`,
  })) as [LessonPage, LessonPage, LessonPage, LessonPage, LessonPage],
  questions: questions.map((question, index) => ({
    ...question,
    id: `${lessonId}-authored-q${index + 1}-pt-BR`,
  })),
};
