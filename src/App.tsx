import React, { useMemo, useState, useEffect, useRef } from "react";
import { useSelector } from "react-redux";
import Header from "./components/Header/Header";
import RegisterForm from "./components/RegisterForm/RegisterForm";
import StatusPanel from "./components/StatusPanel/StatusPanel";
import GuidesList from "./components/GuideList/GuidesList";
import HistoryModal from "./components/HistoryModal/HistoryModal";
import { RootState } from "./store/store";

// ✅ Import del background PNG
import registerGuiasBackground from "./assets/registerGuiasBackground.png";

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

  // Accesibilidad: enfocar main al cambiar vista (sin cambiar funcionalidad)
  const mainRef = useRef<HTMLElement | null>(null);
  useEffect(() => {
    mainRef.current?.focus();
  }, [view]);

  return (
    <div
      style={{
        minHeight: "100vh",

        // ✅ Fondo con imagen PNG + overlay oscuro para que el texto se lea
        backgroundImage: `
          linear-gradient(135deg, rgba(3, 22, 60, 0.88), rgba(0, 0, 0, 0.55)),
          url(${registerGuiasBackground})
        `,
        backgroundSize: "cover, cover",
        backgroundPosition: "center, center",
        backgroundRepeat: "no-repeat, no-repeat",
      }}
    >
      <Header currentView={view} onChangeView={setView} />

      <main
        id="main-content"
        ref={mainRef}
        tabIndex={-1}
        aria-label="Contenido principal"
      >
        {view === "register" && <RegisterForm />}
        {view === "status" && <StatusPanel />}
        {view === "list" && <GuidesList onShowHistory={openHistory} />}
      </main>

      <HistoryModal
        open={historyOpen}
        guide={selectedGuide}
        onClose={() => setHistoryOpen(false)}
      />
    </div>
  );
}

