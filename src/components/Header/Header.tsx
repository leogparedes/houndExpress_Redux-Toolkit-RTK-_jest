import React from "react";
import "./Header.css";

type Props = {
  currentView: "register" | "status" | "list";
  onChangeView: (view: "register" | "status" | "list") => void;
};

export default function Header({ currentView, onChangeView }: Props) {
  return (
    <header className="header">
      <h1 className="header__title">Hound Express</h1>
      <p className="header__subtitle">Velocidad y confianza en cada envío</p>

      {/* Solo se agrega semántica y ARIA sin tocar clases */}
      <nav className="header__buttons" aria-label="Navegación principal">
        <button
          className={`header__btn ${currentView === "register" ? "active" : ""}`}
          onClick={() => onChangeView("register")}
          aria-current={currentView === "register" ? "page" : undefined}
          aria-label="Ir a Registro de guías"
        >
          Registro
        </button>

        <button
          className={`header__btn ${currentView === "status" ? "active" : ""}`}
          onClick={() => onChangeView("status")}
          aria-current={currentView === "status" ? "page" : undefined}
          aria-label="Ir a Estado general"
        >
          Estado general
        </button>

        <button
          className={`header__btn ${currentView === "list" ? "active" : ""}`}
          onClick={() => onChangeView("list")}
          aria-current={currentView === "list" ? "page" : undefined}
          aria-label="Ir a Lista de guías"
        >
          Lista de guías
        </button>
      </nav>
    </header>
  );
}









