import type { LessonPage, LessonQuestion } from "./lessons.ts";

const virtualCardReferences = {
  stripeVirtualCards: {
    id: "stripe-issuing-virtual-cards",
    title: "Virtual cards with Issuing",
    publisher: "Stripe Documentation",
    url: "https://docs.stripe.com/issuing/cards/virtual",
    accessedAt: "2026-12-10",
  },
  stripeSpendingControls: {
    id: "stripe-issuing-spending-controls",
    title: "Issuing spending controls",
    publisher: "Stripe Documentation",
    url: "https://docs.stripe.com/issuing/controls/spending-controls",
    accessedAt: "2026-12-10",
  },
  stripeDisputes: {
    id: "stripe-issuing-disputes",
    title: "Issuing disputes",
    publisher: "Stripe Documentation",
    url: "https://docs.stripe.com/issuing/purchases/disputes",
    accessedAt: "2026-12-10",
  },
  emvTokenization: {
    id: "emv-payment-tokenisation",
    title: "EMV Payment Tokenisation",
    publisher: "EMVCo",
    url: "https://www.emvco.com/emv-technologies/payment-tokenisation/",
    accessedAt: "2026-12-10",
  },
  pciDss: {
    id: "pci-dss-overview",
    title: "PCI Data Security Standard (PCI DSS)",
    publisher: "PCI Security Standards Council",
    url: "https://www.pcisecuritystandards.org/standards/pci-dss/",
    accessedAt: "2026-12-10",
  },
  euInterchange: {
    id: "eu-regulation-2015-751",
    title: "Regulation (EU) 2015/751 on interchange fees for card-based payment transactions",
    publisher: "European Parliament and Council of the European Union",
    url: "https://eur-lex.europa.eu/eli/reg/2015/751/oj/eng",
    accessedAt: "2026-12-10",
    publishedAt: "2015-04-29",
  },
};

const lessonId = "virtual-card-operations-chapter-1-lesson-1";

const pages: LessonPage[] = [
  {
    id: "",
    title: "Cartão virtual é uma credencial, não uma rede de pagamento separada",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Diferenciar uma credencial de cartão virtual de uma bandeira, um emissor, um token de carteira digital e uma conta de estabelecimento.",
      "Mapear as organizações que criam, administram, aceitam e processam uma transação com cartão virtual.",
      "Identificar quem mantém o registro antes de atribuir responsabilidade por uma recusa, exposição de dados ou contestação.",
    ],
    paragraphs: [
      "Um cartão virtual é uma credencial de pagamento representada e gerenciada digitalmente, em vez de ser entregue como um cartão físico de plástico. A palavra “virtual” descreve a forma da credencial; não identifica um meio de pagamento separado nem garante que a transação seja mais segura. Um cartão virtual ainda pode percorrer os arranjos de aceitação de cartões que envolvem o titular ou funcionário, um programa ou plataforma, uma instituição emissora, um processador, uma bandeira, o estabelecimento e o adquirente do estabelecimento. Em alguns programas, uma empresa desempenha várias funções; em outros, elas são distribuídas entre provedores contratados.",
      "O emissor fornece a conta do cartão ou a credencial de pagamento e toma, ou delega, as decisões de autorização relativas à conta. Um gestor do programa pode configurar o produto, cadastrar titulares, atribuir controles e prestar suporte, mas sua autoridade efetiva depende do contrato com o emissor e do arranjo técnico. Um processador executa funções definidas de mensagens, conta ou programa. A bandeira fornece regras de participação e serviços de rede. O estabelecimento aceita a credencial e envia a transação por meio de uma relação de adquirência. A empresa cuja marca aparece em um aplicativo não é necessariamente o emissor, a rede, o custodiante ou a parte responsável por todas as decisões.",
      "Credenciais de cartão virtual são usadas com frequência em compras empresariais, assinaturas, despesas de funcionários, aquisições ou pagamentos avulsos a fornecedores. Os controles do produto podem incluir limites de valor, restrições por categoria de estabelecimento, país ou canal, ou orçamentos por titular. São recursos de configuração, não propriedades universais de todo cartão virtual. A documentação do Issuing da Stripe, por exemplo, descreve cartões virtuais criados por meio do serviço Issuing e controles de gastos separados. Isso demonstra uma implementação, não uma regra segundo a qual todos os emissores oferecem as mesmas configurações ou o mesmo comportamento padrão.",
      "Também é necessário diferenciar o número do cartão virtual de um token de pagamento EMV. Um cartão virtual pode usar um PAN emitido para uso digital; uma carteira digital tokenizada ou um fluxo de pagamento de estabelecimento pode usar um EMV Payment Token que substitui um PAN e pode ser limitado a um estabelecimento, dispositivo ou cenário de pagamento. Outros provedores usam a palavra “token” para designar referências próprias. Pergunte qual credencial exata foi enviada e qual especificação ou sistema a define. O escopo do PCI DSS depende dos dados que uma entidade armazena, processa, transmite ou cuja segurança pode afetar — não apenas de o cartão ser virtual.",
      "Quando uma transação falha, mapeie as funções antes de registrar uma conclusão. A resposta de autorização pertence ao fluxo decisório do emissor; um comprovante do estabelecimento descreve um evento de checkout; um evento do processador descreve o que aquele sistema recebeu; e um registro de repasse do adquirente diz respeito ao financiamento do estabelecimento. Esses registros respondem a perguntas diferentes. Uma investigação sólida os relaciona usando referências e horários aprovados, separa fatos observados de suposições e encaminha a questão desconhecida ao participante que mantém o próximo registro oficial.",
    ],
    definitions: [
      { term: "Cartão virtual", explanation: "Credencial de cartão de pagamento emitida para uso digital; seus controles e ciclo de vida dependem do emissor e do programa." },
      { term: "Emissor", explanation: "Instituição que emite uma credencial de cartão e responde pelas funções de conta e autorização do lado do emissor, conforme os arranjos aplicáveis." },
      { term: "Gestor do programa", explanation: "Provedor que pode operar funções de produto, cadastro, controle ou suporte conforme um contrato específico com o emissor e o programa." },
      { term: "EMV Payment Token", explanation: "Valor de pagamento distinto que substitui um PAN em transações compatíveis e pode ser limitado a um domínio de uso definido." },
    ],
    tables: [{
      title: "Participantes diferentes, evidências diferentes",
      headers: ["Função", "Responsabilidade típica", "Evidência a solicitar"],
      rows: [
        ["Emissor", "Credencial e autorização do lado da conta", "Evento do emissor, resposta de autorização, status da credencial"],
        ["Gestor do programa", "Configuração do programa e operações dos titulares", "Política de controle, histórico de configuração, registro de suporte"],
        ["Processador", "Processamento técnico definido e entrega de eventos", "IDs de eventos do processador, horários, status de entrega"],
        ["Estabelecimento / adquirente", "Aceitação, captura, compensação e registros do estabelecimento", "Comprovante do estabelecimento, captura, compensação, evidências da contestação"],
      ],
    }],
    exercise: "Escolha um cenário de compra com cartão virtual. Desenhe separadamente o fluxo de mensagens e o fluxo do dinheiro, identifique cada organização apenas quando houver respaldo em uma fonte e liste um registro que cada função possa confirmar oficialmente.",
    references: [
      virtualCardReferences.euInterchange,
      virtualCardReferences.stripeVirtualCards,
      virtualCardReferences.pciDss,
      virtualCardReferences.emvTokenization,
    ],
  },
  {
    id: "",
    title: "Ciclo de vida da credencial e tratamento seguro",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Acompanhar um cartão virtual desde a criação até a suspensão, substituição e encerramento.",
      "Diferenciar o status da conta, do cartão e do token.",
      "Reduzir a exposição de PAN e de dados de autenticação confidenciais nas operações.",
    ],
    paragraphs: [
      "O ciclo de vida de um cartão virtual normalmente inclui a adesão ao programa, a associação a um titular, a criação da credencial, a ativação ou disponibilização, o uso em autorizações, a suspensão ou substituição e o encerramento. A sequência e os controles disponíveis variam de acordo com o emissor. Algumas APIs criam um cartão virtual que pode ser usado imediatamente; outros programas exigem verificação, ativação ou análise de controles antes do uso. O registro do titular, a credencial do cartão, a conta subjacente e qualquer token de rede devem ser representados como objetos separados no desenho operacional, pois alterar o status de um deles não necessariamente altera os demais.",
      "Um ciclo de vida robusto registra quem solicitou uma ação, qual permissão a autorizou, quando ela entrou em vigor e quais sistemas confirmaram a alteração. Em registros comuns, use IDs de objetos não confidenciais e referências mascaradas aprovadas. Nunca trate um número de cartão como identificador permanente de cliente. Uma credencial substituta pode ter um PAN diferente e ainda manter a mesma relação comercial; um token de carteira pode ter um estado de provisionamento separado. Confirme os procedimentos do emissor e do serviço de tokens antes de presumir que encerrar um objeto desativa todas as credenciais relacionadas.",
      "O acesso aos dados é um limite de controle. A Stripe recomenda limitar a recuperação de detalhes não ocultados de cartões virtuais aos meios de exibição compatíveis e conformes, como o Dashboard ou o Issuing Elements; sua documentação alerta que a recuperação ou exportação por API exige proteção de armazenamento adequada e que nem todo método de exibição está em conformidade com o PCI DSS. Esse é um padrão de controle específico de uma implementação. O PCI SSC descreve o PCI DSS como uma linha de base para entidades que armazenam, processam ou transmitem dados de titulares de cartão ou dados de autenticação confidenciais, bem como para aquelas que podem afetar a segurança do ambiente de dados do titular. O fato de um produto ser virtual, por si só, não estabelece uma isenção.",
      "A tokenização de pagamento EMV também tem um ciclo de vida próprio; não é sinônimo de emissão de cartão virtual. A EMVCo descreve a substituição de um PAN por um token distinto, que pode ser limitado a um estabelecimento, dispositivo ou cenário de pagamento. O provisionamento, a suspensão e a substituição do token dependem do programa de tokens e de seus participantes. Um estabelecimento também pode usar um token proprietário de cofre que representa uma credencial armazenada apenas no próprio sistema. Investigadores não devem inferir o uso de um token EMV a partir do ícone de um aplicativo, de um número mascarado ou da palavra “token” em um painel de fornecedor.",
      "Para um procedimento operacional, defina a fonte oficial de cada estado: status do cartão no emissor, status do titular, status do token, resposta de autorização e conclusão da transação. Registre o horário do evento e o horário em que ele chegou ao seu sistema, pois eventos atrasados ou duplicados podem dificultar a cronologia. Restrinja por função o acesso aos dados do cartão, monitore recuperações e alterações de configuração e use um ambiente de teste aprovado para treinamento. Se ocorrer um incidente de segurança, preserve as evidências e siga o processo de resposta e comunicação da organização, em vez de copiar detalhes do cartão em chamados gerais.",
    ],
    definitions: [
      { term: "Estado do ciclo de vida do cartão", explanation: "Status definido pelo provedor, como pendente, ativo, suspenso, substituído ou encerrado; o significado exato exige consultar a documentação do provedor." },
      { term: "PAN", explanation: "Número de conta principal associado a uma conta de cartão de pagamento e protegido de acordo com os requisitos de segurança de dados aplicáveis." },
      { term: "Ciclo de vida do token", explanation: "Provisionamento, uso, suspensão, substituição ou exclusão de um token pelos participantes responsáveis por esse programa de tokens." },
    ],
    tables: [{
      title: "Não misture registros de ciclo de vida",
      headers: ["Objeto", "Exemplo de pergunta", "Evidência oficial"],
      rows: [
        ["Titular do cartão", "Esta pessoa ou funcionário estava autorizado no programa?", "Registro aprovado de cadastro e acesso"],
        ["Cartão virtual", "Esta credencial estava ativa no momento da autorização?", "Registro do cartão no emissor e horário de vigência"],
        ["Token de pagamento", "Um token foi enviado e qual era seu domínio/status?", "Registro do emissor ou serviço de tokens"],
        ["Transação", "Ela foi autorizada, capturada ou contestada?", "Registros de eventos do emissor, processador, adquirente e rede"],
      ],
    }],
    exercise: "Escreva uma lista de verificação do ciclo de vida com um responsável e uma fonte oficial de status para titular, cartão, token e transação. Identifique onde um evento de suspensão pode chegar com atraso ou não se propagar.",
    references: [
      virtualCardReferences.stripeVirtualCards,
      virtualCardReferences.pciDss,
      virtualCardReferences.emvTokenization,
    ],
  },
  {
    id: "",
    title: "Controles de autorização, limites e cálculo ilustrativo",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Explicar como controles de estabelecimento, localização, canal e valor podem restringir o uso do cartão.",
      "Calcular o orçamento restante conforme uma política hipotética explícita.",
      "Identificar o que um controle não garante.",
    ],
    paragraphs: [
      "Os controles de um cartão virtual devem traduzir uma finalidade comercial em uma política de autorização testável. Um cartão de compras destinado a um fornecedor específico pode precisar de uma restrição por fornecedor ou estabelecimento, moeda definida, limite de valor, data de validade e responsável identificado. Um cartão de despesas de funcionário pode usar, em vez disso, uma franquia por categoria, orçamento diário ou mensal, lista de países permitidos ou regra de presença do cartão. A regra mais restritiva não é automaticamente a melhor: um código de categoria muito estreito pode bloquear compras legítimas, enquanto um limite amplo pode permitir gastos indesejados. Escolha controles com base no risco e no fluxo de trabalho e, depois, teste tanto as aprovações esperadas quanto as recusas esperadas.",
      "A documentação do Issuing da Stripe é um exemplo concreto de controles configuráveis: descreve categorias de estabelecimentos permitidas ou bloqueadas, países, identificadores de estabelecimentos com disponibilidade limitada, regras de presença do cartão e limites de gastos no nível do cartão ou do titular. Também informa detalhes de implementação, como limites na moeda do cartão, intervalos baseados em datas que começam à meia-noite UTC e agregação de gastos feita da melhor forma possível, que pode sofrer atrasos. Esses fatos são específicos do produto da Stripe e não devem ser tratados como comportamento universal das bandeiras. Para outro emissor, consulte a documentação atual da API e do contrato.",
      "Cálculo ilustrativo: uma organização define um orçamento semanal hipotético de 300 unidades para um cartão virtual atribuído. O cartão tem 240 unidades de gastos anteriores confirmados no mesmo intervalo. Uma nova autorização de 80 unidades elevaria o total a 320; portanto, um limite estrito deveria recusá-la se o controle do emissor usar o mesmo intervalo, conversão de moeda e definição de gastos. A margem nominal restante é 300 − 240 = 60 unidades. Ainda assim, o resultado depende do que o emissor contabiliza, do momento da transação, de estornos, autorizações incrementais e de eventuais atrasos na agregação.",
      "Diferencie os controles de autorização dos eventos posteriores da transação. O emissor pode aprovar uma autorização e, mais tarde, uma captura, gorjeta, remessa parcial ou ajuste de compensação pode alterar o valor final. A Stripe informa que gorjetas e tarifas adicionais podem ser lançadas posteriormente e ultrapassar um limite de gastos. Portanto, um limite é um controle aplicado no momento da autorização, não uma promessa de que o valor final liquidado nunca poderá ultrapassá-lo. O monitoramento e a conciliação devem comparar valores autorizados, capturados, compensados e reembolsados.",
      "Uma política de controle deve poder ser revisada: registre a finalidade comercial, o responsável, o valor e o intervalo do limite, a moeda, o escopo dos estabelecimentos, os usos excluídos, a data de vigência e a aprovação. Defina o que acontece quando a política muda e como as transações existentes serão avaliadas. Não inclua chaves secretas, PANs completos ou CVCs em chamados de configuração. Teste alterações de política em um ambiente de testes autorizado, observe o evento de autorização e confirme o significado dos controles do provedor antes de implantá-los. Um controle que não possa ser observado ou explicado é difícil de auditar e pode gerar tanto exposição a fraudes quanto recusas desnecessárias.",
    ],
    formulas: [{
      expression: "Margem nominal = limite do intervalo − gastos confirmados nesse intervalo",
      explanation: "Esse cálculo só é válido quando limite e gastos usam a mesma moeda, o mesmo intervalo e o método de agregação definido pelo provedor.",
      variables: [
        { symbol: "L", meaning: "O limite configurado para o intervalo relevante." },
        { symbol: "S", meaning: "Os gastos que o emissor contabiliza para esse mesmo limite." },
      ],
      workedCalculation: "Para L = 300 unidades e S = 240 unidades, a margem nominal é 60 unidades; uma autorização de 80 unidades excederia a política hipotética em 20 unidades.",
    }],
    tables: [{
      title: "Controle, finalidade e risco residual",
      headers: ["Controle", "Útil para", "Não impede, por si só"],
      rows: [
        ["Limite de valor e intervalo", "Restringir os gastos previstos do programa", "Ajuste tardio de captura ou agregação incorreta"],
        ["Restrição por estabelecimento/categoria", "Limitar onde uma autorização pode ser aceita", "Classificação incorreta, conta comprometida ou erro de política"],
        ["Restrição por país/canal", "Reduzir a exposição a contextos de uso não aprovados", "Falha de configuração do emissor/provedor"],
        ["Validade e suspensão", "Limitar o período para novas utilizações", "Transações já autorizadas ou estados separados de tokens"],
      ],
    }],
    exercise: "Com o limite de 300 unidades e os 240 gastos confirmados, calcule a margem nominal e decida como tratar uma solicitação de 80 unidades. Em seguida, liste três detalhes do provedor que precisam ser confirmados antes de prever o resultado real da autorização.",
    references: [
      virtualCardReferences.stripeSpendingControls,
      virtualCardReferences.stripeVirtualCards,
    ],
  },
  {
    id: "",
    title: "Laboratório de caso: comprometimento de cartão de fornecedor e transação contestada",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Reconstruir um possível uso indevido de cartão virtual com registros mantidos por participantes diferentes.",
      "Diferenciar uma autorização de uma transação capturada que pode ser elegível a um processo de contestação.",
      "Preservar evidências sem expor segredos do cartão nem afirmar um resultado de responsabilidade sem respaldo.",
    ],
    paragraphs: [
      "Cenário ilustrativo: uma empresa cria um cartão virtual para um fornecedor de software, com orçamento mensal. Um funcionário relata uma transação desconhecida e pede ao suporte para “reverter o pagamento com cartão”. Não conclua imediatamente que a credencial foi roubada ou que a transação pode ser contestada. Primeiro determine se o registro corresponde a uma autorização, captura, reembolso ou evento de compensação lançado. Uma autorização pendente e uma transação concluída são evidências diferentes; as medidas disponíveis dependem do status, das regras do emissor e da rede, da legislação local e do contrato do programa.",
      "Preserve o ID do cartão ou uma referência mascarada aprovada, os identificadores do titular e do programa, o valor, a moeda, a descrição do estabelecimento, o identificador do estabelecimento se disponível, o canal, o país, os horários, a resposta de autorização e a configuração de controles vigente naquele momento. Mantenha intactos os IDs de eventos do emissor e do processador. Não insira PAN completo, CVC, senha de uso único ou chave secreta de API em um chamado comum de incidente. Pergunte ao emissor ou ao provedor do programa qual tipo de credencial foi enviado e se houve um token; use os canais autorizados para evidências confidenciais.",
      "Em seguida, compare a solicitação com a finalidade aprovada e a política de controles. O estabelecimento era esperado? A descrição do estabelecimento era diferente do nome comercial do fornecedor? Havia uma regra ativa de categoria ou país? O titular ou aprovador alterou um limite pouco antes do evento? Essas são perguntas de investigação, não provas de irregularidade. Use o histórico de auditoria da configuração e o registro de autorização pertinente do emissor; depois, associe a referência da transação às evidências de captura e compensação. Se o evento não foi capturado, talvez o processo de contestação ainda não esteja disponível.",
      "A orientação de contestação do Issuing da Stripe afirma que uma autorização não pode ser contestada por meio desse processo e que as contestações podem ser enviadas após a conclusão da autorização e a captura da transação pela empresa adquirente. Também descreve requisitos específicos da rede, prazos para apresentação de evidências e a possibilidade de rejeição de solicitações inválidas ou atrasadas. Trate isso como o fluxo documentado pela Stripe, não como prazo universal ou regra jurídica. O emissor ou responsável pelo programa deve informar o processo de contestação aplicável ao produto do cartão e à jurisdição.",
      "Um registro de caso defensável separa fatos confirmados de hipóteses: “O registro do emissor mostra uma autorização de 82 unidades às 14:02 UTC” é um fato se o registro o comprovar; “a conta do fornecedor foi comprometida” continua sendo hipótese até haver evidências. Se houve captura, siga prontamente o processo de contestação do emissor, anexe registros pertinentes de pedido, entrega, acesso e correspondência e evite alterar os registros. Se houve apenas autorização, pergunte ao provedor quais opções existem para reversão, expiração ou suspensão do cartão. A conclusão deve dizer o que se sabe, o que ainda não foi verificado, quem é responsável pela próxima ação e quais evidências poderiam mudar a conclusão.",
    ],
    examples: [{
      title: "Sequência de evidências para uma cobrança desconhecida",
      illustrative: true,
      steps: [
        "Congele ou restrinja a credencial usando o controle aprovado do provedor e, ao mesmo tempo, verifique o efeito sobre transações já autorizadas.",
        "Associe a autorização e a resposta do emissor ao evento do processador usando identificadores e horários aprovados.",
        "Determine se há registros de captura e compensação e compare o valor com qualquer reembolso ou ajuste.",
        "Se for elegível, envie a contestação pelo processo atual do emissor/programa e guarde a referência de envio.",
      ],
      conclusion: "Uma autorização suspeita, uma transação capturada e uma contestação bem-sucedida são três estados diferentes.",
    }],
    exercise: "Redija um resumo do incidente com três fatos confirmados, três hipóteses, as evidências necessárias para testar cada hipótese e a próxima parte responsável. Não inclua credenciais completas nem declare responsabilidade.",
    references: [
      virtualCardReferences.stripeDisputes,
      virtualCardReferences.stripeSpendingControls,
      virtualCardReferences.pciDss,
    ],
  },
  {
    id: "",
    title: "Revisão operacional, glossário e avaliação de conhecimentos",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Resumir como emissão, controles, autorização e tratamento de contestações de cartões virtuais se relacionam.",
      "Usar o material de referência para avaliar uma conclusão operacional sobre cartões virtuais.",
      "Explicar por que é necessário confirmar a documentação do produto e as regras específicas da jurisdição.",
    ],
    paragraphs: [
      "Um programa de cartões virtuais é um arranjo de pagamento governado, não apenas uma tela que exibe um número. O operador precisa saber quem emite a credencial, quem controla a configuração do programa, como as decisões de autorização são tomadas, quais processadores recebem dados e quais registros comprovam uma captura e um repasse posteriores. Um mapa claro de responsabilidades evita o erro comum de pedir a um provedor que confirme um fato que apenas outro participante pode comprovar.",
      "Os controles operacionais mais sólidos são específicos e observáveis. Defina quem pode criar cartões, qual finalidade comercial cada cartão atende, o escopo de estabelecimentos e valores, as regras de validade e substituição e quem pode suspendê-lo. Mantenha um histórico auditável das alterações de políticas e acessos. Minimize a exposição de PAN e de dados de autenticação confidenciais; use meios de exibição aprovados, controles de acesso e procedimentos de incidentes. A tokenização pode reduzir o valor de dados de PAN expostos quando o desenho do token e as restrições de domínio pertinentes se aplicam, mas não elimina tomada de controle de conta, comprometimento de dispositivo, aprovações fracas, fraude de estabelecimento ou indisponibilidade de provedor.",
      "Ao analisar uma transação, identifique o evento antes de atribuir significado: autorização, captura, compensação, reembolso, envio de contestação e resolução da contestação são coisas distintas. Confirme cada alegação com quem mantém o registro e preserve o horário do evento, o horário de ingestão, a moeda, o valor e a referência. Limites e controles por estabelecimento funcionam conforme definições específicas do emissor; não garantem automaticamente um teto para o valor final liquidado. As condições de contestação e os prazos para evidências variam de acordo com rede, produto, contrato e legislação.",
      "Os materiais citados da Stripe são documentação de produto e ilustram uma implementação de emissão. A EMVCo descreve o conceito de domínio de uso e a estrutura dos EMV Payment Tokens. O PCI SSC descreve o público-alvo e a finalidade de base do PCI DSS. O Regulamento (UE) 2015/751 fornece definições legais e regras dentro de seu escopo jurídico. Nenhuma dessas fontes, isoladamente, comprova como outro provedor configurou um cartão ou qual obrigação legal se aplica a um cliente específico. Para decisões de produção, confirme a documentação vigente do emissor/programa e obtenha orientação qualificada de conformidade ou jurídica quando necessário.",
      "Use a avaliação para demonstrar raciocínio, não para repetir uma frase pronta. Uma boa resposta identifica a credencial e o evento exatos, cita o registro que os comprova, aponta uma limitação e diz quais evidências poderiam invalidar a conclusão. Se uma configuração específica do provedor ou uma regra jurisdicional for desconhecida, marque-a como desconhecida e solicite documentação oficial. Não substitua evidências por confiança nem apresente esta lição como aconselhamento financeiro, jurídico ou de segurança individualizado.",
    ],
    definitions: [
      { term: "Autorização", explanation: "Decisão do emissor sobre uma solicitação enviada; a aprovação, por si só, não comprova captura, liquidação ou resultado de contestação." },
      { term: "Captura", explanation: "Envio de conclusão pelo estabelecimento ou processador, posterior ou combinado à autorização, conforme o fluxo aplicável." },
      { term: "Horário de vigência do controle", explanation: "Horário em que se documenta que uma política ou estado da credencial se aplica; deve ser comparado ao horário do evento da transação." },
      { term: "Responsável pela evidência", explanation: "Participante cujo registro oficial pode confirmar determinado evento ou status." },
    ],
    tables: [{
      title: "Lista final de verificação de evidências",
      headers: ["Pergunta", "Evidência", "Limitação a registrar"],
      rows: [
        ["Qual credencial foi usada?", "Registro do emissor/serviço de tokens", "Um número mascarado, sozinho, pode não identificar o tipo de token"],
        ["O controle estava ativo?", "Configuração versionada e horário de vigência", "A configuração atual pode ser diferente daquela vigente no momento do evento"],
        ["A transação foi concluída?", "Registro de captura/compensação", "Autorização não comprova captura"],
        ["É possível contestá-la?", "Elegibilidade definida pelo emissor/programa e processo atual da rede", "Um exemplo de provedor não é uma regra jurídica universal"],
      ],
    }],
    exercise: "Escolha uma alegação do laboratório de caso e escreva uma conclusão falseável: cite o registro que a sustenta, indique uma explicação alternativa e diga quais evidências invalidariam sua conclusão.",
    references: [
      virtualCardReferences.stripeVirtualCards,
      virtualCardReferences.stripeSpendingControls,
      virtualCardReferences.stripeDisputes,
      virtualCardReferences.emvTokenization,
      virtualCardReferences.pciDss,
      virtualCardReferences.euInterchange,
    ],
  },
];

const questions: Omit<LessonQuestion, "id">[] = [
  {
    type: "multiple-choice",
    prompt: "O que o termo “virtual” estabelece sobre um cartão de pagamento?",
    options: [
      "A credencial é representada e gerenciada digitalmente, em vez de ser um cartão físico de plástico.",
      "A credencial usa uma rede de pagamento separada.",
      "Todas as transações são tokenizadas automaticamente.",
      "O emissor não participa da autorização.",
    ],
    answer: "A credencial é representada e gerenciada digitalmente, em vez de ser um cartão físico de plástico.",
    explanation: "Virtual descreve a forma da credencial. Não cria um novo meio de pagamento nem garante tokenização ou uso sem riscos.",
  },
  {
    type: "multiple-choice",
    prompt: "Qual participante é o principal responsável pela decisão de autorização do lado da conta?",
    options: ["Emissor", "Estabelecimento", "Empregador do titular do cartão", "Gateway de pagamento"],
    answer: "Emissor",
    explanation: "O emissor responde pelas funções de conta e autorização do seu lado, embora o fluxo técnico exato possa incluir processadores.",
  },
  {
    type: "true-false",
    prompt: "Todo cartão virtual é um EMV Payment Token.",
    answer: false,
    explanation: "Um cartão virtual pode usar um PAN. Um EMV Payment Token é um valor distinto que substitui um PAN em transações compatíveis.",
  },
  {
    type: "multiple-choice",
    prompt: "Qual evidência confirma melhor se uma política de gastos por titular estava ativa no momento da autorização?",
    options: [
      "Configuração de controle versionada com seu horário de vigência",
      "Apenas uma captura de tela das configurações de hoje",
      "O logotipo do estabelecimento",
      "A arte digital do cartão",
    ],
    answer: "Configuração de controle versionada com seu horário de vigência",
    explanation: "A configuração atual pode ser diferente da política vigente no momento do evento; use um histórico de configuração auditável.",
  },
  {
    type: "number",
    prompt: "Um limite semanal hipotético é de 300 unidades e os gastos confirmados no mesmo intervalo são 240 unidades. Qual é a margem nominal?",
    answer: 60,
    explanation: "300 − 240 = 60 unidades, supondo a mesma moeda e intervalo e a agregação de gastos definida pelo provedor.",
  },
  {
    type: "multiple-choice",
    prompt: "Por que um limite de autorização de 300 unidades nem sempre garante que o gasto final liquidado ficará abaixo de 300?",
    options: [
      "Ajustes posteriores de captura, gorjetas, tarifas ou regras de agregação podem alterar o valor contabilizado.",
      "Um limite de autorização sempre se aplica apenas a cartões físicos.",
      "Os controles de estabelecimento nunca são verificados.",
      "Todos os emissores ignoram a moeda.",
    ],
    answer: "Ajustes posteriores de captura, gorjetas, tarifas ou regras de agregação podem alterar o valor contabilizado.",
    explanation: "Os controles aplicados no momento da autorização dependem das regras do provedor e podem não limitar todos os ajustes posteriores da transação.",
  },
  {
    type: "true-false",
    prompt: "Uma autorização pendente sempre pode ser enviada como contestação de uma transação.",
    answer: false,
    explanation: "A orientação do Issuing da Stripe diz que uma autorização não pode ser contestada pelo fluxo deles; confirme o processo aplicável do seu provedor.",
  },
  {
    type: "multiple-choice",
    prompt: "Qual afirmação sobre o PCI DSS é respaldada pela visão geral do PCI SSC?",
    options: [
      "Ele estabelece uma linha de base para entidades que lidam com dados de conta do cartão ou afetam o ambiente de dados do titular.",
      "Cartões virtuais ficam automaticamente fora do escopo.",
      "Ele substitui as regras operacionais do emissor e da rede.",
      "Ele garante que não ocorra fraude de pagamento.",
    ],
    answer: "Ele estabelece uma linha de base para entidades que lidam com dados de conta do cartão ou afetam o ambiente de dados do titular.",
    explanation: "O PCI SSC descreve a finalidade de base e o público-alvo; o escopo depende do ambiente de dados real e da avaliação.",
  },
  {
    type: "short-answer",
    prompt: "Nomeie dois estados de transação que não devem ser tratados como sinônimos ao investigar uma cobrança em cartão virtual.",
    answer: "autorização e captura",
    explanation: "A autorização registra uma decisão do emissor; a captura é um envio posterior ou combinado para concluir a transação. Compensação, liquidação, reembolsos e contestações também são distintos.",
  },
  {
    type: "multiple-choice",
    prompt: "Qual é a melhor resposta quando o programa não sabe qual participante é responsável pelo registro de um evento contestado?",
    options: [
      "Registrar a incerteza e perguntar ao emissor, processador, adquirente ou provedor de tokens que mantém o registro oficial.",
      "Deduzir a resposta pela marca exibida no aplicativo.",
      "Copiar o número completo do cartão em uma conversa com o suporte.",
      "Presumir que a transação é fraudulenta.",
    ],
    answer: "Registrar a incerteza e perguntar ao participante que mantém o registro oficial.",
    explanation: "Uma investigação defensável distingue fatos confirmados de suposições, minimiza dados confidenciais e direciona cada pergunta a quem mantém o registro.",
  },
];

export const authoredVirtualCardOperationsPtBrLesson = {
  courseId: "payments-virtual-cards",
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
