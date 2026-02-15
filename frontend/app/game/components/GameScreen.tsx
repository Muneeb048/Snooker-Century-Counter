"use client";

import { Player, Ball } from "../types";
import CelebrationOverlay from "./CelebrationOverlay";
import PlayerTabs from "./PlayerTabs";
import ScorePanel from "./ScorePanel";
import BallButtons from "./BallButtons";
import ShotHistory from "./ShotHistory";
import CompletedBreaksList from "./CompletedBreaksList";
import Scoreboard from "./Scoreboard";

interface GameScreenProps {
  players: Player[];
  activePlayerId: string;
  activePlayer: Player | undefined;
  clickedBall: number | null;
  scoreFlash: boolean;
  showCelebration: boolean;
  celebrationPlayer: string;
  celebrationScore: number;
  savingMatch: boolean;
  onBallClick: (ball: Ball) => void;
  onDeductPoints: (points: number) => void;
  onAddRedTen: () => void;
  onDeductRedTen: () => void;
  onEndBreak: () => void;
  onSwitchPlayer: (id: string) => void;
  onSaveMatch: () => void;
  onResetGame: () => void;
  onDismissCelebration: () => void;
}

export default function GameScreen({
  players,
  activePlayerId,
  activePlayer,
  clickedBall,
  scoreFlash,
  showCelebration,
  celebrationPlayer,
  celebrationScore,
  savingMatch,
  onBallClick,
  onDeductPoints,
  onAddRedTen,
  onDeductRedTen,
  onEndBreak,
  onSwitchPlayer,
  onSaveMatch,
  onResetGame,
  onDismissCelebration,
}: GameScreenProps) {
  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "12px",
        background:
          "radial-gradient(ellipse at 30% 20%, rgba(13,122,62,0.4) 0%, transparent 50%), radial-gradient(ellipse at 70% 80%, rgba(13,122,62,0.3) 0%, transparent 50%), linear-gradient(135deg, #073d1f 0%, #0a5c2f 50%, #073d1f 100%)",
      }}
    >
      {showCelebration && (
        <CelebrationOverlay
          playerName={celebrationPlayer}
          score={celebrationScore}
          onDismiss={onDismissCelebration}
        />
      )}

      <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
        {/* Header */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: "20px",
            flexWrap: "wrap",
            gap: "8px",
          }}
        >
          <h1
            style={{
              fontFamily: "var(--font-heading), Outfit, sans-serif",
              fontSize: "1.2rem",
              fontWeight: 700,
              color: "#f0cc6b",
              margin: 0,
              display: "flex",
              alignItems: "center",
              gap: "6px",
            }}
          >
            🎱 Century Counter
          </h1>
          <div style={{ display: "flex", gap: "6px" }}>
            <button
              onClick={onSaveMatch}
              disabled={savingMatch}
              style={{
                background: "rgba(255,255,255,0.08)",
                color: "#b8b0a0",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: "8px",
                padding: "6px 12px",
                fontSize: "0.75rem",
                fontFamily: "var(--font-heading), Outfit, sans-serif",
                fontWeight: 500,
                cursor: savingMatch ? "not-allowed" : "pointer",
                opacity: savingMatch ? 0.5 : 1,
              }}
            >
              {savingMatch ? "Saving..." : "💾 Save"}
            </button>
            <button
              onClick={onResetGame}
              style={{
                background: "rgba(204, 41, 54, 0.15)",
                color: "#ff6b7a",
                border: "1px solid rgba(204, 41, 54, 0.25)",
                borderRadius: "8px",
                padding: "6px 12px",
                fontSize: "0.75rem",
                fontFamily: "var(--font-heading), Outfit, sans-serif",
                fontWeight: 500,
                cursor: "pointer",
              }}
            >
              🔄 New Game
            </button>
          </div>
        </div>

        {/* Main Content Layout */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "24px", alignItems: "flex-start" }}>
          {/* Left Column: Game Controls */}
          <div style={{ flex: "2", minWidth: "290px", maxWidth: "600px" }}>
            {/* Player Tabs */}
            <PlayerTabs
              players={players}
              activePlayerId={activePlayerId}
              onSwitchPlayer={onSwitchPlayer}
            />

            {/* Score Panel */}
            {activePlayer && (
              <ScorePanel player={activePlayer} scoreFlash={scoreFlash} />
            )}

            {/* Ball Buttons */}
            <BallButtons clickedBall={clickedBall} onBallClick={onBallClick} onAddRedTen={onAddRedTen} />

            {/* Deduct Points (Fouls: 4-7 and Red 10) */}
            <div
              style={{
                background: "rgba(0, 0, 0, 0.25)",
                borderRadius: "12px",
                padding: "12px",
                marginBottom: "12px",
                border: "1px solid rgba(255,255,255,0.05)",
              }}
            >
              <div
                style={{
                  fontFamily: "var(--font-heading), Outfit, sans-serif",
                  fontWeight: 600,
                  fontSize: "0.65rem",
                  textTransform: "uppercase",
                  letterSpacing: "0.12em",
                  color: "#7a7466",
                  marginBottom: "8px",
                  textAlign: "center",
                }}
              >
                ⚠️ Foul Deductions
              </div>
              <div
                style={{
                  display: "flex",
                  gap: "6px",
                  justifyContent: "center",
                }}
              >
                {[4, 5, 6, 7, 10].map((pts) => (
                  <button
                    key={pts}
                    onClick={() => pts === 10 ? onDeductRedTen() : onDeductPoints(pts)}
                    style={{
                      flex: 1,
                      padding: "10px 0",
                      borderRadius: "10px",
                      border: "1px solid rgba(255, 100, 100, 0.2)",
                      fontFamily: "var(--font-heading), Outfit, sans-serif",
                      fontWeight: 700,
                      fontSize: "0.85rem",
                      cursor: "pointer",
                      background: "rgba(204, 41, 54, 0.12)",
                      color: "#ff6b7a",
                      transition: "all 0.15s ease",
                    }}
                  >
                    -{pts}
                  </button>
                ))}
              </div>
          </div>
          </div>

          {/* Right Column: End Break & Scoreboard */}
          <div style={{ flex: "1", minWidth: "250px" }}>
            {/* End Break Button */}
            <div style={{ marginBottom: "12px", marginTop: "12px" }}>
              <button
                onClick={onEndBreak}
                disabled={!activePlayer || activePlayer.currentBreak === 0}
                style={{
                  width: "100%",
                  padding: "16px",
                  borderRadius: "12px",
                  border: "none",
                  fontFamily: "var(--font-heading), Outfit, sans-serif",
                  fontWeight: 700,
                  fontSize: "1rem",
                  cursor:
                    !activePlayer || activePlayer.currentBreak === 0
                      ? "not-allowed"
                      : "pointer",
                  ...(activePlayer && activePlayer.currentBreak !== 0
                    ? {
                        background:
                          "linear-gradient(135deg, #f0cc6b, #d4a843)",
                        color: "#1a1a1a",
                        boxShadow: "0 4px 12px rgba(212,168,67,0.3)",
                      }
                    : {
                        background: "rgba(212, 168, 67, 0.1)",
                        color: "rgba(212, 168, 67, 0.3)",
                      }),
                  transition: "all 0.2s ease",
                }}
              >
                ✅ End Break
              </button>
            </div>

            <Scoreboard
              players={players}
              activePlayerId={activePlayerId}
              onSwitchPlayer={onSwitchPlayer}
            />

            {/* Recent Breaks (Max 3) */}
            {activePlayer && activePlayer.completedBreaks.length > 0 && (
              <CompletedBreaksList breaks={activePlayer.completedBreaks.slice(0, 3)} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
