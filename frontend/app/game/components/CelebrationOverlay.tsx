"use client";

import Confetti from "./Confetti";

interface CelebrationOverlayProps {
  playerName: string;
  score: number;
  onDismiss: () => void;
}

export default function CelebrationOverlay({
  playerName,
  score,
  onDismiss,
}: CelebrationOverlayProps) {
  return (
    <div
      onClick={onDismiss}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 100,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: "rgba(0, 0, 0, 0.8)",
        backdropFilter: "blur(8px)",
        cursor: "pointer",
        animation: "fadeIn 0.3s ease",
      }}
    >
      <Confetti />
      <div
        style={{
          textAlign: "center",
          animation: "fadeInUp 0.5s ease",
        }}
      >
        <div style={{ fontSize: "4rem", marginBottom: "16px" }}>🏆</div>
        <div
          style={{
            fontFamily: "var(--font-heading), Outfit, sans-serif",
            fontSize: "2rem",
            fontWeight: 800,
            background:
              "linear-gradient(180deg, #f5da85, #d4a843, #a67c2e)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            marginBottom: "8px",
          }}
        >
          CENTURY!
        </div>
        <div
          style={{
            fontFamily: "var(--font-heading), Outfit, sans-serif",
            fontSize: "1.2rem",
            color: "#f5f0e8",
            marginBottom: "4px",
          }}
        >
          {playerName}
        </div>
        <div
          style={{
            fontFamily: "var(--font-heading), Outfit, sans-serif",
            fontSize: "3rem",
            fontWeight: 800,
            color: "#f0cc6b",
          }}
        >
          {score}
        </div>
        <div
          style={{
            fontFamily: "var(--font-body), Inter, sans-serif",
            fontSize: "0.8rem",
            color: "#8a8070",
            marginTop: "16px",
          }}
        >
          Tap to continue
        </div>
      </div>
    </div>
  );
}
