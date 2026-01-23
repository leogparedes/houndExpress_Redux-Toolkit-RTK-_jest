import React from "react";
import { render, screen } from "@testing-library/react";
import { ThemeProvider } from "styled-components";
import { GlobalStyles } from "../styles/GlobalStyles";
import { theme } from "../styles/theme";

describe("GlobalStyles", () => {
  it("renderiza sin crashear", () => {
    render(
      <ThemeProvider theme={theme}>
        <GlobalStyles />
        <div>ok</div>
      </ThemeProvider>
    );

    expect(screen.getByText("ok")).toBeInTheDocument();
  });
});
