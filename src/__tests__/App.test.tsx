import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import guidesReducer from "../store/guidesSlice";
import App from "../App";

function renderApp() {
  const store = configureStore({
    reducer: {
      guides: guidesReducer,
    },
  });

  render(
    <Provider store={store}>
      <App />
    </Provider>
  );

  return store;
}

describe("App", () => {
  it("cambia de vista con el header", async () => {
    const user = userEvent.setup();
    renderApp();

    // inicia en registro
    expect(screen.getByText("Registro de guías")).toBeInTheDocument();

    // cambiar a estado general
    await user.click(screen.getByRole("button", { name: "Estado general" }));
    expect(screen.getByText("Panel de Estado General")).toBeInTheDocument();

    // cambiar a lista
    await user.click(screen.getByRole("button", { name: "Lista de guías" }));
    expect(screen.getByText("Guías Registradas")).toBeInTheDocument();
  });
});
