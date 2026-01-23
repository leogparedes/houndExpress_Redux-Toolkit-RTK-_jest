import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { deleteGuide, updateGuideStatus } from "../../store/guidesSlice";
import { AppDispatch, RootState } from "../../store/store";
import "./GuidesList.css";

type Props = {
  onShowHistory: (id: string) => void;
};

export default function GuidesList({ onShowHistory }: Props) {
  const dispatch = useDispatch<AppDispatch>();
  const guides = useSelector((state: RootState) => state.guides.guides);

  const handleDelete = (id: string) => {
    const ok = window.confirm("¿Seguro que quieres eliminar esta guía?");
    if (!ok) return;
    dispatch(deleteGuide(id));
  };

  return (
    <section className="hx-guides-page">
      <h2 className="hx-guides-title">Guías Registradas</h2>

      {guides.length === 0 ? (
        <p className="hx-guides-empty">No hay guías registradas.</p>
      ) : (
        <div className="hx-guides-card">
          <table className="hx-guides-table">
            <thead>
              <tr>
                <th>Número de Guía</th>
                <th>Estado Actual</th>
                <th>Origen</th>
                <th>Destino</th>
                <th>Última Actualización</th>
                <th>Acciones</th>
              </tr>
            </thead>

            <tbody>
              {guides.map((g) => (
                <tr key={g.id}>
                  <td>{g.id}</td>
                  <td>{g.status}</td>
                  <td>{g.origin}</td>
                  <td>{g.destination}</td>
                  <td>{g.lastUpdate}</td>
                  <td className="hx-guides-actions">
                    <button className="btn-update" onClick={() => dispatch(updateGuideStatus(g.id))}>
                      Actualizar Estado
                    </button>

                    <button className="btn-history" onClick={() => onShowHistory(g.id)}>
                      Ver Historial
                    </button>

                    <button className="btn-delete" onClick={() => handleDelete(g.id)}>
                      ❌ Eliminar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
