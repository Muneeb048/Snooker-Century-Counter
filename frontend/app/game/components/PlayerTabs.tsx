"use client";

import { Player } from "../types";

interface PlayerTabsProps {
  players: Player[];
  activePlayerId: string;
  onSwitchPlayer: (id: string) => void;
}

export default function PlayerTabs({
  players,
  activePlayerId,
  onSwitchPlayer,
}: PlayerTabsProps) {
  if (players.length <= 1) return null;

  return (
    <div
      style={{
        display: "flex",
        gap: "6px",
        marginBottom: "12px",
        overflowX: "auto",
        paddingBottom: "4px",
      }}
    >
      {players.map((player) => (
        <button
          key={player.id}
          onClick={() => onSwitchPlayer(player.id)}
          style={{
            flexShrink: 0,
            padding: "8px 16px",
            borderRadius: "999px",
            fontFamily: "var(--font-heading), Outfit, sans-serif",
            fontSize: "0.8rem",
            whiteSpace: "nowrap",
            cursor: "pointer",
            transition: "all 0.2s ease",
            ...(player.id === activePlayerId
              ? {
                  border: "2px solid #d4a843",
                  background: "rgba(212, 168, 67, 0.15)",
                  color: "#f0cc6b",
                  fontWeight: 700,
                }
              : {
                  border: "1px solid rgba(255,255,255,0.1)",
                  background: "rgba(255,255,255,0.05)",
                  color: "#8a8070",
                  fontWeight: 500,
                }),
          }}
        >
          {player.name}
          <span style={{ marginLeft: "6px", fontSize: "0.7rem", opacity: 0.7 }}>
            {player.totalScore}
          </span>
        </button>
      ))}
    </div>
  );
}
