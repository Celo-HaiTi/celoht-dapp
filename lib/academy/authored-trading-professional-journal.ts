import type { LessonPage, LessonQuestion } from "./lessons.ts";
import { marketFoundationsReferences as refs } from "./authored-market-foundations.ts";

type Lesson = {
  courseId: "trading-professional-journal";
  lessonId: string;
  language: "en";
  pages: [LessonPage, LessonPage, LessonPage, LessonPage, LessonPage];
  questions: LessonQuestion[];
};

const courseId = "trading-professional-journal";
const themes = [
  "Purpose, scope, and recordkeeping principles",
  "Pre-trade thesis and decision timestamp",
  "Orders, fills, and execution evidence",
  "Position sizing and risk record",
  "Market context and information available at decision time",
  "Costs, slippage, and execution quality",
  "Rule adherence and exception documentation",
  "Outcome attribution without hindsight bias",
  "Performance metrics and denominator choices",
  "Review cadence and corrective actions",
  "Data privacy, access, and retention boundaries",
  "Professional process manual and case review",
] as const;
const lessonTypes = ["Foundations", "Evidence and method", "Worked application", "Practical exercise", "Knowledge check"] as const;
const titles = ["Define the process record", "Capture evidence and timestamps", "Apply the journal method", "Test the record under review", "Document corrections and limits"] as const;

function page(lessonId: string, chapter: number, lesson: number, theme: string, kind: string, index: number): LessonPage {
  return {
    id: `${lessonId}-authored-page-${index + 1}-en`,
    title: titles[index],
    editorialStatus: "research_completed",
    learningObjectives: [
      `Explain ${theme.toLowerCase()} with explicit timestamps, evidence sources, and audit fields.`,
      "Separate a contemporaneous decision record from a later outcome or hindsight explanation.",
      "Build review controls for access, privacy, exceptions, corrections, and retention.",
    ],
    paragraphs: [
      `Chapter ${chapter}, ${theme}. Lesson ${lesson}, ${kind}, "${titles[index]}" begins by defining the process record and the business or learning purpose it supports. A trading journal should identify the instrument, account or portfolio scope, decision timestamp, order request, fill, position size, risk boundary, market context, and result. Each field needs a source and retention owner. A screenshot or memory is not enough when an execution, authorization, fee, or timestamp must be reconstructed.`,
      `For ${theme.toLowerCase()}, distinguish contemporaneous evidence from later explanation. The pre-trade thesis should be recorded before outcome knowledge. The order record may show quantity, side, type, time, and venue, while the execution record shows fill, price, slippage, and fees. A narrative can explain the reviewer's interpretation, but it must not rewrite or erase the original entry. Corrections should preserve the original value and record who changed it, why, and when.`,
      `The worked application should use fictional account and order records. Reconcile the pre-trade plan, order instruction, execution confirmation, position state, cost, and later close or expiry state. State the account currency and denominator used for a return or risk metric. Do not report a round-trip result from a partial fill as complete. Missing broker, venue, or market-context evidence should remain unknown rather than being inferred from a profit or loss result.`,
      `Stress testing changes one record or review condition. Compare a late, missing, duplicate, or corrected fill; a change in timezone; a revised corporate action; a partial execution; or an unavailable cost. Check that the conclusion can be reproduced by a reviewer and that the process has an exception path. A personal narrative should not replace control evidence, and an outcome should not be presented as proof that the thesis was correct.`,
      `The final record states the evidence period, assumptions, unknown fields, metric denominators, access controls, and review action. ${theme} supports process quality and may inform future controls, but it does not guarantee better performance or eliminate loss. The journal should not collect unnecessary personal data or credentials. Retention, access, exports, and deletion rules should follow the applicable organization, account, privacy, and regulatory requirements.`,
    ],
    examples: [{
      title: `Illustrative journal review: ${theme}`,
      illustrative: true,
      steps: [
        "Create a fictional pre-trade record with a timestamp and risk boundary.",
        "Attach or describe the fictional order, fill, cost, and position records.",
        "Separate the original entry from a later outcome and explanation.",
        "Introduce one missing or corrected field and show the audit trail.",
        "Document the review action and data-retention limit.",
      ],
      conclusion: "The worked review makes process evidence auditable without converting journal completeness into trading certainty.",
    }],
    exercise: `Create a five-part professional journal entry: pre-trade thesis, timestamped evidence, execution and cost, outcome, and review action. Use fictional records.`,
    references: [refs.nyseTrading, refs.nyseHistoricalData, refs.finraFrequentIntradayTrading, refs.registeredProfessionals],
  };
}

function questions(lessonId: string, chapter: number, lesson: number, theme: string): LessonQuestion[] {
  return [
    { id: `${lessonId}-q1`, type: "multiple-choice", prompt: `Which fields belong in a ${theme.toLowerCase()} record?`, options: ["Decision timestamp, instrument, plan, order or fill evidence, risk, costs, and outcome", "Only profit or loss", "Only a chart screenshot", "Only a personal opinion"], answer: "Decision timestamp, instrument, plan, order or fill evidence, risk, costs, and outcome", explanation: "An auditable record links the decision to timestamped evidence and the resulting position." },
    { id: `${lessonId}-q2`, type: "true-false", prompt: "A later favorable outcome proves the contemporaneous thesis was correct.", answer: false, explanation: "A result may occur despite an incomplete or inaccurate process. Outcome and decision quality need separate review." },
    { id: `${lessonId}-q3`, type: "multiple-choice", prompt: "How should a corrected journal field be handled?", options: ["Preserve the original, identify the change, reason, author, and time", "Delete the original silently", "Rewrite every older entry", "Only change the outcome"], answer: "Preserve the original, identify the change, reason, author, and time", explanation: "A correction trail protects evidence integrity and makes later review reproducible." },
    { id: `${lessonId}-q4`, type: "true-false", prompt: "An order instruction is the same as a completed fill.", answer: false, explanation: "An instruction is a requested action; a fill record establishes the execution quantity and terms." },
    { id: `${lessonId}-q5`, type: "multiple-choice", prompt: "Which denominator choice should be disclosed for a result?", options: ["The account, portfolio, exposure, time, or capital base used", "Only the largest gain", "Only the number of days", "Only the name of the strategy"], answer: "The account, portfolio, exposure, time, or capital base used", explanation: "The denominator determines what a return or risk metric means and should not be hidden." },
    { id: `${lessonId}-q6`, type: "short-answer", prompt: "Name one cost that a trading record should preserve.", answer: "commission", explanation: "Accept commission, spread, slippage, financing, tax, or market impact." },
    { id: `${lessonId}-q7`, type: "multiple-choice", prompt: "Why is hindsight attribution risky?", options: ["Later information can make an uncertain decision appear predictable", "Every outcome is independent", "Charts contain no evidence", "Timestamps remove uncertainty"], answer: "Later information can make an uncertain decision appear predictable", explanation: "Outcome knowledge can distort the review of what was known and decided beforehand." },
    { id: `${lessonId}-q8`, type: "true-false", prompt: "A journal may collect passwords or recovery secrets if the account is included.", answer: false, explanation: "Credentials should not be written into ordinary journal records and should be protected through authorized systems." },
    { id: `${lessonId}-q9`, type: "multiple-choice", prompt: `What should accompany Chapter ${chapter}, lesson ${lesson}?`, options: ["A corrective action, owner, review date, and evidence condition", "A promise of improved profit", "A claim that every trade was correct", "A deletion of exceptions"], answer: "A corrective action, owner, review date, and evidence condition", explanation: "A professional review turns an issue into a measurable and reviewable process action." },
    { id: `${lessonId}-q10`, type: "short-answer", prompt: "Name one data-protection boundary in a journal.", answer: "access control", explanation: "Accept access control, retention, deletion, export, or minimum-necessary collection." },
  ];
}

export const authoredTradingProfessionalJournalLessons: Lesson[] =
  themes.flatMap((theme, chapterIndex) =>
    lessonTypes.flatMap((kind, lessonIndex) => {
      const chapter = chapterIndex + 1;
      const lesson = lessonIndex + 1;
      const lessonId = `professional-trading-journal-and-operations-chapter-${chapter}-lesson-${lesson}`;
      return [{
        courseId,
        lessonId,
        language: "en" as const,
        pages: [
          page(lessonId, chapter, lesson, theme, kind, 0),
          page(lessonId, chapter, lesson, theme, kind, 1),
          page(lessonId, chapter, lesson, theme, kind, 2),
          page(lessonId, chapter, lesson, theme, kind, 3),
          page(lessonId, chapter, lesson, theme, kind, 4),
        ],
        questions: questions(lessonId, chapter, lesson, theme),
      }];
    }),
  );
