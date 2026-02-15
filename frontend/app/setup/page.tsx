"use client";

import { useRouter } from "next/navigation";
import { useGameState } from "./hooks/useGameState";
import SetupScreen from "./components/SetupScreen";

export default function SetupPage() {
  const router = useRouter();
  const game = useGameState();

  const handleStartMatch = () => {
    // Save players to localStorage before navigating
    localStorage.setItem("snooker_players", JSON.stringify(game.players));
    if (game.players.length > 0) {
      localStorage.setItem("snooker_activePlayerId", game.players[0].id);
    }
    game.startMatch();
    router.push("/game");
  };

  const handleShowHistory = () => {
    router.push("/history");
  };

  return (
    <SetupScreen
      players={game.players}
      newPlayerName={game.newPlayerName}
      onPlayerNameChange={game.setNewPlayerName}
      onAddPlayer={game.addPlayer}
      onRemovePlayer={game.removePlayer}
      onStartMatch={handleStartMatch}
      onShowHistory={handleShowHistory}
    />
  );
}
