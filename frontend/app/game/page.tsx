"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { useGameState } from "./hooks/useGameState";
import { useMatchHistory } from "./hooks/useMatchHistory";
import GameScreen from "./components/GameScreen";

export default function GamePage() {
  const router = useRouter();
  const {
    players,
    activePlayerId,
    activePlayer,
    clickedBall,
    scoreFlash,
    showCelebration,
    celebrationPlayer,
    celebrationScore,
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
  } = useGameState();
  const history = useMatchHistory();
  const initialized = useRef(false);

  // Load players from localStorage or redirect to setup (runs once)
  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;

    const savedPlayers = localStorage.getItem("snooker_players");
    const savedActivePlayerId = localStorage.getItem("snooker_activePlayerId");

    if (savedPlayers && savedActivePlayerId) {
      try {
        const parsed = JSON.parse(savedPlayers);
        setPlayersState(parsed);
        setActivePlayerIdState(savedActivePlayerId);
      } catch {
        router.push("/setup");
      }
    } else {
      router.push("/setup");
    }
  }, [router, setPlayersState, setActivePlayerIdState]);

  // Save players to localStorage whenever they change
  useEffect(() => {
    if (!initialized.current) return;
    if (players.length > 0) {
      localStorage.setItem("snooker_players", JSON.stringify(players));
      if (activePlayerId) {
        localStorage.setItem("snooker_activePlayerId", activePlayerId);
      }
    }
  }, [players, activePlayerId]);

  const handleResetGame = () => {
    resetGame();
    localStorage.removeItem("snooker_players");
    localStorage.removeItem("snooker_activePlayerId");
    router.push("/setup");
  };

  return (
    <GameScreen
      players={players}
      activePlayerId={activePlayerId}
      activePlayer={activePlayer}
      clickedBall={clickedBall}
      scoreFlash={scoreFlash}
      showCelebration={showCelebration}
      celebrationPlayer={celebrationPlayer}
      celebrationScore={celebrationScore}
      savingMatch={history.savingMatch}
      onBallClick={addShot}
      onDeductPoints={deductPoints}
      onAddRedTen={addRedTen}
      onDeductRedTen={deductRedTen}
      onEndBreak={endBreak}
      onSwitchPlayer={switchPlayer}
      onSaveMatch={() => history.saveMatch(players)}
      onResetGame={handleResetGame}
      onDismissCelebration={dismissCelebration}
    />
  );
}
