export type ResourceKind =
  | "Guideline"
  | "Paper"
  | "Book"
  | "Atlas"
  | "Video"
  | "Tool"
  | "Standard"
  | "Course";

export interface Resource {
  label: string;
  url?: string;
  kind: ResourceKind;
  note?: string;
  verified?: "V" | "P" | "D";
}

export interface FigureRef {
  id: string;
  caption: string;
}

export interface Unit {
  id: string;
  module: number;
  title: string;
  minutes: number;
  body: string[];
  keyPoints: string[];
  traps: string[];
  resources: Resource[];
  figures?: FigureRef[];
}

export interface Module {
  number: number;
  title: string;
  quarter: number;
  blurb: string;
  units: Unit[];
}

export interface QuizQuestion {
  id: string;
  module: number;
  level: "Core" | "Advanced" | "Board";
  stem: string;
  options: string[];
  answer: number;
  explanation: string;
  source: string;
}

export interface CaseStep {
  prompt: string;
  options: { label: string; detail: string }[];
  answer: number;
  teaching: string;
}

export interface SignoutCase {
  id: string;
  title: string;
  subtitle: string;
  difficulty: "Core" | "Advanced" | "Board";
  vignette: string[];
  initial: { label: string; findings: string }[];
  steps: CaseStep[];
  finalDifferential: string[];
  synthesis: string[];
  pearls: string[];
}
