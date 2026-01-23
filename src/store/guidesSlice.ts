import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Guide, GuideStatus } from "../types/guide";

type GuidesState = {
  guides: Guide[];
};

const initialState: GuidesState = {
  guides: [],
};

const nextStatus = (status: GuideStatus): GuideStatus => {
  if (status === "pendiente") return "en transito";
  if (status === "en transito") return "entregada";
  return "entregada";
};

const guidesSlice = createSlice({
  name: "guides",
  initialState,
  reducers: {
    addGuide: (state, action: PayloadAction<Guide>) => {
      // Evita duplicados sin alert aquí (el alert lo haces en el componente)
      const exists = state.guides.some((g) => g.id === action.payload.id);
      if (exists) return;

      state.guides.push(action.payload);
    },

    updateGuideStatus: (state, action: PayloadAction<string>) => {
      const guide = state.guides.find((g) => g.id === action.payload);
      if (!guide) return;

      // ✅ Si ya está entregada, no vuelve a registrar historial
      if (guide.status === "entregada") return;

      const newStatus = nextStatus(guide.status);
      const now = new Date().toLocaleString();

      guide.status = newStatus;
      guide.lastUpdate = now;
      guide.history = [...guide.history, { status: newStatus, date: now }];
    },

    deleteGuide: (state, action: PayloadAction<string>) => {
      state.guides = state.guides.filter((g) => g.id !== action.payload);
    },
  },
});

export const { addGuide, updateGuideStatus, deleteGuide } = guidesSlice.actions;
export default guidesSlice.reducer;

