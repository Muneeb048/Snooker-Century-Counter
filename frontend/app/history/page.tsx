"use client";

import { useRouter } from "next/navigation";
import { useMatchHistory } from "./hooks/useMatchHistory";
import HistoryScreen from "./components/HistoryScreen";

export default function HistoryPage() {
  const router = useRouter();
  const history = useMatchHistory();

  const handleBack = () => {
    router.push("/setup");
  };

  return (
    <HistoryScreen
      matchHistory={history.matchHistory}
      loadingHistory={history.loadingHistory}
      onBack={handleBack}
      onDeleteMatch={history.deleteMatch}
    />
  );
}
