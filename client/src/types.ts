export interface PollData {
  type: 'concept-clarifier' | 'strategy-board' | 'matching-game';
  question: string;
  options?: string[];
  buckets?: string[];
  columnA?: string[];
  columnB?: string[];
  correctAnswer?: string;
}

export interface StepContent {
  title: string;
  definition: string;
  keyPlayers?: string[];
  note?: string;
  dv360Note?: string;
  cdnNote?: string;
  transactionTypes?: Record<string, string>;
  pollData?: PollData;
}