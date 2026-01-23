import guidesReducer, { addGuide, deleteGuide, updateGuideStatus } from "../store/guidesSlice";
import { Guide } from "../types/guide";

describe("guidesSlice", () => {
  it("should add a guide", () => {
    const guide: Guide = {
      id: "1",
      origin: "CDMX",
      destination: "MTY",
      destinationAddress: "Casa",
      date: "2026-01-22",
      status: "pendiente",
      lastUpdate: "sin actualizar",
      history: [],
    };

    const state = guidesReducer(undefined, addGuide(guide));
    expect(state.guides).toHaveLength(1);
    expect(state.guides[0].id).toBe("1");
  });

  it("should update status and push history until delivered", () => {
    const guide: Guide = {
      id: "1",
      origin: "CDMX",
      destination: "MTY",
      destinationAddress: "Casa",
      date: "2026-01-22",
      status: "pendiente",
      lastUpdate: "sin actualizar",
      history: [],
    };

    // ✅ Crea un estado válido usando acciones reales
    let state = guidesReducer(undefined, addGuide(guide));

    // pendiente -> en transito
    state = guidesReducer(state, updateGuideStatus("1"));
    expect(state.guides[0].status).toBe("en transito");
    expect(state.guides[0].history.length).toBe(1);

    // en transito -> entregada
    state = guidesReducer(state, updateGuideStatus("1"));
    expect(state.guides[0].status).toBe("entregada");
    expect(state.guides[0].history.length).toBe(2);

    // entregada -> entregada (no cambia)
    state = guidesReducer(state, updateGuideStatus("1"));
    expect(state.guides[0].status).toBe("entregada");
    expect(state.guides[0].history.length).toBe(2);
  });

  it("should delete a guide by id", () => {
    const guide: Guide = {
      id: "A1",
      origin: "CDMX",
      destination: "PUE",
      destinationAddress: "Casa",
      date: "2026-01-22",
      status: "pendiente",
      lastUpdate: "sin actualizar",
      history: [],
    };

    let state = guidesReducer(undefined, addGuide(guide));
    expect(state.guides).toHaveLength(1);

    state = guidesReducer(state, deleteGuide("A1"));
    expect(state.guides).toHaveLength(0);
  });
});

  