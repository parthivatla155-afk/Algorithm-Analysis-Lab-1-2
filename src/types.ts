export type Language = 'c' | 'java' | 'python';

export interface CodeSnippets {
  c: string;
  java: string;
  python: string;
}

export interface TestCase {
  id: string;
  input: string;
  expected: string;
  note: string;
}

export interface ComplexityEntry {
  caseLabel: string;
  value: string;
  reason: string;
}

export interface ProblemSolution {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  co: string;
  ll: string;
  constraints: string[];
  idea: string;
  algorithmSteps: string[];
  timeComplexities: ComplexityEntry[];
  spaceComplexity: {
    value: string;
    reason: string;
  };
  recurrence?: string;
  baseCase?: string;
  code: CodeSnippets;
  testCases: TestCase[];
  sampleOutput: string;
  notes?: string[];
}

export interface CourseOutcome {
  code: string;
  description: string;
}

export interface TheoryPoint {
  title: string;
  summary: string;
  detail: string;
  example: string;
}

export interface ComparisonRow {
  problem: string;
  experiment: string;
  iterTime: string;
  iterSpace: string;
  recTime: string;
  recSpace: string;
  recurrence: string;
  verdict: string;
}

export interface HanoiMove {
  step: number;
  disk: number;
  from: number;
  to: number;
  rods: [number[], number[], number[]];
}
