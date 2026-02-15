"use client";

import { Shot } from "../types";

interface ShotHistoryProps {
  shots: Shot[];
}

export default function ShotHistory({ shots }: ShotHistoryProps) {
  if (shots.length === 0) return null;

  const recentShots = shots.slice(-12);

  return (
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
          fontSize: "0.6rem",
          textTransform: "uppercase",
          letterSpacing: "0.12em",
          color: "#7a7466",
          marginBottom: "8px",
        }}
      >
        Recent Shots
      </div>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "5px",
        }}
      >
        {recentShots.map((shot, i) => (
          <span
            key={i}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "4px",
              background: "rgba(255,255,255,0.06)",
              borderRadius: "999px",
              padding: "3px 10px",
              fontSize: "0.7rem",
              fontFamily: "var(--font-heading), Outfit, sans-serif",
              fontWeight: 500,
            }}
          >
            <span
              style={{
                width: "8px",
                height: "8px",
                borderRadius: "50%",
                background: shot.color,
                display: "inline-block",
              }}
            />
            <span style={{ color: "#b8b0a0" }}>{shot.value}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
