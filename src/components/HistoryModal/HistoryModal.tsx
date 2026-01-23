import React from "react";
import { Guide } from "../../types/guide";

type Props = {
  open: boolean;
  guide: Guide | null;
  onClose: () => void;
};

export default function HistoryModal({ open, guide, onClose }: Props) {
  if (!open || !guide) return null;

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.6)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 9999,
        padding: "20px",
      }}
      onClick={onClose}
    >
      <div
        style={{
          width: "min(700px, 95vw)",
          background: "#fff",
          borderRadius: "14px",
          padding: "22px",
          boxShadow: "0 18px 40px rgba(0,0,0,0.25)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <h2 style={{ marginTop: 0, color: "#0a2e57" }}>
          Historial de la guía: {guide.id}
        </h2>

        {guide.history.length === 0 ? (
          <p>No hay historial registrado.</p>
        ) : (
          <ul>
            {guide.history.map((item, index) => (
              <li key={index}>
                <b>{item.status}</b> — {item.date}
              </li>
            ))}
          </ul>
        )}

        <button
          onClick={onClose}
          style={{
            marginTop: "16px",
            padding: "10px 16px",
            borderRadius: "10px",
            border: "none",
            background: "#0a2e57",
            color: "white",
            cursor: "pointer",
            fontWeight: 700,
          }}
        >
          Cerrar
        </button>
      </div>
    </div>
  );
}
