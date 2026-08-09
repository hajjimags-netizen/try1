export interface HistoryItem {
  id: string;
  expression: string;
  result: string;
  timestamp: Date;
}

export type Operation = '+' | '-' | '×' | '÷' | '^' | null;

export type CalcMode = 'standard' | 'scientific';
