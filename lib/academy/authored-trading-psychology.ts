import type { LessonPage, LessonQuestion } from "./lessons.ts";
import { marketFoundationsReferences as marketReferences } from "./authored-market-foundations.ts";

type AuthoredTradingPsychologyLesson = {
  courseId: "trading-psychology";
  lessonId: string;
  language: "en";
  pages: [LessonPage, LessonPage, LessonPage, LessonPage, LessonPage];
  questions: LessonQuestion[];
};

const courseId = "trading-psychology";
const chapterThemes = [
  "Decision quality under uncertainty",
  "Probability, outcomes, and process evaluation",
  "Loss aversion and disposition effects",
  "Overconfidence, confirmation, and attention biases",
  "Emotional triggers and observable behaviors",
  "Pre-trade plans and decision rules",
  "Routines, breaks, and cognitive load",
  "Journaling decisions without hindsight distortion",
  "Loss sequences and risk-taking behavior",
  "Feedback, attribution, and performance review",
  "Ethics, wellbeing, and limits of self-control",
  "Personal decision-process improvement plan",
] as const;

const lessonTypes = ["Foundations", "Behavioral evidence", "Worked application", "Practical exercise", "Knowledge check"] as const;
const pageTitles = ["Define the decision process", "Record evidence and context", "Apply a worked review", "Test the behavior", "Document improvements and boundaries"] as const;

function makePage(lessonId: string, chapter: number, lesson: number, theme: string, lessonType: string, pageIndex: number): LessonPage {
  const title = pageTitles[pageIndex];
  return {
    id: `${lessonId}-authored-page-${pageIndex + 1}-en`,
    title,
    editorialStatus: "research_completed",
    learningObjectives: [
      `Explain ${theme.toLowerCase()} as a decision process rather than a personality trait.`,
      "Separate an outcome from the quality of the evidence and rule used beforehand.",
      "Design observable controls that respect wellbeing, consent, and financial limits.",
    ],
    paragraphs: [
      `Chapter ${chapter}, ${theme}. Lesson ${lesson}, ${lessonType}, begins with "${title}" by identifying the decision, the available evidence, the time available, and the control being assessed. A psychological reaction is not proved by a negative outcome, and a successful outcome does not prove the process was sound. For example, a rushed decision may happen to produce a gain, but the gain does not remove the execution risk or the process failure. The learner should evaluate the decision using the information available at the time.`,
      `For ${theme.toLowerCase()}, record observable behavior and avoid diagnosing an internal state from limited evidence. Distinguish a checkable event, such as overriding a written rule or skipping review, from an explanation, such as fear or confidence. Explanations may be hypotheses, not findings. Include the pre-decision plan, time pressure, fatigue, information source, emotional trigger, and whether a different option was considered. This context helps another reader test whether the behavior repeated or was isolated.`,
      `The worked application for ${lessonType.toLowerCase()} should compare process inputs with outcomes without hindsight reconstruction. Write the plan before revealing later prices or results. Mark each assumption and unknown, including whether the market data, fill, costs, and account limits were verified. Score or classify process adherence separately from profit or loss. A process may receive a high adherence score despite an adverse outcome; that result can inform risk control, not guarantee improved future performance.`,
      `Stress-test the conclusion by changing one context factor. Consider shorter or longer time windows, different workload, market uncertainty, sleep, liquidity, a loss sequence, or an interruption. Check whether the proposed control would remain observable, voluntary, and useful. Controls that depend on self-confidence or suppress a safety concern may fail. Avoid measures that conceal limits or create pressure to continue; appropriate controls can include a break, delayed entry, reduced exposure, or stopping for the day.`,
      `The final record for "${title.toLowerCase()}" should state what was observed, what was inferred, what data was missing, and what follow-up action is appropriate. ${theme} is a topic for general decision education, not a diagnosis or individualized medical, psychological, or financial advice. If distress, compulsion, or harm is involved, wellbeing and qualified support take priority over continuing a trading routine. The conclusion should recommend review and safeguards, not claim that discipline eliminates loss or converts uncertainty into certainty.`,
    ],
    examples: [{
      title: `Illustrative decision review: ${theme}`,
      illustrative: true,
      steps: [
        "Define the fictional decision and the evidence available before it.",
        "Write the planned rule and identify the decision trigger.",
        "Record the outcome separately from process adherence.",
        "Change one stressor and test whether the control remains effective.",
        "Document the boundary and any wellbeing or risk concern.",
      ],
      conclusion: "The example evaluates the process without diagnosing the person or converting an outcome into proof.",
    }],
    exercise: `Write a five-part decision journal: pre-decision plan, available evidence, observable behavior, outcome, and review. Use a fictional case and no personal diagnosis.`,
    references: [marketReferences.registeredProfessionals, marketReferences.finraFrequentIntradayTrading, marketReferences.finraAbout],
  };
}

function makeQuestions(lessonId: string, chapter: number, lesson: number, theme: string): LessonQuestion[] {
  return [
    { id: `${lessonId}-q1`, type: "multiple-choice", prompt: `What is the safest starting point for ${theme.toLowerCase()}?`, options: ["A written decision, evidence available beforehand, and observable behavior", "A personality diagnosis", "The final profit or loss", "A market headline"], answer: "A written decision, evidence available beforehand, and observable behavior", explanation: "Process review begins with the decision context and evidence, not hindsight or diagnosis." },
    { id: `${lessonId}-q2`, type: "true-false", prompt: "A profitable outcome proves that the decision process was sound.", answer: false, explanation: "An outcome can differ from process quality because uncertainty and risk remain outside the decision." },
    { id: `${lessonId}-q3`, type: "multiple-choice", prompt: "What should a journal separate?", options: ["Plan, evidence, behavior, outcome, and follow-up", "Only emotion and profit", "Only a gain or loss", "Only a market forecast"], answer: "Plan, evidence, behavior, outcome, and follow-up", explanation: "Separate fields keep observable evidence distinct from inference and hindsight." },
    { id: `${lessonId}-q4`, type: "true-false", prompt: "An explanation of fear can be treated as a confirmed diagnosis.", answer: false, explanation: "The context may support a hypothesis, but it is not a clinical finding without appropriate evidence." },
    { id: `${lessonId}-q5`, type: "multiple-choice", prompt: "Which control is observable and reviewable?", options: ["Stopping after a prewritten decision limit", "Trying to be more confident", "Ignoring stress", "Never changing a plan"], answer: "Stopping after a prewritten decision limit", explanation: "A documented limit can be checked and paired with a clear exception process." },
    { id: `${lessonId}-q6`, type: "short-answer", prompt: "Name one context factor that can change decision quality.", answer: "sleep", explanation: "Accept fatigue, stress, time pressure, workload, loss sequence, or liquidity." },
    { id: `${lessonId}-q7`, type: "multiple-choice", prompt: "Why should process review avoid hindsight reconstruction?", options: ["Later outcomes can falsely make a pre-decision action look obvious", "Market data is never available", "Profit is not measurable", "Rules should be secret"], answer: "Later outcomes can falsely make a pre-decision action look obvious", explanation: "Hindsight can make uncertain choices appear predictable and bias review of the original plan." },
    { id: `${lessonId}-q8`, type: "true-false", prompt: "A wellbeing concern should be subordinated to a trading routine.", answer: false, explanation: "Wellbeing and safety take priority over continuing speculative activity." },
    { id: `${lessonId}-q9`, type: "multiple-choice", prompt: `What is appropriate for Chapter ${chapter}, lesson ${lesson}?`, options: ["A limited improvement action with safeguards and a review date", "A guarantee against future loss", "A personal diagnosis", "A requirement to ignore limits"], answer: "A limited improvement action with safeguards and a review date", explanation: "Small, observable changes can be tested while preserving uncertainty and wellbeing." },
    { id: `${lessonId}-q10`, type: "short-answer", prompt: "Name one item that should remain separate from the trading result.", answer: "decision quality", explanation: "Accept process adherence, evidence quality, emotions, unknowns, or risk controls." },
  ];
}

export const authoredTradingPsychologyLessons: AuthoredTradingPsychologyLesson[] =
  chapterThemes.flatMap((theme, chapterIndex) =>
    lessonTypes.flatMap((lessonType, lessonIndex) => {
      const chapter = chapterIndex + 1;
      const lesson = lessonIndex + 1;
      const lessonId = `trading-psychology-and-decision-discipline-chapter-${chapter}-lesson-${lesson}`;
      return [{
        courseId,
        lessonId,
        language: "en" as const,
        pages: [
          makePage(lessonId, chapter, lesson, theme, lessonType, 0),
          makePage(lessonId, chapter, lesson, theme, lessonType, 1),
          makePage(lessonId, chapter, lesson, theme, lessonType, 2),
          makePage(lessonId, chapter, lesson, theme, lessonType, 3),
          makePage(lessonId, chapter, lesson, theme, lessonType, 4),
        ],
        questions: makeQuestions(lessonId, chapter, lesson, theme),
      }];
    }),
  );
