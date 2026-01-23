import { theme } from "../styles/theme";


describe("theme", () => {
  it("debe existir y tener propiedades", () => {
    expect(theme).toBeDefined();
    expect(typeof theme).toBe("object");
  });
});
