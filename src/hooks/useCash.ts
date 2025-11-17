import { useSessionId } from "../api/session.api";
import { useGameStateStore } from "../stores/gameStateStore";

export function useCash() {
  const { gameState } = useGameStateStore();
  const { sessionId } = useSessionId();

  if (!gameState || !sessionId) {
    return 0;
  }

  return gameState.players[sessionId].cash;
}
