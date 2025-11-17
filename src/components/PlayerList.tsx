import { useState } from "react";

import { useGameStateStore } from "../stores/gameStateStore";
import PlayerSummary from "./PlayerSummary";
import ChevronUpIcon from "../assets/icons/chevron-up.svg";

const PlayerList = () => {
  const { gameState } = useGameStateStore();
  const [isOpen, setIsOpen] = useState(true);

  if (!gameState) {
    return;
  }

  return (
    <div className="space-y-4">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex justify-between items-center cursor-pointer w-full group"
        data-open={isOpen}
      >
        <h2 className="font-medium text-sm text-stone-900">Players</h2>

        <ChevronUpIcon className="size-4 stroke-stone-400 group-hover:stroke-stone-700 group-data-[open=false]:rotate-180 transition-all" />
      </button>
      {isOpen &&
        gameState.playerOrder.map((sessionId) => (
          <PlayerSummary player={gameState.players[sessionId]!} />
        ))}
    </div>
  );
};

export default PlayerList;
