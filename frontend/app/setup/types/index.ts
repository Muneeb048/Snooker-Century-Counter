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

export type AppScreen = "setup" | "game" | "history";

export interface Ball {
  name: string;
  value: number;
  cssClass: string;
  color: string;
}
