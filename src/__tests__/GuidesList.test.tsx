
import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import guidesReducer, { addGuide } from "../store/guidesSlice";
import GuidesList from "../components/GuideList/GuidesList";

describe("GuidesList", () => {
  it("should update guide status when clicking 'Actualizar Estado'", async () => {
    const user = userEvent.setup();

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

    render(
      <Provider store={store}>
        <GuidesList onShowHistory={() => {}} />
      </Provider>
    );

    expect(screen.getByText("pendiente")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Actualizar Estado" }));

    expect(screen.getByText("en transito")).toBeInTheDocument();
  });
});
