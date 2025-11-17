import { useSessionId } from "../api/session.api";
import { useCurrentPlayer } from "../hooks/useCurrentPlayer";
import { useIsMyTurn } from "../hooks/useIsMyTurn";
import { socket } from "../socket";
import { GameEvent } from "../types/event.types";

const EndTurnButton = () => {
  const currentPlayer = useCurrentPlayer();
  const myTurn = useIsMyTurn();
  const { sessionId } = useSessionId();

  function onEndTurn() {
    const event: GameEvent = {
      sessionId: sessionId!,
      eventType: "end_turn",
    };
    socket.emit("gameEvent", event);
  }

  return (
    <button
      disabled={!myTurn}
      onClick={onEndTurn}
      className="rounded-lg bg-stone-50 text-stone-900 px-4 py-2 absolute bottom-12 right-8 z-20 border border-stone-400 drop-shadow-md cursor-pointer hover:bg-stone-100 hover:border-stone-500 transition-colors disabled:cursor-not-allowed"
    >
      {myTurn ? "End turn" : `${currentPlayer?.userName}'s turn`}
    </button>
  );
};

export default EndTurnButton;
