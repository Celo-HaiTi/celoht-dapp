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
    title: "Una tarjeta virtual es una credencial, no una red de pago distinta",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Distinguir una credencial de tarjeta virtual de una red de tarjetas, un emisor, un token de billetera y una cuenta de comercio.",
      "Trazar qué organizaciones crean, administran, aceptan y procesan una transacción con tarjeta virtual.",
      "Identificar quién es responsable del registro antes de atribuir responsabilidad por un rechazo, una exposición de datos o una disputa.",
    ],
    paragraphs: [
      "Una tarjeta virtual es una credencial de pago con tarjeta que se representa y administra digitalmente, en lugar de entregarse como una tarjeta física de plástico. La palabra «virtual» describe el formato de la credencial; no identifica una vía de pago distinta ni garantiza que la transacción sea más segura. Una tarjeta virtual aún puede utilizar acuerdos de aceptación de tarjetas en los que participan el titular o empleado, un programa o plataforma, una entidad emisora, un procesador, un esquema de tarjetas, el comercio y el adquirente del comercio. En algunos programas, una empresa desempeña varias funciones; en otros, estas se distribuyen entre proveedores contratados.",
      "El emisor proporciona la cuenta de tarjeta o la credencial de pago, y toma o delega las decisiones de autorización del lado de la cuenta. Un administrador del programa puede configurar el producto, incorporar titulares, asignar controles y ofrecer soporte, pero su autoridad real depende del acuerdo con el emisor y de la configuración técnica. Un procesador se encarga de funciones específicas de mensajería, cuenta o programa. El esquema de tarjetas proporciona reglas de participación y servicios de red. El comercio acepta la credencial y presenta la transacción mediante una relación de adquisición. La entidad cuya marca aparece en una aplicación no es necesariamente el emisor, la red, el custodio ni la parte que toma todas las decisiones.",
      "Las credenciales de tarjeta virtual se utilizan a menudo para compras empresariales, suscripciones, gastos de empleados, adquisiciones o pagos puntuales a proveedores. Los controles del producto pueden incluir límites de importe, restricciones por categoría de comercio, país o canal, o presupuestos por titular. Estas son funciones de configuración, no propiedades universales de todas las tarjetas virtuales. Por ejemplo, la documentación de Issuing de Stripe describe tarjetas virtuales creadas mediante su servicio Issuing y controles de gasto independientes. Esto documenta una implementación concreta, no una regla que exija a todos los emisores ofrecer los mismos ajustes o comportamientos predeterminados.",
      "También hay que distinguir el número de una tarjeta virtual de un token de pago EMV. Una tarjeta virtual puede utilizar un PAN emitido para uso digital; un flujo tokenizado de billetera o comercio puede emplear un token de pago EMV que sustituye al PAN y puede limitarse a un comercio, dispositivo o escenario de pago. Otros proveedores usan la palabra «token» para referirse a sus propios identificadores. Averigüe exactamente qué credencial se presentó y qué especificación o sistema la define. El alcance de PCI DSS depende de los datos que una entidad almacena, procesa, transmite o puede afectar, no solo de que la tarjeta sea virtual.",
      "Cuando falla una transacción, elabore un mapa de funciones antes de redactar una conclusión. La respuesta de autorización corresponde al flujo de decisión del emisor; el recibo del comercio describe un evento de compra; el evento del procesador describe lo que recibió ese sistema; y un registro de desembolso del adquirente se refiere a la financiación del comercio. Estos registros responden a preguntas distintas. Una investigación sólida los vincula mediante referencias y marcas de tiempo aprobadas, separa los hechos observados de las suposiciones y remite la incógnita al participante que posee el siguiente registro autorizado.",
    ],
    definitions: [
      { term: "Tarjeta virtual", explanation: "Credencial de pago con tarjeta emitida para uso digital; sus controles y ciclo de vida dependen del emisor y del programa." },
      { term: "Emisor", explanation: "Institución que emite una credencial de tarjeta y es responsable de las funciones de cuenta y autorización del lado del emisor conforme a los acuerdos aplicables." },
      { term: "Administrador del programa", explanation: "Proveedor que puede operar funciones de producto, incorporación, control o soporte conforme a un acuerdo específico entre el emisor y el programa." },
      { term: "Token de pago EMV", explanation: "Valor de pago distinto que sustituye a un PAN en transacciones compatibles y puede limitarse a un dominio de uso definido." },
    ],
    tables: [{
      title: "Participantes distintos, pruebas distintas",
      headers: ["Función", "Responsabilidad habitual", "Prueba que se debe solicitar"],
      rows: [
        ["Emisor", "Credencial y autorización del lado de la cuenta", "Evento del emisor, respuesta de autorización, estado de la credencial"],
        ["Administrador del programa", "Configuración del programa y operaciones de los titulares", "Política de controles, historial de configuración, registro de soporte"],
        ["Procesador", "Procesamiento técnico y entrega de eventos definidos", "Identificadores de eventos del procesador, marcas de tiempo, estado de entrega"],
        ["Comercio / adquirente", "Aceptación, captura, compensación y registros del comercio", "Recibo del comercio, captura, compensación, pruebas de disputa"],
      ],
    }],
    exercise: "Elija un escenario de compra con tarjeta virtual. Dibuje por separado el flujo de mensajes y el flujo de fondos, etiquete cada organización solo cuando una fuente lo respalde e indique un registro que cada función pueda confirmar de forma autorizada.",
    references: [
      virtualCardReferences.euInterchange,
      virtualCardReferences.stripeVirtualCards,
      virtualCardReferences.pciDss,
      virtualCardReferences.emvTokenization,
    ],
  },
  {
    id: "",
    title: "Ciclo de vida de la credencial y manejo seguro",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Trazar el ciclo de una tarjeta virtual desde su creación hasta su suspensión, sustitución y cierre.",
      "Distinguir el estado de la cuenta, el estado de la tarjeta y el estado del token.",
      "Reducir la exposición del PAN y de los datos de autenticación confidenciales en las operaciones.",
    ],
    paragraphs: [
      "El ciclo de vida de una tarjeta virtual suele incluir la inscripción en el programa, la asociación con un titular, la creación de la credencial, su activación o disponibilidad, el uso para autorizar pagos, la suspensión o sustitución y el cierre. La secuencia y los controles disponibles varían según el emisor. Algunas API crean una tarjeta virtual que se puede usar de inmediato; otros programas requieren primero una verificación, activación o revisión de controles. En el diseño operativo, el registro del titular, la credencial de tarjeta, la cuenta subyacente y cualquier token de red deben representarse como objetos separados, porque cambiar el estado de uno no necesariamente actualiza los demás.",
      "Un ciclo de vida sólido registra quién solicitó una acción, qué permiso la autorizó, cuándo entró en vigor y qué sistemas confirmaron el cambio. En los registros habituales, use identificadores de objetos no confidenciales y referencias enmascaradas aprobadas. Nunca trate un número de tarjeta como identificador permanente de un cliente. Una credencial de sustitución puede tener un PAN distinto y conservar la misma relación comercial; un token de billetera puede tener un estado de aprovisionamiento independiente. Confirme los procedimientos del emisor y del servicio de tokens antes de suponer que cerrar un objeto desactiva todas las credenciales relacionadas.",
      "El acceso a los datos constituye un límite de control. Stripe recomienda limitar la consulta de datos de tarjeta virtual sin enmascarar a vías de visualización compatibles, como su Dashboard o Issuing Elements; su documentación advierte que la consulta por API o las exportaciones requieren protección de almacenamiento adecuada, y que no todos los métodos de visualización cumplen PCI DSS. Esto ilustra un patrón de control específico de una implementación. PCI SSC describe PCI DSS como una base para las entidades que almacenan, procesan o transmiten datos de titulares de tarjetas o datos de autenticación confidenciales, así como para las que pueden afectar a la seguridad del entorno de datos de titulares. Que un producto sea virtual no implica por sí mismo una exención.",
      "La tokenización de pagos EMV es otro ciclo de vida, no un sinónimo de emitir una tarjeta virtual. EMVCo describe la sustitución de un PAN por un token distinto que puede limitarse a un comercio, dispositivo o escenario de pago. El aprovisionamiento, la suspensión y la sustitución del token dependen del programa de tokens y sus participantes. Un comercio también puede usar un token propietario de su bóveda que solo representa una credencial almacenada en su propio sistema. Quienes investigan no deben inferir que se usó un token EMV por el icono de una aplicación, un número enmascarado o la palabra «token» en el panel de un proveedor.",
      "En un procedimiento operativo, defina la fuente de verdad para cada estado: estado de la tarjeta en el emisor, estado del titular, estado del token, respuesta de autorización y finalización de la transacción. Registre tanto la hora del evento como la hora en que llegó a su sistema, ya que los eventos retrasados o duplicados pueden complicar la cronología. Restrinja por función el acceso a los datos de tarjeta, supervise las consultas y los cambios de configuración y use un entorno de prueba aprobado para la capacitación. Si se produce un incidente de seguridad, preserve las pruebas y siga el proceso de respuesta y notificación de la organización en vez de copiar datos de tarjeta en tickets generales.",
    ],
    definitions: [
      { term: "Estado del ciclo de vida de la tarjeta", explanation: "Estado definido por el proveedor, como pendiente, activa, suspendida, sustituida o cerrada; para conocer su significado exacto se necesita la documentación del proveedor." },
      { term: "PAN", explanation: "Número de cuenta principal asociado a una cuenta de tarjeta de pago y protegido conforme a los requisitos de seguridad de datos aplicables." },
      { term: "Ciclo de vida del token", explanation: "Aprovisionamiento, uso, suspensión, sustitución o eliminación de un token por parte de los participantes responsables de ese programa de tokens." },
    ],
    tables: [{
      title: "No confunda los registros del ciclo de vida",
      headers: ["Objeto", "Pregunta de ejemplo", "Prueba autorizada"],
      rows: [
        ["Titular", "¿Esta persona o empleado estaba autorizado para el programa?", "Registro aprobado de incorporación y acceso"],
        ["Tarjeta virtual", "¿Estaba activa esta credencial en el momento de la autorización?", "Registro de tarjeta del emisor y marca de tiempo de vigencia"],
        ["Token de pago", "¿Se presentó un token y cuál era su dominio o estado?", "Registro del emisor o del servicio de tokens"],
        ["Transacción", "¿Se autorizó, capturó o disputó?", "Registros de eventos del emisor, procesador, adquirente y red"],
      ],
    }],
    exercise: "Redacte una lista de verificación del ciclo de vida con un responsable y una fuente de estado autorizada para el titular, la tarjeta, el token y la transacción. Identifique dónde podría llegar tarde un evento de suspensión o no propagarse.",
    references: [
      virtualCardReferences.stripeVirtualCards,
      virtualCardReferences.pciDss,
      virtualCardReferences.emvTokenization,
    ],
  },
  {
    id: "",
    title: "Controles de autorización, límites y cálculo práctico",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Explicar cómo los controles de comercio, geografía, canal e importe pueden restringir el uso de una tarjeta.",
      "Calcular el presupuesto restante conforme a una política hipotética explícita.",
      "Identificar qué límites no garantiza un control.",
    ],
    paragraphs: [
      "Los controles de una tarjeta virtual deben traducir un propósito comercial en una política de autorización comprobable. Una tarjeta de compras para un proveedor identificado puede necesitar una restricción de proveedor o comercio, una moneda definida, un límite de importe, una fecha de vencimiento y un responsable identificado. Una tarjeta para gastos de empleados quizá use, en cambio, una asignación por categoría, un presupuesto diario o mensual, una lista de países permitidos o una regla de uso presencial. La regla más restrictiva no es automáticamente la mejor: una categoría demasiado estrecha puede bloquear compras legítimas, mientras que un límite amplio puede permitir gastos no previstos. Elija controles según el riesgo y el flujo de trabajo, y luego pruebe tanto las aprobaciones esperadas como los rechazos previstos.",
      "La documentación de Issuing de Stripe es un ejemplo concreto de controles configurables: describe categorías de comercios permitidas o bloqueadas, países, identificadores de comercios en disponibilidad limitada, reglas de presencia de la tarjeta y límites de gasto por tarjeta o titular. También indica detalles de implementación, como límites en la moneda de la tarjeta, intervalos por fecha que comienzan a medianoche UTC y una agregación del gasto de mejor esfuerzo que puede presentar retrasos. Estos datos son específicos del producto de Stripe y no deben extrapolarse como comportamiento universal de las redes de tarjetas. Para otro emisor, consulte la documentación vigente de su API y contrato.",
      "Cálculo ilustrativo: una organización establece un presupuesto semanal hipotético de 300 unidades para una tarjeta virtual asignada. La tarjeta tiene 240 unidades de gasto previo confirmado dentro del mismo intervalo. Una nueva autorización de 80 unidades elevaría el total a 320, por lo que un límite estricto debería rechazarla si el control del emisor usa el mismo intervalo, conversión de moneda y definición del gasto. El margen nominal restante es 300 − 240 = 60 unidades. El resultado depende, aun así, de lo que contabilice el emisor, del momento de la transacción, las anulaciones, las autorizaciones incrementales y cualquier retraso de agregación.",
      "Separe los controles de autorización de los eventos posteriores de la transacción. El emisor puede aprobar una autorización y, después, una captura, propina, entrega parcial o ajuste de compensación puede cambiar el importe final. Stripe señala que las propinas y comisiones adicionales pueden contabilizarse más tarde y superar un límite de gasto. Por tanto, un límite es un control en el momento de la autorización, no una promesa de que el gasto final liquidado nunca superará ese importe. La supervisión y conciliación deben comparar los importes autorizados, capturados, compensados y reembolsados.",
      "Una política de control debe poder revisarse: registre el propósito comercial, el responsable, el importe y el intervalo del límite, la moneda, el alcance por comercio, los casos de uso excluidos, la fecha de entrada en vigor y la aprobación. Defina qué ocurre cuando cambia la política y cómo se evalúan las transacciones existentes. No incluya claves secretas, PAN completos ni CVC en tickets de configuración. Pruebe los cambios de política en un entorno de pruebas permitido, observe el evento de autorización y confirme el significado de los controles del proveedor antes de implementarlos. Es difícil auditar y puede generar tanto exposición al fraude como rechazos innecesarios un control que no se puede observar ni explicar.",
    ],
    formulas: [{
      expression: "Margen nominal = límite del intervalo − gasto confirmado en ese intervalo",
      explanation: "Este cálculo solo es válido si el límite y el gasto usan la misma moneda, el mismo intervalo y el método de agregación definido por el proveedor.",
      variables: [
        { symbol: "L", meaning: "El límite configurado para el intervalo pertinente." },
        { symbol: "S", meaning: "El gasto que el emisor contabiliza para ese mismo límite." },
      ],
      workedCalculation: "Con L = 300 unidades y S = 240 unidades, el margen nominal es de 60 unidades; una autorización de 80 unidades superaría la política hipotética en 20 unidades.",
    }],
    tables: [{
      title: "Control, propósito y riesgo residual",
      headers: ["Control", "Útil para", "No evita por sí solo"],
      rows: [
        ["Límite de importe e intervalo", "Limitar el gasto previsto del programa", "Ajustes tardíos de captura o agregación incorrecta"],
        ["Restricción de comercio o categoría", "Restringir dónde se acepta una autorización", "Clasificación errónea, cuenta comprometida o error de política"],
        ["Restricción de país o canal", "Reducir la exposición a contextos de uso no aprobados", "Fallo de configuración del emisor o proveedor"],
        ["Vencimiento y suspensión", "Limitar el periodo para nuevos usos", "Transacciones ya autorizadas o estados independientes de tokens"],
      ],
    }],
    exercise: "Con el límite de 300 unidades y el gasto confirmado de 240, calcule el margen nominal y decida cómo gestionar una solicitud de 80 unidades. Después, enumere tres detalles del proveedor que deba verificar antes de predecir el resultado real de la autorización.",
    references: [
      virtualCardReferences.stripeSpendingControls,
      virtualCardReferences.stripeVirtualCards,
    ],
  },
  {
    id: "",
    title: "Laboratorio de casos: credencial de proveedor comprometida y transacción disputada",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Reconstruir un posible uso indebido de una tarjeta virtual a partir de registros de distintos participantes.",
      "Distinguir una autorización de una transacción capturada que pueda ser admisible en un proceso de disputa.",
      "Preservar pruebas sin exponer secretos de la tarjeta ni afirmar un resultado de responsabilidad sin respaldo.",
    ],
    paragraphs: [
      "Escenario ilustrativo: una empresa crea una tarjeta virtual para un proveedor de software con un presupuesto mensual. Un empleado informa de una transacción desconocida y pide a soporte que «revierta el pago con tarjeta». No concluya de inmediato que se robó la credencial ni que se puede disputar la transacción. Primero determine si el registro corresponde a una autorización, una captura, un reembolso o un evento de compensación contabilizado. Una autorización pendiente y una transacción completada constituyen pruebas distintas; las soluciones disponibles dependen del estado, las reglas del emisor y de la red, la legislación local y el contrato del programa.",
      "Preserve el ID de la tarjeta o una referencia enmascarada aprobada, los identificadores del titular y del programa, el importe, la moneda, la descripción del comercio, el identificador del comercio si está disponible, el canal, el país, las marcas de tiempo, la respuesta de autorización y la configuración de controles vigente en ese momento. Mantenga intactos los identificadores de eventos del emisor y del procesador. No incluya un PAN completo, CVC, código de acceso de un solo uso ni clave API secreta en un ticket de incidente ordinario. Pregunte al emisor o proveedor del programa qué tipo de credencial se presentó y si intervino un token; use sus canales autorizados para las pruebas confidenciales.",
      "A continuación, compare la solicitud con el propósito aprobado y la política de control. ¿Se esperaba ese comercio? ¿La descripción del comercio era distinta del nombre comercial del proveedor? ¿Estaba activa una regla de categoría o país? ¿El titular o un aprobador cambió un límite poco antes del evento? Son preguntas de investigación, no pruebas de conducta indebida. Use el historial de auditoría de configuración y el registro de autorización pertinente del emisor; luego, coteje la referencia de la transacción con las pruebas de captura y compensación. Si el evento no se capturó, quizá aún no esté disponible la vía de disputa.",
      "La guía de disputas de Issuing de Stripe indica que una autorización no se puede disputar mediante ese proceso y que las disputas pueden presentarse después de que se complete la autorización y la empresa adquirente capture la transacción. También describe requisitos específicos de la red, plazos para aportar pruebas y el posible rechazo de solicitudes no válidas o tardías. Considere esto el flujo documentado por Stripe, no un plazo universal ni una norma jurídica. El emisor o programa responsable debe proporcionar el proceso de disputa aplicable al producto de tarjeta y a la jurisdicción.",
      "Una nota de caso defendible separa los hechos confirmados de las hipótesis: «El registro del emisor muestra una autorización de 82 unidades a las 14:02 UTC» es un hecho si el registro lo respalda; «la cuenta del proveedor fue comprometida» sigue siendo una hipótesis hasta que haya pruebas que la respalden. Si se capturó, siga cuanto antes el proceso de disputa del emisor, adjunte los registros pertinentes de pedidos, entrega, acceso y correspondencia, y no altere los registros. Si solo se autorizó, pregunte al proveedor qué opciones existen para la reversión, el vencimiento o la suspensión de la tarjeta. La conclusión debe indicar qué se sabe, qué sigue sin verificarse, quién es responsable de la siguiente acción y qué pruebas podrían cambiarla.",
    ],
    examples: [{
      title: "Secuencia de pruebas para un cargo desconocido",
      illustrative: true,
      steps: [
        "Bloquee o restrinja la credencial mediante el control aprobado del proveedor y, a la vez, compruebe el efecto sobre las transacciones ya autorizadas.",
        "Vincule la autorización y respuesta del emisor con el evento del procesador mediante identificadores y marcas de tiempo aprobados.",
        "Determine si existen registros de captura y compensación, y compare el importe con cualquier reembolso o ajuste.",
        "Si cumple los requisitos, presente la disputa mediante el proceso vigente del emisor o programa y conserve la referencia de presentación.",
      ],
      conclusion: "Una autorización sospechosa, una transacción capturada y una disputa resuelta favorablemente son tres estados distintos.",
    }],
    exercise: "Redacte un resumen del incidente con tres hechos confirmados, tres hipótesis, las pruebas necesarias para comprobar cada hipótesis y la siguiente parte responsable. No incluya credenciales completas ni declare quién es responsable.",
    references: [
      virtualCardReferences.stripeDisputes,
      virtualCardReferences.stripeSpendingControls,
      virtualCardReferences.pciDss,
    ],
  },
  {
    id: "",
    title: "Revisión operativa, glosario y evaluación de conocimientos",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Resumir cómo se relacionan la emisión de tarjetas virtuales, los controles, la autorización y la gestión de disputas.",
      "Usar las fuentes para evaluar una conclusión sobre operaciones con tarjetas virtuales.",
      "Explicar por qué hay que verificar la documentación del producto y las reglas específicas de cada jurisdicción.",
    ],
    paragraphs: [
      "Un programa de tarjetas virtuales es un acuerdo de pago sujeto a controles, no solo una pantalla que muestra un número. El operador debe saber quién emite la credencial, quién controla la configuración del programa, cómo se toman las decisiones de autorización, qué procesadores reciben datos y qué registros prueban la captura y la financiación posteriores. Un mapa claro de responsabilidades evita el error habitual de pedir a un proveedor que confirme un hecho que solo puede acreditar otro participante.",
      "Los controles operativos más sólidos son específicos y observables. Defina quién puede crear tarjetas, qué propósito comercial respalda cada tarjeta, cuál es su alcance por comercio e importe, sus reglas de vencimiento y sustitución, y quién puede suspenderla. Mantenga un historial auditable de los cambios de política y acceso. Minimice la exposición del PAN y de los datos de autenticación confidenciales; utilice vías de visualización aprobadas, controles de acceso y procedimientos para incidentes. La tokenización puede reducir el valor de los datos PAN expuestos cuando se aplican el diseño y las restricciones de dominio del token pertinentes, pero no elimina la apropiación de cuentas, la vulneración de dispositivos, las aprobaciones débiles, el fraude del comercio ni las interrupciones del proveedor.",
      "Al revisar una transacción, indique primero el evento antes de atribuirle significado: autorización, captura, compensación, reembolso, presentación de una disputa y resolución de una disputa son estados distintos. Verifique cada afirmación con el titular del registro y preserve la hora del evento, la hora de recepción, la moneda, el importe y la referencia. Los límites y controles de comercio operan conforme a las definiciones específicas del emisor; no garantizan automáticamente un importe máximo final liquidado. Las condiciones de disputa y los plazos para las pruebas varían según la red, el producto, el contrato y la legislación.",
      "Los materiales de Stripe citados son documentación de producto e ilustran una implementación de emisión concreta. EMVCo describe el marco y el concepto de dominio de uso para los tokens de pago EMV. PCI SSC describe el propósito básico de PCI DSS y a quién se dirige. El Reglamento (UE) 2015/751 establece definiciones y normas legales dentro de su ámbito jurídico. Ninguna de estas fuentes, por sí sola, demuestra cómo ha configurado una tarjeta otro proveedor ni qué obligación legal se aplica a un cliente determinado. Para tomar decisiones en producción, confirme la documentación vigente del emisor o programa y solicite asesoramiento cualificado en cumplimiento o legal cuando sea necesario.",
      "Use la evaluación para demostrar razonamiento, no para repetir una consigna. Una buena respuesta identifica la credencial y el evento exactos, cita el registro que los respalda, señala una limitación e indica qué pruebas podrían refutar la conclusión. Si se desconoce un ajuste específico del proveedor o una norma jurisdiccional, márquelo como desconocido y solicite documentación autorizada. No sustituya las pruebas por seguridad en el tono ni presente esta lección como asesoramiento financiero, jurídico o de seguridad personalizado.",
    ],
    definitions: [
      { term: "Autorización", explanation: "Decisión del emisor sobre una solicitud presentada; la aprobación por sí sola no demuestra captura, liquidación ni el resultado de una disputa." },
      { term: "Captura", explanation: "Envío de finalización por parte del comercio o procesador que sigue o acompaña a la autorización conforme al flujo aplicable." },
      { term: "Hora de vigencia del control", explanation: "Momento en que consta que una política o estado de credencial es aplicable; debe compararse con la hora del evento de la transacción." },
      { term: "Responsable de la prueba", explanation: "Participante cuyo registro autorizado puede confirmar un evento o estado concreto." },
    ],
    tables: [{
      title: "Lista final de verificación de pruebas",
      headers: ["Pregunta", "Prueba", "Limitación que se debe señalar"],
      rows: [
        ["¿Qué credencial se usó?", "Registro del emisor o del servicio de tokens", "Un número enmascarado por sí solo quizá no identifique el tipo de token"],
        ["¿Estaba activo el control?", "Configuración versionada y marca de tiempo de vigencia", "El ajuste actual puede diferir del vigente cuando ocurrió el evento"],
        ["¿Se completó la transacción?", "Registro de captura o compensación", "La autorización no demuestra que se haya capturado"],
        ["¿Se puede disputar?", "Requisitos del emisor o programa y proceso vigente de la red", "El ejemplo de un proveedor no es una norma jurídica universal"],
      ],
    }],
    exercise: "Elija una afirmación del laboratorio de casos y redacte una conclusión refutable: cite el registro que la respalda, indique una explicación alternativa y especifique qué prueba invalidaría su conclusión.",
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
    prompt: "¿Qué establece el término «virtual» sobre una tarjeta de pago?",
    options: [
      "La credencial se representa y administra digitalmente, en lugar de ser una tarjeta física de plástico.",
      "La credencial utiliza una red de pago distinta.",
      "Todas las transacciones se tokenizan automáticamente.",
      "El emisor no participa en la autorización.",
    ],
    answer: "La credencial se representa y administra digitalmente, en lugar de ser una tarjeta física de plástico.",
    explanation: "«Virtual» describe el formato de la credencial. No crea una nueva vía de pago ni garantiza la tokenización o un uso sin riesgos.",
  },
  {
    type: "multiple-choice",
    prompt: "¿Qué participante es responsable más directamente de la decisión de autorización del lado de la cuenta?",
    options: ["El emisor", "El comercio", "La empresa del titular de la tarjeta", "La pasarela de pago"],
    answer: "El emisor",
    explanation: "El emisor es responsable de las funciones de cuenta y autorización de su lado, aunque el recorrido técnico exacto puede incluir procesadores.",
  },
  {
    type: "true-false",
    prompt: "Todas las tarjetas virtuales son tokens de pago EMV.",
    answer: false,
    explanation: "Una tarjeta virtual puede usar un PAN. Un token de pago EMV es un valor distinto que sustituye al PAN en transacciones compatibles.",
  },
  {
    type: "multiple-choice",
    prompt: "¿Qué prueba confirma mejor si una política de gasto por titular estaba activa en el momento de la autorización?",
    options: [
      "Configuración versionada del control con su marca de tiempo de vigencia",
      "Solo una captura de pantalla de los ajustes de hoy",
      "El logotipo del comercio",
      "El diseño visual de la tarjeta",
    ],
    answer: "Configuración versionada del control con su marca de tiempo de vigencia",
    explanation: "El ajuste actual puede diferir de la política vigente cuando ocurrió el evento; use un historial de configuración auditable.",
  },
  {
    type: "number",
    prompt: "Un límite semanal hipotético es de 300 unidades y el gasto confirmado en ese mismo intervalo es de 240 unidades. ¿Cuál es el margen nominal?",
    answer: 60,
    explanation: "300 − 240 = 60 unidades, suponiendo la misma moneda e intervalo y la agregación del gasto definida por el proveedor.",
  },
  {
    type: "multiple-choice",
    prompt: "¿Por qué un límite de autorización de 300 unidades no siempre garantiza que el gasto final liquidado sea inferior a 300?",
    options: [
      "Los ajustes posteriores de captura, las propinas, las comisiones o las reglas de agregación pueden cambiar el importe contabilizado.",
      "Un límite de autorización siempre se aplica solo a tarjetas físicas.",
      "Nunca se comprueban los controles del comercio.",
      "Todos los emisores ignoran la moneda.",
    ],
    answer: "Los ajustes posteriores de captura, las propinas, las comisiones o las reglas de agregación pueden cambiar el importe contabilizado.",
    explanation: "Los controles en el momento de la autorización dependen del funcionamiento definido por el proveedor y quizá no limiten todos los ajustes posteriores de la transacción.",
  },
  {
    type: "true-false",
    prompt: "Siempre se puede presentar una autorización pendiente como disputa de una transacción.",
    answer: false,
    explanation: "La guía de Issuing de Stripe indica que una autorización no se puede disputar mediante su flujo; confirme el proceso aplicable al proveedor correspondiente.",
  },
  {
    type: "multiple-choice",
    prompt: "¿Qué afirmación sobre PCI DSS está respaldada por la descripción general de PCI SSC?",
    options: [
      "Proporciona una base para entidades que manejan datos de cuentas de tarjeta o afectan al entorno de datos de titulares.",
      "Las tarjetas virtuales quedan automáticamente fuera de su alcance.",
      "Sustituye las reglas operativas de emisores y redes.",
      "Garantiza que no pueda producirse fraude en los pagos.",
    ],
    answer: "Proporciona una base para entidades que manejan datos de cuentas de tarjeta o afectan al entorno de datos de titulares.",
    explanation: "PCI SSC describe su propósito básico y su público; el alcance depende del entorno de datos real y de la evaluación.",
  },
  {
    type: "short-answer",
    prompt: "Nombre dos estados de una transacción que no deben tratarse como sinónimos al investigar un cargo de tarjeta virtual.",
    answer: "autorización y captura",
    explanation: "La autorización registra una decisión del emisor; la captura es un envío de finalización posterior o combinado. La compensación, liquidación, los reembolsos y las disputas también son distintos.",
  },
  {
    type: "multiple-choice",
    prompt: "¿Cuál es la respuesta más sólida si el programa no sabe qué participante es responsable del registro de un evento disputado?",
    options: [
      "Registrar la incertidumbre y preguntar al emisor, procesador, adquirente o proveedor de tokens que posea el registro autorizado.",
      "Adivinarlo a partir de la marca que aparece en la aplicación.",
      "Copiar el número completo de la tarjeta en un chat de soporte.",
      "Suponer que la transacción es fraudulenta.",
    ],
    answer: "Registrar la incertidumbre y preguntar al participante que posea el registro autorizado.",
    explanation: "Una investigación defendible distingue los hechos confirmados de las suposiciones, minimiza los datos confidenciales y dirige cada pregunta al responsable del registro.",
  },
];

export const authoredVirtualCardOperationsEsLesson = {
  courseId: "payments-virtual-cards",
  lessonId,
  language: "es" as const,
  pages: pages.map((page, index) => ({
    ...page,
    id: `${lessonId}-authored-page-${index + 1}-es`,
  })) as [LessonPage, LessonPage, LessonPage, LessonPage, LessonPage],
  questions: questions.map((question, index) => ({
    ...question,
    id: `${lessonId}-authored-q${index + 1}-es`,
  })),
};
