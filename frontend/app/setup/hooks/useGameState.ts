"use client";

import { useState, useCallback } from "react";
import { Player, Shot, CompletedBreak, AppScreen, Ball } from "../types";
import { generateId } from "@/app/constants";
import {
  playBallClick,
  playUndo,
  playEndBreak,
  playCenturyCelebration,
} from "@/app/sounds";

export function useGameState() {
  const [screen, setScreen] = useState<AppScreen>("setup");
  const [players, setPlayers] = useState<Player[]>([]);
  const [activePlayerId, setActivePlayerId] = useState<string>("");
  const [newPlayerName, setNewPlayerName] = useState("");
  const [showCelebration, setShowCelebration] = useState(false);
  const [celebrationPlayer, setCelebrationPlayer] = useState("");
  const [celebrationScore, setCelebrationScore] = useState(0);
  const [clickedBall, setClickedBall] = useState<number | null>(null);
  const [scoreFlash, setScoreFlash] = useState(false);

  const activePlayer = players.find((p) => p.id === activePlayerId);

  // ─── Setup Actions ───
  const addPlayer = useCallback(() => {
    const trimmed = newPlayerName.trim();
    if (!trimmed) return;
    const player: Player = {
      id: generateId(),
      name: trimmed,
      totalScore: 0,
      currentBreak: 0,
      shotHistory: [],
      completedBreaks: [],
      highestBreak: 0,
    };
    setPlayers((prev) => [...prev, player]);
    setNewPlayerName("");
  }, [newPlayerName]);

  const removePlayer = useCallback((id: string) => {
    setPlayers((prev) => prev.filter((p) => p.id !== id));
  }, []);

  const startMatch = useCallback(() => {
    if (players.length < 1) return;
    setActivePlayerId(players[0].id);
    setScreen("game");
  }, [players]);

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

  const undoLastShot = useCallback(() => {
    if (!activePlayerId) return;
    const player = players.find((p) => p.id === activePlayerId);
    if (!player || player.shotHistory.length === 0) return;
    playUndo();
    setPlayers((prev) =>
      prev.map((p) => {
        if (p.id !== activePlayerId) return p;
        const [lastShot, ...rest] = p.shotHistory;
        return {
          ...p,
          currentBreak: Math.max(0, p.currentBreak - lastShot.value),
          shotHistory: rest,
        };
      })
    );
  }, [activePlayerId, players]);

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
    setScreen("setup");
    setNewPlayerName("");
  }, []);

  const dismissCelebration = useCallback(() => {
    setShowCelebration(false);
  }, []);

  return {
    // State
    screen,
    setScreen,
    players,
    activePlayerId,
    activePlayer,
    newPlayerName,
    setNewPlayerName,
    showCelebration,
    celebrationPlayer,
    celebrationScore,
    clickedBall,
    scoreFlash,

    // Actions
    addPlayer,
    removePlayer,
    startMatch,
    addShot,
    undoLastShot,
    endBreak,
    switchPlayer,
    resetGame,
    dismissCelebration,
  };
}
