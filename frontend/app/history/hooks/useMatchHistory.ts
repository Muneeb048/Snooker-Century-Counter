"use client";

import { useState, useCallback, useEffect } from "react";
import { MatchData } from "../types";
import { API_URL } from "@/app/constants";

export function useMatchHistory() {
  const [matchHistory, setMatchHistory] = useState<MatchData[]>([]);
  const [loadingHistory, setLoadingHistory] = useState(false);

  const loadMatchHistory = useCallback(async () => {
    setLoadingHistory(true);
    try {
      const res = await fetch(`${API_URL}/matches`);
      if (!res.ok) throw new Error("Failed to fetch");
      setMatchHistory(await res.json());
    } catch {
      setMatchHistory([]);
    } finally {
      setLoadingHistory(false);
    }
  }, []);

  useEffect(() => {
    loadMatchHistory();
  }, [loadMatchHistory]);

  const deleteMatch = useCallback(async (id: string) => {
    try {
      await fetch(`${API_URL}/matches/${id}`, { method: "DELETE" });
      setMatchHistory((prev) => prev.filter((m) => m._id !== id));
    } catch {
      /* ignore */
    }
  }, []);

  return {
    matchHistory,
    loadingHistory,
    deleteMatch,
  };
}
