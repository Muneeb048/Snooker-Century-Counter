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
