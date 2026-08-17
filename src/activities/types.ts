export interface VocabWord {
  id: string;
  word: string;
  emoji: string | null;
  definition: string;
  sortOrder: number;
}

export type QuestionType = "MULTIPLE_CHOICE" | "TRUE_FALSE";

export interface QuizQuestionData {
  id: string;
  type: QuestionType;
  prompt: string;
  options: string[] | null;
  answerIndex: number | null;
  answerBoolean: boolean | null;
  explanation: string | null;
  sortOrder: number;
}

export interface QuizData {
  id: string;
  title: string;
  instructions: string | null;
  sortOrder: number;
  questions: QuizQuestionData[];
}
