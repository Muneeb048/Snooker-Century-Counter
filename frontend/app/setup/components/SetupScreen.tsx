"use client";

import { Player } from "../types";
import { BALLS } from "@/app/constants";

interface SetupScreenProps {
  players: Player[];
  newPlayerName: string;
  onPlayerNameChange: (name: string) => void;
  onAddPlayer: () => void;
  onRemovePlayer: (id: string) => void;
  onStartMatch: () => void;
  onShowHistory: () => void;
}

export default function SetupScreen({
  players,
  newPlayerName,
  onPlayerNameChange,
  onAddPlayer,
  onRemovePlayer,
  onStartMatch,
  onShowHistory,
}: SetupScreenProps) {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "20px",
        background:
          "radial-gradient(ellipse at 30% 20%, rgba(13,122,62,0.4) 0%, transparent 50%), radial-gradient(ellipse at 70% 80%, rgba(13,122,62,0.3) 0%, transparent 50%), linear-gradient(135deg, #073d1f 0%, #0a5c2f 50%, #073d1f 100%)",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "480px",
          background: "rgba(2, 30, 14, 0.85)",
          backdropFilter: "blur(16px)",
          border: "1px solid rgba(212, 168, 67, 0.25)",
          borderRadius: "24px",
          padding: "32px 24px",
          boxShadow:
            "0 20px 60px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.05)",
          animation: "fadeInUp 0.5s ease",
        }}
      >
        {/* Title */}
        <div style={{ textAlign: "center", marginBottom: "36px" }}>
          <div style={{ fontSize: "3rem", marginBottom: "12px" }}>🎱</div>
          <h1
            style={{
              fontFamily: "var(--font-heading), Outfit, sans-serif",
              fontSize: "1.8rem",
              fontWeight: 800,
              background:
                "linear-gradient(180deg, #f5da85 0%, #d4a843 60%, #b8922e 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              margin: 0,
              lineHeight: 1.2,
            }}
          >
            Snooker Century Counter
          </h1>
          <p
            style={{
              color: "#8a8070",
              fontSize: "0.9rem",
              marginTop: "8px",
              fontFamily: "var(--font-body), Inter, sans-serif",
            }}
          >
            Add players to start a match
          </p>
        </div>

        {/* Add Player Input */}
        <div
          style={{
            display: "flex",
            gap: "10px",
            marginBottom: "24px",
          }}
        >
          <input
            type="text"
            placeholder="Enter player name..."
            value={newPlayerName}
            onChange={(e) => onPlayerNameChange(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && onAddPlayer()}
            maxLength={20}
            style={{
              flex: 1,
              background: "rgba(0, 0, 0, 0.4)",
              border: "1px solid rgba(255, 255, 255, 0.1)",
              borderRadius: "12px",
              padding: "14px 16px",
              color: "#f5f0e8",
              fontSize: "0.95rem",
              outline: "none",
              fontFamily: "var(--font-body), Inter, sans-serif",
            }}
          />
          <button
            onClick={onAddPlayer}
            disabled={!newPlayerName.trim()}
            style={{
              background: newPlayerName.trim()
                ? "linear-gradient(135deg, #f0cc6b, #d4a843)"
                : "rgba(255,255,255,0.08)",
              color: newPlayerName.trim() ? "#1a1a1a" : "#666",
              border: "none",
              borderRadius: "12px",
              padding: "14px 24px",
              fontFamily: "var(--font-heading), Outfit, sans-serif",
              fontWeight: 700,
              fontSize: "0.9rem",
              cursor: newPlayerName.trim() ? "pointer" : "not-allowed",
              whiteSpace: "nowrap",
              transition: "all 0.2s ease",
            }}
          >
            + Add
          </button>
        </div>

        {/* Player List */}
        {players.length > 0 && (
          <div style={{ marginBottom: "28px" }}>
            <div
              style={{
                fontFamily: "var(--font-heading), Outfit, sans-serif",
                fontWeight: 600,
                fontSize: "0.7rem",
                textTransform: "uppercase",
                letterSpacing: "0.12em",
                color: "#7a7466",
                marginBottom: "12px",
              }}
            >
              Players ({players.length})
            </div>
            <div
              style={{ display: "flex", flexDirection: "column", gap: "8px" }}
            >
              {players.map((player, index) => (
                <div
                  key={player.id}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(255,255,255,0.06)",
                    borderRadius: "12px",
                    padding: "12px 16px",
                    animation: `slideIn 0.4s ease ${index * 0.05}s both`,
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "12px",
                    }}
                  >
                    <div
                      style={{
                        width: "36px",
                        height: "36px",
                        borderRadius: "50%",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontFamily: "var(--font-heading), Outfit, sans-serif",
                        fontWeight: 700,
                        fontSize: "0.85rem",
                        color: "#fff",
                        background: `linear-gradient(135deg, ${BALLS[index % BALLS.length].color}aa, ${BALLS[index % BALLS.length].color})`,
                      }}
                    >
                      {player.name.charAt(0).toUpperCase()}
                    </div>
                    <span
                      style={{
                        fontFamily: "var(--font-heading), Outfit, sans-serif",
                        fontWeight: 600,
                        fontSize: "1rem",
                        color: "#f5f0e8",
                      }}
                    >
                      {player.name}
                    </span>
                  </div>
                  <button
                    onClick={() => onRemovePlayer(player.id)}
                    style={{
                      background: "rgba(204, 41, 54, 0.15)",
                      color: "#ff6b7a",
                      border: "1px solid rgba(204, 41, 54, 0.3)",
                      borderRadius: "999px",
                      padding: "6px 14px",
                      fontSize: "0.75rem",
                      fontFamily: "var(--font-heading), Outfit, sans-serif",
                      fontWeight: 500,
                      cursor: "pointer",
                      transition: "all 0.2s ease",
                    }}
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Divider */}
        <div
          style={{
            height: "1px",
            background:
              "linear-gradient(to right, transparent, rgba(212,168,67,0.2), transparent)",
            marginBottom: "24px",
          }}
        />

        {/* Start Match Button */}
        <button
          onClick={onStartMatch}
          disabled={players.length < 1}
          style={{
            width: "100%",
            padding: "16px",
            borderRadius: "14px",
            border: "none",
            fontFamily: "var(--font-heading), Outfit, sans-serif",
            fontWeight: 700,
            fontSize: "1.05rem",
            letterSpacing: "0.03em",
            cursor: players.length < 1 ? "not-allowed" : "pointer",
            marginBottom: "12px",
            transition: "all 0.2s ease",
            ...(players.length >= 1
              ? {
                  background:
                    "linear-gradient(135deg, #f5da85 0%, #d4a843 50%, #a67c2e 100%)",
                  color: "#1a1a1a",
                  boxShadow:
                    "0 4px 20px rgba(212,168,67,0.35), inset 0 1px 0 rgba(255,255,255,0.25)",
                }
              : {
                  background: "rgba(212, 168, 67, 0.12)",
                  color: "rgba(212, 168, 67, 0.4)",
                  boxShadow: "none",
                }),
          }}
        >
          🏁 Start Match{" "}
          {players.length > 0
            ? `(${players.length} Player${players.length > 1 ? "s" : ""})`
            : ""}
        </button>

        {/* Match History Button */}
        <button
          onClick={onShowHistory}
          style={{
            width: "100%",
            padding: "14px",
            borderRadius: "14px",
            background: "transparent",
            border: "1px solid rgba(212, 168, 67, 0.2)",
            color: "#b8b0a0",
            fontFamily: "var(--font-heading), Outfit, sans-serif",
            fontWeight: 500,
            fontSize: "0.95rem",
            cursor: "pointer",
            transition: "all 0.2s ease",
          }}
        >
          📜 Match History
        </button>
      </div>
    </div>
  );
}
