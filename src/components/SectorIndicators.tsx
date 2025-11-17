import { useGameStateStore } from "../stores/gameStateStore";
import type { Sector } from "../types/game.types";
import SectorIcon from "./SectorIcon";

const SectorIndicators = () => {
  const { gameState } = useGameStateStore();
  if (!gameState) {
    return;
  }
  return (
    <div className="flex items-center gap-3 w-full justify-between">
      {Object.entries(gameState.board.sectorIndicators).map(
        ([sector, value]) => (
          <div className="flex items-center gap-1 text-xs font-medium text-stone-500">
            <SectorIcon sector={sector as Sector} />
            {value}
          </div>
        )
      )}
    </div>
  );
};

export default SectorIndicators;
