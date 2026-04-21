export interface RubricCriterion {
  id: number;
  title: string;
  beginnerDesc: string;
  preInterDesc: string;
  interDesc: string;
}

export type ScoreRange = 'Beginner' | 'Pre-Intermediate' | 'Intermediate';

export interface EvaluationState {
  scores: Record<number, number>;
  visualizingObservations: Record<string, number>;
  structuralObservations: Record<string, number>;
  descriptiveObservations: Record<string, number>;
  snapshotObservations: Record<string, number>;
  comments: string;
  studentName: string;
  evaluatorName: string;
}

export interface SavedEvaluation {
  id: string;
  timestamp: string;
  state: EvaluationState;
  totalScore: number;
  level: string;
}

export interface SightWordsTest {
  id: number;
  title: string;
  words: string[];
  exercises: {
    type: 'sentence' | 'definition' | 'story' | 'situation';
    prompt: string;
  }[];
}

export interface SightWordsLevel {
  level: number;
  title: string;
  focus: string;
  impact: string;
  tests: SightWordsTest[];
}
