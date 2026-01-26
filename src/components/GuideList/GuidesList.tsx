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
    <section className="hx-guides-page" aria-labelledby="guides-title">
      <h2 className="hx-guides-title" id="guides-title">
        Guías Registradas
      </h2>

      {guides.length === 0 ? (
        <p className="hx-guides-empty" role="status" aria-live="polite">
          No hay guías registradas.
        </p>
      ) : (
        <div className="hx-guides-card">
          <table className="hx-guides-table">
            <caption style={{ textAlign: "left", padding: "10px 0", fontWeight: 700 }}>
              Tabla de guías con su estado, origen, destino y acciones disponibles.
            </caption>

            <thead>
              <tr>
                <th scope="col">Número de Guía</th>
                <th scope="col">Estado Actual</th>
                <th scope="col">Origen</th>
                <th scope="col">Destino</th>
                <th scope="col">Última Actualización</th>
                <th scope="col">Acciones</th>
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
                    <button
                      className="btn-update"
                      onClick={() => dispatch(updateGuideStatus(g.id))}
                      aria-label={`Actualizar estado de la guía ${g.id}`}
                    >
                      Actualizar Estado
                    </button>

                    <button
                      className="btn-history"
                      onClick={() => onShowHistory(g.id)}
                      aria-label={`Ver historial de la guía ${g.id}`}
                    >
                      Ver Historial
                    </button>

                    <button
                      className="btn-delete"
                      onClick={() => handleDelete(g.id)}
                      aria-label={`Eliminar guía ${g.id}`}
                    >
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
