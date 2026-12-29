export type Language = "id" | "en";

export type BilingualText = {
  en: string;
  id: string;
};

export type WorkedExample = {
  title: BilingualText;
  problem: BilingualText;
  steps: BilingualText[];
  answer: BilingualText;
};

type QuestionBase = {
  id: string;
  prompt: BilingualText;
  explanation: BilingualText;
};

export type MultipleChoiceQuestion = QuestionBase & {
  type: "mcq";
  choices: { id: string; text: BilingualText }[];
  answer: string;
};

export type ShortAnswerQuestion = QuestionBase & {
  type: "short";
  answer: string;
  tolerance?: number;
};

export type TrueFalseQuestion = QuestionBase & {
  type: "true-false";
  answer: boolean;
};

export type EssayQuestion = QuestionBase & {
  type: "essay";
  answer: BilingualText;
  steps: BilingualText[];
};

export type PracticeQuestion =
  | MultipleChoiceQuestion
  | ShortAnswerQuestion
  | TrueFalseQuestion
  | EssayQuestion;

export type Subchapter = {
  slug: string;
  number: string;
  title: BilingualText;
  summary: BilingualText;
  vocabulary: BilingualText[];
  concepts: BilingualText[];
  mustKnow: BilingualText[];
  formulas: BilingualText[];
  examples: WorkedExample[];
  questions: PracticeQuestion[];
};

export type Chapter = {
  slug: string;
  number: number;
  title: BilingualText;
  subchapters: Subchapter[];
  available: boolean;
};
