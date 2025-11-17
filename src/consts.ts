import { Sector } from "./types/game.types";

export const WS_BACKEND_URL = "http://localhost:3000";
export const HTTP_BACKEND_URL = "http://localhost:3001";

export const sectorColorStrokeMap: Record<Sector, string> = {
  Defense: "stroke-red-700",
  Energy: "stroke-sky-700",
  Technology: "stroke-gray-900",
  Healthcare: "stroke-purple-700",
  Entertainment: "stroke-orange-700",
  Finance: "stroke-green-700",
};

export const sectorColorBgMap: Record<Sector, string> = {
  Defense: "bg-red-700",
  Energy: "bg-sky-700",
  Technology: "bg-gray-900",
  Healthcare: "bg-purple-700",
  Entertainment: "bg-orange-700",
  Finance: "bg-green-700",
};
