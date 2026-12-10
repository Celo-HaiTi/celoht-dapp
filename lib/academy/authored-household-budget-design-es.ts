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
    title: "Un presupuesto familiar es un plan de decisiones, no un juicio",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Definir un presupuesto familiar y distinguirlo de un registro de transacciones pasadas.",
      "Identificar los ingresos, facturas, gastos flexibles, costos periódicos y metas que puede contener un plan útil.",
      "Exponer los supuestos y límites detrás de una estimación presupuestaria sin presentarla como una regla universal.",
    ],
    paragraphs: [
      "Un presupuesto familiar es un plan limitado en el tiempo para comparar los ingresos disponibles previstos con los usos previstos del dinero. Puede ayudar a una familia a decidir qué facturas vencen, cuánto reservar para costos que no llegan cada mes y si una meta establecida es viable con la información disponible actualmente. Un presupuesto no es una calificación del carácter de una persona ni hace que los ingresos sean predecibles. Es un documento de decisiones en curso que debe revisarse cuando cambian las evidencias.",
      "Mantenga el plan separado de un registro de transacciones. Un estado bancario, recibo, cuaderno de efectivo o entrada en un registro de gastos describe lo que ya ocurrió; un presupuesto describe lo que la familia espera e intenta hacer a continuación. Compararlos puede revelar una diferencia de fechas, un costo subestimado o un cambio en los ingresos. La herramienta Your Money, Your Goals del CFPB incluye recursos para seguir los ingresos y las facturas, tomar decisiones de gasto y crear un presupuesto de flujo de efectivo. Esos recursos respaldan un proceso de planificación; no prescriben una asignación que sirva a todas las familias.",
      "Un plan práctico puede incluir el ingreso neto, las facturas esenciales, los costos flexibles, los pagos de deuda, los ahorros u otras metas y los gastos ocasionales, como útiles escolares, tasas anuales o reparaciones. Las categorías son etiquetas de trabajo, no etiquetas morales: los alimentos pueden ser necesarios aunque su importe siga siendo ajustable; una factura fija aún puede renegociarse; y un costo descrito como opcional puede ser importante para el bienestar de una familia. Registre el propósito y la fecha de vencimiento, además del importe, cuando esos datos afecten una decisión.",
      "La primera pregunta es qué período cubre el plan. Un presupuesto mensual resulta práctico para facturas mensuales, pero puede ocultar ciclos semanales de pago o una factura que vence antes del próximo pago. Un calendario de flujo de efectivo añade fechas y saldos iniciales. Ninguna visión reemplaza a la otra: el total del período permite comprobar si los ingresos previstos cubren las salidas previstas, mientras que el calendario permite verificar si habrá dinero disponible en las fechas en que vencen los pagos. Los integrantes de la familia también pueden tener cuentas separadas, compartidas o mixtas; el plan debe reflejar la forma que realmente utilizan.",
      "Los ejemplos de esta lección usan dólares únicamente para hacer visibles las operaciones aritméticas. Son ilustrativos, no recomendaciones, requisitos de elegibilidad ni pronósticos. El impuesto sobre la renta, las prestaciones públicas, las deducciones de nómina, las protecciones al consumidor, el acceso bancario y los calendarios habituales de pago varían según el país y las circunstancias individuales. Consulte la orientación oficial local para esos detalles. Si la información está incompleta, identifique las estimaciones como tales y muestre qué cambiaría la conclusión, en lugar de llenar vacíos con una precisión inventada.",
    ],
    definitions: [
      { term: "Presupuesto familiar", explanation: "Un plan fechado que compara los ingresos disponibles previstos con las facturas, gastos, reservas y metas planificados para un período determinado." },
      { term: "Registro de transacciones", explanation: "Evidencia de un pago o depósito pasado, como un recibo o una entrada en la cuenta; no es por sí solo un pronóstico de efectivo futuro." },
      { term: "Flujo de efectivo", explanation: "El momento y el importe del dinero que entra y sale de una familia a lo largo del tiempo." },
    ],
    tables: [{
      title: "Separe las preguntas de planificación",
      headers: ["Perspectiva", "Pregunta que responde", "Evidencia habitual"],
      rows: [
        ["Presupuesto por período", "¿Cubren las entradas previstas los usos previstos durante el período elegido?", "Registros de pagos, facturas, estimaciones, reservas previstas"],
        ["Calendario de flujo de efectivo", "¿Habrá dinero disponible en cada fecha de vencimiento?", "Fechas de pago, fechas de depósito, saldo inicial"],
        ["Registro de transacciones", "¿Qué entró o salió realmente?", "Recibos, estados de cuenta, registro de efectivo, confirmaciones de pago"],
      ],
    }],
    exercise: "Elija una familia ficticia. Indique el período del presupuesto, enumere cuatro categorías que debería considerar y nombre un registro que podría verificar cada importe previsto. Diferencie por separado las estimaciones de los hechos observados.",
    references: [references.cfpbToolkit, references.cfpbCashFlowBudget, references.fdicMoneySmart],
  },
  {
    id: "",
    title: "Construya el plan a partir de ingresos utilizables y obligaciones reales",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Distinguir el ingreso neto del salario bruto y explicar por qué esa diferencia importa para la planificación del efectivo.",
      "Clasificar los costos regulares, variables y periódicos mientras se registra la incertidumbre.",
      "Usar registros y un seguimiento de gastos para mejorar las estimaciones sin suponer que todas las familias tienen los mismos documentos.",
    ],
    paragraphs: [
      "Comience con el importe y el momento del dinero que realmente puede utilizarse para los gastos familiares. Para una persona empleada, el salario bruto es el importe antes de las deducciones; el salario neto es el importe recibido después de deducciones como impuestos o aportes a beneficios. Si un presupuesto utiliza el salario bruto mientras las facturas deben pagarse con el salario neto, se exagera el efectivo disponible. El trabajo por cuenta propia, las prestaciones, las remesas, los ingresos compartidos y las ganancias en efectivo requieren diferentes evidencias y calendarios. Use los registros disponibles para la familia y indique qué no muestran.",
      "Para ingresos variables, separe una base fiable de los importes inciertos. El historial reciente de depósitos puede ayudar a estimar un rango, pero un historial breve no demuestra que el mes siguiente coincida. Un escenario conservador puede comprobar si las facturas fijas siguen siendo pagables si los ingresos variables son menores. No convierta en silencio el mejor mes en ingresos mensuales garantizados. Si la familia desea un único valor de planificación, registre el método y revíselo frente a los depósitos reales.",
      "Clasifique los costos según cómo y cuándo ocurren. Las facturas regulares se repiten según un calendario conocido; los costos flexibles varían según el uso o la decisión; los costos periódicos llegan con menor frecuencia, como los seguros anuales, los gastos escolares estacionales o el mantenimiento. Estas etiquetas ayudan a estimar el momento, pero no son definiciones económicas fijas. Un costo puede ser a la vez necesario y variable. Para cada partida, anote el importe, la fecha de vencimiento, el método de pago y si el valor fue observado, cotizado o estimado.",
      "Un registro de gastos puede basar las estimaciones en más evidencia. Anote la fecha, el importe y una descripción útil, y luego agrupe las transacciones solo con el detalle necesario para tomar una decisión. Una compra en efectivo puede requerir una entrada escrita; un estado digital puede omitir el contexto sobre qué integrante de la familia está relacionado con el cargo o cuál fue su propósito. No recopile claves de acceso, números completos de tarjetas ni datos personales innecesarios en una hoja de cálculo compartida. El CFPB proporciona un Spending tracker como una herramienta opcional; una familia puede utilizar una alternativa local accesible.",
      "Convierta un costo periódico conocido en un importe de planificación solo si se indica el período subyacente. Si una tasa anual es de $1,440, dividirla entre 12 da $120 al mes como meta promedio de reserva. Eso no cambia la fecha de vencimiento de la tasa ni significa que ya se hayan ahorrado $120. La familia debe decidir dónde se conserva la reserva, si los fondos están disponibles y cómo ajustarse si cambia la factura real. Si la fecha de vencimiento está próxima y no existe una reserva, el promedio mensual por sí solo no resuelve la necesidad inmediata de efectivo.",
    ],
    definitions: [
      { term: "Ingreso bruto", explanation: "Ingreso antes de las deducciones que reducen el importe recibido; su significado depende del acuerdo de pago o ingresos." },
      { term: "Ingreso neto", explanation: "Dinero recibido después de las deducciones correspondientes y disponible para el plan de efectivo de la familia." },
      { term: "Costo periódico", explanation: "Un costo que ocurre con menor frecuencia que el período presupuestario; su importe y fecha de vencimiento deben estimarse por separado." },
    ],
    formulas: [{
      expression: "Importe mensual de planificación de un costo anual regular = costo anual estimado ÷ 12",
      explanation: "Esto distribuye una estimación anual entre doce períodos mensuales de planificación; no demuestra que la reserva haya sido ahorrada ni que la fecha de vencimiento sea mensual.",
      variables: [
        { symbol: "costo anual", meaning: "El total esperado para un período de doce meses determinado, basado en una factura, cotización o estimación claramente etiquetada." },
        { symbol: "12", meaning: "El número de meses utilizado para este promedio ilustrativo; otro período presupuestario requiere una conversión diferente." },
      ],
      workedCalculation: "Una tasa anual ilustrativa de $1,440 promedia $120 al mes para la planificación. Verifique el importe real y la fecha de vencimiento antes de basarse en la estimación.",
    }],
    tables: [{
      title: "Clasifique sin ocultar la incertidumbre",
      headers: ["Partida", "Etiqueta útil", "Registro que debe comprobarse"],
      rows: [
        ["Pago neto de nómina", "Entrada regular", "Un estado de nómina reciente o registro de depósito"],
        ["Depósito estacional por trabajo por cuenta propia", "Entrada variable", "Historial de depósitos y fecha del siguiente pago esperado"],
        ["Factura mensual de electricidad", "Regular, pero el importe puede variar", "Facturas recientes y fecha de vencimiento"],
        ["Costo escolar o de seguro anual", "Costo periódico", "Factura anterior, cotización actual o aviso oficial de la tasa"],
      ],
    }],
    exercise: "Para una familia ficticia, clasifique una entrada regular, una entrada variable, una factura recurrente y un costo periódico. Para cada una, registre la fuente, el momento y la incertidumbre.",
    references: [references.cfpbToolkit, references.cfpbSpendingTracker],
  },
  {
    id: "",
    title: "Ejemplo resuelto: un superávit mensual aún puede ocultar una diferencia de fechas",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Calcular el saldo de un período a partir de entradas y salidas declaradas.",
      "Conciliar un presupuesto mensual con una secuencia de flujo de efectivo fechada.",
      "Explicar por qué un saldo positivo del período no garantiza que cada pago se realice a tiempo.",
    ],
    paragraphs: [
      "Considere una familia ficticia con $2,500 de ingresos netos previstos durante un mes y $160 de ingresos variables que ya fueron recibidos. Por lo tanto, las entradas mensuales declaradas ascienden a $2,660. La familia estima que las salidas planificadas totales son $2,620, incluidos los gastos regulares, el gasto flexible y una reserva mensual de $120 para un costo anual. La operación aritmética del período es $2,660 − $2,620 = $40 restantes. Este es un margen estimado estrecho, no una prueba de que la familia tenga una reserva de seguridad de $40.",
      "Ahora añada fechas. Suponga que el saldo disponible inicial es $1,100. El alquiler de $900 vence el día 1, por lo que quedan $200. Un pago de nómina de $1,250 llega el día 5, con lo que el saldo pasa a $1,450. Los servicios públicos y $300 en supermercado cuestan $460 el día 7, y dejan $990. El depósito variable de $160 llega el día 12, elevando el saldo a $1,150; el segundo pago de nómina de $1,250 llega el día 15, y lo lleva a $2,400. Los costos planificados restantes suman $1,260 y vencen el día 18, por lo que quedan $1,140. El saldo final es $40 mayor que el saldo inicial, lo que concuerda con los totales mensuales.",
      "La secuencia de fechas importa. Si el pago del día 5 se retrasara, la familia podría enfrentar una falta de efectivo a corto plazo después del alquiler, aunque el presupuesto completo del mes muestre un saldo positivo. Una fecha de pago, una fecha de depósito o un saldo inicial distintos de los supuestos modifican el resultado. Por lo tanto, un presupuesto de flujo de efectivo registra el dinero inicial, las entradas fechadas y las salidas fechadas en orden; no debe tratar un depósito esperado como recibido antes de que llegue.",
      "Este cálculo también diferencia un hecho observado de un plan. Los $160 de ingresos variables se describen como recibidos en este ejemplo. Los otros importes de pagos de nómina y las fechas de vencimiento son supuestos para el ejercicio. En un presupuesto real, recibos de nómina, facturas y registros de cuenta ayudarían a confirmar los importes y las fechas, sujetos a la privacidad y el acceso. Si se desconoce un importe, muestre un escenario de menores ingresos o de pago retrasado en lugar de tratar la estimación como cierta.",
      "El ejemplo no recomienda usar un saldo, importe de reserva o estrategia de pago determinados. Muestra un método: totalice el período y luego pruebe la secuencia. Una familia puede elegir un período presupuestario, ciclo de pagos, estructura de categorías o método de seguimiento diferente. Si las obligaciones exceden los ingresos disponibles previstos o las fechas no coinciden, el cálculo identifica una cuestión para la planificación; no establece qué factura debe omitirse ni qué producto financiero debería utilizarse.",
    ],
    formulas: [{
      expression: "Saldo del período = saldo inicial + entradas fechadas − salidas fechadas",
      explanation: "Aplique las partidas en orden de fecha para comprobar la disponibilidad de efectivo a corto plazo; un total de fin de período por sí solo puede ocultar un saldo negativo temporal.",
      variables: [
        { symbol: "saldo inicial", meaning: "Dinero realmente disponible al comienzo del período de planificación elegido." },
        { symbol: "entradas fechadas", meaning: "Depósitos u otros cobros registrados en la fecha en que se esperan o confirman, indicando ese estado." },
        { symbol: "salidas fechadas", meaning: "Pagos registrados en sus fechas previstas de vencimiento o transacción." },
      ],
      workedCalculation: "El ejemplo termina en $1,140 a partir de un saldo inicial de $1,100: $1,100 + $2,660 de entradas − $2,620 de salidas = $1,140.",
    }],
    examples: [{
      title: "Plan mensual ilustrativo y comprobación del flujo de efectivo",
      illustrative: true,
      steps: [
        "Anote $2,500 de ingreso neto de nómina y $160 de ingreso variable recibido: las entradas totales son $2,660.",
        "Añada $2,620 de salidas planificadas, incluido el promedio mensual de $120 para un costo anual.",
        "Calcule el saldo del período: $2,660 − $2,620 = $40.",
        "Aplique las partidas fechadas al saldo inicial de $1,100; el saldo final es $1,140.",
        "Cambie la fecha o el importe de un depósito y vuelva a calcular antes de considerar viable el plan.",
      ],
      conclusion: "El total del período y la secuencia fechada del efectivo coinciden con los supuestos establecidos; ninguno garantiza los ingresos futuros ni el momento de los pagos.",
    }],
    exercise: "Cambie el pago de nómina del día 5 del ejemplo a $1,000 y vuelva a calcular el saldo después de cada evento fechado. Identifique si el total al final del período o una fecha anterior revela primero un problema.",
    references: [references.cfpbCashFlowBudget, references.cfpbToolkit],
  },
  {
    id: "",
    title: "Revise las compensaciones, la incertidumbre y los errores comunes al presupuestar",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Identificar errores comunes causados por mezclar estimaciones, promedios y transacciones confirmadas.",
      "Usar un escenario de menores ingresos o mayores costos para probar un plan sin presentarlo como pronóstico.",
      "Proteger la privacidad familiar mientras se conserva la evidencia suficiente para revisar el plan.",
    ],
    paragraphs: [
      "Un error común es contar el mismo dinero dos veces; por ejemplo, anotar un pago de nómina como ingreso y también considerar el límite de una tarjeta de crédito como efectivo disponible. Pedir prestado crea una obligación de devolución; no es ingreso ganado. Otro error es restar un costo periódico como factura mensual y volver a restarlo como una factura anual separada. Identifique cada importe y período para que la misma obligación aparezca una sola vez en el total del período, mientras su reserva y fecha de vencimiento siguen visibles en el plan de flujo de efectivo.",
      "Los promedios son resúmenes útiles, pero pueden ocultar la variación. Dividir un costo anual entre doce ayuda a compararlo con los ingresos mensuales, aunque el pago real pueda vencer en un solo mes. Promediar ingresos variables puede ayudar a construir un escenario, pero el importe puede no llegar cuando se espera. Mantenga un caso base, un caso de menores ingresos o pagos retrasados y la evidencia que sustenta cada uno. Un escenario responde «¿qué pasaría si ocurrieran estos supuestos?»; no es una predicción de que ocurrirán.",
      "Las categorías presupuestarias también reflejan decisiones y contextos locales. Reglas como asignaciones porcentuales fijas no son requisitos universales y pueden no adaptarse a ingresos irregulares, altos costos de vivienda, tareas de cuidado, deudas o precios locales. Evite calificar los costos necesarios como despilfarro ni dar por sentado que una familia puede reducir una factura sin una alternativa práctica. El propósito es hacer explícitas las compensaciones, identificar restricciones y decidir qué información o apoyo se necesita.",
      "La privacidad y el acceso importan. No todas las familias tienen banca en línea, registros estables, un dispositivo privado o cuentas a nombre de una sola persona. Un registro en papel, un registro de sobres de efectivo o una revisión verbal pueden ser adecuados si la familia los elige. No solicite contraseñas, datos completos de tarjetas, números de cuenta, datos migratorios ni identificadores sensibles para un ejercicio de clase. Si se utilizan registros compartidos, acuerden quién puede verlos y eliminen los datos que no sean necesarios para la decisión.",
      "Cuando las cifras no coincidan, primero verifique la operación aritmética y el período. Luego identifique qué datos están confirmados, cuáles son estimados y cuáles faltan. Un próximo paso práctico puede ser actualizar el importe de una factura, ajustar un período de planificación para que coincida con las fechas de ingreso, conversar sobre una fecha de vencimiento con un proveedor o consultar un servicio local calificado. Esta lección no prescribe qué obligación retrasar, no recomienda pedir préstamos ni determina la elegibilidad para prestaciones. Las normas y consecuencias locales difieren; use información oficial local antes de tomar una decisión trascendental.",
    ],
    definitions: [
      { term: "Escenario", explanation: "Un cálculo condicional que muestra cómo sería un plan si se cumplieran los supuestos indicados; no es un pronóstico." },
      { term: "Reserva", explanation: "Dinero reservado deliberadamente para un uso futuro determinado; una entrada presupuestaria por sí sola no establece que los fondos estén disponibles." },
      { term: "Saldo disponible", explanation: "Dinero que realmente puede utilizarse en un momento determinado, sujeto a transacciones pendientes, retenciones, acceso a la cuenta y normas del proveedor." },
    ],
    tables: [{
      title: "Error común y comprobación más segura",
      headers: ["Riesgo de error", "Por qué induce a error", "Paso de revisión"],
      rows: [
        ["Contar el límite de crédito como ingreso", "Añade fondos prestados sin mostrar el pago", "Anote por separado el préstamo, sus condiciones y la obligación de pago"],
        ["Usar un promedio mensual como importe de vencimiento", "La factura puede llegar en un pago único mayor", "Registre la fecha real de vencimiento y pruebe el saldo antes de ella"],
        ["Considerar garantizados los ingresos inciertos", "Puede aparecer una falta de efectivo antes de que llegue el depósito", "Etiquete la estimación y pruebe un caso de menor importe o retraso"],
        ["Guardar más datos de cuenta de los necesarios", "Aumenta la exposición de privacidad y seguridad", "Use registros mínimos, enmascarados o ficticios en los ejercicios"],
      ],
    }],
    examples: [{
      title: "Revisión ilustrativa de una reserva para un costo anual",
      illustrative: true,
      steps: [
        "Una familia registra una tasa anual estimada de $1,440 y un importe mensual de planificación de $120.",
        "La factura anual vence en un solo pago, por lo que el promedio mensual no establece que haya $1,440 disponibles actualmente.",
        "Revise la fecha y el importe reales de vencimiento, así como el saldo ahorrado, antes de describir la reserva como financiada.",
      ],
      conclusion: "Un importe de planificación y el dinero que ya se ha reservado son hechos distintos.",
    }],
    exercise: "Revise el ejemplo resuelto y escriba dos supuestos que podrían fallar. Para cada uno, indique la evidencia que comprobaría y un cálculo que actualizaría.",
    references: [references.cfpbToolkit, references.cfpbCashFlowBudget, references.fdicMoneySmart],
  },
  {
    id: "",
    title: "Aplique el método: construya, revise y explique un presupuesto",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Preparar un presupuesto breve y una comprobación de flujo de efectivo fechado con cifras ficticias.",
      "Explicar un resultado con su evidencia, supuestos y límites.",
      "Responder preguntas de conocimientos e identificar qué cambiaría la conclusión.",
    ],
    paragraphs: [
      "Utilice el siguiente método para una familia ficticia o un escenario proporcionado por un instructor. Primero elija un período de planificación y un saldo disponible inicial. Después liste las entradas netas previstas con fechas y niveles de confianza. Añada facturas, gastos flexibles, pagos de deuda y reservas para costos periódicos, mostrando tanto el importe como la fecha de vencimiento. Concilie los totales por categorías y luego aplique las partidas fechadas en orden. Si un valor es incierto, haga un escenario alternativo claramente identificado en lugar de seleccionar en silencio el importe más favorable.",
      "Interprete el resultado en dos partes. El saldo del período indica si las entradas planificadas cubren las salidas enumeradas con los supuestos establecidos. El saldo fechado más bajo indica cuándo el plan tiene menos margen para variaciones. Ninguna cifra le dice a la familia qué debe valorar ni garantiza que un depósito futuro llegue. El plan podría necesitar cambios, información adicional o ayuda de un asesor financiero local de confianza. No considere un saldo negativo como un fracaso moral.",
      "Utilice los registros en la medida adecuada. Un recibo de nómina puede respaldar una estimación de ingreso neto; facturas recientes pueden respaldar importes y fechas de vencimiento; un registro de gastos puede ayudar a identificar patrones que una persona desea revisar. Un recibo puede establecer una compra concreta, pero no un importe mensual recurrente. Cuando las fuentes no coincidan, registre la discrepancia y busque la factura o el registro de cuenta vigente y autorizado. Mantenga el ejercicio ficticio y minimice los datos personales.",
      "El toolkit del CFPB ofrece recursos separados para seguir los ingresos y las facturas, los gastos y el flujo de efectivo, mientras que el programa Money Smart de la FDIC proporciona recursos de educación financiera. Sus materiales son ayudas educativas, no sustitutos de asesoramiento local sobre leyes, impuestos, prestaciones o finanzas individualizadas. Este curso los usa como fuentes para conceptos de planificación; no afirma que una hoja de cálculo estadounidense se aplique automáticamente a todos los países o familias.",
      "Antes de presentar una conclusión, escriba una frase por separado para los hechos observados, los supuestos, el cálculo y la limitación. Ejemplo: «Las facturas ficticias suman $2,620 y las entradas listadas suman $2,660, por lo que quedan $40 para el mes; esto supone que ambos pagos de nómina llegan en las fechas indicadas, y un retraso podría crear una falta de efectivo a corto plazo». Esta forma separa la operación aritmética de la certeza y le indica al lector exactamente qué nueva evidencia podría cambiar el análisis.",
    ],
    definitions: [
      { term: "Hecho observado", explanation: "Un valor respaldado por un registro identificado o una observación directa, con su fecha y alcance claros." },
      { term: "Supuesto", explanation: "Un valor o condición utilizado en un cálculo que no ha sido confirmado para el escenario." },
      { term: "Limitación", explanation: "Un límite conocido sobre lo que las pruebas disponibles o el método pueden respaldar." },
    ],
    tables: [{
      title: "Una nota presupuestaria revisable",
      headers: ["Parte", "Qué escribir", "Ejemplo"],
      rows: [
        ["Hecho", "Qué confirma un registro", "El ejercicio indica $2,500 de ingreso neto y $160 de ingreso variable recibido"],
        ["Supuesto", "Qué se espera pero no está confirmado", "Ambos pagos programados de nómina llegan en las fechas indicadas"],
        ["Cálculo", "El método y el resultado", "$2,660 de entradas − $2,620 de salidas planificadas = $40"],
        ["Limitación", "Qué podría cambiar el resultado", "Un depósito retrasado o una factura mayor modifica el saldo fechado"],
      ],
    }],
    exercise: "Cree un presupuesto ficticio de un mes con al menos tres entradas, cinco salidas y un costo periódico. Calcule el saldo del período, identifique el saldo fechado más bajo y redacte los hechos, supuestos y limitaciones. No utilice credenciales reales de cuentas ni identificadores personales.",
    references: [references.cfpbToolkit, references.cfpbSpendingTracker, references.cfpbCashFlowBudget, references.fdicMoneySmart],
  },
];

const questions: Omit<LessonQuestion, "id">[] = [
  {
    type: "multiple-choice",
    prompt: "¿Qué describe mejor un presupuesto familiar?",
    options: [
      "Un plan fechado que compara los ingresos disponibles previstos con los usos planificados del dinero",
      "Un registro completo de todas las transacciones pasadas",
      "Una garantía de que los ingresos y las facturas no cambiarán",
      "Una regla porcentual universal para todas las familias",
    ],
    answer: "Un plan fechado que compara los ingresos disponibles previstos con los usos planificados del dinero",
    explanation: "Un presupuesto es un plan de trabajo orientado al futuro. Los registros muestran la actividad pasada y el plan debe revisarse cuando cambian las evidencias.",
  },
  {
    type: "multiple-choice",
    prompt: "¿Por qué un presupuesto de efectivo debería utilizar generalmente el salario neto en lugar del salario bruto?",
    options: [
      "El salario neto se aproxima más al importe recibido y disponible para la planificación del efectivo familiar",
      "El salario bruto siempre constituye una deuda familiar",
      "El salario neto garantiza la fecha del próximo depósito",
      "El salario bruto solo incluye el gasto flexible",
    ],
    answer: "El salario neto se aproxima más al importe recibido y disponible para la planificación del efectivo familiar",
    explanation: "Las deducciones reducen el salario bruto antes de recibirlo. La familia aún debe confirmar sus propios ingresos y el momento de los depósitos.",
  },
  {
    type: "number",
    prompt: "En el ejemplo resuelto, las entradas mensuales declaradas son $2,660 y las salidas planificadas son $2,620. ¿Cuál es el saldo del período?",
    answer: 40,
    explanation: "$2,660 − $2,620 = $40 restantes con los supuestos establecidos; no es una reserva de seguridad garantizada.",
  },
  {
    type: "multiple-choice",
    prompt: "Se divide entre 12 un costo anual de $1,440 para la planificación mensual. ¿Qué significa la cantidad resultante de $120?",
    options: [
      "Un importe mensual promedio de planificación, no la prueba de que se hayan ahorrado $120",
      "Una factura que necesariamente vence cada mes",
      "Una reducción garantizada del costo anual",
      "Un saldo bancario confirmado",
    ],
    answer: "Un importe mensual promedio de planificación, no la prueba de que se hayan ahorrado $120",
    explanation: "La división distribuye la estimación entre doce períodos de planificación. La fecha real de vencimiento, la factura y la reserva disponible deben comprobarse por separado.",
  },
  {
    type: "true-false",
    prompt: "Un saldo positivo mensual del presupuesto demuestra que se puede pagar cada factura en su fecha de vencimiento.",
    answer: false,
    explanation: "El total mensual puede ser positivo mientras una factura vence antes de que llegue un ingreso. El análisis fechado del flujo de efectivo verifica ese riesgo de momento.",
  },
  {
    type: "multiple-choice",
    prompt: "¿Qué partida no debería considerarse ingreso familiar ganado?",
    options: [
      "El límite de una tarjeta de crédito",
      "Un pago neto confirmado de nómina",
      "Un pago recibido de una prestación",
      "Un depósito confirmado en efectivo",
    ],
    answer: "El límite de una tarjeta de crédito",
    explanation: "Un límite de crédito es capacidad de endeudamiento, no ingreso; cualquier préstamo crea una obligación con condiciones que deben considerarse por separado.",
  },
  {
    type: "multiple-choice",
    prompt: "Una familia tiene ingresos variables y una factura vence antes de su próximo depósito esperado. ¿Cuál es una medida de planificación acertada?",
    options: [
      "Etiquetar la incertidumbre de los ingresos y probar un escenario de menor ingreso o depósito retrasado",
      "Suponer que se repetirá el mejor mes histórico",
      "Contar el límite de crédito como un depósito",
      "Ignorar la fecha de la factura porque el total a fin de mes es positivo",
    ],
    answer: "Etiquetar la incertidumbre de los ingresos y probar un escenario de menor ingreso o depósito retrasado",
    explanation: "Un escenario hace explícitos los supuestos y muestra cómo cambia el saldo fechado sin presentarlo como un pronóstico.",
  },
  {
    type: "short-answer",
    prompt: "Nombre un registro que pueda respaldar el importe esperado de una factura y un detalle que ese registro puede no establecer.",
    answer: "Una factura reciente puede respaldar el importe; puede no establecer que la próxima factura será idéntica.",
    explanation: "Un registro tiene una fecha y alcance definidos. Las estimaciones deben actualizarse si cambian el precio, el uso o la fecha de vencimiento.",
  },
  {
    type: "multiple-choice",
    prompt: "¿Qué afirmación distingue correctamente un hecho observado de un supuesto?",
    options: [
      "Un hecho se basa en evidencia identificada; un supuesto se utiliza pero aún no ha sido confirmado",
      "Un hecho siempre es un pronóstico; un supuesto siempre es un recibo",
      "Son intercambiables siempre que la operación aritmética sea correcta",
      "Un supuesto no necesita etiqueta si parece plausible",
    ],
    answer: "Un hecho se basa en evidencia identificada; un supuesto se utiliza pero aún no ha sido confirmado",
    explanation: "Etiquetar el estado de la evidencia permite a otro lector evaluar la incertidumbre y determinar qué nueva información podría cambiar la conclusión.",
  },
  {
    type: "true-false",
    prompt: "Todas las familias deberían utilizar la misma asignación porcentual fija para vivienda, ahorros y otros gastos.",
    answer: false,
    explanation: "Los ingresos, costos, responsabilidades, ubicación y metas de las familias difieren. Las reglas porcentuales no son requisitos universales ni sustitutos de un plan fechado.",
  },
];

export const authoredHouseholdBudgetDesignEsLesson = {
  courseId: "financial-literacy-household-budget-design",
  lessonId,
  language: "es" as const,
  pages: pages.map((page, index) => ({
    ...page,
    id: `${lessonId}-authored-page-${index + 1}-es`,
  })) as [LessonPage, LessonPage, LessonPage, LessonPage, LessonPage],
  questions: questions.map((question, index) => ({
    ...question,
    id: `${lessonId}-authored-es-q${index + 1}`,
  })),
};
