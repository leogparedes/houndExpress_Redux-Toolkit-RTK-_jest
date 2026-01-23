import React, { useMemo } from "react";
import { useSelector } from "react-redux";
import "./StatusPanel.css";
import { RootState } from "../../store/store";

export default function StatusPanel() {
  const guides = useSelector((state: RootState) => state.guides.guides);

  const counters = useMemo(() => {
    const pending = guides.filter((g) => g.status === "pendiente").length;
    const inTransit = guides.filter((g) => g.status === "en transito").length;
    const delivered = guides.filter((g) => g.status === "entregada").length;
    return { pending, inTransit, delivered };
  }, [guides]);

  return (
    <section className="hx-status-page">
      <h2 className="hx-status-title">Panel de Estado General</h2>

      <div className="hx-status-card">
        <div className="hx-status-block">
          <div className="hx-status-label">Numero de guias activo</div>
          <div className="hx-status-value">{counters.pending}</div>
        </div>

        <div className="hx-status-block">
          <div className="hx-status-label">Guías en transito</div>
          <div className="hx-status-value">{counters.inTransit}</div>
        </div>

        <div className="hx-status-block">
          <div className="hx-status-label">Guías entregadas</div>
          <div className="hx-status-value">{counters.delivered}</div>
        </div>
      </div>
    </section>
  );
}


