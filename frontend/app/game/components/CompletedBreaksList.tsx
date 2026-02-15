"use client";

import { CompletedBreak } from "../types";

interface CompletedBreaksListProps {
  breaks: CompletedBreak[];
}

export default function CompletedBreaksList({
  breaks,
}: CompletedBreaksListProps) {
  if (breaks.length === 0) return null;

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
        Completed Breaks
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
        {breaks.map((b) => (
          <div
            key={b.id}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "8px 12px",
              borderRadius: "8px",
              ...(b.isCentury
                ? {
                    background: "rgba(212,168,67,0.08)",
                    border: "1px solid rgba(212,168,67,0.2)",
                  }
                : {
                    background: "rgba(255,255,255,0.03)",
                    border: "1px solid rgba(255,255,255,0.03)",
                  }),
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "6px",
              }}
            >
              <span
                style={{
                  fontFamily: "var(--font-heading), Outfit, sans-serif",
                  fontWeight: 700,
                  fontSize: "0.85rem",
                  color: b.isCentury ? "#f0cc6b" : "#b8b0a0",
                }}
              >
                {b.score}
              </span>
              {b.isCentury && (
                <span style={{ fontSize: "0.7rem" }}>💯 Century!</span>
              )}
            </div>
            <div style={{ display: "flex", gap: "3px" }}>
              {b.shots.slice(0, 8).map((shot, i) => (
                <span
                  key={i}
                  style={{
                    width: "7px",
                    height: "7px",
                    borderRadius: "50%",
                    background: shot.color,
                    display: "inline-block",
                  }}
                />
              ))}
              {b.shots.length > 8 && (
                <span style={{ fontSize: "0.6rem", color: "#7a7466" }}>
                  +{b.shots.length - 8}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
