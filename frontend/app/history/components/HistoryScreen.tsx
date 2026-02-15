"use client";

import { MatchData } from "../types";

interface HistoryScreenProps {
  matchHistory: MatchData[];
  loadingHistory: boolean;
  onBack: () => void;
  onDeleteMatch: (id: string) => void;
}

export default function HistoryScreen({
  matchHistory,
  loadingHistory,
  onBack,
  onDeleteMatch,
}: HistoryScreenProps) {
  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "20px",
        background:
          "radial-gradient(ellipse at 30% 20%, rgba(13,122,62,0.4) 0%, transparent 50%), radial-gradient(ellipse at 70% 80%, rgba(13,122,62,0.3) 0%, transparent 50%), linear-gradient(135deg, #073d1f 0%, #0a5c2f 50%, #073d1f 100%)",
      }}
    >
      <div style={{ maxWidth: "560px", margin: "0 auto" }}>
        {/* Header */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: "24px",
          }}
        >
          <h1
            style={{
              fontFamily: "var(--font-heading), Outfit, sans-serif",
              fontSize: "1.4rem",
              fontWeight: 700,
              color: "#f0cc6b",
              margin: 0,
            }}
          >
            📜 Match History
          </h1>
          <button
            onClick={onBack}
            style={{
              background: "rgba(255,255,255,0.06)",
              color: "#b8b0a0",
              border: "1px solid rgba(212, 168, 67, 0.2)",
              borderRadius: "999px",
              padding: "8px 18px",
              fontSize: "0.85rem",
              fontFamily: "var(--font-heading), Outfit, sans-serif",
              fontWeight: 500,
              cursor: "pointer",
              transition: "all 0.2s ease",
            }}
          >
            ← Back
          </button>
        </div>

        {loadingHistory ? (
          <div
            style={{
              textAlign: "center",
              color: "#8a8070",
              padding: "60px 20px",
              fontFamily: "var(--font-body), Inter, sans-serif",
            }}
          >
            Loading matches...
          </div>
        ) : matchHistory.length === 0 ? (
          <div
            style={{
              background: "rgba(2, 30, 14, 0.85)",
              backdropFilter: "blur(16px)",
              border: "1px solid rgba(212, 168, 67, 0.15)",
              borderRadius: "20px",
              padding: "60px 20px",
              textAlign: "center",
              boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
            }}
          >
            <div style={{ fontSize: "3rem", marginBottom: "12px" }}>🎱</div>
            <p
              style={{
                color: "#b8b0a0",
                fontSize: "1rem",
                margin: 0,
                fontFamily: "var(--font-body), Inter, sans-serif",
              }}
            >
              No matches saved yet.
            </p>
            <p
              style={{
                color: "#7a7466",
                fontSize: "0.85rem",
                marginTop: "6px",
                fontFamily: "var(--font-body), Inter, sans-serif",
              }}
            >
              Play a match and save it to see it here.
            </p>
          </div>
        ) : (
          <div
            style={{ display: "flex", flexDirection: "column", gap: "10px" }}
          >
            {matchHistory.map((match, idx) => (
              <div
                key={match._id || idx}
                style={{
                  background: "rgba(2, 30, 14, 0.85)",
                  border: "1px solid rgba(212, 168, 67, 0.15)",
                  borderRadius: "16px",
                  padding: "16px",
                  boxShadow: "0 4px 16px rgba(0,0,0,0.25)",
                  animation: `fadeInUp 0.4s ease ${idx * 0.05}s both`,
                }}
              >
                {/* Match Header */}
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    marginBottom: "12px",
                    flexWrap: "wrap",
                    gap: "8px",
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontFamily: "var(--font-heading), Outfit, sans-serif",
                        fontWeight: 600,
                        fontSize: "0.95rem",
                        color: "#f0cc6b",
                      }}
                    >
                      🏆 {match.winner}
                    </div>
                    <div
                      style={{
                        fontSize: "0.7rem",
                        color: "#7a7466",
                        marginTop: "3px",
                      }}
                    >
                      {new Date(match.date).toLocaleDateString("en-GB", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </div>
                  </div>
                  <button
                    onClick={() => match._id && onDeleteMatch(match._id)}
                    style={{
                      background: "rgba(204, 41, 54, 0.12)",
                      color: "#ff6b7a",
                      border: "1px solid rgba(204, 41, 54, 0.25)",
                      borderRadius: "999px",
                      padding: "4px 12px",
                      fontSize: "0.7rem",
                      fontFamily: "var(--font-heading), Outfit, sans-serif",
                      fontWeight: 500,
                      cursor: "pointer",
                      transition: "all 0.2s ease",
                    }}
                  >
                    Delete
                  </button>
                </div>

                {/* Player Scores */}
                <div
                  style={{
                    display: "flex",
                    gap: "16px",
                    flexWrap: "wrap",
                  }}
                >
                  {match.players?.map((p, pi) => (
                    <div key={pi} style={{ flex: 1, minWidth: "100px" }}>
                      <div
                        style={{
                          fontSize: "0.8rem",
                          color: "#8a8070",
                          fontFamily: "var(--font-body), Inter, sans-serif",
                        }}
                      >
                        {p.name}
                      </div>
                      <div
                        style={{
                          fontFamily: "var(--font-heading), Outfit, sans-serif",
                          fontWeight: 700,
                          fontSize: "1.3rem",
                          color: "#f5f0e8",
                        }}
                      >
                        {p.totalScore}
                      </div>
                      {p.highestBreak > 0 && (
                        <div
                          style={{
                            fontSize: "0.7rem",
                            color: "#7a7466",
                            display: "flex",
                            alignItems: "center",
                            gap: "4px",
                          }}
                        >
                          HB: {p.highestBreak}
                          {p.highestBreak >= 100 && (
                            <span
                              style={{
                                background:
                                  "linear-gradient(135deg, #d4a843, #a67c2e)",
                                color: "#1a1a1a",
                                fontWeight: 700,
                                fontSize: "0.55rem",
                                padding: "1px 6px",
                                borderRadius: "999px",
                              }}
                            >
                              💯
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
