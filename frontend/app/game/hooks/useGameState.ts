"use client";

import { useState, useCallback } from "react";
import { Player, Shot, CompletedBreak, Ball } from "../types";
import { generateId } from "@/app/constants";
import {
  playBallClick,
  playUndo,
  playEndBreak,
  playCenturyCelebration,
} from "@/app/sounds";

export function useGameState() {
  const [players, setPlayers] = useState<Player[]>([]);
  const [activePlayerId, setActivePlayerId] = useState<string>("");
  const [showCelebration, setShowCelebration] = useState(false);
  const [celebrationPlayer, setCelebrationPlayer] = useState("");
  const [celebrationScore, setCelebrationScore] = useState(0);
  const [clickedBall, setClickedBall] = useState<number | null>(null);
  const [scoreFlash, setScoreFlash] = useState(false);

  const activePlayer = players.find((p) => p.id === activePlayerId);

  // ─── Game Actions ───
  const addShot = useCallback(
    (ball: Ball) => {
      if (!activePlayerId) return;
      playBallClick(ball.value);
      setClickedBall(ball.value);
      setTimeout(() => setClickedBall(null), 350);
      setScoreFlash(true);
      setTimeout(() => setScoreFlash(false), 400);
      setPlayers((prev) =>
        prev.map((p) => {
          if (p.id !== activePlayerId) return p;
          const shot: Shot = {
            ballName: ball.name,
            value: ball.value,
            color: ball.color,
          };
          return {
            ...p,
            currentBreak: p.currentBreak + ball.value,
            shotHistory: [shot, ...p.shotHistory].slice(0, 5),
          };
        })
      );
    },
    [activePlayerId]
  );

  const deductPoints = useCallback(
    (points: number) => {
      if (!activePlayerId) return;
      playUndo();
      setPlayers((prev) =>
        prev.map((p) => {
          if (p.id !== activePlayerId) return p;
          const shot: Shot = {
            ballName: `Foul (-${points})`,
            value: -points,
            color: "#cc2936",
          };
          return {
            ...p,
            currentBreak: p.currentBreak - points,
            shotHistory: [shot, ...p.shotHistory].slice(0, 5),
          };
        })
      );
    },
    [activePlayerId]
  );

  const addRedTen = useCallback(() => {
    if (!activePlayerId) return;
    playBallClick(10);
    setClickedBall(10);
    setTimeout(() => setClickedBall(null), 350);
    setScoreFlash(true);
    setTimeout(() => setScoreFlash(false), 400);
    setPlayers((prev) =>
      prev.map((p) => {
        if (p.id !== activePlayerId) return p;
        const shot: Shot = {
          ballName: "Red (10)",
          value: 10,
          color: "#cc2936",
        };
        return {
          ...p,
          currentBreak: p.currentBreak + 10,
          shotHistory: [shot, ...p.shotHistory].slice(0, 5),
        };
      })
    );
  }, [activePlayerId]);

  const deductRedTen = useCallback(() => {
    if (!activePlayerId) return;
    playUndo();
    setPlayers((prev) =>
      prev.map((p) => {
        if (p.id !== activePlayerId) return p;
        const shot: Shot = {
          ballName: "Red (-10)",
          value: -10,
          color: "#cc2936",
        };
        return {
          ...p,
          currentBreak: p.currentBreak - 10,
          shotHistory: [shot, ...p.shotHistory].slice(0, 5),
        };
      })
    );
  }, [activePlayerId]);

  const endBreak = useCallback(() => {
    if (!activePlayerId) return;
    const player = players.find((p) => p.id === activePlayerId);
    if (!player || player.currentBreak === 0) return;
    playEndBreak();
    const breakScore = player.currentBreak;
    const isCentury = breakScore >= 100;

    if (isCentury) {
      setCelebrationPlayer(player.name);
      setCelebrationScore(breakScore);
      setShowCelebration(true);
      playCenturyCelebration();
      setTimeout(() => setShowCelebration(false), 4000);
    }

    const completedBreak: CompletedBreak = {
      id: generateId(),
      score: breakScore,
      shots: [...player.shotHistory].reverse(),
      isCentury,
    };

    setPlayers((prev) =>
      prev.map((p) => {
        if (p.id !== activePlayerId) return p;
        return {
          ...p,
          totalScore: p.totalScore + breakScore,
          currentBreak: 0,
          shotHistory: [],
          completedBreaks: [completedBreak, ...p.completedBreaks],
          highestBreak: Math.max(p.highestBreak, breakScore),
        };
      })
    );
  }, [activePlayerId, players]);

  const switchPlayer = useCallback(
    (id: string) => {
      const current = players.find((p) => p.id === activePlayerId);
      if (current && current.currentBreak > 0) endBreak();
      setActivePlayerId(id);
    },
    [activePlayerId, players, endBreak]
  );

  const resetGame = useCallback(() => {
    setPlayers([]);
    setActivePlayerId("");
  }, []);

  const dismissCelebration = useCallback(() => {
    setShowCelebration(false);
  }, []);

  const setPlayersState = useCallback((newPlayers: Player[]) => {
    setPlayers(newPlayers);
  }, []);

  const setActivePlayerIdState = useCallback((id: string) => {
    setActivePlayerId(id);
  }, []);

  return {
    // State
    players,
    activePlayerId,
    activePlayer,
    showCelebration,
    celebrationPlayer,
    celebrationScore,
    clickedBall,
    scoreFlash,

    // Actions
    addShot,
    deductPoints,
    addRedTen,
    deductRedTen,
    endBreak,
    switchPlayer,
    resetGame,
    dismissCelebration,
    setPlayersState,
    setActivePlayerIdState,
  };
}
