import React from "react";
import { render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import guidesReducer, { addGuide } from "../store/guidesSlice";
import StatusPanel from "../components/StatusPanel/StatusPanel";

describe("StatusPanel", () => {
  it("should display correct counters based on guides status", () => {
    const store = configureStore({
      reducer: {
        guides: guidesReducer,
      },
    });

    store.dispatch(
      addGuide({
        id: "1",
        origin: "CDMX",
        destination: "MTY",
        destinationAddress: "Casa",
        date: "2026-01-22",
        status: "pendiente",
        lastUpdate: "sin actualizar",
        history: [],
      })
    );

    store.dispatch(
      addGuide({
        id: "2",
        origin: "CDMX",
        destination: "GDL",
        destinationAddress: "Casa",
        date: "2026-01-22",
        status: "en transito",
        lastUpdate: "sin actualizar",
        history: [],
      })
    );

    store.dispatch(
      addGuide({
        id: "3",
        origin: "CDMX",
        destination: "PUE",
        destinationAddress: "Casa",
        date: "2026-01-22",
        status: "entregada",
        lastUpdate: "sin actualizar",
        history: [],
      })
    );

    render(
      <Provider store={store}>
        <StatusPanel />
      </Provider>
    );

    // Revisamos que existan los contadores 1,1,1 en pantalla
    expect(screen.getAllByText("1").length).toBeGreaterThanOrEqual(3);
  });
});
