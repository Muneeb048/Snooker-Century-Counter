export interface Ball {
  name: string;
  value: number;
  cssClass: string;
  color: string;
}

export const BALLS: Ball[] = [
  { name: "Red", value: 1, cssClass: "ball-red", color: "#cc2936" },
  { name: "Yellow", value: 2, cssClass: "ball-yellow", color: "#e8c833" },
  { name: "Green", value: 3, cssClass: "ball-green", color: "#0a8f3f" },
  { name: "Brown", value: 4, cssClass: "ball-brown", color: "#8b4513" },
  { name: "Blue", value: 5, cssClass: "ball-blue", color: "#2255aa" },
  { name: "Pink", value: 6, cssClass: "ball-pink", color: "#e75480" },
  { name: "Black", value: 7, cssClass: "ball-black", color: "#1a1a1a" },
];

export const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

export function generateId(): string {
  return Math.random().toString(36).substring(2, 10);
}
