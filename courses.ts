export type CourseLevel = "Beginner" | "Intermediate" | "Advanced" | "Professional";
export type CoursePublicationStatus = "draft" | "in_review" | "translation_pending" | "approved" | "published" | "archived";

export type AcademySchool = {
  id: string;
  title: string;
  description: string;
  focus: string[];
  courses: string[];
};

export type CourseTranslationStatus = "ht" | "en" | "es" | "fr" | "pt-BR";

export type Course = {
  id: string;
  title: string;
  pillar: "education";
  schoolId: string;
  program: string;
  summary: string;
  description: string;
  objectives: string[];
  learningObjectives: string[];
  prerequisites: string[];
  syllabus: string[];
  modules: string[];
  chapters: string[];
  practicalExercises: string[];
  caseStudies: string[];
  homework: string[];
  knowledgeChecks: string[];
  moduleExaminations: string[];
  finalExamination: string;
  finalProject?: string;
  grading: string[];
  interactiveTools: string[];
  durationMinutes: number;
  language: "Haitian Creole";
  level: CourseLevel;
  tags: string[];
  certificateEligible: boolean;
  publicationStatus: CoursePublicationStatus;
  translations: CourseTranslationStatus[];
};

const householdBudget: Course = {
  id: "financial-literacy-household-budget-design",
  title: "Household Budget Design",
  pillar: "education",
  schoolId: "financial-literacy",
  program: "Financial Literacy",
  summary: "Build a realistic household budget, prioritize essential costs, protect savings, and make resilient decisions.",
  description: "A written, applied course covering cash flow, fixed and variable costs, reserves, debt pressure, scenario planning, and budget review.",
  objectives: [
    "Explain a household budget and distinguish income, essential spending, discretionary spending, and savings.",
    "Calculate a monthly surplus or shortfall and test the result under changing assumptions.",
    "Create a prioritized allocation plan for essential needs, emergency reserves, debt, and goals.",
  ],
  learningObjectives: [
    "Understand income and expense planning.",
    "Calculate and interpret monthly cash flow.",
    "Apply a reserve target and a realistic debt-priority rule.",
  ],
  prerequisites: ["No prior course is required."],
  syllabus: [
    "The purpose and structure of household budgets.",
    "Income classification and expense identification.",
    "Priority-setting, reserves, and debt obligations.",
    "Worked examples and applied problem solving.",
    "Knowledge review, module assessment, and final examination.",
  ],
  modules: [
    "Academic introduction",
    "Core concepts",
    "Worked examples",
    "Practical exercises",
    "Assessment and reflection",
  ],
  chapters: [
    "1. Academic introduction",
    "2. Core concepts",
    "3. Worked examples",
    "4. Practical exercises",
    "5. Assessment and reflection",
  ],
  practicalExercises: [
    "Create a monthly household budget from a supplied income and expense scenario.",
    "Calculate a surplus, evaluate the reserve gap, and make a justified allocation recommendation.",
    "Redesign the budget after a 15% income decrease.",
  ],
  caseStudies: [
    "A household balancing rent, food, irregular medical costs, and high-interest debt.",
    "A family establishing a reserve fund without eliminating essential education or health spending.",
  ],
  homework: [
    "Submit a written monthly budget and explain every major trade-off.",
    "Complete a revised budget for an income-loss scenario.",
  ],
  knowledgeChecks: [
    "Multiple-choice questions on priority and expense classification.",
    "Numerical calculations for income, expense, and surplus.",
    "Short written reflection with a rubric.",
  ],
  moduleExaminations: [
    "A graded knowledge check with a randomized eligible question set.",
  ],
  finalExamination: "A comprehensive examination covering concepts, calculations, scenario analysis, and financial trade-offs.",
  finalProject: "Prepare and defend a household budget for a realistic 12-month scenario.",
  grading: [
    "Practical exercises: 30%",
    "Module examination: 30%",
    "Final examination: 40%",
  ],
  interactiveTools: [
    "Budget allocation worksheet",
    "Income-loss scenario calculator",
  ],
  durationMinutes: 180,
  language: "Haitian Creole",
  level: "Beginner",
  tags: ["household finance", "budgeting", "savings", "cash flow"],
  certificateEligible: true,
  publicationStatus: "in_review",
  translations: ["ht", "en", "es", "fr", "pt-BR"],
};

export const academySchools: AcademySchool[] = [
  {
    id: "financial-literacy",
    title: "School of Financial Literacy",
    description: "Personal money management, household budgeting, savings habits, debt literacy, and financial decision-making.",
    focus: ["Budgeting", "Savings", "Cash flow"],
    courses: [householdBudget.id],
  },
];

export const courses: Course[] = [householdBudget];
export const academyCourseCount = courses.length;
export const academyAdditionalCourses = 0;
export const academyAdditionalModules = 0;
export const academyModuleCount = courses.reduce((total, course) => total + course.modules.length, 0);
