"use client";

import { Player } from "../types";
import ShotHistory from "./ShotHistory";

interface ScoreboardProps {
  players: Player[];
  activePlayerId: string;
  onSwitchPlayer: (id: string) => void;
}

export default function Scoreboard({
  players,
  activePlayerId,
  onSwitchPlayer,
}: ScoreboardProps) {
  const sorted = [...players].sort((a, b) => b.totalScore - a.totalScore);

  return (
    <div style={{ marginBottom: "12px" }}>
      <div
        style={{
          fontFamily: "var(--font-heading), Outfit, sans-serif",
          fontWeight: 600,
          fontSize: "0.65rem",
          textTransform: "uppercase",
          letterSpacing: "0.12em",
          color: "#7a7466",
          marginBottom: "8px",
        }}
      >
        Scoreboard
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
        {sorted.map((player, idx) => (
          <div key={player.id} style={{ display: "flex", flexDirection: "column", gap: "0" }}>
          <button
            onClick={() => onSwitchPlayer(player.id)}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              width: "100%",
              padding: "10px 14px",
              borderRadius: "10px",
              cursor: "pointer",
              transition: "all 0.2s ease",
              ...(player.id === activePlayerId
                ? {
                    background: "rgba(2, 30, 14, 0.85)",
                    border: "1px solid rgba(212, 168, 67, 0.25)",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
                  }
                : {
                    background: "rgba(0, 0, 0, 0.2)",
                    border: "1px solid rgba(255,255,255,0.05)",
                  }),
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <span
                style={{
                  fontFamily: "var(--font-heading), Outfit, sans-serif",
                  fontWeight: 700,
                  fontSize: "0.75rem",
                  color: "#7a7466",
                  width: "20px",
                }}
              >
                #{idx + 1}
              </span>
              <span
                style={{
                  fontFamily: "var(--font-heading), Outfit, sans-serif",
                  fontWeight: 600,
                  fontSize: "0.85rem",
                  color:
                    player.id === activePlayerId ? "#f0cc6b" : "#b8b0a0",
                }}
              >
                {player.name}
              </span>
              {player.id === activePlayerId && (
                <span
                  style={{
                    fontSize: "0.55rem",
                    fontWeight: 600,
                    color: "#0a8f3f",
                    textTransform: "uppercase",
                    letterSpacing: "0.1em",
                  }}
                >
                  ● Active
                </span>
              )}
            </div>
            <span
              style={{
                fontFamily: "var(--font-heading), Outfit, sans-serif",
                fontWeight: 800,
                fontSize: "1.1rem",
                color: player.id === activePlayerId ? "#f0cc6b" : "#8a8070",
              }}
            >
              {player.totalScore}
            </span>
          </button>
          
          {player.id === activePlayerId && (
             <div style={{ padding: "0 8px 8px 8px" }}>
               <ShotHistory shots={player.shotHistory.slice(0, 3)} />
             </div>
          )}
          </div>
        ))}
      </div>
    </div>
  );
}
