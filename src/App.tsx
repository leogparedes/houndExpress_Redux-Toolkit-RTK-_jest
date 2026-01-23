import React, { useMemo, useState } from "react";
import { useSelector } from "react-redux";
import Header from "./components/Header/Header";
import RegisterForm from "./components/RegisterForm/RegisterForm";
import StatusPanel from "./components/StatusPanel/StatusPanel";
import GuidesList from "./components/GuideList/GuidesList";
import HistoryModal from "./components/HistoryModal/HistoryModal";
import { RootState } from "./store/store";

export default function App() {
  const [view, setView] = useState<"register" | "status" | "list">("register");

  const guides = useSelector((state: RootState) => state.guides.guides);

  const [historyOpen, setHistoryOpen] = useState(false);
  const [selectedGuideId, setSelectedGuideId] = useState<string | null>(null);

  const selectedGuide = useMemo(() => {
    if (!selectedGuideId) return null;
    return guides.find((g) => g.id === selectedGuideId) || null;
  }, [guides, selectedGuideId]);

  const openHistory = (id: string) => {
    setSelectedGuideId(id);
    setHistoryOpen(true);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg, rgba(3, 22, 60, 0.95), rgba(0, 0, 0, 0.55))",
      }}
    >
      <Header currentView={view} onChangeView={setView} />

      {view === "register" && <RegisterForm />}

      {view === "status" && <StatusPanel />}

      {view === "list" && <GuidesList onShowHistory={openHistory} />}

      <HistoryModal
        open={historyOpen}
        guide={selectedGuide}
        onClose={() => setHistoryOpen(false)}
      />
    </div>
  );
}
