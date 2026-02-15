"use client";

export default function Confetti() {
  const colors = [
    "#d4a843",
    "#f0cc6b",
    "#cc2936",
    "#2255aa",
    "#0a8f3f",
    "#e75480",
    "#e8c833",
  ];

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-[101]">
      {Array.from({ length: 60 }).map((_, i) => (
        <div
          key={i}
          className="confetti"
          style={{
            left: `${Math.random() * 100}%`,
            top: "-10px",
            backgroundColor: colors[i % colors.length],
            width: `${6 + Math.random() * 8}px`,
            height: `${6 + Math.random() * 8}px`,
            borderRadius: Math.random() > 0.5 ? "50%" : "2px",
            animationDuration: `${1.5 + Math.random() * 2}s`,
            animationDelay: `${Math.random() * 0.6}s`,
          }}
        />
      ))}
    </div>
  );
}
