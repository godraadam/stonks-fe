import { useGameStateStore } from "../stores/gameStateStore";

export function useCurrentCandidate(party: "republican" | "democrat") {
  const { gameState } = useGameStateStore();
  if (!gameState) {
    return;
  }
  if (party == "republican") {
    return gameState.board.currentCandidates[0];
  }
  return gameState.board.currentCandidates[1];
}
