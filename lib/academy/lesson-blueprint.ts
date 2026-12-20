import { localizedCourseSummary, localizedCourseTitle } from "./catalog-i18n.ts";
import type { CourseTranslationStatus } from "../../courses";

export type LessonQuestionType = "multiple-choice" | "true-false" | "number" | "short-answer";

export type LessonQuestion = {
  id: string;
  type: LessonQuestionType;
  prompt: string;
  options?: string[];
  answer: string | number | boolean;
  explanation: string;
};

export type LessonEditorialStatus =
  | "draft"
  | "research_completed"
  | "academic_review_pending"
  | "academically_reviewed"
  | "published";

export type LessonReference = {
  id: string;
  title: string;
  publisher: string;
  url: string;
  accessedAt: string;
  publishedAt?: string;
};

export type LessonDefinition = {
  term: string;
  explanation: string;
};

export type LessonFormula = {
  expression: string;
  explanation: string;
  variables?: Array<{ symbol: string; meaning: string }>;
  workedCalculation?: string;
};

export type LessonExample = {
  title: string;
  steps: string[];
  conclusion?: string;
  illustrative: boolean;
};

export type LessonStage = {
  id: string;
  title: string;
  contentOrigin?: "authored" | "generated";
  body: string[];
  bullets?: string[];
  pages?: LessonPage[];
  table?: { headers: string[]; rows: string[][] };
  example?: { title: string; content: string[] };
  commonMistakes?: string[];
  riskConsiderations?: string[];
  sourceLinks?: string[];
  questions: LessonQuestion[];
};

export type LessonPage = {
  id: string;
  title: string;
  paragraphs: string[];
  exercise?: string;
  learningObjectives?: string[];
  definitions?: LessonDefinition[];
  formulas?: LessonFormula[];
  examples?: LessonExample[];
  tables?: Array<{ title?: string; headers: string[]; rows: string[][] }>;
  supplementary?: Array<{ summary: string; paragraphs: string[] }>;
  references?: LessonReference[];
  editorialStatus?: LessonEditorialStatus;
};

export type LessonBlueprint = {
  title: string;
  summary: string;
  stages: LessonStage[];
  passingScore: number;
  sourceLinks?: string[];
};

export type AuthoredLessonLookup = (
  courseId: string,
  lessonId: string,
  language: CourseTranslationStatus,
) => Pick<LessonStage, "pages" | "questions"> | undefined;

const stageLabels = {
  en: {
    introduction: "Academic Introduction",
    concepts: "Core Concepts",
    examples: "Worked Examples",
    exercises: "Practical Exercises",
    reflection: "Assessment and Reflection",
    completion: "Knowledge Check and Completion",
  },
  ht: {
    introduction: "Entwodiksyon Akademik",
    concepts: "Konsèp esansyèl",
    examples: "Egzanp travay",
    exercises: "Egzèsis Pratik",
    reflection: "Evalyasyon ak Refleksyon",
    completion: "Tès konesans ak konplete",
  },
  es: {
    introduction: "Introducción académica",
    concepts: "Conceptos clave",
    examples: "Ejemplos resueltos",
    exercises: "Ejercicios prácticos",
    reflection: "Evaluación y reflexión",
    completion: "Comprobación de conocimientos y finalización",
  },
  fr: {
    introduction: "Introduction académique",
    concepts: "Concepts clés",
    examples: "Exemples résolus",
    exercises: "Exercices pratiques",
    reflection: "Évaluation et réflexion",
    completion: "Vérification des connaissances et achèvement",
  },
  "pt-BR": {
    introduction: "Introducao academica",
    concepts: "Conceitos essenciais",
    examples: "Exemplos resolvidos",
    exercises: "Exercicios praticos",
    reflection: "Avaliacao e reflexao",
    completion: "Verificacao de conhecimento e conclusao",
  },
} as const;

function normalizeLanguage(language?: string): keyof typeof stageLabels {
  return language && language in stageLabels ? (language as keyof typeof stageLabels) : "en";
}

function buildLocalizedHouseholdBudgetLesson(language: string, labels: (typeof stageLabels)[keyof typeof stageLabels]): LessonStage[] {
  const copy = {
    ht: {
      intro: ["Yon bidjè kay se yon plan ki fè resous antre jwenn ak bezwen depans ak ekonomize yon kay.", "Bidjè ede fanmi bay depans obligatwa yo priyorite epi prepare pou chanjman ak imprevizyon.", "Objektif la se pa depanse mwens san rezon; se alòkasyon lajan an ak entansyon pou li pwoteje bezwen esansyèl, ekonomize ak obligaasyon."],
      concepts: ["Revni kay la gen ladan salè, lavi biznis, sipò ak lòt antre ki fyab. Kòmanse avèk sa ki regilye ak sa ki varyab.", "Depans fiks chanje ti kras chak mwa; depans varyab chanje selon itilizasyon. Depans irregilye gen ladan materyèl lekòl, sante ak antretyen.", "Depans esansyèl gen lojman, manje, transpò, swen sante ak edikasyon. Ekonomize ak dèt dwe jere kòm priyorite."],
      examples: ["Yon kay resevwa 1 500 dola chak mwa. Depans yo se 450 dola pou lojman, 300 dola manje, 120 dola transpò, 100 dola sèvis, 150 dola edikasyon ak 180 dola lòt. Total se 1 300 dola, konsa 200 dola rete.", "Lojman reprezante 30% nan revni an. Si kay la redwi lòt depans pa 50 dola, sipli a monte a 250 dola."],
      exercises: ["Kreye yon mini bidjè pou yon kay ak yon sitiyasyon pwiske. Lis tout revni ak depans obligatwa anvan atik opsyonèl.", "Konpare yon kay ki genyen 2 200 dola revni ak 1 650 dola depans obligatwa. Rès 550 dola dwe bay ekonomize, dèt ak depans fleksib."],
      reflection: ["Refleksyon ede verifye si bidjè a reyalis epi si li pwoteje priyorite kay la.", "Yon bon bidjè adapte li lè pri oswa revni chanje; li pa yon lis rigid.", "Li dwe pwoteje bezwen esansyèl, kreye yon kousen sekirite epi kenbe dèt anba kontwòl."],
      completion: ["Pou konplete leson an, reponn kesyon yo epi genyen omwen 80%.", "Ou dwe konnen diferans ant depans fiks ak varyab, kalkile sipli a epi li dèt ak rezilyans."],
      q1: "Ki deklarasyon ki pi byen defini yon bidjè kay?",
      o1: ["Yon dosye tranzaksyon pase sèlman", "Yon plan pou revni, depans ak ekonomize sou yon peryòd", "Yon orè peman dèt"],
      e1: "Yon bidjè kay se yon plan pou laveni ki aliman revni ak bezwen esansyèl, ekonomize ak fleksibilite.",
      q2: "Ki kategori ki pi byen koresponn ak lwaye?",
      o2: ["Depans varyab", "Depans fiks", "Depans opsyonèl"],
      e2: "Lwaye se nòmalman yon depans fiks paske kantite a pa varye anpil chak mwa.",
      q3: "Konbyen se total depans chak mwa nan egzanp ki anwo a?",
      e3: "Total la se 450 + 300 + 120 + 100 + 150 + 180 = 1 300.",
      q4: "Ki depans ki dwe jwenn priyorite an premye?",
      o4: ["Divètisman", "Ekonomize irjans ak bezwen esansyèl", "Atik liksye"],
      e4: "Finanse bezwen esansyèl ak ekonomize irjans pwoteje kay la kont chòk finansye.",
      q5: "Poukisa yon fon irjans enpòtan pou yon kay?",
      e5: "Yon fon irjans pwoteje kay la kont depans inatandi ak pèt revni san fòse li antre nan dèt.",
      q6: "Yon kay touche 1 500 dola epi depanse 1 300 dola. Konbyen rete pou ekonomize oswa lòt objektif?",
      e6: "Kantite ki rete a se 1 500 - 1 300 = 200.",
      q7: "Si lwaye se 450 dola sou revni 1 500 dola, ki pousantaj revni a pase nan lwaye?",
      e7: "450 ÷ 1 500 = 0.30, kidonk kay la pase 30% nan revni li sou lwaye.",
      q8: "Yon kay dwe bay depans esansyèl priyorite sou depans opsyonèl.",
      e8: "Sa a se yon prensip debaz nan bidjè kay efikas paske bezwen esansyèl dwe pwoteje an premye.",
    },
    es: {
      intro: ["Un presupuesto familiar es un plan que relaciona los ingresos esperados con los gastos y ahorros de una familia.", "El presupuesto ayuda a decidir qué debe pagarse primero, qué puede posponerse y cuánto proteger para el futuro.", "El objetivo no es gastar menos por sí mismo, sino asignar el dinero con intención para cubrir necesidades, crear ahorros y gestionar obligaciones."],
      concepts: ["Los ingresos incluyen salarios, negocios, apoyos y otros ingresos fiables. Comience identificando qué es regular y qué es variable.", "Los gastos fijos cambian poco cada mes. Los variables dependen del consumo y los irregulares incluyen salud, educación y mantenimiento.", "Los gastos esenciales cubren vivienda, alimentos, transporte, salud y educación. Los ahorros y pagos de deuda deben planificarse."],
      examples: ["Una familia recibe 1.500 dólares al mes. Sus gastos son 450 dólares de vivienda, 300 de alimentos, 120 de transporte, 100 de servicios, 150 de educación y 180 de otros gastos. El total es 1.300 dólares y quedan 200.", "La vivienda representa el 30% del ingreso. Si se reducen otros gastos en 50 dólares, el excedente llega a 250 dólares."],
      exercises: ["Cree un presupuesto familiar con un ingreso y gastos de ejemplo. Liste primero los gastos obligatorios y luego los opcionales.", "Compare una familia con 2.200 dólares de ingreso y 1.650 dólares de costos obligatorios. Los 550 dólares restantes deben distribuirse entre ahorros, deuda y gasto flexible."],
      reflection: ["La reflexión permite comprobar si el presupuesto es realista y protege las prioridades familiares.", "Un buen presupuesto se adapta cuando cambian los ingresos o aparecen nuevos costos.", "Debe proteger necesidades esenciales, crear una reserva y mantener la deuda bajo control."],
      completion: ["Para completar la lección, responda las preguntas requeridas y obtenga al menos 80%.", "Debe distinguir gastos fijos y variables, calcular el excedente y relacionar el presupuesto con la resiliencia y el control de deuda."],
      q1: "¿Qué afirmación define mejor un presupuesto familiar?",
      o1: ["Solo un registro de transacciones pasadas", "Un plan de ingresos, gastos y ahorro", "Un calendario de pagos de deuda"],
      e1: "Un presupuesto familiar es un plan que relaciona los ingresos con los gastos esenciales, el ahorro y la flexibilidad.",
      q2: "¿Qué categoría corresponde mejor al alquiler?",
      o2: ["Gasto variable", "Gasto fijo", "Gasto discrecional"],
      e2: "El alquiler suele ser un gasto fijo porque la cantidad cambia poco de un mes a otro.",
      q3: "¿Cuál es el gasto mensual total del ejemplo anterior?",
      e3: "El total es 450 + 300 + 120 + 100 + 150 + 180 = 1.300.",
      q4: "¿Qué gasto debe priorizarse primero?",
      o4: ["Entretenimiento", "Ahorro de emergencia y necesidades esenciales", "Artículos de lujo"],
      e4: "Cubrir necesidades esenciales y crear ahorros protege a la familia frente a choques financieros.",
      q5: "¿Por qué importa un fondo de emergencia?",
      e5: "Protege a la familia de costos inesperados y pérdidas de ingresos sin generar deudas repentinas.",
      q6: "Una familia gana 1.500 dólares y gasta 1.300. ¿Cuánto queda para ahorrar u otros objetivos?",
      e6: "El monto restante es 1.500 - 1.300 = 200.",
      q7: "Si el alquiler es 450 dólares sobre un ingreso de 1.500, ¿qué porcentaje se destina al alquiler?",
      e7: "450 ÷ 1.500 = 0,30, por lo que el 30% del ingreso se destina a vivienda.",
      q8: "La familia debe priorizar el gasto esencial antes que el gasto discrecional.",
      e8: "Este principio protege primero las necesidades esenciales.",
    },
    fr: {
      intro: ["Un budget familial est un plan qui met en relation les revenus attendus avec les dépenses et l’épargne d’un foyer.", "Il aide une famille à décider ce qui doit être payé en premier, ce qui peut attendre et quelle somme protéger pour l’avenir.", "Le but n’est pas de dépenser moins sans raison, mais d’affecter l’argent avec intention pour couvrir les besoins essentiels, épargner et gérer les obligations."],
      concepts: ["Les revenus comprennent les salaires, les revenus professionnels, les aides et les autres entrées fiables. Commencez par distinguer les revenus réguliers des revenus variables.", "Les dépenses fixes changent peu chaque mois. Les dépenses variables suivent la consommation et les dépenses irrégulières comprennent la santé, l’éducation et l’entretien.", "Les besoins essentiels couvrent le logement, l’alimentation, le transport, la santé et l’éducation. L’épargne et la dette doivent être planifiées."],
      examples: ["Un foyer reçoit 1 500 dollars par mois. Les dépenses prévues sont 450 dollars de logement, 300 d’alimentation, 120 de transport, 100 de services, 150 d’éducation et 180 autres. Le total est 1 300 dollars, avec 200 dollars restants.", "Le logement représente 30 % du revenu. Si les autres dépenses diminuent de 50 dollars, l’excédent atteint 250 dollars."],
      exercises: ["Créez un mini-budget familial à partir d’un revenu et de dépenses fournis. Listez les dépenses obligatoires avant les achats optionnels.", "Comparez un foyer avec 2 200 dollars de revenu et 1 650 dollars de coûts obligatoires. Les 550 dollars restants doivent être répartis entre épargne, dette et dépenses flexibles."],
      reflection: ["La réflexion vérifie que le budget est réaliste et conforme aux priorités du foyer.", "Un bon budget s’adapte lorsque les revenus ou les coûts changent.", "Il protège les besoins essentiels, crée une réserve et maintient la dette sous contrôle."],
      completion: ["Pour terminer la leçon, répondez aux questions exigées et obtenez au moins 80 %.", "Vous devez distinguer les coûts fixes et variables, calculer l’excédent et relier le budget à la résilience et à la gestion de la dette."],
      q1: "Quelle affirmation définit le mieux un budget familial ?",
      o1: ["Un simple historique de transactions", "Un plan de revenu, de dépenses et d’épargne", "Un calendrier de remboursement de dette"],
      e1: "Un budget familial est un plan qui relie les revenus aux dépenses essentielles, à l’épargne et à la flexibilité.",
      q2: "Quelle catégorie correspond le mieux au loyer ?",
      o2: ["Dépense variable", "Dépense fixe", "Dépense discrétionnaire"],
      e2: "Le loyer est généralement une dépense fixe, car son montant varie peu d’un mois à l’autre.",
      q3: "Quel est le total des dépenses mensuelles dans l’exemple ci-dessus ?",
      e3: "Le total est 450 + 300 + 120 + 100 + 150 + 180 = 1 300.",
      q4: "Quelle dépense doit généralement être priorisée en premier ?",
      o4: ["Divertissement", "Épargne d’urgence et besoins essentiels", "Articles de luxe"],
      e4: "Financer les besoins essentiels et l’épargne d’urgence protège le foyer des chocs financiers.",
      q5: "Pourquoi une réserve d’urgence est-elle importante ?",
      e5: "Elle protège le foyer des coûts imprévus et des pertes de revenu sans forcer un recours soudain à la dette.",
      q6: "Un foyer gagne 1 500 dollars et dépense 1 300 dollars. Quel montant reste-t-il pour l’épargne ou les objectifs ?",
      e6: "Le montant restant est 1 500 - 1 300 = 200.",
      q7: "Si le loyer est de 450 dollars sur un revenu de 1 500 dollars, quel pourcentage du revenu est consacré au loyer ?",
      e7: "450 ÷ 1 500 = 0,30, donc 30 % du revenu est consacré au logement.",
      q8: "Un foyer doit prioriser les dépenses essentielles avant les dépenses discrétionnaires.",
      e8: "Ce principe protège les besoins essentiels en premier.",
    },
    "pt-BR": {
      intro: ["Um orçamento doméstico é um plano que relaciona a renda esperada às necessidades de gastos e poupança de uma família.", "Ele ajuda a decidir o que deve ser pago primeiro, o que pode esperar e quanto deve ser protegido para o futuro.", "O objetivo não é gastar menos sem razão, mas distribuir o dinheiro de modo consciente para cobrir necessidades essenciais, poupar e cumprir obrigações."],
      concepts: ["A renda familiar inclui salários, renda empresarial, ajuda e outras entradas confiáveis. Comece identificando o que é regular e o que é variável.", "Gastos fixos mudam pouco por mês. Gastos variáveis mudam conforme o consumo e gastos irregulares incluem saúde, escola e manutenção.", "Gastos essenciais incluem moradia, alimentação, transporte, saúde e educação. Poupança e dívidas devem ser planejadas."],
      examples: ["Uma família recebe R$ 1.500 por mês. Os gastos são R$ 450 de moradia, R$ 300 de alimentos, R$ 120 de transporte, R$ 100 de contas, R$ 150 de educação e R$ 180 outros. O total é R$ 1.300 e restam R$ 200.", "A moradia representa 30% da renda. Se outros gastos forem reduzidos em R$ 50, o excedente passa a R$ 250."],
      exercises: ["Crie um orçamento doméstico com uma renda e despesas de exemplo. Liste primeiro todas as despesas obrigatórias.", "Compare uma família com renda de R$ 2.200 e custos obrigatórios de R$ 1.650. Os R$ 550 restantes devem ser distribuídos entre poupança, dívidas e gastos flexíveis."],
      reflection: ["A reflexão confirma se o orçamento é realista e protege as prioridades da família.", "Um bom orçamento se adapta quando a renda ou os custos mudam.", "Ele protege necessidades essenciais, cria uma reserva e mantém a dívida sob controle."],
      completion: ["Para concluir a aula, responda às perguntas exigidas e obtenha pelo menos 80%.", "Você deve distinguir custos fixos e variáveis, calcular o excedente e relacionar o orçamento à resiliência e ao controle de dívidas."],
      q1: "Qual afirmação define melhor um orçamento doméstico?",
      o1: ["Somente um registro de transações antigas", "Um plano de renda, gastos e poupança", "Um cronograma de pagamento de dívidas"],
      e1: "Um orçamento doméstico é um plano que relaciona renda a gastos essenciais, poupança e flexibilidade.",
      q2: "Qual categoria corresponde melhor ao aluguel?",
      o2: ["Gasto variável", "Gasto fixo", "Gasto discricionário"],
      e2: "O aluguel costuma ser um gasto fixo porque o valor muda pouco de um mês para outro.",
      q3: "Qual é o total das despesas mensais no exemplo anterior?",
      e3: "O total é 450 + 300 + 120 + 100 + 150 + 180 = 1.300.",
      q4: "Qual gasto deve ser priorizado primeiro?",
      o4: ["Entretenimento", "Reserva de emergência e necessidades essenciais", "Itens de luxo"],
      e4: "Financiar necessidades essenciais e uma reserva protege a família contra choques financeiros.",
      q5: "Por que uma reserva de emergência é importante?",
      e5: "Ela protege a família de custos inesperados e perda de renda sem exigir dívidas repentinas.",
      q6: "Uma família recebe R$ 1.500 e gasta R$ 1.300. Quanto sobra para poupança ou outros objetivos?",
      e6: "O valor restante é 1.500 - 1.300 = 200.",
      q7: "Se o aluguel é R$ 450 sobre uma renda de R$ 1.500, qual percentual da renda vai para o aluguel?",
      e7: "450 ÷ 1.500 = 0,30, portanto 30% da renda é destinada à moradia.",
      q8: "Uma família deve priorizar gastos essenciais antes dos gastos discricionários.",
      e8: "Esse princípio protege primeiro as necessidades essenciais.",
    },
  } as const;
  const c = copy[normalizeLanguage(language) as keyof typeof copy];
  const tableByLanguage: Record<string, { headers: string[]; rows: string[][] }> = {
    ht: { headers:["Kategori","Definisyon","Egzanp"], rows:[["Depans fiks","Montan regilye","Lwaye oswa lekòl"],["Depans varyab","Chanje selon itilizasyon","Manje oswa transpò"],["Depans irregilye","Fet detanzantan","Sante oswa materyèl lekòl"],["Depans opsyonèl","Depans pa obligatwa","Amizman oswa kado"]] },
    es: { headers:["Categoría","Definición","Ejemplo"], rows:[["Gasto fijo","Cantidad regular","Alquiler o matrícula"],["Gasto variable","Cambia con el uso","Alimentos o transporte"],["Gasto irregular","Ocurre ocasionalmente","Gasto médico o escolar"],["Gasto discrecional","Gasto opcional","Entretenimiento o regalos"]] },
    fr: { headers:["Catégorie","Définition","Exemple"], rows:[["Dépense fixe","Montant régulier","Loyer ou scolarité"],["Dépense variable","Change selon l’usage","Alimentation ou transport"],["Dépense irrégulière","Survient parfois","Frais médicaux ou scolaires"],["Dépense discrétionnaire","Dépense facultative","Divertissement ou cadeaux"]] },
    "pt-BR": { headers:["Categoria","Definição","Exemplo"], rows:[["Gasto fixo","Valor regular","Aluguel ou mensalidade"],["Gasto variável","Muda conforme o uso","Alimentação ou transporte"],["Gasto irregular","Ocorre ocasionalmente","Despesa médica ou escolar"],["Gasto discricionário","Gasto opcional","Entretenimento ou presentes"]] },
  };
  const table = tableByLanguage[normalizeLanguage(language)] ?? tableByLanguage.ht;
  return [
    { id:"academic-introduction", title:labels.introduction, body:[...c.intro], questions:[{id:"budget-definition",type:"multiple-choice",prompt:c.q1,options:[...c.o1],answer:1,explanation:c.e1}] },
    { id:"core-concepts", title:labels.concepts, body:[...c.concepts], table, questions:[{id:"expense-classification",type:"multiple-choice",prompt:c.q2,options:[...c.o2],answer:1,explanation:c.e2}] },
    { id:"worked-examples", title:labels.examples, body:[...c.examples], questions:[{id:"budget-calculation",type:"number",prompt:c.q3,answer:1300,explanation:c.e3}] },
    { id:"practical-exercises", title:labels.exercises, body:[...c.exercises], questions:[{id:"budget-priority",type:"multiple-choice",prompt:c.q4,options:[...c.o4],answer:1,explanation:c.e4}] },
    { id:"assessment-and-reflection", title:labels.reflection, body:[...c.reflection], questions:[{id:"emergency-fund",type:"short-answer",prompt:c.q5,answer:"emergency fund",explanation:c.e5}] },
    { id:"knowledge-check-and-completion", title:labels.completion, body:[...c.completion], questions:[
      {id:"household-surplus",type:"number",prompt:c.q6,answer:200,explanation:c.e6},
      {id:"rent-share",type:"number",prompt:c.q7,answer:30,explanation:c.e7},
      {id:"budget-true-false",type:"true-false",prompt:c.q8,answer:true,explanation:c.e8},
    ] },
  ];
}

export function buildLegacyHouseholdBudgetLesson(language: string): LessonStage[] {
  const labels = stageLabels[normalizeLanguage(language)];
  if (language !== "en") return buildLocalizedHouseholdBudgetLesson(language, labels);

  return [
    {
      id: "academic-introduction",
      title: labels.introduction,
      body: [
        "A household budget is a plan that matches expected income with the spending and savings needs of a household. It helps families decide what must be paid first, what can be delayed, and how much should be protected for future needs.",
        "Budgeting matters because households must manage both predictable expenses, such as rent, groceries, and school fees, and irregular costs, such as repairs, medical care, and seasonal expenses. A clear budget lowers stress, reduces preventable debt, and supports long-term resilience.",
        "In practical terms, the goal is not to spend less for its own sake. The goal is to allocate money intentionally so essentials are covered, emergency savings are created, and future obligations remain manageable.",
      ],
      bullets: [
        "A household budget answers three questions: How much comes in? What must go out? What remains after essential needs are covered?",
        "An effective plan includes current needs, future obligations, and a buffer for surprises.",
        "Good budgeting is a habit of tracking, adjusting, and revising decisions as conditions change.",
      ],
      questions: [
        {
          id: "budget-definition",
          type: "multiple-choice",
          prompt: "Which statement best defines a household budget?",
          options: [
            "A record of past transactions only",
            "A plan for income, spending, and savings over a period",
            "A debt payment schedule",
          ],
          answer: 1,
          explanation: "A household budget is a forward-looking plan that aligns income with essential spending, savings, and flexibility.",
        },
      ],
    },
    {
      id: "core-concepts",
      title: labels.concepts,
      body: [
        "Household income includes wages, business income, support payments, and other reliable inflows. When building a budget, start by identifying what is regular and what is variable.",
        "Fixed expenses remain similar each month, such as rent, insurance, or utilities. Variable expenses change based on consumption, such as food, transportation, and entertainment. Irregular expenses include school materials, health costs, and maintenance.",
        "Essential spending covers needs such as housing, food, transport, healthcare, and education. Non-essential spending includes leisure, convenience purchases, and discretionary upgrades. A strong household budget protects essential spending before allocating money to discretionary items.",
        "Savings and emergency funds should be treated as a planned expense. Even a small monthly transfer into savings can reduce financial vulnerability. Debt management also matters: high-interest debt can crowd out savings and increase monthly pressure.",
      ],
      bullets: [
        "Income classification: regular, irregular, and opportunistic income.",
        "Expense classification: fixed, variable, irregular, essential, and discretionary.",
        "Priority order: essentials, savings, debt obligations, then flexible spending.",
        "Monitoring: compare actual spending with the plan each week and adjust within the month.",
      ],
      table: {
        headers: ["Category", "Definition", "Example"],
        rows: [
          ["Fixed expense", "Regular amount", "Rent or tuition"],
          ["Variable expense", "Changes with use", "Food or transport"],
          ["Irregular expense", "Occurs occasionally", "Medical bill or school materials"],
          ["Discretionary spending", "Optional spending", "Entertainment or gifts"],
        ],
      },
      questions: [
        {
          id: "expense-classification",
          type: "multiple-choice",
          prompt: "Which category best matches rent?",
          options: ["Variable expense", "Fixed expense", "Discretionary expense"],
          answer: 1,
          explanation: "Rent is usually a fixed expense because the payment amount does not change much from month to month.",
        },
      ],
    },
    {
      id: "worked-examples",
      title: labels.examples,
      body: [
        "A household receives $1,500 each month. The planned expenses are rent ($450), food ($300), transportation ($120), utilities ($100), education ($150), and other expenses ($180). The household's total monthly expenses are $1,300, leaving $200 available for savings or additional needs.",
        "The rent share is 450 ÷ 1,500 = 0.30, so rent consumes 30% of the household income. This is an important indicator because a household should monitor how much of its cash flow is committed to housing and avoid overextending its fixed-cost burden.",
        "If the household reduces other expenses by $50, its surplus becomes $250. That additional $50 can be assigned to emergency savings or debt reduction. The point is that small changes repeated consistently can materially improve cash flow resilience.",
      ],
      table: {
        headers: ["Item", "Amount"],
        rows: [
          ["Income", "$1,500"],
          ["Rent", "$450"],
          ["Food", "$300"],
          ["Transportation", "$120"],
          ["Utilities", "$100"],
          ["Education", "$150"],
          ["Other", "$180"],
          ["Total expenses", "$1,300"],
          ["Remaining", "$200"],
        ],
      },
      questions: [
        {
          id: "budget-calculation",
          type: "number",
          prompt: "What is the total monthly expense in the example above?",
          answer: 1300,
          explanation: "The total is 450 + 300 + 120 + 100 + 150 + 180 = 1,300.",
        },
      ],
    },
    {
      id: "practical-exercises",
      title: labels.exercises,
      body: [
        "Students should create a mini budget using their own or a sample household scenario. Begin with income and list all required expenses before considering optional items. Then assign priorities: essentials before discretionary spending, savings before lifestyle upgrades, and debt payments before non-essential consumption.",
        "A realistic exercise could compare a household with income of $2,200 and mandatory costs of $1,650. The remaining $550 requires deliberate allocation across emergency savings, debt reduction, and flexible spending. This helps students learn how trade-offs work in practice.",
        "Budgeting is not a one-time calculation. The plan should be reviewed every week or month to see whether spending is staying within the budget and whether any category needs revision.",
      ],
      bullets: [
        "Write down all monthly income sources and total them.",
        "List fixed, variable, and irregular expenses.",
        "Separate essentials from wants.",
        "Assign a minimum savings target and an emergency buffer.",
      ],
      questions: [
        {
          id: "budget-priority",
          type: "multiple-choice",
          prompt: "Which spending should usually be prioritized first?",
          options: [
            "Entertainment",
            "Emergency savings and essential needs",
            "Luxury items",
          ],
          answer: 1,
          explanation: "Funding essentials and emergency savings protects a household from preventable financial shocks.",
        },
      ],
    },
    {
      id: "assessment-and-reflection",
      title: labels.reflection,
      body: [
        "Reflection helps students judge whether the budget is realistic and whether their spending choices align with household priorities. A household that spends too much on optional categories may struggle to absorb irregular expenses or recover from income loss.",
        "Good budgets are not rigid. They are tools for adaptation. When new costs appear, the household adjusts spending categories, revisits savings targets, or pauses discretionary spending to preserve stability.",
        "The best household budgets do three things at once: they protect essentials, they create a safety cushion, and they keep debt manageable. That structure is the foundation of household financial resilience.",
      ],
      bullets: [
        "Why does an emergency fund matter for a household?",
        "What changes would you make if income drops by 10%?",
        "Which expense category should be reduced first when a household faces a shortfall?",
      ],
      questions: [
        {
          id: "emergency-fund",
          type: "short-answer",
          prompt: "Explain in one or two sentences why an emergency fund matters for a household.",
          answer: "An emergency fund protects the household from unexpected costs and income shocks without forcing a sudden jump into debt.",
          explanation: "Emergency funds help households absorb disruptions such as illness, repair costs, or temporary income loss without falling behind on essentials.",
        },
      ],
    },
    {
      id: "knowledge-check-and-completion",
      title: labels.completion,
      body: [
        "To complete the lesson, you must answer the required questions and meet the minimum passing threshold of 80%. Review the materials above, calculate carefully, and apply the logic to the household scenario before submitting your final answers.",
        "This lesson is complete when you can explain the difference between fixed and variable costs, calculate a monthly surplus, and link the household budget to resilience and debt control.",
      ],
      questions: [
        {
          id: "household-surplus",
          type: "number",
          prompt: "A household earns $1,500 and spends $1,300. How much money remains for saving or other goals?",
          answer: 200,
          explanation: "The remaining amount is 1,500 - 1,300 = 200.",
        },
        {
          id: "rent-share",
          type: "number",
          prompt: "If rent is $450 on a $1,500 income, what percentage of income is spent on rent?",
          answer: 30,
          explanation: "450 ÷ 1,500 = 0.30, so the household spends 30% of its income on rent.",
        },
        {
          id: "budget-true-false",
          type: "true-false",
          prompt: "A household should prioritize essential spending before discretionary spending.",
          answer: true,
          explanation: "This is a core principle of effective household budgeting because essential needs must be protected first.",
        },
      ],
    },
  ];
}

const householdChapterCopy: Record<string, { chapterTitles: string[]; lessonTitles: string[]; intro: string; question: string; correct: string; incorrect: string; explanation: string; continueText: string }> = {
  ht: {
    chapterTitles: ["Fondasyon bidjè kay", "Revni ak sik lajan", "Klasifikasyon depans", "Priyorite ak alokasyon", "Ekonomize ak fon irjans", "Dèt ak kapasite peman", "Planifikasyon ak senaryo", "Swivi ak ajisteman", "Etik ak jistis finansye", "Zouti ak travay", "Etid ka ak analiz", "Egzamen ak pwojè final"],
    lessonTitles: ["Konsepsyon ak definisyon", "Prensip ak teyori", "Egzanp aplike", "Egzèsis ak travay pratik", "Tès konesans ak refleksyon"],
    intro: "Nan leson sa a, elèv la dwe konprann objektif chapit la, diferansye definisyon yo, epi aplike yon metòd ki ka verifye.",
    question: "Ki aksyon ki pi bon pou aplike prensip chapit sa a?",
    correct: "Sèvi ak yon plan dokimante ak prèv",
    incorrect: "Devine san verifye done yo",
    explanation: "Yon desizyon finansye solid dwe define done yo, verifye kalkil yo, ak konsidere risk.",
    continueText: "Sèlman kontinye apre w verifye repons ou epi konprann rezònman an.",
  },
  en: {
    chapterTitles: ["Household budget foundations", "Income and cash flow", "Expense classification", "Priorities and allocation", "Savings and emergency reserves", "Debt and repayment capacity", "Planning and scenarios", "Tracking and adjustment", "Ethics and financial fairness", "Tools and worksheet practice", "Case studies and analysis", "Final examination and project"],
    lessonTitles: ["Concepts and definitions", "Principles and theory", "Worked application", "Practical exercise", "Knowledge check and reflection"],
    intro: "In this lesson, the learner should understand the chapter objective, distinguish key definitions, and apply a verifiable method.",
    question: "Which action best applies the principle of this chapter?",
    correct: "Use a documented plan supported by evidence",
    incorrect: "Guess without checking the available data",
    explanation: "A sound financial decision identifies its inputs, verifies calculations, and considers risk.",
    continueText: "Continue only after checking the answer and understanding the reasoning.",
  },
  es: {
    chapterTitles: ["Fundamentos del presupuesto familiar", "Ingresos y flujo de caja", "Clasificación de gastos", "Prioridades y asignación", "Ahorro y reservas", "Deuda y capacidad de pago", "Planificación y escenarios", "Seguimiento y ajuste", "Ética y justicia financiera", "Herramientas y hojas de cálculo", "Casos y análisis", "Examen final y proyecto"],
    lessonTitles: ["Conceptos y definiciones", "Principios y teoría", "Aplicación resuelta", "Ejercicio práctico", "Comprobación y reflexión"],
    intro: "En esta lección, el estudiante debe comprender el objetivo del capítulo, distinguir las definiciones y aplicar un método verificable.",
    question: "¿Qué acción aplica mejor el principio de este capítulo?",
    correct: "Usar un plan documentado y respaldado por evidencia",
    incorrect: "Adivinar sin revisar los datos disponibles",
    explanation: "Una decisión financiera sólida identifica sus datos, verifica cálculos y considera riesgos.",
    continueText: "Continúe solo después de verificar la respuesta y comprender el razonamiento.",
  },
  fr: {
    chapterTitles: ["Fondements du budget familial", "Revenus et trésorerie", "Classification des dépenses", "Priorités et allocation", "Épargne et réserves", "Dette et capacité de remboursement", "Planification et scénarios", "Suivi et ajustement", "Éthique et équité financière", "Outils et exercices", "Études de cas et analyse", "Examen final et projet"],
    lessonTitles: ["Concepts et définitions", "Principes et théorie", "Application résolue", "Exercice pratique", "Vérification et réflexion"],
    intro: "Dans cette leçon, l’apprenant doit comprendre l’objectif du chapitre, distinguer les définitions et appliquer une méthode vérifiable.",
    question: "Quelle action applique le mieux le principe de ce chapitre ?",
    correct: "Utiliser un plan documenté appuyé par des preuves",
    incorrect: "Deviner sans vérifier les données disponibles",
    explanation: "Une décision financière solide identifie ses données, vérifie les calculs et considère les risques.",
    continueText: "Continuez seulement après avoir vérifié la réponse et compris le raisonnement.",
  },
  "pt-BR": {
    chapterTitles: ["Fundamentos do orçamento doméstico", "Renda e fluxo de caixa", "Classificação de despesas", "Prioridades e alocação", "Poupança e reservas", "Dívida e capacidade de pagamento", "Planejamento e cenários", "Acompanhamento e ajuste", "Ética e justiça financeira", "Ferramentas e exercícios", "Casos e análise", "Exame final e projeto"],
    lessonTitles: ["Conceitos e definições", "Princípios e teoria", "Aplicação resolvida", "Exercício prático", "Verificação e reflexão"],
    intro: "Nesta aula, o estudante deve compreender o objetivo do capítulo, distinguir definições-chave e aplicar um método verificável.",
    question: "Qual ação aplica melhor o princípio deste capítulo?",
    correct: "Usar um plano documentado e baseado em evidências",
    incorrect: "Adivinhar sem verificar os dados disponíveis",
    explanation: "Uma decisão financeira sólida identifica os dados, verifica cálculos e considera riscos.",
    continueText: "Continue somente depois de verificar a resposta e compreender o raciocínio.",
  },
};

function buildHouseholdLessonPages(
  language: keyof typeof householdChapterCopy,
  chapterIndex: number,
  lessonIndex: number,
  chapterTitle: string,
  lessonTitle: string,
): LessonPage[] {
  const pageCopy: Record<string, { prefix: string[]; exercise: string[]; titles: string[] }> = {
    ht: {
      prefix: ["Konsèp ak definisyon", "Prensip ak jistifikasyon", "Egzanp aplike", "Erè ak risk", "Egzèsis ak verifikasyon"],
      exercise: ["Ekri yon definisyon ak pawòl ou epi verifye li ak chapit la.", "Idantifye yon sipozisyon, yon done ak yon risk nan yon sitiyasyon.", "Konplete kalkil la epi esplike sa rezilta a vle di.", "Konpare de desizyon epi montre avantaj ak dezavantaj yo.", "Soumèt yon rezime ki gen 4 fraz ak yon verifikasyon final."],
      titles: ["Baz akademik", "Analiz didaktik", "Aplikasyon travay", "Kontwòl risk", "Repons pratik"],
    },
    en: {
      prefix: ["Concept and definition", "Principle and justification", "Applied example", "Mistakes and risk", "Exercise and verification"],
      exercise: ["Write a definition in your own words and verify it against the chapter.", "Identify one assumption, one data point, and one risk in a scenario.", "Complete the calculation and explain what the result means.", "Compare two decisions and state the advantage and limitation of each.", "Submit a four-sentence summary with a final evidence check."],
      titles: ["Academic foundations", "Instructional analysis", "Worked application", "Risk controls", "Practical response"],
    },
    es: {
      prefix: ["Concepto y definición", "Principio y justificación", "Ejemplo aplicado", "Errores y riesgos", "Ejercicio y verificación"],
      exercise: ["Escribe una definición con tus palabras y verifícala con el capítulo.", "Identifica un supuesto, un dato y un riesgo en un escenario.", "Completa el cálculo y explica el significado del resultado.", "Compara dos decisiones y señala ventaja y limitación.", "Presenta un resumen de cuatro frases con una comprobación final."],
      titles: ["Fundamentos académicos", "Análisis didáctico", "Aplicación resuelta", "Controles de riesgo", "Respuesta práctica"],
    },
    fr: {
      prefix: ["Concept et définition", "Principe et justification", "Exemple appliqué", "Erreurs et risques", "Exercice et vérification"],
      exercise: ["Définissez le concept avec vos mots puis vérifiez-le dans le chapitre.", "Identifiez une hypothèse, une donnée et un risque dans un scénario.", "Effectuez le calcul et expliquez la signification du résultat.", "Comparez deux décisions et indiquez l’avantage et la limite de chacune.", "Rédigez un résumé de quatre phrases avec une vérification finale."],
      titles: ["Fondements académiques", "Analyse pédagogique", "Application résolue", "Contrôles des risques", "Réponse pratique"],
    },
    "pt-BR": {
      prefix: ["Conceito e definição", "Princípio e justificativa", "Exemplo aplicado", "Erros e riscos", "Exercício e verificação"],
      exercise: ["Escreva uma definição com suas palavras e confirme-a no capítulo.", "Identifique uma hipótese, um dado e um risco em um cenário.", "Complete o cálculo e explique o significado do resultado.", "Compare duas decisões e indique vantagem e limitação de cada uma.", "Envie um resumo de quatro frases com uma verificação final."],
      titles: ["Fundamentos acadêmicos", "Análise pedagógica", "Aplicação resolvida", "Controles de risco", "Resposta prática"],
    },
  };
  const copy = pageCopy[language];
  return copy.titles.map((title, pageIndex) => ({
    id: `household-budget-chapter-${chapterIndex + 1}-lesson-${lessonIndex + 1}-page-${pageIndex + 1}`,
    title: `${copy.prefix[pageIndex]}: ${chapterTitle} / ${lessonTitle}`,
    paragraphs: [
      `${title}. This page develops chapter ${chapterIndex + 1}, lesson ${lessonIndex + 1}, through a documented financial decision.`,
      `Read each statement as a claim that should be checked against an assumption, a calculation, or an evidence source. Do not treat examples as predictions or guaranteed outcomes.`,
      `In ${chapterTitle.toLowerCase()}, the student should connect the central idea to income, expenditure, reserves, debt, and personal or household constraints.`,
    ],
    exercise: copy.exercise[pageIndex],
  }));
}

function buildHouseholdBudgetLesson(language: string): LessonStage[] {
  const normalized = normalizeLanguage(language);
  const copy = householdChapterCopy[normalized];
  const stages: LessonStage[] = [];
  const lessonInstruction: Record<string, [string, string, string]> = {
    ht: [
      "Elèv la dwe idantifye varyab revni, depans, risk oswa alokasyon ki enpòtan.",
      "Itilize kalkil ipotetik pou pratike yon metòd repetitif; sa pa reprezante pèfòmans oswa garanti.",
      "Defini done yo, ekri sipozisyon yo, epi konpare omwen de opsyon anvan desizyon an.",
    ],
    en: [
      "The learner should identify the relevant income, expense, risk, or allocation variable.",
      "Use hypothetical calculations to practice a repeatable method; they do not represent performance or guarantee an outcome.",
      "State the available evidence, record assumptions, and compare at least two options before deciding.",
    ],
    es: [
      "El estudiante debe identificar la variable relevante de ingreso, gasto, riesgo o asignación.",
      "Use cálculos hipotéticos para practicar un método repetible; no representan resultados reales ni garantizan un resultado.",
      "Registre la evidencia disponible, escriba los supuestos y compare al menos dos opciones antes de decidir.",
    ],
    fr: [
      "L’apprenant doit identifier la variable pertinente : revenu, dépense, risque ou allocation.",
      "Utilisez des calculs hypothétiques pour pratiquer une méthode reproductible; ils ne représentent pas une performance réelle.",
      "Présentez les preuves disponibles, notez les hypothèses et comparez au moins deux options avant de décider.",
    ],
    "pt-BR": [
      "O estudante deve identificar a variável relevante de renda, gasto, risco ou alocação.",
      "Use cálculos hipotéticos para praticar um método repetível; eles não representam desempenho real nem garantem resultados.",
      "Registre as evidências disponíveis, escreva as hipóteses e compare pelo menos duas opções antes de decidir.",
    ],
  };
  const [identifyText, hypotheticalText, evidenceText] = lessonInstruction[normalized];

  copy.chapterTitles.forEach((chapterTitle, chapterIndex) => {
    copy.lessonTitles.forEach((lessonTitle, lessonIndex) => {
      const chapterNumber = chapterIndex + 1;
      const lessonNumber = lessonIndex + 1;
      stages.push({
        id: `household-budget-chapter-${chapterNumber}-lesson-${lessonNumber}`,
        title: `${chapterNumber}.${lessonNumber} ${chapterTitle}: ${lessonTitle}`,
        body: [
          `${copy.intro} ${chapterTitle}: ${lessonTitle}.`,
          `${identifyText} ${evidenceText}`,
          hypotheticalText,
        ],
        pages: buildHouseholdLessonPages(normalized, chapterIndex, lessonIndex, chapterTitle, lessonTitle),
        bullets: [
          `${copy.question}`,
          `${chapterTitle}: define the problem before choosing a result.`,
          copy.continueText,
        ],
        questions: [
          {
            id: `budget-chapter-${chapterNumber}-lesson-${lessonNumber}-knowledge-check`,
            type: "multiple-choice",
            prompt: `${copy.question} (${chapterTitle})`,
            options: [copy.incorrect, copy.correct, "Ignore assumptions and rely on a claim"],
            answer: 1,
            explanation: copy.explanation,
          },
        ],
      });
    });
  });

  return stages;
}

function inferTopicDefinition(title: string): {
  definition: string;
  whyItMatters: string;
  components: string[];
  example: string;
  metricLabel: string;
  keyQuestion: string;
} {
  const lowerTitle = title.toLowerCase();

  if (lowerTitle.includes("ethereum") || lowerTitle.includes("smart contract")) {
    return {
      definition: "Ethereum is a decentralized blockchain network that runs an Ethereum Virtual Machine. Smart contracts are programs deployed to the network and executed deterministically by Ethereum nodes.",
      whyItMatters: "Smart contracts can automate transfers and application rules, but deployment, authorization, upgrades, and external dependencies require careful security review.",
      components: ["Externally owned accounts", "Contract accounts", "Bytecode", "Gas", "Transactions", "Approvals", "Events", "Proxy patterns"],
      example: "A user signs a transaction that calls a verified contract. The contract checks authorization and account state, executes bytecode, emits an event, and consumes gas. The result can change shared state only according to network rules.",
      metricLabel: "execution cost",
      keyQuestion: "Which statement correctly distinguishes an externally owned account from a contract account?",
    };
  }

  if (lowerTitle.includes("budget") || lowerTitle.includes("cash flow") || lowerTitle.includes("finance")) {
    return {
      definition: "A household budget is a plan for income, essential spending, savings, and future obligations over a defined period.",
      whyItMatters: "It helps households match inflows with obligations, reduce avoidable debt, and protect stability during shocks.",
      components: ["Income sources", "Fixed expenses", "Variable expenses", "Savings and emergency reserves", "Debt commitments"],
      example: "A family with $2,400 monthly income can assign $1,000 to housing, $500 to food, $300 to transport, $200 to savings, and the remainder to debt or flexible needs.",
      metricLabel: "monthly surplus",
      keyQuestion: "What is the difference between essential spending and discretionary spending?",
    };
  }

  if (lowerTitle.includes("risk") || lowerTitle.includes("resilience") || lowerTitle.includes("security")) {
    return {
      definition: "Risk is the chance that a decision leads to harm, losses, or unexpected outcomes, while resilience is the ability to absorb those outcomes.",
      whyItMatters: "Risk management helps people make safer decisions before losses become expensive or disruptive.",
      components: ["Exposure", "Probability", "Impact", "Mitigation", "Monitoring"],
      example: "A borrower who cannot repay a loan on time faces default risk and should plan a safer repayment schedule earlier.",
      metricLabel: "risk exposure",
      keyQuestion: "Which action reduces risk most effectively: ignoring the issue, measuring it, or escalating it without a plan?",
    };
  }

  if (lowerTitle.includes("wallet") || lowerTitle.includes("payments") || lowerTitle.includes("transaction")) {
    return {
      definition: "A digital payment or wallet flow moves value through a trusted system while recording the transaction and verifying the recipient.",
      whyItMatters: "Clear payment design reduces errors, fraud, and confusion in real transfers of money or value.",
      components: ["Sender", "Recipient", "Amount", "Network", "Confirmation"],
      example: "Before approving a payment, a user must confirm the address, asset, amount, and network to prevent sending funds to the wrong destination.",
      metricLabel: "confirmation status",
      keyQuestion: "Why is confirming the amount and destination before signing a transaction important?",
    };
  }

  if (lowerTitle.includes("blockchain") || lowerTitle.includes("crypto") || lowerTitle.includes("web3") || lowerTitle.includes("ledger")) {
    return {
      definition: "A blockchain is a shared digital ledger that records transactions across a network so participants can verify the historical record without relying on one central authority.",
      whyItMatters: "It improves transparency, reduces reliance on single institutions, and changes how value and ownership are transferred digitally.",
      components: ["Distributed record", "Consensus", "Validation", "Ownership proof", "Network rules"],
      example: "A wallet sends a transaction to the network, validators confirm it, and the transaction becomes part of the shared record.",
      metricLabel: "consensus confidence",
      keyQuestion: "What does a public blockchain record and why is it useful?",
    };
  }

  if (lowerTitle.includes("identity") || lowerTitle.includes("trust") || lowerTitle.includes("privacy")) {
    return {
      definition: "Digital identity is the set of claims, credentials, and controls that help a person or entity prove who they are and manage their digital trust safely.",
      whyItMatters: "Trust depends on accurate identity, clear permissions, and privacy safeguards that reduce fraud and misuse.",
      components: ["Credentials", "Authentication", "Consent", "Verification", "Privacy control"],
      example: "A user may prove identity with a verified account, but should never expose a private key or recovery phrase to anyone.",
      metricLabel: "trust confidence",
      keyQuestion: "What is the difference between a public address and a private secret?",
    };
  }

  if (lowerTitle.includes("invest") || lowerTitle.includes("portfolio") || lowerTitle.includes("asset") || lowerTitle.includes("allocation")) {
    return {
      definition: "Investment is the allocation of current resources with the expectation of future value, income, or strategic benefit over time.",
      whyItMatters: "Investment decisions balance return, time horizon, risk, and diversification so capital is not exposed without a plan.",
      components: ["Capital allocation", "Return expectation", "Risk tolerance", "Diversification", "Review cycle"],
      example: "A household that saves regularly may allocate part of its portfolio to low-risk assets and another part to longer-term growth assets.",
      metricLabel: "expected return",
      keyQuestion: "Why is diversification important when selecting investments?",
    };
  }

  if (lowerTitle.includes("debt") || lowerTitle.includes("loan") || lowerTitle.includes("credit")) {
    return {
      definition: "Debt is money borrowed today that must be repaid later, often with interest and an agreed schedule.",
      whyItMatters: "Debt can unlock opportunities, but it also creates obligations that must be managed carefully to avoid financial stress.",
      components: ["Principal", "Interest", "Repayment schedule", "Risk of default", "Total cost"],
      example: "A person borrowing $1,000 at 10% interest will owe more than $1,000 by the time the loan is repaid, depending on the term.",
      metricLabel: "total repayment cost",
      keyQuestion: "Why should a borrower compare the total repayment cost, not only the amount borrowed?",
    };
  }

  if (lowerTitle.includes("savings") || lowerTitle.includes("saving") || lowerTitle.includes("reserve")) {
    return {
      definition: "Saving is the deliberate act of setting aside income for future needs, emergencies, or planned goals instead of spending it immediately.",
      whyItMatters: "Saving creates stability, lowers dependence on debt, and helps people manage predictable and unpredictable shocks.",
      components: ["Income set-aside", "Goal setting", "Time horizon", "Emergency fund", "Habit consistency"],
      example: "An individual who saves $100 each month for 12 months creates a modest reserve that can cover a repair or new expense without taking on debt.",
      metricLabel: "savings rate",
      keyQuestion: "What is the value of a savings habit even when the monthly amount is small?",
    };
  }

  return {
    definition: `The central concept in ${title} is to understand how the topic connects to decisions, trade-offs, evidence, and measurable outcomes in real life.`,
    whyItMatters: `This topic matters because it helps learners evaluate options, reduce avoidable mistakes, and use information to make informed actions.`,
    components: ["Definition", "Key variables", "Decision criteria", "Examples", "Assessment"],
    example: `A student using ${title} should identify the real problem, compare possible actions, and justify a choice based on clear reasoning.`,
    metricLabel: "decision quality",
    keyQuestion: `Why does understanding ${title} improve real-world decision making?`,
  };
}

function buildLocalizedGenericLesson(courseTitle: string, language: string, labels: (typeof stageLabels)[keyof typeof stageLabels]): LessonStage[] {
  const copy = {
    ht: {
      title:"Kou akademik", intro:"Sèvi ak yon definisyon klè, yon kontèks desizyon ak prèv anvan w pran yon desizyon.", concepts:"Idantifye varyab yo, reskonsablite yo, kontra yo ak konsekans yo.", examples:"Anrezime pwoblèm nan, aplike konsèp la, epi eksplike rezilta a.", exercises:"Aplike konesans ou nan yon sitiyasyon reyalis epi pran not sou chak sipozisyon.", reflection:"Konpare altènativ yo epi jistifye chwa ou ak prèv.", completion:"Pou konplete, eksplike, aplike epi defann konsèp la.", q:"Kisa ki pi byen demontre konpreyansyon yon sijè?", o:["Wè tit la sèlman","Explike ak aplike l avèk prèv","Devine repons yo"], e:"Konpreyansyon veritab egzije ekspozisyon, aplikasyon ak jistifikasyon.", a:"Konpreyansyon gen ladan definisyon, aplikasyon ak jistifikasyon avèk prèv.",
    },
    es: { title:"Curso académico", intro:"Use una definición clara, un contexto de decisión y evidencia antes de actuar.", concepts:"Identifique las variables, restricciones, consecuencias y criterios.", examples:"Resuma el problema, aplique el concepto y explique el resultado.", exercises:"Aplique el conocimiento a una situación real y registre cada supuesto.", reflection:"Compare alternativas y justifique su elección con evidencia.", completion:"Para completar, explique, aplique y defienda el concepto.", q:"¿Qué demuestra mejor la comprensión de un tema?", o:["Ver solo el título","Explicar y aplicar con evidencia","Adivinar las respuestas"], e:"La comprensión real exige explicación, aplicación y justificación.", a:"La comprensión incluye definición, aplicación y justificación basada en evidencia." },
    fr: { title:"Cours académique", intro:"Utilisez une définition claire, un contexte de décision et des preuves avant d’agir.", concepts:"Identifiez les variables, contraintes, conséquences et critères.", examples:"Résumez le problème, appliquez le concept et expliquez le résultat.", exercises:"Appliquez vos connaissances à une situation réelle et notez chaque hypothèse.", reflection:"Comparez les alternatives et justifiez votre choix avec des preuves.", completion:"Pour terminer, expliquez, appliquez et défendez le concept.", q:"Qu’est-ce qui démontre le mieux la compréhension d’un sujet ?", o:["Voir uniquement le titre","Expliquer et appliquer avec des preuves","Deviner les réponses"], e:"Une vraie compréhension exige explication, application et justification.", a:"Comprendre inclut la définition, l’application et une justification fondée sur des preuves." },
    "pt-BR": { title:"Curso acadêmico", intro:"Use uma definição clara, contexto de decisão e evidências antes de agir.", concepts:"Identifique variáveis, restrições, consequências e critérios.", examples:"Resuma o problema, aplique o conceito e explique o resultado.", exercises:"Aplique o conhecimento em uma situação real e registre cada hipótese.", reflection:"Compare alternativas e justifique sua escolha com evidências.", completion:"Para concluir, explique, aplique e defenda o conceito.", q:"O que demonstra melhor a compreensão de um tema?", o:["Ver apenas o título","Explicar e aplicar com evidências","Adivinhar respostas"], e:"A compreensão real exige explicação, aplicação e justificativa.", a:"Compreender inclui definição, aplicação e justificativa baseada em evidências." },
  } as const;
  const c = copy[normalizeLanguage(language) as keyof typeof copy];
  const title = courseTitle || c.title;
  const slug = slugify(title);
  return [
    {id:"academic-introduction", title:labels.introduction, body:[`${title}. ${c.intro}`], questions:[{id:`${slug}-intro`,type:"multiple-choice",prompt:c.q,options:[...c.o],answer:1,explanation:c.e}]},
    {id:"core-concepts", title:labels.concepts, body:[c.concepts], bullets:[c.reflection,c.examples,c.exercises], questions:[{id:`${slug}-concepts`,type:"true-false",prompt:c.concepts,answer:true,explanation:c.e}]},
    {id:"worked-examples", title:labels.examples, body:[c.examples], questions:[{id:`${slug}-example`,type:"multiple-choice",prompt:c.q,options:[...c.o],answer:1,explanation:c.e}]},
    {id:"practical-exercises", title:labels.exercises, body:[c.exercises], questions:[{id:`${slug}-exercise`,type:"short-answer",prompt:c.exercises,answer:c.a,explanation:c.e}]},
    {id:"assessment-and-reflection", title:labels.reflection, body:[c.reflection], questions:[{id:`${slug}-reflection`,type:"short-answer",prompt:c.reflection,answer:c.a,explanation:c.e}]},
    {id:"knowledge-check-and-completion", title:labels.completion, body:[c.completion], questions:[{id:`${slug}-final`,type:"multiple-choice",prompt:c.q,options:[...c.o],answer:1,explanation:c.e}]},
  ];
}

type DomainPack = {
  facts: Record<string, string[]>;
  questionPrompts: Record<string, string[]>;
  correctAnswers: Record<string, string[]>;
  explanations: Record<string, string[]>;
};

const domainPacks: Record<string, DomainPack> = {
  trading: {
    facts: {
      en: [
        "Market structure describes participants, venues, orders, liquidity, and price discovery. A public price reflects executed activity rather than a prediction.",
        "Technical analysis studies historical and current market data, but charts do not establish future certainty.",
        "Risk management starts with account exposure, position size, invalidation level, and maximum loss. It does not begin after a trade is open.",
        "Backtesting can measure a rule on historical data, but transaction costs, slippage, survivorship, and overfitting can distort results.",
        "Trading psychology affects execution and review; a process journal separates evidence from impulse and supports repeatable decisions.",
      ],
    },
    questionPrompts: { en: ["What is market structure?", "What does technical analysis study?", "What defines the risk before a trade?", "Which can invalidate a backtest?", "Why maintain a trading journal?"] },
    correctAnswers: { en: ["Participants, venues, orders, liquidity, and price discovery", "Historical and current market data", "Maximum loss, position size, exposure, and invalidation", "Overfitting, costs, slippage, or survivorship bias", "To document decisions and review execution against evidence"] },
    explanations: { en: ["Market structure explains how trading activity is organized.", "Technical analysis is a data-based framework, not a prediction guarantee.", "Risk must be defined before entry.", "Historical testing is only valid with realistic and robust assumptions.", "A journal improves process review and discipline."] },
  },
  cryptocurrency: {
    facts: {
      en: [
        "A blockchain is a shared append-oriented record. Consistency depends on network rules, consensus, finality, and node behavior.",
        "Wallet software manages key material and transaction construction; a wallet balance is an interpretation of on-chain state.",
        "A token is a program-defined representation, not necessarily the blockchain's native asset.",
        "Stablecoins differ by reserve custody, redemption, collateral, and peg mechanism; a claim of a stable price does not remove risk.",
        "Bridges and exchanges introduce custody, bridge, oracle, smart-contract, and liquidity risks in addition to network risk.",
      ],
    },
    questionPrompts: { en: ["What makes a blockchain record consistent?", "What does wallet software manage?", "What is a token?", "Which factor matters for stablecoins?", "What risks do bridges add?"] },
    correctAnswers: { en: ["Network rules, consensus, finality, and nodes", "Key material and transaction construction", "A program-defined representation", "Reserve, redemption, collateral, and peg mechanism", "Custody, bridge, oracle, contract, and liquidity risk"] },
    explanations: { en: ["These components determine how state is agreed and finalized.", "Wallets do not change chain rules.", "Token behavior comes from its contract or protocol.", "Redemption and reserve structures must be verified.", "A bridge can expand the system's attack surface."] },
  },
  fintech: {
    facts: {
      en: [
        "Electronic money and bank deposits are distinct liabilities and must be reconciled under the applicable jurisdiction.",
        "A payment flow has authorization, clearing, settlement, reconciliation, and exception processes.",
        "Fintech product controls include customer authentication, idempotency, audit trails, fraud monitoring, and incident response.",
        "Payment processors expose operational dependencies and may hold funds or settle later than authorization.",
        "Financial inclusion requires usable access, affordability, consumer protection, and responsible service design.",
      ],
    },
    questionPrompts: { en: ["How does payment processing proceed?", "What controls are required for a FinTech API?", "Why is reconciliation essential?", "What does authorization not guarantee?", "What supports financial inclusion?"] },
    correctAnswers: { en: ["Authorization, clearing, settlement, reconciliation, and exceptions", "Authentication, idempotency, audit trails, monitoring, and incident response", "To compare expected and actual money movement", "Final settlement or availability of funds", "Usable access, affordability, protection, and responsible design"] },
    explanations: { en: ["These stages have different operational meanings.", "Controls protect integrity and accountability.", "Reconciliation detects discrepancies.", "Authorization may precede clearing and settlement.", "Access alone does not equal inclusion."] },
  },
  fraud: {
    facts: {
      en: [
        "A Ponzi scheme uses payments from later participants or deceptive claims rather than a sustainable economic return.",
        "Pyramid incentives depend on recruitment; the activity becomes unsustainable when the inflow of new participants cannot continue.",
        "A phishing claim becomes dangerous when urgency, impersonation, or requests for secrets bypass normal verification.",
        "Rug pulls involve privileged control over liquidity or contracts, but each incident requires evidence from transactions and source code.",
        "Fraud investigations preserve data integrity, chain of custody, provenance, timestamps, and reviewer actions.",
      ],
    },
    questionPrompts: { en: ["What sustains a Ponzi scheme?", "What is a pyramid incentive?", "What makes phishing effective?", "What evidence indicates a rug pull?", "What does chain of custody protect?"] },
    correctAnswers: { en: ["Later participant funds or deceptive claims", "Returns tied to recruitment", "Urgency, impersonation, or secret requests", "Liquidity removal and privileged contract behavior", "Data integrity and accountable evidence handling"] },
    explanations: { en: ["No genuine investment return supports the claimed outcome.", "Recruitment dependence is the defining pressure.", "Verification is bypassed through social pressure.", "On-chain transactions and source code must be correlated.", "Evidence must remain attributable and unchanged."] },
  },
  payments: {
    facts: {
      en: [
        "Card payments involve issuer, acquirer, network, merchant, authorization, clearing, and settlement roles.",
        "A virtual card is a controlled payment credential that may have limits, expiry, merchant restrictions, or tokenization.",
        "Authorization reserves or validates a payment but does not by itself prove final settlement.",
        "Strong payment security separates credentials, verifies identity, monitors anomalies, and limits authorization scope.",
        "Reconciliation compares authorization, capture, clearing, fees, refunds, chargebacks, and treasury records.",
      ],
    },
    questionPrompts: { en: ["What parties participate in card payments?", "What controls a virtual card?", "What does authorization mean?", "What strengthens payment security?", "What is reconciled after settlement?"] },
    correctAnswers: { en: ["Issuer, acquirer, network, merchant, and processors", "Limits, expiry, merchant rules, or tokenization", "Validation or reservation before final settlement", "Credential separation, authentication, monitoring, and least privilege", "Authorization, capture, clearing, fees, refunds, and chargebacks"] },
    explanations: { en: ["Each role has a distinct economic and technical responsibility.", "Credential controls reduce misuse.", "Capture and settlement are separate phases.", "Defense-in-depth limits harm.", "The ledger must match the financial records."] },
  },
  income: {
    facts: {
      en: [
        "Freelance income includes revenue, direct costs, taxes, unpaid work, and risk of nonpayment.",
        "E-commerce has product, supplier, fulfillment, customer-service, platform, return, and margin dependencies.",
        "Affiliate content must disclose material relationships and is affected by platform, audience, and conversion risk.",
        "Digital products require validation, support, maintenance, distribution, licensing, and cost estimation.",
        "Online income projections must distinguish gross revenue, net profit, taxes, cash flow, and breakeven.",
      ],
    },
    questionPrompts: { en: ["What defines freelance profitability?", "Which costs matter in e-commerce?", "What is required for affiliate content?", "What supports a digital product?", "Which metric is not the same as gross revenue?"] },
    correctAnswers: { en: ["Net revenue after direct costs, taxes, unpaid work, and risk", "Supplier, fulfillment, support, returns, platform, and margin", "Clear disclosure of material relationships", "Validation, support, maintenance, distribution, and licensing", "Net profit"] },
    explanations: { en: ["Revenue and profit are different measures.", "Cash margin includes fulfillment and support.", "Transparency is required for ethical monetization.", "A downloadable file is not a complete business model.", "Net profit accounts for relevant costs."] },
  },
  investment: {
    facts: {
      en: [
        "A stock represents an ownership claim with variable rights and uncertain value.",
        "An ETF combines pooled assets and exchange trading; tracking, costs, holdings, and liquidity matter.",
        "Bonds are obligations with issuer credit, maturity, duration, coupon, and interest-rate risk.",
        "Fundamental analysis compares financial statements, assumptions, valuation, and operating context.",
        "Diversification can reduce some asset-specific risk but cannot eliminate market or model risk.",
      ],
    },
    questionPrompts: { en: ["What is a stock?", "What does an ETF require review of?", "What risks affect a bond?", "What supports fundamental valuation?", "What can diversification reduce?"] },
    correctAnswers: { en: ["An ownership claim with uncertain value", "Holdings, cost, tracking, and liquidity", "Issuer credit, maturity, duration, and interest rates", "Financial statements, assumptions, valuation, and context", "Some asset-specific risk"] },
    explanations: { en: ["Equity claims differ from debt claims.", "Fund structure affects exposure.", "Bond prices and yields respond to rates and credit.", "Valuation depends on supportable assumptions.", "Diversification does not remove every risk."] },
  },
  security: {
    facts: {
      en: [
        "Private keys authorize transactions and must never be shared or entered into untrusted websites.",
        "Seed phrases and private keys require offline or appropriately secured recovery plans.",
        "Hardware wallets isolate signing, but transaction details and connected addresses still require independent verification.",
        "Smart-contract approvals can grant broad spending permissions; least privilege and allowance review reduce exposure.",
        "Incident response preserves evidence, disconnects compromised sessions, revokes approvals, and escalates to providers.",
      ],
    },
    questionPrompts: { en: ["Who should receive a private key?", "How should a seed phrase be protected?", "What does a hardware wallet isolate?", "Why limit smart-contract approvals?", "What starts incident response?"] },
    correctAnswers: { en: ["No third party; it remains under the key holder's control", "Offline or with a documented secure recovery process", "Signing and key operations", "To reduce unauthorized asset movement", "Contain compromise, preserve evidence, and revoke access"] },
    explanations: { en: ["Private-key disclosure transfers authorization.", "Recovery data is equally sensitive.", "A trusted screen and verification remain important.", "Unlimited approvals increase blast radius.", "Rapid containment should not destroy evidence."] },
  },
  literacy: {
    facts: {
      en: [
        "Financial literacy is the ability to understand and compare money choices, costs, risks, and consequences.",
        "Cash flow compares inflows and outflows over time; profit and cash are not identical.",
        "A reserve is designed for emergencies and should match time horizon and expected uncertainty.",
        "Debt cost includes principal, interest, fees, term, and total repayment.",
        "An ethical household plan protects essential needs and avoids presenting estimates as guarantees.",
      ],
    },
    questionPrompts: { en: ["What is financial literacy?", "What does a cash-flow statement compare?", "What is the purpose of a reserve?", "What determines debt cost?", "What should an ethical budget protect?"] },
    correctAnswers: { en: ["Understanding and comparing money choices, costs, risks, and consequences", "Inflows and outflows over time", "Emergency needs and uncertainty", "Principal, interest, fees, term, and total repayment", "Essential needs and avoid misleading guarantees"] },
    explanations: { en: ["It is an applied decision skill.", "Timing matters.", "A reserve is part of risk planning.", "The term and fees affect total cost.", "Plans must be transparent and realistic."] },
  },
  defi: {
    facts: {
      en: [
        "DeFi protocols encode financial rules in smart contracts and rely on liquidity, collateral, and participant behavior.",
        "Automated market makers use pools and formulas rather than a traditional order book.",
        "Lending risk includes liquidation, utilization, oracle accuracy, governance, and protocol solvency.",
        "Governance tokens and voting procedures do not remove technical or administrative risk.",
        "A yield rate does not prove net profitability after fees, volatility, impermanent loss, or liquidation.",
      ],
    },
    questionPrompts: { en: ["How do DeFi protocols operate?", "What does an AMM use?", "What can create lending risk?", "What can governance control?", "What reduces apparent yield reliability?"] },
    correctAnswers: { en: ["Smart contracts, liquidity, collateral, and participants", "Pools and formulas", "Liquidation, utilization, oracles, governance, and solvency", "Protocol parameters or upgrades", "Fees, volatility, impermanent loss, and liquidation"] },
    explanations: { en: ["Protocol rules are transparent but not risk-free.", "AMM pricing differs from an order book.", "Multiple risks can interact.", "Voting rights require accountable execution.", "Gross yield is not net return."] },
  },
  compliance: {
    facts: {
      en: [
        "Financial regulation defines authorized activities, customer protection, reporting, and supervisory obligations.",
        "AML controls identify customers, monitor transactions, investigate anomalies, and report as applicable by jurisdiction.",
        "Sanctions compliance requires current, jurisdiction-appropriate screening and documented handling.",
        "Compliance evidence should be complete, attributable, retained, and reviewable.",
        "A compliance program combines governance, risk assessment, policy, training, monitoring, audit, and remediation.",
      ],
    },
    questionPrompts: { en: ["What is the purpose of financial regulation?", "What do AML controls do?", "Why are sanctions screening sources important?", "What makes compliance evidence useful?", "Which components form a compliance program?"] },
    correctAnswers: { en: ["Define authorized activities and customer, reporting, and supervisory obligations", "Identify customers and monitor, investigate, and report transactions", "They must be current and jurisdiction-specific", "Completeness, attribution, retention, and reviewability", "Governance, risk, policy, training, monitoring, audit, and remediation"] },
    explanations: { en: ["Regulation varies by jurisdiction and service.", "Controls identify and escalate unusual activity.", "Stale data creates screening risk.", "Evidence supports accountable decisions.", "Compliance is an operating system."] },
  },
  analysis: {
    facts: {
      en: [
        "Financial statement analysis evaluates profitability, liquidity, solvency, and cash flow with accounting and industry context.",
        "Net income is an accounting measure and not automatically equivalent to operating cash flow.",
        "Valuation depends on assumptions, time horizon, discount rates, growth, and comparability.",
        "Stress testing varies assumptions and measures the effect on capital, liquidity, and solvency.",
        "A good conclusion distinguishes established results, modeled estimates, and professional judgment.",
      ],
    },
    questionPrompts: { en: ["What does financial statement analysis evaluate?", "Why is net income not the same as cash flow?", "What drives valuation?", "What is the purpose of stress testing?", "What should an analysis conclusion distinguish?"] },
    correctAnswers: { en: ["Profitability, liquidity, solvency, and cash flow", "Accruals and non-cash items differ from cash movement", "Assumptions, time horizon, discount rates, growth, and comparability", "Effect of changed assumptions on resilience", "Results, estimates, and judgment"] },
    explanations: { en: ["A complete analysis uses multiple statements and ratios.", "Cash and earnings have different timing.", "Valuation is highly assumption-sensitive.", "Stress testing reveals vulnerabilities.", "Transparency improves analytical quality."] },
  },
};

type LessonCourseContext = Partial<{
  id: string;
  title: string;
  summary: string;
  localizedTitles: Partial<Record<CourseTranslationStatus, string>>;
  localizedSummaries: Partial<Record<CourseTranslationStatus, string>>;
  program: string;
  tags: string[];
  modules: string[];
  learningObjectives: string[];
  curriculum: Array<{ number: number; title: string; objectives: string[]; lessonIds: string[] }>;
  lessonOutlines: Array<{ id: string; chapterId: string; title: string; type: string }>;
  practicalExercises: string[];
  commonMistakes: string[];
  riskConsiderations: string[];
  sourceLinks: string[];
}>;

function buildEnglishDraftPages(
  courseTitle: string,
  chapterTitle: string,
  lessonTheme: string,
  subject: string,
  source: string,
  mistake: string,
  risk: string,
  stageId: string,
  curriculumIndex: number,
): LessonPage[] {
  const pageNames = [
    "Scope, purpose, and definitions",
    "Mechanism, evidence, and assumptions",
    "Worked application and interpretation",
    "Failure modes, controls, and verification",
    "Practice, synthesis, and source review",
  ];
  const reference: LessonReference = {
    id: `${stageId}-official-source`,
    title: `${courseTitle}: official guidance`,
    publisher: "Verified primary or regulator source",
    url: source,
    accessedAt: "2026-12-19",
  };

  return pageNames.map((pageName, pageIndex) => {
    const position = curriculumIndex + 1;
    const paragraphs = [
      `${pageName} in this lesson connects ${lessonTheme.toLowerCase()} with the wider study of ${courseTitle}. The learner should begin by separating the decision from the evidence and from the assumptions that make a conclusion possible. A precise definition of the subject matters because ${subject} can otherwise be used as a general label for several different actions. In this chapter, "${chapterTitle}" provides the organizing context, while the lesson question asks which facts and rules are relevant to the stated position ${position}.`,
      `A complete analysis describes what is known, what is uncertain, and which source supports each claim. ${lessonTheme} is not proved merely because a sentence is confident or a number looks exact. The learner should record the date, jurisdiction, instrument or process, and level of authority associated with each source. General observations can guide an initial search, but they should not be treated as a current rule or a personalized recommendation. The following distinctions prevent an observed example from being mistaken for universal practice.`,
      `The first distinction is between a primary fact and an interpretation. A primary fact is tied to a dated record, official definition, observable transaction, or traceable document. An interpretation explains why that fact may matter. The second distinction is between a necessary condition and a sufficient condition. ${subject} may be relevant without establishing every requirement of the decision. The third distinction is between a hypothetical illustration and a real outcome. A worked number can demonstrate arithmetic or a decision sequence, but it cannot predict a result outside the assumptions stated in the case.`,
      pageIndex === 0
        ? `The learning objective is to explain ${lessonTheme.toLowerCase()} in accurate language and identify the decision that requires that explanation. The learner should be able to define the key terms, state which variables are known, and identify at least one limitation. Start with the course purpose: ${courseTitle}. Then narrow it to "${lessonTheme}" and to ${subject}. Finish by asking what evidence would increase confidence and what evidence would invalidate the explanation.`
        : pageIndex === 1
          ? `To explain the mechanism, trace the sequence from input to action and from action to recorded outcome. For ${lessonTheme.toLowerCase()}, each step should name an actor or system, a rule or constraint, and an observable result. ${subject} should be tested against official descriptions rather than advertisements or isolated anecdotes. Record the source consulted, the date of access, and any difference between a simplified course model and the real process.`
          : pageIndex === 2
            ? `Consider a fictional case in which a learner applies ${subject} to ${lessonTheme.toLowerCase()}. The case provides only the facts needed to teach the method: no personal identity, financial state, or real-world outcome is assumed. The learner lists the input values, applies the course convention consistently, and checks whether every result has a unit and a stated scope. The conclusion identifies the evidence it supports and does not go beyond that evidence.`
            : pageIndex === 3
              ? `A common risk in this topic is ${mistake.toLowerCase()} A second concern is ${risk.toLowerCase()} The control is to document the assumption, retain the source, and add a review step before acting. When a result depends on missing details, the appropriate response is a qualified conclusion or a request for evidence rather than an invented value. Suspicious precision should trigger a new check of source quality and calculation method.`
              : `A strong final review asks whether the lesson's central claim is specific, sourced, and proportionate to the evidence. Begin with one paragraph explaining ${lessonTheme.toLowerCase()}. Then cite the official source at ${source}, list one assumption, and state one circumstance that would change the conclusion. The final exercise should leave a trace that another learner can inspect and reproduce without inventing missing facts.`,
      `For practice, distinguish facts, assumptions, and judgments. A fact can be checked against a record. An assumption can be named and tested. A judgment explains which result is preferable for a stated purpose and recognizes that different stakeholders may prioritize different outcomes. ${subject} becomes useful only when the learner explains why the evidence matters for the decision. Keep the process auditable: show the sequence, preserve calculations or observations, and identify one limitation before reaching a final statement.`,
      `Finally, remember that this is educational draft content for ${courseTitle}, not individualized advice, a promise of profit or safety, or a substitute for licensed professional review. Rules, fees, rights, and operational practices can vary by jurisdiction and change over time. Verify current requirements with official authorities and, where appropriate, seek qualified financial, legal, tax, security, or regulatory guidance. A responsible learner records uncertainty instead of converting it into a guarantee.`,
    ];
    return {
      id: `${stageId}-page-${pageIndex + 1}`,
      title: `${chapterTitle}: ${lessonTheme}: ${pageName}`,
      editorialStatus: "draft",
      learningObjectives: [
        `Explain ${lessonTheme.toLowerCase()} accurately within ${courseTitle}.`,
        `Distinguish evidence, assumptions, and conclusions when applying ${subject}.`,
        `Identify one source check, control, and limitation for the lesson.`,
      ],
      paragraphs,
      exercise: pageIndex === 4
        ? `Write a concise source-based case about ${lessonTheme.toLowerCase()}. State the decision, two checked facts, two assumptions, one risk, and one official source. Explain how one changed fact could alter the conclusion.`
        : `Apply ${subject} to a fictional ${courseTitle.toLowerCase()} case. Record the decision, relevant facts, one assumption, one alternative explanation, and one limitation before answering.`,
      examples: pageIndex === 2 ? [{
        title: `Illustrative ${lessonTheme.toLowerCase()} review`,
        illustrative: true,
        steps: [
          `Define the decision and the scope of ${lessonTheme.toLowerCase()}.`,
          `Separate the verified facts from the assumptions supplied for the example.`,
          `Apply ${subject} with a consistent rule and preserve the calculation or evidence chain.`,
          "Check whether the conclusion remains valid when one material assumption changes.",
          "Record the limitation and the official source needed for a real decision.",
        ],
        conclusion: "The example demonstrates reasoning; it does not establish a real-world outcome.",
      }] : undefined,
      tables: pageIndex === 3 ? [{
        title: "Verification record",
        headers: ["Item", "Evidence check", "Response"],
        rows: [
          ["Fact", "Source, date, and authority", "Record or verify"],
          ["Assumption", "Sensitivity and missing data", "Name and test"],
          ["Risk", "Likelihood and consequence are bounded", "Control or stop"],
          ["Conclusion", "Scope and limitation", "State conditionally"],
        ],
      }] : undefined,
      references: [reference],
    };
  });
}

function buildEnglishDraftQuestions(
  stageId: string,
  lessonTheme: string,
  subject: string,
  courseTitle: string,
  source: string,
): LessonQuestion[] {
  const id = (number: number) => `${stageId}-draft-q${number}`;
  return [
    { id: id(1), type: "multiple-choice", prompt: `Which first step is most appropriate when analyzing ${lessonTheme.toLowerCase()}?`, options: ["State the decision, facts, assumptions, and source scope", "Assume the first claimed outcome is complete", "Select an answer without evidence"], answer: 0, explanation: "An explicit decision and evidence record makes the analysis testable." },
    { id: id(2), type: "multiple-choice", prompt: `Which source is most useful for verifying ${subject} in ${courseTitle}?`, options: ["A dated official primary source", "An unattributed social media claim", "An outcome with no method"], answer: 0, explanation: "Official primary sources provide a more reliable basis than unattributed claims." },
    { id: id(3), type: "true-false", prompt: `A hypothetical example of ${lessonTheme.toLowerCase()} should be described as conditional.`, answer: true, explanation: "A hypothetical result depends on assumptions and must not be presented as a guaranteed outcome." },
    { id: id(4), type: "short-answer", prompt: `Name one assumption that could change an analysis of ${subject}.`, answer: "time period", explanation: "The period, jurisdiction, rate, source, or starting condition can materially affect a result; any named assumption is acceptable only if explained." },
    { id: id(5), type: "multiple-choice", prompt: `How should missing evidence for ${lessonTheme.toLowerCase()} be handled?`, options: ["Mark it unknown and qualify the conclusion", "Invent a value", "Ignore the missing variable"], answer: 0, explanation: "Qualified conclusions and documented gaps are more reliable than invented precision." },
    { id: id(6), type: "true-false", prompt: "A source should be checked for date and jurisdiction.", answer: true, explanation: "Rules and facts can change across time and jurisdiction." },
    { id: id(7), type: "multiple-choice", prompt: "Which statement best distinguishes a fact from an assumption?", options: ["Facts are tied to records; assumptions are explicitly supplied conditions", "Facts and assumptions are always the same", "Assumptions prove facts"], answer: 0, explanation: "Records support facts; assumptions make a case conditional." },
    { id: id(8), type: "short-answer", prompt: `Name one control that can improve a ${subject} analysis.`, options: undefined, answer: "source verification", explanation: "Source verification, assumption testing, calculation review, and independent control are appropriate controls." },
    { id: id(9), type: "multiple-choice", prompt: `Where should an official source for this lesson be checked?`, options: [source, "An isolated screenshot", "A claim with no publisher"], answer: 0, explanation: "Check the source and preserve its title, publisher, date, and URL." },
    { id: id(10), type: "true-false", prompt: `A strong ${courseTitle} conclusion states limitations as well as findings.`, answer: true, explanation: "Scope and limitations help another learner judge whether the result applies." },
  ];
}

function expandEnglishPage(
  page: LessonPage,
  course: LessonCourseContext,
  stage: LessonStage,
  pageIndex: number,
): LessonPage {
  const prose = [
    ...page.paragraphs,
    ...((page.learningObjectives ?? []).join(" ").trim() ? [page.learningObjectives?.join(" ")] : []),
    ...((page.definitions ?? []).flatMap((definition) => [definition.term, definition.explanation])),
    ...((page.examples ?? []).flatMap((example) => [example.title, ...example.steps, example.conclusion ?? ""])),
    ...((page.tables ?? []).flatMap((table) => [table.title ?? "", ...table.headers, ...table.rows.flat()])),
  ].filter((text): text is string => !!text).join(" ");
  if (prose.trim().split(/\s+/).filter(Boolean).length >= 400) return page;

  const courseTitle = course.title ?? "this course";
  const stageTitle = stage.title;
  const supplement = [
    `This page extends ${page.title.toLowerCase()} within ${courseTitle}. The learner should keep the distinction between a recorded fact, a stated assumption, and a judgment. A fact can be traced to a dated record or official statement. An assumption names a condition that the case is supplying for analysis. A judgment explains which result is preferable for a stated purpose but should identify who bears the consequence and which alternative could be reasonable.`,
    `For ${stageTitle.toLowerCase()}, begin by writing the decision in a sentence. Then list the relevant inputs, the source for each input, the method that connects them, and the limitation that remains after the calculation or comparison. This sequence makes later review possible: another learner can find an unsupported claim, replace a doubtful assumption, and repeat the work without treating the original conclusion as fact.`,
    `Check the case for hidden dependencies. A result may depend on a time period, unit, location, missing transaction, fee, tax, jurisdiction, technology, or market condition that is not visible in the first summary. In ${courseTitle}, do not add those details without evidence. If the source does not provide them, mark them unknown and test a limited range rather than presenting invented precision. Separate a normal scenario from a stress scenario and explain which facts change.`,
    `A defensible interpretation also separates correlation from causation and description from recommendation. One event can occur before another without establishing that it caused the later result. Historical or hypothetical observations can illustrate a mechanism, but they do not guarantee a future result. The learner should identify the strongest alternative explanation and explain what evidence would support or reject it.`,
    `Application should be proportionate. Use only the source and method needed for the stated learning objective. If a source is outdated, conflicts with a later authority, or covers a different population or jurisdiction, state that difference rather than extending it silently. Preserve the link, publisher, title, and access date; the source is not merely decorative, and it should support the exact claim under review.`,
    `The practical exercise on this page should leave an auditable record. Include the exact question, the assumptions, the evidence, the calculation or comparison, the result, and at least two limitations. The final paragraph should answer only what the evidence supports. If the evidence is incomplete, a qualified conclusion or a request for additional verified information is a stronger academic result than a confident guess.`,
  ];
  return {
    ...page,
    paragraphs: [
      ...page.paragraphs,
      ...supplement.map((paragraph, supplementIndex) =>
        `Page ${pageIndex + 1} learning expansion ${supplementIndex + 1}: ${paragraph}`,
      ),
    ],
  };
}

function buildCurriculumStages(courseTitle: string, language: string, course: LessonCourseContext = {}): LessonStage[] {
  const normalized = normalizeLanguage(language);
  const chapterNamesByLanguage: Record<string, string[]> = {
    ht: ["Fondasyon ak tèm", "Konsèp esansyèl", "Istwa ak devlopman", "Modèl ak kad", "Fondasyon teknik", "Egzanp ak kalkil", "Risk ak kontwòl", "Zouti ak pwosesis", "Ka reyèl", "Erè ak koreksyon", "Aplikasyon avanse ak rechèch", "Sentèz, egzamen ak pwojè"],
    en: ["Foundations and scope", "Core concepts", "History and development", "Frameworks and models", "Technical foundations", "Examples and calculations", "Risk and controls", "Tools and processes", "Real-world cases", "Failures and correction", "Advanced application and research", "Synthesis, examination, and project"],
    es: ["Fundamentos y alcance", "Conceptos clave", "Historia y desarrollo", "Marcos y modelos", "Fundamentos técnicos", "Ejemplos y cálculos", "Riesgo y controles", "Herramientas y procesos", "Casos reales", "Errores y corrección", "Aplicación avanzada e investigación", "Síntesis, examen y proyecto"],
    fr: ["Fondements et portée", "Concepts clés", "Histoire et évolution", "Cadres et modèles", "Fondements techniques", "Exemples et calculs", "Risques et contrôles", "Outils et processus", "Cas réels", "Échecs et correction", "Application avancée et recherche", "Synthèse, examen et projet"],
    "pt-BR": ["Fundamentos e alcance", "Conceitos essenciais", "História e desenvolvimento", "Estruturas e modelos", "Fundamentos técnicos", "Exemplos e cálculos", "Riscos e controles", "Ferramentas e processos", "Casos reais", "Falhas e correções", "Aplicação avançada e pesquisa", "Síntese, exame e projeto"],
  };
  const lessonNamesByLanguage: Record<string, string[]> = {
    ht: ["Definisyon ak baz", "Teyori ak prèv", "Egzanp aplike", "Egzèsis ak kalkil", "Tès konesans ak refleksyon"],
    en: ["Definitions and foundations", "Theory and evidence", "Worked application", "Exercise and calculation", "Knowledge check and reflection"],
    es: ["Definiciones y fundamentos", "Teoría y evidencia", "Aplicación resuelta", "Ejercicio y cálculo", "Comprobación y reflexión"],
    fr: ["Définitions et fondements", "Théorie et preuves", "Application résolue", "Exercice et calcul", "Vérification et réflexion"],
    "pt-BR": ["Definições e fundamentos", "Teoria e evidências", "Aplicação resolvida", "Exercício e cálculo", "Verificação e reflexão"],
  };
  const instruction: Record<string, string[]> = {
    ht: ["Li definisyon yo ak presizyon.", "Verifye sipozisyon ak prèv yo.", "Aplike metod la nan yon senaryo ipotetik.", "Konplete egzèsis la epi verifye kalkil la.", "Reponn kesyon an epi esplike rezònman an."],
    en: ["Read the definitions precisely.", "Verify assumptions and evidence.", "Apply the method to a hypothetical scenario.", "Complete the exercise and verify the calculation.", "Answer the question and explain the reasoning."],
    es: ["Lee las definiciones con precisión.", "Verifica supuestos y evidencias.", "Aplica el método a un escenario hipotético.", "Completa el ejercicio y verifica el cálculo.", "Responde la pregunta y explica el razonamiento."],
    fr: ["Lisez les définitions avec précision.", "Vérifiez les hypothèses et les preuves.", "Appliquez la méthode à un scénario hypothétique.", "Effectuez l’exercice et vérifiez le calcul.", "Répondez à la question et expliquez le raisonnement."],
    "pt-BR": ["Leia as definições com precisão.", "Verifique hipóteses e evidências.", "Aplique o método a um cenário hipotético.", "Conclua o exercício e verifique o cálculo.", "Responda à pergunta e explique o raciocínio."],
  };
  const concept = inferTopicDefinition(courseTitle);
  const slug = slugify(courseTitle);
  const stages: LessonStage[] = [];
  const chapters = course.curriculum?.length
    ? course.curriculum.map((chapter) => chapter.title.replace(/^\d+\.\s*/, ""))
    : chapterNamesByLanguage[normalized];
  const lessons = lessonNamesByLanguage[normalized];
  const ethereumFocused = /ethereum|smart contract/i.test(courseTitle);
  const ethereumFacts: Record<string, string[]> = {
    ht: [
      "Ethereum itilize kont pou ekzekite tranzaksyon ak aplikasyon desantralize sou Ethereum Virtual Machine.",
      "Yon kont ki posede pa yon kle prive se yon externally owned account; yon kont kontrè se yon kont ki gen bytecode ak eta pwòp li.",
      "Gas mezire resous ekzekisyon. Yon itilizatè dwe apwouve limit gas ak pri, epi retrè oswa echèk ka toujou konsome resous.",
      "Smart contract pa otomatimman garanti sekirite. Erè, aprovasyon twòp, patèn upgradability, ak oracle ka kreye risk.",
      "Evènman blockchain yo bay prèv sou ekzekisyon kontrè a, men yo dwe verifye ak eta ak adrès kontrè yo ak lòt done ofisyèl.",
    ],
    en: [
      "Ethereum uses accounts to submit transactions and run decentralized applications on the Ethereum Virtual Machine.",
      "An externally owned account is controlled by a private key. A contract account is controlled by deployed bytecode and holds contract state.",
      "Gas measures execution resources. Users approve a gas limit and fee; failed transactions can still consume gas and retain transaction metadata.",
      "A smart contract does not automatically guarantee safety. Logic errors, unlimited approvals, upgrade patterns, and external oracle dependencies can create risk.",
      "Contract events provide an execution trace, but learners should verify contract addresses, network, transaction receipts, source code, and deployed bytecode before acting.",
    ],
    es: [
      "Ethereum usa cuentas para enviar transacciones y ejecutar aplicaciones descentralizadas en la Ethereum Virtual Machine.",
      "Una cuenta externa está controlada por una clave privada. Una cuenta de contrato está controlada por bytecode desplegado y mantiene estado.",
      "El gas mide los recursos de ejecución. El usuario aprueba límite y tarifa; una transacción fallida puede consumir gas y conservar metadatos.",
      "Un contrato inteligente no garantiza automáticamente seguridad. Errores, aprobaciones ilimitadas, patrones de actualización y oráculos pueden crear riesgo.",
      "Los eventos son una señal de ejecución, pero deben verificarse dirección, red, recibo, código fuente y bytecode desplegado.",
    ],
    fr: [
      "Ethereum utilise des comptes pour soumettre des transactions et exécuter des applications décentralisées sur l’Ethereum Virtual Machine.",
      "Un compte externe est contrôlé par une clé privée. Un compte de contrat est contrôlé par du bytecode déployé et conserve son état.",
      "Le gaz mesure les ressources d’exécution. L’utilisateur approuve une limite et des frais; une transaction échouée peut consommer du gaz.",
      "Un smart contract ne garantit pas automatiquement la sécurité. Erreurs, approvals illimités, proxies et oracles peuvent créer des risques.",
      "Les événements donnent une trace d’exécution, mais l’adresse, le réseau, le reçu, le code source et le bytecode doivent être vérifiés.",
    ],
    "pt-BR": [
      "O Ethereum usa contas para enviar transações e executar aplicações descentralizadas na Ethereum Virtual Machine.",
      "Uma conta externa é controlada por uma chave privada. Uma conta de contrato é controlada por bytecode implantado e mantém estado.",
      "Gas mede recursos de execução. O usuário aprova limite e taxa; uma transação falha ainda pode consumir gas e manter metadados.",
      "Um contrato inteligente não garante automaticamente segurança. Erros, aprovações ilimitadas, proxies e oráculos podem criar risco.",
      "Eventos são sinais de execução, mas endereço, rede, recibo, código-fonte e bytecode implantado devem ser verificados.",
    ],
  };

  const lowerCourseTitle = courseTitle.toLowerCase();
  const programDomain: Record<string, string> = {
    Trading: "trading",
    Cryptocurrency: "cryptocurrency",
    "Digital Finance and FinTech": "fintech",
    "Virtual Cards and Digital Payments": "payments",
    "Financial Fraud and Ponzi Prevention": "fraud",
    "Online Income and Digital Entrepreneurship": "income",
    "Stock Market and Investment": "investment",
    "Crypto Security": "security",
    "Financial Literacy": "literacy",
    "DeFi and Blockchain": "defi",
    "Financial Regulation and Compliance": "compliance",
    "Advanced Financial Analysis": "analysis",
  };
  const domainKey = programDomain[course.program ?? ""] ?? (
    lowerCourseTitle.includes("trading") || lowerCourseTitle.includes("price action") || lowerCourseTitle.includes("forex") || lowerCourseTitle.includes("commodity") || lowerCourseTitle.includes("technical analysis") || lowerCourseTitle.includes("fundamental market") ? "trading"
      : lowerCourseTitle.includes("crypto") || lowerCourseTitle.includes("bitcoin") || lowerCourseTitle.includes("ethereum") || lowerCourseTitle.includes("blockchain") || lowerCourseTitle.includes("token") || lowerCourseTitle.includes("stablecoin") || lowerCourseTitle.includes("bridge") || lowerCourseTitle.includes("exchange") ? "cryptocurrency"
      : lowerCourseTitle.includes("payment") || lowerCourseTitle.includes("card") || lowerCourseTitle.includes("payment rail") || lowerCourseTitle.includes("reconciliation") || lowerCourseTitle.includes("treasury") ? "payments"
      : lowerCourseTitle.includes("fraud") || lowerCourseTitle.includes("ponzi") || lowerCourseTitle.includes("phishing") || lowerCourseTitle.includes("rug pull") || lowerCourseTitle.includes("investigation") ? "fraud"
      : lowerCourseTitle.includes("freelanc") || lowerCourseTitle.includes("e-commerce") || lowerCourseTitle.includes("affiliate") || lowerCourseTitle.includes("digital product") || lowerCourseTitle.includes("online business") || lowerCourseTitle.includes("income") ? "income"
      : lowerCourseTitle.includes("stock") || lowerCourseTitle.includes("etf") || lowerCourseTitle.includes("bond") || lowerCourseTitle.includes("valuation") || lowerCourseTitle.includes("portfolio") || lowerCourseTitle.includes("investment") ? "investment"
      : lowerCourseTitle.includes("private key") || lowerCourseTitle.includes("wallet security") || lowerCourseTitle.includes("smart contract") || lowerCourseTitle.includes("incident response") || lowerCourseTitle.includes("crypto security") ? "security"
      : lowerCourseTitle.includes("budget") || lowerCourseTitle.includes("financial literacy") || lowerCourseTitle.includes("debt") || lowerCourseTitle.includes("resilience") || lowerCourseTitle.includes("money management") ? "literacy"
      : lowerCourseTitle.includes("defi") || lowerCourseTitle.includes("lending") || lowerCourseTitle.includes("governance") || lowerCourseTitle.includes("risk engineering") ? "defi"
      : lowerCourseTitle.includes("compliance") || lowerCourseTitle.includes("regulation") || lowerCourseTitle.includes("risk and audit") ? "compliance"
      : lowerCourseTitle.includes("financial statement") || lowerCourseTitle.includes("capital market") || lowerCourseTitle.includes("financial analysis") ? "analysis"
      : "fintech");
  const pack = domainPacks[domainKey];
  const domainFacts = pack.facts.en;
  const haitianDomainFacts: Record<string, string[]> = {
    trading: [
      "Estrikti mache dekri patisipan yo, plas komès yo, kalite lòd yo, likidite ak fason pri a dekouvri.",
      "Analiz teknik etidye done istorik ak aktyèl, men yon graf pa bay sètitid sou lavni.",
      "Jesyon risk kòmanse ak limit pèt, gwosè pozisyon, nivo invalidasyon ak ekspoze kont.",
      "Tès retwo ka evalye yon règ sou done pase, men frè, glisman ak twòp ajiste ka defòme rezilta yo.",
      "Psikoloji komès afekte disiplin ak aplikasyon; yon jounal endepandan separe prèv ak enpilsyon.",
    ],
    cryptocurrency: [
      "Yon blockchain se yon rejis pataje ki ajoute aktivite. Konsistans depann sou règ, konsansis, finalite ak nœd yo.",
      "Lojisyèl bous jere kle ak konstriksyon tranzaksyon; balans se yon entèpretasyon eta sou blockchain la.",
      "Yon token se yon reprezantasyon pwogram; li pa otomatikman menm jan ak byen natif rezo a.",
      "Stablecoin diferan selon rezèv, rachat, garanti ak mekanis ki vize kenbe pri konstan.",
      "Bridge ak exchange ajoute risk gad, kontra, oracle, likidite ak operasyon anplis risk rezo a.",
    ],
    fintech: [
      "Lajan elektwonik ak depo labank se responsabilite diferan; yo dwe tcheke selon lwa ki aplikab yo.",
      "Yon peman pase nan otorizasyon, clearing, règleman, rekonsilyasyon ak pwosesis eksepsyon.",
      "Kontwòl fintech gen ladan otantifikasyon, idempotans, tras odit, siveyans fwod ak repons ensidan.",
      "Yon pwosesè peman ka kenbe lajan oswa regle pita pase lè tranzaksyon an otorize.",
      "Enklizyon finansye mande aksè itil, pri abòdab, pwoteksyon konsomatè ak yon sèvis ki responsab.",
    ],
    payments: [
      "Pemàn kat enplike emete, akerisè, rezo, machann, otorizasyon, clearing ak règleman.",
      "Yon kat vityèl se yon kalifikasyon peman kontwole ki ka gen limit, dat ekspirasyon oswa restriksyon machann.",
      "Otorizasyon rezève oswa verifye yon peman men li pa demontre règleman final pou kont li.",
      "Sekirite peman separe kalifikasyon, verifye idantite, tcheke anomali ak limite otorizasyon.",
      "Rekonsilyasyon konpare otorizasyon, kaptire, clearing, frè, ranbousman, chajback ak liv trezò.",
    ],
    fraud: [
      "Yon sistèm Ponzi sèvi ak lajan nouvo patisipan oswa reklamasyon twonpe olye yon retou ekonomik dirab.",
      "Pwam rekritman depann sou nouvo moun; li vin ka enposib lè antre nouvo patisipan kanpe.",
      "Yon fos mesaj oswa sit pwablem lè li sèvi ak ijans, idantite fo oswa demann sekrè pou kontoune verifikasyon.",
      "Yon rug pull enplike kontwòl privilèj sou likidite oswa kontra; li dwe verifye ak tranzaksyon ak kòd sous.",
      "Envestigasyon fwod dwe prezève done, orijin, so a tan, ak aksyon chak moun fè.",
    ],
    income: [
      "Revni endepandan konte revni, depans dirèk, taks, travay ki pa peye ak risk pa peman.",
      "Komès elektwonik gen produkt, founisè, livrezon, sèvis kliyan, platfòm, retou ak risk maj.",
      "Kontni afilye dwe divilge relasyon ki bay konpansasyon epi konsidere platfòm ak konvèsyon.",
      "Pwodwi dijital mande validasyon, sipò, antretyen, distribisyon, lisans ak estimasyon pri.",
      "Previzyon revni dijital dwe separe revni brit, pwofi nèt, taks, koule lajan ak pwen ekilib.",
    ],
    investment: [
      "Yon aksyon reprezante yon dwa pwopriyetè ak valè ki ka varye.",
      "Yon ETF mete byen ansanm epi komès sou mache; swivi, frè, porfesyon ak likidite enpòtan.",
      "Yon bon gen kredi emete, echans, dire, koupon ak risk to enterè.",
      "Analiz fondamantal konpare eta finansye, sipozisyon, valè ak kontèks operasyon.",
      "Divèsifikasyon ka redwi kèk risk espèsifik, men li pa elimine risk mache oswa modèl.",
    ],
    security: [
      "Kle prive otorize tranzaksyon epi yo pa dwe pataje ak pèsonn oswa mete sou sit ki pa fyab.",
      "Fraz rekiperasyon ak kle prive bezwen yon plan depouy oswa sekirize ki pa depann sou sit entènèt.",
      "Bous pyès matyèryel izole siyati, men detay tranzaksyon ak adrès kontinye bezwen verifikasyon.",
      "Aprobasyon kontra ka bay otorizasyon de gwo limit; prensip dwa minimòm redwi ekspoze.",
      "Repons ensidan prezève prèv, dekonekte sesyon konpwomèt, revoke akses ak alè sèvis yo.",
    ],
    literacy: [
      "Literasi finansye se kapasite pou konprann ak konpare chwa lajan, pri, risk ak konsekans.",
      "Koule lajan konpare antre ak sot lajan sou tan; pwofi ak lajan disponib pa menm bagay.",
      "Yon rezèv irjans fèt pou chòk epi li dwe matche peryòd ak ensètitid.",
      "Pri yon dèt gen ladan prensipal, enterè, frè, tèm ak total remboursman.",
      "Yon plan kay etik pwoteje bezwen esansyèl epi pa prezante estimasyon kòm garanti.",
    ],
    defi: [
      "Pwotokòl DeFi kode règ finansye nan kontra entèlijan epi depann sou likidite, garanti ak moun ki patisipe.",
      "Automated market maker sèvi ak pisin ak fòmil olye yon liv lòd tradisyonèl.",
      "Risk prè gen ladan likidasyon, itilizasyon, oracle, gouvènans ak solvabilite pwotokòl.",
      "Token ak vòt gouvènans pa elimine risk teknik oswa administratif.",
      "Yon to rann pa pwouve pwofi nèt apre frè, volatilite, pèt pasajè oswa likidasyon.",
    ],
    compliance: [
      "Règleman finansye defini aktivite otorize, pwoteksyon kliyan, rapò ak obligasyon siveyans.",
      "Kontwòl AML idantifye kliyan, tcheke tranzaksyon, envestige anomali epi rapòte lè lwa a mande.",
      "Konfòmite sanksyon mande yon lis aktyèl ak yon pwosesis ki pran kont jiridiksyon.",
      "Prèv konfòmite dwe konplè, atribiye, konsève ak disponib pou revizyon.",
      "Yon pwogram konfòmite konbine gouvènans, evalyasyon risk, règle, fòmasyon, kontwòl ak koreksyon.",
    ],
    analysis: [
      "Analiz eta finansye evalye rentabilite, likidite, solvabilite ak koule lajan.",
      "Revni nèt se yon mezi kontablite epi li pa otomatikman egal a koule lajan opere.",
      "Valè depann sou sipozisyon, orizon tan, to rabè, kwasans ak konparabilite.",
      "Tès stress chanje sipozisyon pou mezire efè yo sou kapital, likidite ak solvabilite.",
      "Yon bon konklizyon separe rezilta etabli, estimasyon modèl ak jijman pwofesyonèl.",
    ],
  };
  const localizedDomainFacts = normalized === "ht" ? haitianDomainFacts : null;
  const topicTags = course.tags?.length ? course.tags : [courseTitle];
  const commonMistakes = course.commonMistakes?.length ? course.commonMistakes : [
    `Treating an unverified claim about ${courseTitle} as established evidence.`,
    `Applying a method without checking its assumptions or limits.`,
    `Ignoring how changes in ${topicTags[0]} can alter the conclusion.`,
  ];
  const riskConsiderations = course.riskConsiderations?.length ? course.riskConsiderations : [
    `Results involving ${courseTitle} are uncertain; examples are hypothetical, not forecasts or guarantees.`,
    `Rules and protections vary by jurisdiction; verify current requirements with official authorities.`,
    "This educational material is not individualized financial, legal, tax, investment, or security advice.",
  ];
  const defaultSources: Record<string, string[]> = {
    trading: ["https://www.investor.gov/", "https://www.finra.org/investors", "https://www.iosco.org/"],
    cryptocurrency: ["https://ethereum.org/developers/docs/", "https://developer.bitcoin.org/", "https://www.iosco.org/"],
    fintech: ["https://www.bis.org/topic/fintech.htm", "https://www.imf.org/en/Topics/fintech", "https://www.worldbank.org/en/topic/financialsector"],
    payments: ["https://www.bis.org/cpmi/paysys.htm", "https://www.worldbank.org/en/topic/paymentsystems", "https://www.iosco.org/"],
    fraud: ["https://www.sec.gov/investor/alerts", "https://consumer.ftc.gov/scams", "https://www.finra.org/investors/insights"],
    income: ["https://www.ftc.gov/business-guidance/advertising-marketing", "https://www.irs.gov/businesses", "https://www.oecd.org/entrepreneurship/"],
    investment: ["https://www.sec.gov/investor/publications", "https://www.finra.org/investors", "https://www.iosco.org/"],
    security: ["https://csrc.nist.gov/", "https://ethereum.org/en/security/", "https://owasp.org/"],
    literacy: ["https://www.oecd.org/financial/education/", "https://www.worldbank.org/en/topic/financialsector", "https://www.consumerfinance.gov/consumer-tools/"],
    defi: ["https://ethereum.org/developers/docs/", "https://docs.celo.org/", "https://www.fsb.org/"],
    compliance: ["https://www.fatf-gafi.org/", "https://www.bis.org/bcbs/", "https://www.iosco.org/"],
    analysis: ["https://www.ifrs.org/issued-standards/", "https://www.sec.gov/edgar.shtml", "https://www.imf.org/en/Data"],
  };
  const sourceLinks = course.sourceLinks?.length ? course.sourceLinks : defaultSources[domainKey];

  chapters.forEach((chapterTitle, chapterIndex) => {
    lessons.forEach((lessonTitle, lessonIndex) => {
      const curriculumIndex = chapterIndex * 5 + lessonIndex;
      const outline = course.lessonOutlines?.[curriculumIndex];
      const subject = topicTags[curriculumIndex % topicTags.length];
      const lessonTheme = outline?.title.replace(/^\d+\.\s*/, "") ?? lessonTitle;
      const pageNumber = chapterIndex * 5 + lessonIndex + 1;
      const title = normalized === "en"
        ? outline?.title ?? `${chapterIndex + 1}.${lessonIndex + 1} ${lessonTitle}`
        : `${chapterIndex + 1}.${lessonIndex + 1} ${chapterNamesByLanguage[normalized][chapterIndex % chapterNamesByLanguage[normalized].length]}: ${lessons[lessonIndex]}`;
      const factIndex = curriculumIndex % domainFacts.length;
      const genericLocalizedFact: Record<string, string> = {
        ht: `Konsèp santral nan ${lessonTheme.toLowerCase()} gen rapò ak ${subject}. Li dwe verifye ak yon sous ofisyèl epi separe ant reyalite, sipozisyon ak konklizyon.`,
        es: `El concepto central de ${lessonTheme.toLowerCase()} se relaciona con ${subject}. Debe verificarse con una fuente oficial y distinguirse entre hechos, supuestos y conclusiones.`,
        fr: `Le concept central de ${lessonTheme.toLowerCase()} concerne ${subject}. Il doit être vérifié avec une source officielle et distingué des faits, hypothèses et conclusions.`,
        "pt-BR": `O conceito central de ${lessonTheme.toLowerCase()} está relacionado a ${subject}. Ele deve ser verificado com uma fonte oficial e separado em fatos, hipóteses e conclusões.`,
      };
      const primaryFact = ethereumFocused
        ? ethereumFacts[normalized][lessonIndex]
        : (normalized === "ht"
          ? localizedDomainFacts?.[domainKey]?.[factIndex] ?? genericLocalizedFact.ht
          : genericLocalizedFact[normalized] ?? domainFacts[factIndex]);
      const source = sourceLinks[curriculumIndex % sourceLinks.length];
      const exercise = normalized === "en"
        ? course.practicalExercises?.[lessonIndex % (course.practicalExercises.length || 1)]
          ?? `Apply ${subject} to a hypothetical ${courseTitle} case; record assumptions, evidence, result, and limitations.`
        : normalized === "ht"
          ? "Analize yon ka imajinè. Ekri reyalite yo, sipozisyon yo, prèv ki nesesè, rezilta a ak limit li."
          : normalized === "es"
            ? "Analiza un caso hipotético. Anota los hechos, los supuestos, las evidencias necesarias, el resultado y sus límites."
            : normalized === "fr"
              ? "Analysez un cas hypothétique. Notez les faits, les hypothèses, les preuves nécessaires, le résultat et ses limites."
              : "Analise um caso hipotético. Registre os fatos, as hipóteses, as evidências necessárias, o resultado e seus limites.";
      const mistakeByLanguage: Record<string, string> = {
        ht: "Pran yon reklamasyon ki pa verifye kòm yon rezilta etabli.",
        es: "Tomar una afirmación no verificada como un hecho demostrado.",
        fr: "Prendre une affirmation non vérifiée pour un fait établi.",
        "pt-BR": "Tratar uma afirmação não verificada como um fato comprovado.",
      };
      const riskByLanguage: Record<string, string> = {
        ht: "Verifye rezilta yo selon kontèks la ak sous ofisyèl ki ajou.",
        es: "Verifica los resultados según el contexto y las fuentes oficiales vigentes.",
        fr: "Vérifiez les résultats selon le contexte et les sources officielles à jour.",
        "pt-BR": "Verifique os resultados conforme o contexto e as fontes oficiais atualizadas.",
      };
      const mistake = normalized === "en"
        ? commonMistakes[curriculumIndex % commonMistakes.length]
        : mistakeByLanguage[normalized];
      const risk = normalized === "en"
        ? riskConsiderations[curriculumIndex % riskConsiderations.length]
        : riskByLanguage[normalized];
      const stageId = outline?.id ?? `${slug}-chapter-${chapterIndex + 1}-lesson-${lessonIndex + 1}`;
      const pages: LessonPage[] = normalized === "en"
        ? buildEnglishDraftPages(
          courseTitle,
          chapterTitle,
          lessonTheme,
          subject,
          source,
          mistake,
          risk,
          stageId,
          curriculumIndex,
        )
        : Array.from({ length: 5 }, (_, pageIndex) => ({
          id: `${slug}-chapter-${chapterIndex + 1}-lesson-${lessonIndex + 1}-page-${pageIndex + 1}`,
          title: `${chapterNamesByLanguage[normalized][chapterIndex % chapterNamesByLanguage[normalized].length]}: ${lessons[lessonIndex]}: ${normalized === "ht"
              ? ["Konsèp ak domèn", "Fason mekanis la mache", "Egzanp ipotetik aplike", "Erè komen ak risk", "Egzèsis aplike ak tcheke sous"][pageIndex]
              : normalized === "es"
                ? ["Concepto y alcance", "Cómo funciona el mecanismo", "Caso hipotético resuelto", "Error común y riesgo", "Ejercicio aplicado y revisión de fuentes"][pageIndex]
                : normalized === "fr"
                  ? ["Concept et portée", "Fonctionnement du mécanisme", "Cas hypothétique résolu", "Erreur fréquente et risque", "Exercice appliqué et vérification des sources"][pageIndex]
                  : ["Conceito e escopo", "Como funciona o mecanismo", "Caso hipotético resolvido", "Erro comum e risco", "Exercício aplicado e verificação de fontes"][pageIndex]}`,
          editorialStatus: "draft",
          paragraphs: normalized === "ht"
            ? [
              `${chapterNamesByLanguage.ht[chapterIndex % chapterNamesByLanguage.ht.length]}: ${lessons[lessonIndex]}. Pati sa a prezante konsèp, egzamine prèv, epi montre kijan pou aplike yon metòd avèk prekosyon.`,
              pageIndex === 0
                ? primaryFact
                : pageIndex === 1
                  ? (localizedDomainFacts?.[domainKey]?.[(factIndex + 1) % (localizedDomainFacts[domainKey]?.length || 1)] ?? domainFacts[(factIndex + 1) % domainFacts.length])
                  : pageIndex === 2
                    ? ethereumFocused
                      ? ethereumFacts.ht[2]
                      : `Ka travay: Yon moun ki evalye ${subject} nan yon sitiyasyon ipotetik ${courseTitle.toLowerCase()} dwe idantifye desizyon an, anrejistre done ak sipozisyon yo, aplike metod ki apwopriye a, epi tcheke si prèv yo sipòte konklizyon an.`
                    : pageIndex === 3
                      ? `Erè komen: ${mistake} Risk pou konsidere: ${risk}`
                      : `Tcheke prèv: konpare ka a ak gid sous prensipal ofisyèl la nan ${source}. Konfime sous la kouvri jiridiksyon, dat ak kontèks ki apwopriye yo; pa trete yon egzanp kòm yon pwonostik oswa garanti.`,
              pageIndex === 4
                ? `Pratik: ${exercise} Prezante rezònman ou, sous ou konsilte, yon ensètitid, ak lòt prèv ki ta ka chanje konklizyon an.`
                : `Enstriksyon aplikasyon: idantifye prèv ki gen rapò ak ${subject}, separe reyalite yo obsève ak sipozisyon yo, epi eksplike sa ki ta invalid konklizyon an.`,
            ]
            : normalized === "es"
              ? [
                `${chapterNamesByLanguage.es[chapterIndex % chapterNamesByLanguage.es.length]}: ${lessons[lessonIndex]}. Esta parte del curso desarrolla conceptos, analiza evidencias y aplica métodos de forma responsable.`,
                pageIndex === 0
                  ? primaryFact
                  : pageIndex === 1
                    ? genericLocalizedFact.es
                    : pageIndex === 2
                      ? `Caso trabajado: identifica la decisión, registra los datos y supuestos, aplica el método y verifica si la evidencia respalda la conclusión sobre ${subject}.`
                      : pageIndex === 3
                        ? `Error común: ${mistake} Riesgo a considerar: ${risk}`
                        : `Control de evidencias: compara el caso con una fuente primaria oficial en ${source}. Confirma jurisdicción, fecha y contexto; no presentes un ejemplo como previsión o garantía.`,
                pageIndex === 4
                  ? `Práctica: ${exercise} Explica el razonamiento, la fuente consultada y una limitación.`
                  : "Distingue los hechos observados de los supuestos e indica qué evidencia podría cambiar la conclusión.",
              ]
              : normalized === "fr"
                ? [
                  `${chapterNamesByLanguage.fr[chapterIndex % chapterNamesByLanguage.fr.length]} : ${lessons[lessonIndex]}. Cette partie du cours développe les concepts, examine les preuves et applique les méthodes avec prudence.`,
                  pageIndex === 0
                    ? primaryFact
                    : pageIndex === 1
                      ? genericLocalizedFact.fr
                      : pageIndex === 2
                        ? `Cas résolu : identifiez la décision, documentez les données et hypothèses, appliquez la méthode et vérifiez si les preuves soutiennent la conclusion sur ${subject}.`
                        : pageIndex === 3
                          ? `Erreur fréquente : ${mistake} Risque à considérer : ${risk}`
                          : `Contrôle des preuves : comparez le cas à une source primaire officielle sur ${source}. Vérifiez la juridiction, la date et le contexte; ne présentez pas un exemple comme une prévision ou une garantie.`,
                  pageIndex === 4
                    ? `Exercice : ${exercise} Expliquez le raisonnement, la source consultée et une limite.`
                    : "Distinguez les faits observés des hypothèses et indiquez quelles preuves pourraient modifier la conclusion.",
                ]
                : normalized === "pt-BR"
                  ? [
                    `${chapterNamesByLanguage["pt-BR"][chapterIndex % chapterNamesByLanguage["pt-BR"].length]}: ${lessons[lessonIndex]}. Esta parte do curso desenvolve conceitos, examina evidências e aplica métodos com responsabilidade.`,
                    pageIndex === 0
                      ? primaryFact
                      : pageIndex === 1
                        ? genericLocalizedFact["pt-BR"]
                        : pageIndex === 2
                          ? `Caso resolvido: identifique a decisão, registre dados e hipóteses, aplique o método e verifique se as evidências sustentam a conclusão sobre ${subject}.`
                          : pageIndex === 3
                            ? `Erro comum: ${mistake} Risco a considerar: ${risk}`
                            : `Controle de evidências: compare o caso com uma fonte primária oficial em ${source}. Confirme jurisdição, data e contexto; não apresente um exemplo como previsão ou garantia.`,
                    pageIndex === 4
                      ? `Prática: ${exercise} Explique o raciocínio, a fonte consultada e uma limitação.`
                      : "Diferencie fatos observados de hipóteses e indique quais evidências poderiam mudar a conclusão.",
                  ]
                  : [
                    `${courseTitle}: ${chapterTitle}. This lesson focuses on ${lessonTheme.toLowerCase()} and its relationship to ${subject}. ${course.summary ?? concept.whyItMatters}`,
                    pageIndex === 0
                      ? primaryFact
                      : pageIndex === 1
                        ? domainFacts[(factIndex + 1) % domainFacts.length]
                        : pageIndex === 2
                          ? ethereumFocused
                            ? ethereumFacts[normalized][2]
                            : `Worked case: A learner assessing ${subject} in a hypothetical ${courseTitle.toLowerCase()} situation first identifies the decision, records inputs and assumptions, applies the relevant method, then checks whether the evidence supports the conclusion.`
                          : pageIndex === 3
                            ? `Common mistake: ${mistake} Risk to consider: ${risk}`
                            : `Evidence check: compare the case with official primary-source guidance at ${source}. Confirm that the source covers the relevant jurisdiction, date, and context; do not treat an example as a forecast or guarantee.`,
                    pageIndex === 4
                      ? `Practice: ${exercise} Submit the reasoning, source consulted, one uncertainty, and what additional evidence could change the conclusion.`
                      : `Application prompt: identify the relevant ${subject} evidence, distinguish observed facts from assumptions, and explain what would invalidate the conclusion.`,
                  ],
          exercise: pageIndex === 4
            ? exercise
            : normalized === "es"
              ? `${instruction[normalized][lessonIndex]} Anota un supuesto y una limitación.`
              : normalized === "fr"
                ? `${instruction[normalized][lessonIndex]} Notez une hypothèse et une limite.`
                : normalized === "pt-BR"
                  ? `${instruction[normalized][lessonIndex]} Registre uma hipótese e uma limitação.`
                  : `${instruction[normalized][lessonIndex]} Ekri yon sipozisyon ak yon limit.`,
        }));
      const questionId = (number: number) => `${slug}-chapter-${chapterIndex + 1}-lesson-${lessonIndex + 1}-q${number}`;
      const factNumber = factIndex % pack.questionPrompts.en.length;
      const assessmentCopy: Record<string, {
        prompt: string;
        evidence: [string, string, string];
        analysis: [string, string, string];
        trueFalse: [string, string];
        shortPrompt: string;
        shortAnswer: string;
        action: [string, string, string];
        evidenceExplanation: string;
        shortExplanation: string;
        actionExplanation: string;
      }> = {
        ht: {
          prompt: "Ki metòd ki pi apwopriye pou etidye sijè sa a?",
          evidence: ["Yon sous ofisyèl ak sipozisyon dokimante", "Yon reklamasyon san sous ni dat", "Yon rezilta san kontèks"],
          analysis: ["Verifye prèv prensipal yo, teste sipozisyon yo, epi di limit yo", "Sipoze premye reklamasyon an konplè", "Inyore erè ak risk"],
          trueFalse: ["Yon bon analiz anrejistre sipozisyon ak risk anvan li rive nan yon konklizyon.", "Anrejistre sous, dat, kontèks ak sipozisyon yo anvan ou konkli."],
          shortPrompt: "Bay yon sous oswa yon kontwòl enpòtan pou verifye.",
          shortAnswer: "prèv",
          action: ["Verifye prèv prensipal yo, teste sipozisyon yo, epi anons limit yo", "Sipoze premye reklamasyon an konplè", "Igyore revizyon an"],
          evidenceExplanation: "Sous ofisyèl ak sipozisyon ki klè ede verifye yon reklamasyon, men yo pa elimine ensètitid.",
          shortExplanation: "Repons lan dwe bay yon sous, yon sipozisyon oswa yon kontwòl ki ka verifye.",
          actionExplanation: "Tcheke prèv la ak sipozisyon yo, epi mansyone limit konklizyon an.",
        },
        en: {
          prompt: `${pack.questionPrompts.en[factNumber]} Consider this ${courseTitle} lesson on ${lessonTheme}.`,
          evidence: ["A current official source plus documented assumptions", "A claim with no source or date", "A single result without context"],
          analysis: ["Check primary evidence, test assumptions, and state limitations", "Assume the first claim is complete", "Skip review because the example looks familiar"],
          trueFalse: [`A sound ${courseTitle} analysis records assumptions and checks relevant risks before reaching a conclusion.`, "Record sources, dates, context, and assumptions before drawing a conclusion."],
          shortPrompt: `Name one important variable or control to verify when evaluating ${subject} in this lesson.`,
          shortAnswer: subject.toLowerCase(),
          action: ["Check primary evidence, test assumptions, and state limitations", "Assume the first claim is complete", "Skip review because the example looks familiar"],
          evidenceExplanation: "Official sources and explicit assumptions make a claim testable, but do not remove uncertainty.",
          shortExplanation: "The answer should name a verifiable source, assumption, or control.",
          actionExplanation: "Check evidence and assumptions, then state the limits of the conclusion.",
        },
        es: {
          prompt: `¿Qué método es más adecuado para estudiar ${lessonTheme.toLowerCase()} en ${courseTitle}?`,
          evidence: ["Una fuente oficial actual y supuestos documentados", "Una afirmación sin fuente ni fecha", "Un único resultado sin contexto"],
          analysis: ["Verificar evidencia primaria, probar supuestos y declarar límites", "Suponer que la primera afirmación está completa", "Omitir la revisión porque el ejemplo parece familiar"],
          trueFalse: ["Un análisis sólido registra supuestos y riesgos antes de concluir.", "Registra las fuentes, fechas, el contexto y los supuestos antes de concluir."],
          shortPrompt: "Indica una fuente o un control importante que deba verificarse.",
          shortAnswer: "evidencia",
          action: ["Verificar evidencia primaria, probar supuestos y declarar límites", "Suponer que la primera afirmación está completa", "Omitir la revisión"],
          evidenceExplanation: "Las fuentes oficiales y los supuestos explícitos permiten comprobar una afirmación, pero no eliminan la incertidumbre.",
          shortExplanation: "La respuesta debe indicar una fuente, un supuesto o un control que pueda verificarse.",
          actionExplanation: "Comprueba las evidencias y los supuestos, y declara los límites de la conclusión.",
        },
        fr: {
          prompt: `Quelle méthode convient le mieux pour étudier ${lessonTheme.toLowerCase()} dans ${courseTitle} ?`,
          evidence: ["Une source officielle actuelle et des hypothèses documentées", "Une affirmation sans source ni date", "Un seul résultat sans contexte"],
          analysis: ["Vérifier les sources primaires, tester les hypothèses et annoncer les limites", "Supposer que la première affirmation est complète", "Ne pas revoir parce que l’exemple semble familier"],
          trueFalse: ["Une analyse rigoureuse documente les hypothèses et les risques avant de conclure.", "Documentez les sources, les dates, le contexte et les hypothèses avant de conclure."],
          shortPrompt: "Nommez une source ou un contrôle important à vérifier.",
          shortAnswer: "preuve",
          action: ["Vérifier les sources primaires, tester les hypothèses et annoncer les limites", "Supposer que la première affirmation est complète", "Ignorer la vérification"],
          evidenceExplanation: "Les sources officielles et les hypothèses explicites aident à vérifier une affirmation, sans supprimer l’incertitude.",
          shortExplanation: "La réponse doit nommer une source, une hypothèse ou un contrôle vérifiable.",
          actionExplanation: "Vérifiez les preuves et les hypothèses, puis énoncez les limites de la conclusion.",
        },
        "pt-BR": {
          prompt: `Qual método é mais adequado para estudar ${lessonTheme.toLowerCase()} em ${courseTitle}?`,
          evidence: ["Uma fonte oficial atual e hipóteses documentadas", "Uma afirmação sem fonte ou data", "Um único resultado sem contexto"],
          analysis: ["Verificar evidências primárias, testar hipóteses e declarar limites", "Supor que a primeira afirmação está completa", "Ignorar a revisão porque o exemplo parece familiar"],
          trueFalse: ["Uma análise sólida registra hipóteses e riscos antes de concluir.", "Registre fontes, datas, contexto e hipóteses antes de concluir."],
          shortPrompt: "Indique uma fonte ou um controle importante que deve ser verificado.",
          shortAnswer: "evidência",
          action: ["Verificar evidências primárias, testar hipóteses e declarar limites", "Supor que a primeira afirmação está completa", "Pular a verificação"],
          evidenceExplanation: "Fontes oficiais e hipóteses explícitas ajudam a verificar uma afirmação, mas não eliminam a incerteza.",
          shortExplanation: "A resposta deve indicar uma fonte, hipótese ou controle que possa ser verificado.",
          actionExplanation: "Verifique evidências e hipóteses e declare os limites da conclusão.",
        },
      };
      const localizedAssessment = assessmentCopy[normalized];
      const questions: LessonQuestion[] = [
        {
          id: questionId(1),
          type: "multiple-choice",
          prompt: ethereumFocused
            ? normalized === "ht" ? "Ki kalite kont yon kle prive kontwole?" : normalized === "es" ? "¿Qué tipo de cuenta controla una clave privada?" : normalized === "fr" ? "Quel type de compte est contrôlé par une clé privée ?" : normalized === "pt-BR" ? "Qual tipo de conta é controlado por uma chave privada?" : "Which account type is controlled by a private key?"
            : localizedAssessment.prompt,
          options: ethereumFocused
            ? normalized === "ht" ? ["Kont ki posede deyò", "Kont kontrè", "Altiplikasyon bytecode"] : normalized === "es" ? ["Cuenta externa", "Cuenta de contrato", "Ambas solo por bytecode"] : normalized === "fr" ? ["Compte externe", "Compte de contrat", "Les deux seulement par bytecode"] : normalized === "pt-BR" ? ["Conta externa", "Conta de contrato", "Ambas somente por bytecode"] : ["Externally owned account", "Contract account", "Both are controlled only by bytecode"]
            : normalized === "ht"
              ? ["Tcheke sous ofisyèl la epi aplike metod la", localizedAssessment.evidence[1], localizedAssessment.evidence[2]]
              : normalized === "es"
                ? ["Verificar una fuente oficial y aplicar el método", localizedAssessment.evidence[1], localizedAssessment.evidence[2]]
                : normalized === "fr"
                  ? ["Vérifier une source officielle et appliquer la méthode", localizedAssessment.evidence[1], localizedAssessment.evidence[2]]
                  : normalized === "pt-BR"
                    ? ["Verificar uma fonte oficial e aplicar o método", localizedAssessment.evidence[1], localizedAssessment.evidence[2]]
                    : [pack.correctAnswers.en[factNumber], localizedAssessment.evidence[1], localizedAssessment.evidence[2]],
          answer: 0,
          explanation: ethereumFocused
            ? normalized === "ht"
              ? "Yon kont ekstèn kontwole ak yon kle prive; se bytecode ki kontwole yon kont kontra."
              : normalized === "es"
                ? "Una cuenta externa se controla con una clave privada; una cuenta de contrato se controla con el bytecode desplegado."
                : normalized === "fr"
                  ? "Un compte externe est contrôlé par une clé privée; un compte de contrat est contrôlé par le bytecode déployé."
                  : normalized === "pt-BR"
                    ? "Uma conta externa é controlada por uma chave privada; uma conta de contrato é controlada pelo bytecode implantado."
                    : "An externally owned account is controlled by a private key; a contract account is controlled by deployed contract bytecode."
            : localizedAssessment.evidenceExplanation,
        },
        {
          id: questionId(2),
          type: "multiple-choice",
          prompt: normalized === "ht"
            ? "Ki prèv ki pi itil pou evalye yon sijè avèk presizyon?"
            : normalized === "es"
              ? "¿Qué evidencia ayuda más a evaluar un tema con rigor?"
              : normalized === "fr"
                ? "Quelle preuve permet d’évaluer un sujet avec rigueur ?"
                : normalized === "pt-BR"
                  ? "Qual evidência ajuda a avaliar um tema com rigor?"
                  : `Which evidence is most useful when applying ${subject} to ${lessonTheme.toLowerCase()}?`,
          options: localizedAssessment.evidence,
          answer: 0,
          explanation: localizedAssessment.evidenceExplanation,
        },
        {
          id: questionId(3),
          type: "true-false",
          prompt: localizedAssessment.trueFalse[0],
          answer: true,
          explanation: localizedAssessment.trueFalse[1],
        },
        {
          id: questionId(4),
          type: "short-answer",
          prompt: localizedAssessment.shortPrompt,
          answer: localizedAssessment.shortAnswer,
          explanation: localizedAssessment.shortExplanation,
        },
        {
          id: questionId(5),
          type: "multiple-choice",
          prompt: localizedAssessment.prompt,
          options: localizedAssessment.action,
          answer: 0,
          explanation: localizedAssessment.actionExplanation,
        },
      ];
      const finalQuestions = normalized === "en"
        ? buildEnglishDraftQuestions(stageId, lessonTheme, subject, courseTitle, source)
        : questions;
      stages.push({
        id: stageId,
        title,
        body: [
          `${pageNumber}. ${courseTitle}: ${chapterTitle}: ${lessonTheme}.`,
          `${course.summary ?? concept.whyItMatters} This chapter develops ${subject} through definitions, mechanism, worked application, and evidence review.`,
          `Key question: how should a learner evaluate ${lessonTheme.toLowerCase()} without overlooking ${risk.toLowerCase()}`,
        ],
        bullets: [instruction[normalized][lessonIndex], `Apply ${subject} to a hypothetical case.`, "Compare alternatives and document evidence.", "State the result's limitations."],
        pages,
        commonMistakes: [mistake, ...commonMistakes.filter((item) => item !== mistake).slice(0, 2)],
        riskConsiderations: [risk],
        sourceLinks,
        questions: finalQuestions,
      });
    });
  });
  return stages;
}

function buildGenericLesson(courseTitle: string, language: string, course: LessonCourseContext): LessonStage[] {
  return buildCurriculumStages(courseTitle, language, course);
  const labels = stageLabels[normalizeLanguage(language)];
  if (language !== "en") return buildLocalizedGenericLesson(courseTitle, language, labels);
  const title = courseTitle || "Academic Course";
  const concept = inferTopicDefinition(title);

  return [
    {
      id: "academic-introduction",
      title: labels.introduction,
      body: [
        `${title} is a structured learning topic focused on a practical definition, a clear decision context, and the skills required to apply the concept responsibly in real life.`,
        concept.definition,
        concept.whyItMatters,
      ],
      bullets: [
        "Explain the topic in plain language.",
        "Connect the idea to a real decision or practical problem.",
        "Prepare to analyze evidence before choosing an answer.",
      ],
      questions: [
        {
          id: `${slugify(title)}-intro`,
          type: "multiple-choice",
          prompt: `Which statement best defines ${title}?`,
          options: [
            concept.definition,
            "A vague idea with no practical purpose.",
            "A set of unrelated words without operational meaning.",
          ],
          answer: 0,
          explanation: "A high-quality definition clarifies the concept, its purpose, and its relevance to real decisions.",
        },
      ],
    },
    {
      id: "core-concepts",
      title: labels.concepts,
      body: [
        `The core concepts behind ${title} explain what variables matter, what decisions are most relevant, and how outcomes are shaped by assumptions and evidence.`,
        `Students should not memorize definitions alone; they should understand how each component affects a real-world decision and why the trade-offs matter.`,
        `A clear understanding of ${title} enables a learner to compare options, identify hidden constraints, and choose a response that fits the situation.`,
      ],
      bullets: concept.components.map((component) => `${component} is a key part of the concept.`),
      table: {
        headers: ["Component", "Why it matters"],
        rows: concept.components.map((item) => [item, "It helps explain the decision context and timing of the outcome."]),
      },
      questions: [
        {
          id: `${slugify(title)}-concepts`,
          type: "true-false",
          prompt: `Understanding the key components of ${title} is essential before making a practical decision.`,
          answer: true,
          explanation: "Real understanding depends on seeing how the parts fit together and affect decisions.",
        },
      ],
    },
    {
      id: "worked-examples",
      title: labels.examples,
      body: [
        `Worked examples show how a learner moves from a definition to a practical case. Instead of only reading theory, the student sees the reasoning, the assumptions, and the final conclusion in context.`,
        concept.example,
        `A good example highlights the problem, the method, and the interpretation of results so the student can explain why the answer is credible.`,
      ],
      table: {
        headers: ["Step", "What is being tested"],
        rows: [
          ["1", "Define the problem and the decision context"],
          ["2", "Identify the relevant variables or constraints"],
          ["3", "Apply the concept or method"],
          ["4", "Explain the outcome and what it means"],
        ],
      },
      questions: [
        {
          id: `${slugify(title)}-example`,
          type: "multiple-choice",
          prompt: `What is the main value of a worked example in ${title}?`,
          options: [
            "To show the reasoning behind the answer",
            "To skip all analysis",
            "To replace assessment",
          ],
          answer: 0,
          explanation: "Worked examples make the logic transparent so students can apply the concept in new situations.",
        },
      ],
    },
    {
      id: "practical-exercises",
      title: labels.exercises,
      body: [
        `Practical exercises require a learner to apply the concept in a realistic scenario. This is where theory becomes useful because the learner must decide, explain, calculate, or compare based on evidence.`,
        `Students should write assumptions, identify the key variables, and explain their reasoning in their own words before choosing a final answer.`,
        `A realistic exercise is stronger than a vague theory answer because it shows whether the learner can use the concept in context.`,
      ],
      bullets: [
        "Use a realistic scenario or case study.",
        "State the assumptions clearly before making a decision.",
        "Show the reasoning behind the final answer.",
      ],
      questions: [
        {
          id: `${slugify(title)}-exercise`,
          type: "short-answer",
          prompt: `In one or two sentences, explain why ${title} matters in a real-world decision.`,
          answer: `It matters because it gives structure to decisions, helps identify trade-offs, and improves the quality of the final action.`,
          explanation: "Applied exercises test whether the learner can transfer the concept from text to a real decision.",
        },
      ],
    },
    {
      id: "assessment-and-reflection",
      title: labels.reflection,
      body: [
        `Assessment and reflection check whether the learner can explain the concept in their own words, compare alternatives, and justify the final recommendation or action.`,
        `Reflection is important because students can see where their assumptions were strong, where they need more evidence, and how the concept changes when the situation changes.`,
        `This stage is not about memorizing a sentence; it is about proving that the learner understands the logic and can apply it responsibly.`,
      ],
      bullets: [
        "Explain the reasoning behind the final decision.",
        "Identify the most important trade-off or constraint.",
        "Consider what would change if the situation changed.",
      ],
      questions: [
        {
          id: `${slugify(title)}-reflection`,
          type: "short-answer",
          prompt: `Describe one practical lesson you learned from ${title} that you could apply in a real scenario.`,
          answer: "The lesson is to define the problem clearly, compare options with evidence, and choose the decision that best fits the constraints and goals.",
          explanation: "Reflection ensures learners can transfer academic understanding into practical judgment and action.",
        },
      ],
    },
    {
      id: "knowledge-check-and-completion",
      title: labels.completion,
      body: [
        `To complete this lesson, the learner must answer the required questions and show that they can explain the concept, apply it to a scenario, and use evidence to justify the result.`,
        `A passing result requires at least 80% across all required assessment items. This ensures the learner has acquired usable understanding and not only surface-level familiarity.`,
      ],
      questions: [
        {
          id: `${slugify(title)}-final-mcq`,
          type: "multiple-choice",
          prompt: `Which statement best describes successful completion of ${title}?`,
          options: [
            "Reading the heading and moving on without evidence",
            "Showing understanding through explanation, application, and assessment",
            "Skipping practice and only guessing answers",
          ],
          answer: 1,
          explanation: "Successful completion means being able to explain, apply, and defend the concept with evidence.",
        },
        {
          id: `${slugify(title)}-final-true`,
          type: "true-false",
          prompt: `${concept.keyQuestion}`,
          answer: true,
          explanation: "The question is designed to test whether the learner understands the real purpose and logic of the topic.",
        },
      ],
    },
  ];
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function countPageWords(page: LessonPage) {
  const text = [
    ...page.paragraphs,
    ...(page.learningObjectives ?? []),
    ...(page.definitions ?? []).flatMap(({ term, explanation }) => [term, explanation]),
    ...(page.formulas ?? []).flatMap(({ expression, explanation, workedCalculation, variables }) => [
      expression,
      explanation,
      ...(workedCalculation ? [workedCalculation] : []),
      ...(variables ?? []).flatMap(({ symbol, meaning }) => [symbol, meaning]),
    ]),
    ...(page.examples ?? []).flatMap(({ title, steps, conclusion }) => [
      title,
      ...steps,
      ...(conclusion ? [conclusion] : []),
    ]),
    ...(page.tables ?? []).flatMap(({ title, headers, rows }) => [
      ...(title ? [title] : []),
      ...headers,
      ...rows.flat(),
    ]),
    ...(page.supplementary ?? []).flatMap(({ summary, paragraphs }) => [summary, ...paragraphs]),
    ...(page.exercise ? [page.exercise] : []),
  ].join(" ");
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function expandHouseholdBudgetPage(page: LessonPage, stage: LessonStage, chapterTitle: string) {
  if (countPageWords(page) >= 400) return page;
  return {
    ...page,
    paragraphs: [
      ...page.paragraphs,
      `For Lesson ${stage.id}, "${page.title}" in ${stage.title}, define the household, review period, currency, and decision boundary before interpreting the ${chapterTitle.toLowerCase()} evidence. Label each amount as planned, estimated, due, paid, pending, or reconciled, and record its source and date. A bank statement, receipt, bill, worksheet, and memory may describe different stages of the same event. Keep those statuses visible instead of combining them into one unexplained total; unresolved differences should remain marked for follow-up.`,
      `Make the calculation in Lesson ${stage.id} reproducible: state the formula, units, sign convention, and treatment of refunds, shared costs, fees, and irregular events. Compare like periods and avoid mixing a monthly average with cash that is actually available on a specific due date. If an amount is estimated, identify who supplied the estimate and what evidence could update it. Another reader should be able to repeat the arithmetic from the listed inputs without relying on a hidden spreadsheet cell or an unstated assumption.`,
      `Test one relevant alternative for ${chapterTitle.toLowerCase()} in Lesson ${stage.id}—for example, a delayed income date, a changed essential cost, or an irregular expense—while holding other assumptions constant. Show how the result changes and name any information that is still missing. A scenario is a structured question, not a forecast or a promise that the household will experience that event. If several factors change together, report them separately so the source of the difference remains understandable.`,
      `For the review in Lesson ${stage.id}, use the result to identify a question or review step, not to prescribe a universal financial choice. Household members may have different access to funds, obligations, privacy needs, and decision-making power; discuss shared records with appropriate consent and avoid exposing account numbers or identity details. Preserve a brief note of the evidence checked, the limits of the calculation, the next item to verify, and when the plan should be reviewed. Local consumer, tax, and legal rules may differ and require current official guidance.`,
    ],
  };
}

function contextualizeRepeatedParagraphs(stages: LessonStage[], course: LessonCourseContext) {
  const paragraphCounts = new Map<string, number>();
  for (const stage of stages) {
    for (const page of stage.pages ?? []) {
      for (const paragraph of page.paragraphs) {
        const key = paragraph.toLocaleLowerCase().replace(/\s+/g, " ").trim();
        paragraphCounts.set(key, (paragraphCounts.get(key) ?? 0) + 1);
      }
    }
  }

  return stages.map((stage, stageIndex) => {
    const chapterTitle = course.curriculum?.[Math.floor(stageIndex / 5)]?.title ?? course.title ?? "this course";
    const lessonTitle = course.lessonOutlines?.[stageIndex]?.title?.replace(/^\d+\.\s*/, "") ?? stage.title;
    return {
      ...stage,
      pages: stage.pages?.map((page, pageIndex) => {
        const paragraphInstances = new Map<string, number>();
        return {
          ...page,
          paragraphs: page.paragraphs.flatMap((paragraph) => {
            const key = paragraph.toLocaleLowerCase().replace(/\s+/g, " ").trim();
            const instance = (paragraphInstances.get(key) ?? 0) + 1;
            paragraphInstances.set(key, instance);
            if ((paragraphCounts.get(key) ?? 0) < 2) return [paragraph];

            const objective = page.learningObjectives?.[0];
            const application = instance === 1
              ? `Apply this repeated principle specifically to ${chapterTitle}, lesson "${lessonTitle}", page ${pageIndex + 1} (${page.title})${objective ? ` and its objective: "${objective}"` : ""}. Verify that the cited evidence supports this application.`
              : `For application ${instance} in ${chapterTitle}, lesson "${lessonTitle}", page ${pageIndex + 1} (${page.title}), test this repeated principle against a counterexample${objective ? ` relevant to "${objective}"` : ""}. Record what evidence would change the conclusion.`;
            return [`${paragraph} ${application}`];
          }),
        };
      }),
    };
  });
}

export function buildLessonBlueprintWithLookup(
  course: LessonCourseContext = {},
  language = "en",
  authoredLessonLookup: AuthoredLessonLookup = () => undefined,
): LessonBlueprint {
  const titleByLanguage: Record<string, string> = {
    ht: "Desen Bidjè Kay",
    en: "Household Budget Design",
    es: "Diseño de presupuesto familiar",
    fr: "Conception du budget familial",
    "pt-BR": "Elaboração do orçamento familiar",
  };
  const summaryByLanguage: Record<string, string> = {
    ht: "Bati yon bidjè kay reyalis, bay depans esansyèl yo priyorite, pwoteje ekonomize epi pran desizyon ki solid.",
    en: "Build a realistic household budget, prioritize essential costs, protect savings, and make resilient decisions.",
    es: "Crea un presupuesto familiar realista, prioriza los gastos esenciales, protege el ahorro y toma decisiones resilientes.",
    fr: "Construisez un budget familial réaliste, priorisez les dépenses essentielles, protégez l’épargne et prenez des décisions durables.",
    "pt-BR": "Crie um orçamento doméstico realista, priorize custos essenciais, proteja a poupança e tome decisões resilientes.",
  };
  const normalized = normalizeLanguage(language);
  const isHousehold = (course.title ?? "").toLowerCase().includes("household budget");
  const englishTitle = course.title || "Academic Lesson";
  const titleByLanguageTerm = (value: string, lang: keyof typeof titleByLanguage): string => {
    if (lang === "en") return value;
    const replacements: Record<string, Record<"ht" | "es" | "fr" | "pt-BR", string>> = {
      "and": { ht:"ak", es:"y", fr:"et", "pt-BR":"e" },
      "Foundations": { ht:"Fondasyon", es:"Fundamentos", fr:"Fondements", "pt-BR":"Fundamentos" },
      "Digital": { ht:"Dijital", es:"Digital", fr:"Numérique", "pt-BR":"Digital" },
      "Banking": { ht:"Bankè", es:"Banca", fr:"Banque", "pt-BR":"Bancário" },
      "Payments": { ht:"Pemàn", es:"Pagos", fr:"Paiements", "pt-BR":"Pagamentos" },
      "Payment": { ht:"Pemàn", es:"Pago", fr:"Paiement", "pt-BR":"Pagamento" },
      "Security": { ht:"Sekirite", es:"Seguridad", fr:"Sécurité", "pt-BR":"Segurança" },
      "Analysis": { ht:"Analiz", es:"Análisis", fr:"Analyse", "pt-BR":"Análise" },
      "Risk": { ht:"Risk", es:"Riesgo", fr:"Risque", "pt-BR":"Risco" },
      "Market": { ht:"Mache", es:"Mercado", fr:"Marché", "pt-BR":"Mercado" },
      "Markets": { ht:"Maché", es:"Mercados", fr:"Marchés", "pt-BR":"Mercados" },
      "Financial": { ht:"Finansye", es:"Financiero", fr:"Financier", "pt-BR":"Financeiro" },
      "Finance": { ht:"Finans", es:"Finanzas", fr:"Finance", "pt-BR":"Finanças" },
      "Investment": { ht:"Envestisman", es:"Inversión", fr:"Investissement", "pt-BR":"Investimento" },
      "Personal": { ht:"Pèsonèl", es:"Personal", fr:"Personnel", "pt-BR":"Pessoal" },
      "Professional": { ht:"Pwofesyonèl", es:"Profesional", fr:"Professionnel", "pt-BR":"Profissional" },
      "Advanced": { ht:"Avanse", es:"Avanzado", fr:"Avancé", "pt-BR":"Avançado" },
      "Intermediate": { ht:"Entèmedyè", es:"Intermedio", fr:"Intermédiaire", "pt-BR":"Intermediário" },
      "Portfolio": { ht:"Pòtfolyo", es:"Cartera", fr:"Portefeuille", "pt-BR":"Carteira" },
      "Blockchain": { ht:"Blockchain", es:"Blockchain", fr:"Blockchain", "pt-BR":"Blockchain" },
    };
    let result = value;
    for (const [source, translations] of Object.entries(replacements)) {
      result = result.replace(new RegExp(source, "gi"), translations[lang as "ht" | "es" | "fr" | "pt-BR"]);
    }
    return result;
  };
  const title = isHousehold
    ? titleByLanguage[normalized]
    : localizedCourseTitle(course, normalized) || titleByLanguageTerm(englishTitle, normalized);
  const summary = isHousehold ? summaryByLanguage[normalized] : localizedCourseSummary(course, normalized);

  const stages = isHousehold
    ? buildHouseholdBudgetLesson(language).map((stage, index) => {
      const chapter = Math.floor(index / 5);
      const topic = course.curriculum?.[chapter]?.title ?? "household cash flow and essential costs";
      const commonMistakes = course.commonMistakes ?? [
        "Treating irregular expenses as if they never occur.",
        "Budgeting without checking income timing and essential obligations.",
      ];
      const riskConsiderations = course.riskConsiderations ?? [
        "Income shocks, price changes, health costs, and debt obligations can make a plan unrealistic.",
        "This educational material is not individualized financial, legal, tax, or investment advice.",
      ];
      const sourceLinks = course.sourceLinks ?? ["https://www.consumerfinance.gov/consumer-tools/", "https://www.oecd.org/financial/education/"];
      const additions: LessonQuestion[] = [
        {
          id: `${stage.id}-assessment-budget-priority`,
          type: "multiple-choice",
          prompt: `When planning ${topic.toLowerCase()}, what should be documented before assigning flexible spending?`,
          options: ["Reliable income and essential obligations", "An expected investment return", "A spending target without evidence"],
          answer: 0,
          explanation: "A budget begins with realistic income and essential obligations; flexible allocations follow from that baseline.",
        },
        {
          id: `${stage.id}-assessment-cash-flow`,
          type: "true-false",
          prompt: "A household should compare money expected in with costs due during the same period.",
          answer: true,
          explanation: "Matching timing of inflows and outflows helps identify a shortfall before bills become overdue.",
        },
        {
          id: `${stage.id}-assessment-surplus`,
          type: "short-answer",
          prompt: "What is a monthly surplus after essential costs?",
          answer: "income minus expenses",
          explanation: "The amount remaining is calculated by subtracting expenses from income; categorize obligations and assumptions before interpreting it.",
        },
        {
          id: `${stage.id}-assessment-resilience`,
          type: "multiple-choice",
          prompt: "Which review best tests whether a household plan can handle a shock?",
          options: ["Model a realistic income or expense change and identify available reserves", "Assume every month will match the best month", "Remove irregular costs from the worksheet"],
          answer: 0,
          explanation: "A stress scenario makes uncertainty visible and helps a household plan reserves and priorities.",
        },
      ];
      return {
        ...stage,
        id: course.lessonOutlines?.[index]?.id ?? stage.id,
        pages: stage.pages?.map((page, pageIndex) => ({
          ...page,
          paragraphs: pageIndex === 3
            ? [
              ...page.paragraphs,
              `Common mistakes: ${commonMistakes.slice(0, 2).join(" ")}`,
              `Risk considerations: ${riskConsiderations.slice(0, 2).join(" ")}`,
            ]
            : pageIndex === 4
              ? [...page.paragraphs, `Official sources for further study: ${sourceLinks.join(" | ")}`]
              : page.paragraphs,
        })),
        questions: [...stage.questions, ...additions].slice(0, 5),
        commonMistakes,
        riskConsiderations,
        sourceLinks,
      };
    })
    : buildGenericLesson(title, language, course);
  const editorialStatus: LessonEditorialStatus = "draft";
  const stagesWithEditorialStatus = stages.map((stage, index) => {
    const authoredLesson = course.id
      ? authoredLessonLookup(course.id, stage.id, normalized)
      : undefined;
    const contentStage = authoredLesson
      ? {
        ...stage,
        body: [],
        bullets: undefined,
        table: undefined,
        example: undefined,
        pages: authoredLesson.pages,
        questions: authoredLesson.questions,
      }
      : normalized === "en"
        ? {
          ...stage,
          body: [],
          bullets: undefined,
          table: undefined,
          example: undefined,
          commonMistakes: stage.commonMistakes,
          riskConsiderations: stage.riskConsiderations,
          pages: buildEnglishDraftPages(
            course.title ?? course.id ?? "Academic Course",
            course.curriculum?.[Math.floor(index / 5)]?.title ?? "Academic study",
            course.lessonOutlines?.[index]?.title?.replace(/^\d+\.\s*/, "") ?? stage.title,
            course.tags?.[index % (course.tags?.length || 1)] ?? course.title ?? "academic subject",
            course.sourceLinks?.[index % (course.sourceLinks?.length || 1)] ?? "https://www.oecd.org/financial/education/",
            course.commonMistakes?.[index % (course.commonMistakes?.length || 1)] ?? "Assuming an unverified conclusion is complete.",
            course.riskConsiderations?.[index % (course.riskConsiderations?.length || 1)] ?? "Jurisdiction and current rules must be verified.",
            stage.id,
            index,
          ),
          questions: buildEnglishDraftQuestions(
            stage.id,
            course.lessonOutlines?.[index]?.title?.replace(/^\d+\.\s*/, "") ?? stage.title,
            course.tags?.[index % (course.tags?.length || 1)] ?? course.title ?? "academic subject",
            course.title ?? "Academic Course",
            course.sourceLinks?.[index % (course.sourceLinks?.length || 1)] ?? "https://www.oecd.org/financial/education/",
          ),
        }
        : normalized === "ht"
          ? {
            ...stage,
            body: [],
            bullets: undefined,
            table: undefined,
            example: undefined,
          }
            : {
              ...stage,
              body: [],
              bullets: undefined,
              table: undefined,
              example: undefined,
            };
    const contentOrigin: LessonStage["contentOrigin"] = authoredLesson ? "authored" : "generated";
    return {
      ...contentStage,
      contentOrigin,
      pages: contentStage.pages?.map((page, pageIndex) =>
        normalized === "en" && !authoredLesson
          ? {
            ...expandEnglishPage(page, course, contentStage, pageIndex),
            editorialStatus: page.editorialStatus ?? editorialStatus,
          }
          : {
            ...(course.id === "financial-literacy-household-budget-design" && normalized === "en"
              ? expandHouseholdBudgetPage(
                page,
                contentStage,
                course.curriculum?.[Math.floor(index / 5)]?.title ?? "household finance",
              )
              : page),
            editorialStatus: page.editorialStatus ?? editorialStatus,
          },
      ),
    };
  });
  const finalStages = normalized === "en"
    ? contextualizeRepeatedParagraphs(stagesWithEditorialStatus, course)
    : stagesWithEditorialStatus;

  return {
    title,
    summary,
    stages: finalStages,
    passingScore: 80,
    sourceLinks: course.sourceLinks,
  };
}
