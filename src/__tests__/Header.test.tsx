import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Header from "../components/Header/Header";

describe("Header", () => {
  it("renderiza el título y subtítulo", () => {
    render(<Header currentView="register" onChangeView={() => {}} />);

    expect(screen.getByText("Hound Express")).toBeInTheDocument();
    expect(
      screen.getByText("Velocidad y confianza en cada envío")
    ).toBeInTheDocument();
  });

  it("cambia de vista al dar click en los botones", async () => {
    const user = userEvent.setup();
    const onChangeView = jest.fn();

    render(<Header currentView="register" onChangeView={onChangeView} />);

    await user.click(screen.getByRole("button", { name: "Estado general" }));
    expect(onChangeView).toHaveBeenCalledWith("status");

    await user.click(screen.getByRole("button", { name: "Lista de guías" }));
    expect(onChangeView).toHaveBeenCalledWith("list");
  });
});
