export type Subject = '국어' | '영어' | '수학' | '과학' | '역사';

export interface AnalysisResult {
  topic: string;
  conceptSummary: string;
  similarProblems: Problem[];
  fillInTheBlank: FillInTheBlankProblem[];
}

export interface Problem {
  number: number;
  question: string;
  options?: string[];
  answer: string;
  explanation: string;
}

export interface FillInTheBlankProblem {
  number: number;
  sentence: string;
  answer: string;
}
