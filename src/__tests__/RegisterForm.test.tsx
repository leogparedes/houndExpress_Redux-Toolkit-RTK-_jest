import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import guidesReducer from "../store/guidesSlice";
import RegisterForm from "../components/RegisterForm/RegisterForm";

function renderWithStore() {
  const store = configureStore({
    reducer: {
      guides: guidesReducer,
    },
  });

  render(
    <Provider store={store}>
      <RegisterForm />
    </Provider>
  );

  return store;
}

describe("RegisterForm", () => {
  it("should register a new guide correctly", async () => {
    const user = userEvent.setup();
    const store = renderWithStore();

    await user.type(screen.getByPlaceholderText("Número de guía"), "999");
    await user.type(screen.getByPlaceholderText("Origen"), "CDMX");
    await user.type(screen.getByPlaceholderText("Destino"), "GDL");
    await user.type(screen.getByPlaceholderText("Destinatario"), "Juan");
    await user.type(screen.getByDisplayValue(""), "2026-01-22"); // input date vacío

    await user.click(screen.getByRole("button", { name: "Enviar" }));

    const state = store.getState().guides.guides;
    expect(state.length).toBe(1);
    expect(state[0].id).toBe("999");
    expect(state[0].origin).toBe("CDMX");
  });
});
