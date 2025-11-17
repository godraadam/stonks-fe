import { useGameStateStore } from "../stores/gameStateStore";

export function useCurrentPlayer() {
  const { gameState } = useGameStateStore();
  if (!gameState) {
    return;
  }
  return gameState.players[gameState.currentPlayer];
}
