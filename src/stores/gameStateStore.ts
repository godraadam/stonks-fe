import { create } from "zustand";
import { GameState } from "../types/game.types";
import { socket } from "../socket";
import { GameEvent } from "../types/event.types";

type GameStateStore = {
  gameState: GameState | undefined;
  prevGameState: GameState | undefined;
  connected: boolean;
  lastEvent: GameEvent | undefined;
  connect: (gameId: string) => void;
};

export const useGameStateStore = create<GameStateStore>((set) => {
  socket.on(
    "gameEvent",
    ({
      newGameState,
      event,
    }: {
      newGameState: GameState;
      event: GameEvent;
    }) => {
      console.log(newGameState);
      set((state) => ({
        gameState: newGameState,
        prevGameState: state.gameState,
        lastEvent: event,
      }));
    }
  );

  return {
    gameState: undefined,
    prevGameState: undefined,
    connected: false,
    lastEvent: undefined,
    connect: (gameId: string) => {
      socket.emit("subscribe", { gameId: gameId! }, () => {
        set({ connected: true });
      });
    },
  };
});
