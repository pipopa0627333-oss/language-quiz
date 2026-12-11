export type QuizItem = {
  question: string;
  options: string[];
  answerIndex: number;
  explanation: string;
};
 
export type Language = {
  slug: string;
  name: string;
  tagline: string;
  typing: "静的型付け" | "動的型付け";
  runsOn: string;
  fileExt: string;
  usage: string[];
  points: string[];
  helloWorld: string;
  quizzes: QuizItem[];
};
 
export type Progress = Record<string, number>;
