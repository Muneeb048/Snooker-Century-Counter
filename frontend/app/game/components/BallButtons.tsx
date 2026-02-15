"use client";

import { Ball } from "../types";
import { BALLS } from "@/app/constants";

interface BallButtonsProps {
  clickedBall: number | null;
  onBallClick: (ball: Ball) => void;
  onAddRedTen: () => void;
}

const ballGradients: Record<number, string> = {
  1: "radial-gradient(circle at 35% 35%, #e84050, #cc2936, #991020)",
  2: "radial-gradient(circle at 35% 35%, #f5e060, #e8c833, #b89a18)",
  3: "radial-gradient(circle at 35% 35%, #22c060, #0a8f3f, #065a28)",
  4: "radial-gradient(circle at 35% 35%, #b06830, #8b4513, #5a2a08)",
  5: "radial-gradient(circle at 35% 35%, #4488dd, #2255aa, #143870)",
  6: "radial-gradient(circle at 35% 35%, #ff80a8, #e75480, #a03058)",
  7: "radial-gradient(circle at 35% 35%, #555, #1a1a1a, #000)",
  10: "radial-gradient(circle at 35% 35%, #e84050, #cc2936, #991020)",
};

export default function BallButtons({
  clickedBall,
  onBallClick,
  onAddRedTen,
}: BallButtonsProps) {
  return (
    <div
      style={{
        background: "rgba(0, 0, 0, 0.3)",
        borderRadius: "16px",
        padding: "14px",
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
          marginBottom: "10px",
          textAlign: "center",
        }}
      >
        Pot a Ball
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          flexWrap: "wrap",
          gap: "8px",
        }}
      >
        {BALLS.map((ball) => (
          <button
            key={ball.value}
            className={`ball-btn ${ball.cssClass} ${
              clickedBall === ball.value ? "clicked" : ""
            }`}
            onClick={() => onBallClick(ball)}
            title={`${ball.name} (${ball.value})`}
            style={{
              width: "52px",
              height: "52px",
              borderRadius: "50%",
              border: "none",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: "var(--font-heading), Outfit, sans-serif",
              fontWeight: 700,
              fontSize: "0.95rem",
              color: ball.value === 2 ? "#fff" : "#fff",
              position: "relative",
              background: ballGradients[ball.value],
              boxShadow:
                "inset 0 -3px 5px rgba(0,0,0,0.4), inset 0 2px 3px rgba(255,255,255,0.2), 0 3px 10px rgba(0,0,0,0.4)",
              transition: "transform 0.15s ease",
            }}
          >
            {ball.value}
          </button>
        ))}
        {/* 10-point Red Ball */}
        <button
          className={`ball-btn ball-red ${clickedBall === 10 ? "clicked" : ""}`}
          onClick={onAddRedTen}
          title="Red (10)"
          style={{
            width: "52px",
            height: "52px",
            fontSize: "0.85rem",
          }}
        >
          10
        </button>
      </div>
    </div>
  );
}
