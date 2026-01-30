export type Mode = 
  | 'career'
  | 'business'
  | 'collab'
  | 'investing'
  | 'fun';

export interface Connection {
  fullName: string;
  company?: string;
  position?: string;
  profileUrl?: string;
  connectedOn?: Date | null;
}

export interface ScoredConnection extends Connection {
  score: number;
  influenceScore: number;
  modeFitScore: number;
  freshnessScore: number;
  matchedKeywords: string[];
}

export interface AnalysisResult {
  winner: ScoredConnection;
  topFive: ScoredConnection[];
  totalConnections: number;
}
