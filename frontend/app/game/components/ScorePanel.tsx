"use client";

import { Player } from "../types";

interface ScorePanelProps {
  player: Player;
  scoreFlash: boolean;
}

export default function ScorePanel({ player, scoreFlash }: ScorePanelProps) {
  return (
    <div
      style={{
        background: "rgba(2, 30, 14, 0.85)",
        backdropFilter: "blur(12px)",
        border: "1px solid rgba(212, 168, 67, 0.15)",
        borderRadius: "16px",
        padding: "20px",
        marginBottom: "12px",
        textAlign: "center",
        boxShadow: "0 4px 20px rgba(0,0,0,0.3)",
      }}
    >
      {/* Player Name */}
      <div
        style={{
          fontFamily: "var(--font-heading), Outfit, sans-serif",
          fontWeight: 600,
          fontSize: "0.7rem",
          textTransform: "uppercase",
          letterSpacing: "0.12em",
          color: "#7a7466",
          marginBottom: "4px",
        }}
      >
        {player.name}
      </div>

      {/* Total Score */}
      <div
        className={scoreFlash ? "score-flash" : ""}
        style={{
          fontFamily: "var(--font-heading), Outfit, sans-serif",
          fontWeight: 800,
          fontSize: "3.5rem",
          lineHeight: 1,
          background:
            "linear-gradient(180deg, #f5da85 0%, #d4a843 50%, #a67c2e 100%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
          filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.3))",
          marginBottom: "2px",
        }}
      >
        {player.totalScore}
      </div>
      <div style={{ fontSize: "0.65rem", color: "#7a7466", marginBottom: "12px" }}>
        Total Score
      </div>

      {/* Current Break */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "10px",
        }}
      >
        <div>
          <div
            style={{
              fontFamily: "var(--font-heading), Outfit, sans-serif",
              fontWeight: 700,
              fontSize: "1.8rem",
              color: "#f0cc6b",
            }}
          >
            {player.currentBreak}
          </div>
          <div style={{ fontSize: "0.65rem", color: "#7a7466" }}>
            Current Break
          </div>
        </div>
        {player.currentBreak >= 100 && (
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "4px",
              background: "linear-gradient(135deg, #d4a843, #a67c2e)",
              color: "#1a1a1a",
              fontFamily: "var(--font-heading), Outfit, sans-serif",
              fontWeight: 700,
              fontSize: "0.65rem",
              padding: "3px 10px",
              borderRadius: "999px",
              textTransform: "uppercase",
              letterSpacing: "0.05em",
            }}
          >
            💯 CENTURY
          </span>
        )}
      </div>

      {/* Highest Break */}
      {player.highestBreak > 0 && (
        <div style={{ marginTop: "10px", fontSize: "0.7rem", color: "#8a8070" }}>
          Highest Break:{" "}
          <span style={{ fontWeight: 700, color: "#d4a843" }}>
            {player.highestBreak}
          </span>
          {player.highestBreak >= 100 && " 💯"}
        </div>
      )}
    </div>
  );
}
