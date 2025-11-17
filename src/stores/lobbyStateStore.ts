import { create } from "zustand";
import { socket } from "../socket";
import { LobbyState } from "../types/lobby.types";

type LobbyStateStore = {
  lobbyState: LobbyState | undefined;
  connected: boolean;
  connect: (gameId: string) => void;
};

export const useLobbyStateStore = create<LobbyStateStore>((set) => {
  socket.on("lobbyEvent", (event: { lobby: LobbyState }) => {
    console.log("event", event);
    set({ lobbyState: event.lobby });
  });

  return {
    lobbyState: undefined,
    connected: false,
    connect: (gameId: string) => {
      console.log("subscribing to lobby events");
      socket.emit("subscribe", { gameId: gameId! }, () => {
        set({ connected: true });
      });
    },
  };
});
