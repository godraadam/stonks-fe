import { useSessionId } from "../api/session.api";
import { useGameStateStore } from "../stores/gameStateStore";

export function usePlayerState() {
  const { sessionId } = useSessionId();
  const { gameState } = useGameStateStore();

  if (!sessionId || !gameState) {
    return undefined;
  }

  return gameState.players[sessionId];
}
