export type StudyMode = "Concept" | "Question" | "Practice";

export interface StudyCard {
  id: string;
  mode: StudyMode;
  title: string;
  category: string;
  difficulty: "Core" | "Advanced";
  summary: string;
  whyItMatters: string;
  fundamentals: string[];
  interviewQuestion: string;
  solution: string[];
  prompts: string[];
}

export interface PrepContentResponse {
  cards: StudyCard[];
  generatedAt: string;
}
