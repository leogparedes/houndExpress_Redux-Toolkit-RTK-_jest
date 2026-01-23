import { store } from "../store/store";

describe("Redux store", () => {
  it("debe inicializar sin errores", () => {
    const state = store.getState();
    expect(state).toHaveProperty("guides");
  });
});
