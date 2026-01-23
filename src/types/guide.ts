export type GuideStatus = "pendiente" | "en transito" | "entregada";

export type GuideHistoryItem = {
  status: GuideStatus;
  date: string;
};

export type Guide = {
  id: string;
  origin: string;
  destination: string;
  destinationAddress: string;
  date: string;
  status: GuideStatus;
  lastUpdate: string;
  history: GuideHistoryItem[];
};



