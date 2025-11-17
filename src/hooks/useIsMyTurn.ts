import { useSessionId } from "../api/session.api";
import { useGameStateStore } from "../stores/gameStateStore";

export function useIsMyTurn() {
  const { sessionId } = useSessionId();
  const { gameState } = useGameStateStore();

  return sessionId == gameState?.currentPlayer;
}
