import { sectorColorBgMap } from "../consts";
import { useCurrentPlayer } from "../hooks/useCurrentPlayer";
import type { PlayerState, Sector } from "../types/game.types";
import SectorIcon from "./SectorIcon";

const PlayerSummary = ({ player }: { player: PlayerState }) => {
  const currentPlayer = useCurrentPlayer();

  const isCurrentPlayer = currentPlayer?.session == player.session;
  const playerStockCountBySector = player.ownedStocks.reduce((acc, stock) => {
    if (acc[stock.stock.sector]) {
      acc[stock.stock.sector] += stock.count;
    } else {
      acc[stock.stock.sector] = stock.count;
    }
    return acc;
  }, {} as Record<Sector, number>);

  return (
    <div className="space-y-2.5">
      <div className="flex gap-2 items-center">
        <div className="bg-green-600 rounded-full size-2 drop-shadow-md"></div>
        <div
          className={`text-sm font-medium ${
            isCurrentPlayer ? "text-stone-900 animate-pulse" : "text-stone-500"
          }`}
        >
          {player.userName}
        </div>
        <div className="text-sm text-stone-500">${player.cash}</div>
      </div>
      <div className="flex gap-3">
        {player.ownedStocks.length > 0 ? (
          Object.entries(playerStockCountBySector).map(([sector, count]) => (
            <div className="relative">
              <SectorIcon sector={sector as Sector} />
              <div
                className={`absolute ${
                  sectorColorBgMap[sector as Sector]
                } -top-2 -right-2 rounded-full drop-shadow-md size-4 flex items-center justify-center text-white text-[10px]`}
              >
                {count}
              </div>
            </div>
          ))
        ) : (
          <div className="text-xs text-stone-400">No stocks</div>
        )}
      </div>
    </div>
  );
};

export default PlayerSummary;
