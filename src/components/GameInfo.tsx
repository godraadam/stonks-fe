import { useParams } from "react-router";
import { useCurrentPlayer } from "../hooks/useCurrentPlayer";
import { useGameStateStore } from "../stores/gameStateStore";
import { useIsMyTurn } from "../hooks/useIsMyTurn";

const GameInfo = () => {
  const currentPlayer = useCurrentPlayer();
  const { gameState } = useGameStateStore();
  const { gameId } = useParams();
  const isMyTurn = useIsMyTurn();

  if (!gameId || !gameState || !currentPlayer) {
    return;
  }
  return (
    <div className="flex gap-4 justify-between text-stone-500 text-sm items-baseline">
      Game {gameId}
      <div>
        <span className="text-stone-900 font-medium">
          {isMyTurn ? "Your " : `${currentPlayer.userName}'s `}
        </span>
        turn
      </div>
      <div>Round {gameState.currentRound}/10</div>
    </div>
  );
};

export default GameInfo;
