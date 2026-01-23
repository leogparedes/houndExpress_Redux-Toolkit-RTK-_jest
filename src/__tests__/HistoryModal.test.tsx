import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import HistoryModal from "../components/HistoryModal/HistoryModal";
import { Guide } from "../types/guide";

describe("HistoryModal", () => {
  const guide: Guide = {
    id: "A1",
    origin: "CDMX",
    destination: "GDL",
    destinationAddress: "Casa",
    date: "2026-01-22",
    status: "pendiente",
    lastUpdate: "sin actualizar",
    history: [
      { status: "pendiente", date: "2026-01-22" },
      { status: "en transito", date: "2026-01-23" },
    ],
  };

  it("no renderiza si open=false", () => {
    render(<HistoryModal open={false} guide={guide} onClose={() => {}} />);
    expect(screen.queryByText(/Historial de la guía/i)).not.toBeInTheDocument();
  });

  it("renderiza historial y cierra al dar click en 'Cerrar'", async () => {
    const user = userEvent.setup();
    const onClose = jest.fn();

    render(<HistoryModal open={true} guide={guide} onClose={onClose} />);

    expect(screen.getByText("Historial de la guía: A1")).toBeInTheDocument();
    expect(screen.getByText("pendiente")).toBeInTheDocument();
    expect(screen.getByText("en transito")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Cerrar" }));
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});
