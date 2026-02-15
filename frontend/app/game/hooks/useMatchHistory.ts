"use client";

import { useState, useCallback } from "react";
import { MatchData } from "../types";
import { API_URL } from "@/app/constants";
import { Player } from "../types";

export function useMatchHistory() {
  const [savingMatch, setSavingMatch] = useState(false);

  const saveMatch = useCallback(async (players: Player[]) => {
    setSavingMatch(true);
    try {
      const updatedPlayers = players.map((p) => {
        if (p.currentBreak > 0) {
          return {
            ...p,
            totalScore: p.totalScore + p.currentBreak,
            currentBreak: 0,
            highestBreak: Math.max(p.highestBreak, p.currentBreak),
          };
        }
        return p;
      });

      const winner = updatedPlayers.reduce((a, b) =>
        a.totalScore >= b.totalScore ? a : b
      );

      const matchData = {
        players: updatedPlayers.map((p) => ({
          name: p.name,
          totalScore: p.totalScore,
          highestBreak: p.highestBreak,
          breaks: p.completedBreaks.map((b) => ({
            score: b.score,
            isCentury: b.isCentury,
          })),
        })),
        winner: winner.name,
        date: new Date().toISOString(),
      };

      const res = await fetch(`${API_URL}/matches`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(matchData),
      });

      if (!res.ok) throw new Error("Failed to save");
      alert("Match saved successfully!");
    } catch {
      alert("Failed to save match. Is the backend running?");
    } finally {
      setSavingMatch(false);
    }
  }, []);

  return {
    savingMatch,
    saveMatch,
  };
}
