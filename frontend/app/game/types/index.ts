export interface Shot {
  ballName: string;
  value: number;
  color: string;
}

export interface CompletedBreak {
  id: string;
  score: number;
  shots: Shot[];
  isCentury: boolean;
}

export interface Player {
  id: string;
  name: string;
  totalScore: number;
  currentBreak: number;
  shotHistory: Shot[];
  completedBreaks: CompletedBreak[];
  highestBreak: number;
}

export interface Ball {
  name: string;
  value: number;
  cssClass: string;
  color: string;
}

export interface MatchPlayerData {
  name: string;
  totalScore: number;
  highestBreak: number;
  breaks: { score: number; isCentury: boolean }[];
}

export interface MatchData {
  _id?: string;
  players: MatchPlayerData[];
  winner: string;
  date: string;
}
