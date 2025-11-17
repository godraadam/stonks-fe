import { useGameStateStore } from "../stores/gameStateStore";
import type { InfluenceEffect } from "../types/game.types";
import SectorIcon from "./SectorIcon";

const InfluenceCard = ({ effect }: { effect: InfluenceEffect }) => {
  const { gameState } = useGameStateStore();

  if (!gameState) {
    return;
  }

  if (effect == "INSIDER_INFO_1") {
    return (
      <div className="space-y-1.5">
        <div className="font-medium text-xs text-stone-700">
          Insider Information 1
        </div>
        <div className="flex items-center gap-4">
          {gameState.board.eventCardDeck
            .at(-1)
            ?.effects.map(({ sector, diff }, index) => (
              <div
                className="flex gap-0.5 items-center text-sm text-gray-500"
                key={index}
              >
                <SectorIcon sector={sector} />
                {diff < 0 ? (
                  <span className="text-red-400">{diff}</span>
                ) : (
                  <span className="text-green-600">+{diff}</span>
                )}
              </div>
            ))}
        </div>
      </div>
    );
  }
};

export default InfluenceCard;
