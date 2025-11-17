import { useState } from "react";

import OwnedStockCard from "./OwnedStockCard";
import { useStocksPrice } from "../hooks/useStockPrice";
import { useSessionId } from "../api/session.api";
import { useGameStateStore } from "../stores/gameStateStore";
import CashIcon from "../assets/icons/cash.svg";
import StockIcon from "../assets/icons/stock.svg";
import SumIcon from "../assets/icons/sum.svg";
import ChevronUpIcon from "../assets/icons/chevron-up.svg";

const Portfolio = () => {
  const { gameState } = useGameStateStore();
  const { sessionId } = useSessionId();
  const [isOpen, setIsOpen] = useState(true);
  const player = gameState?.players[sessionId!];
  const { sum } = useStocksPrice(player?.ownedStocks ?? []);

  if (!player) {
    return;
  }

  return (
    <div className="space-y-2">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex justify-between items-center cursor-pointer w-full group"
        data-open={isOpen}
      >
        <h2 className="font-medium text-sm text-stone-900">Portfolio</h2>
        <div className="flex items-center justify-between gap-2 text-sm">
          <div className="flex items-center gap-1">
            <CashIcon className="stroke-green-600 size-5" />${player.cash}
          </div>
          <div className="flex items-center gap-1">
            <StockIcon className="stroke-stone-500 size-4" />${sum}
          </div>
          <div className=" flex items-center gap-1">
            <SumIcon className="stroke-amber-500 size-4" />${sum + player.cash}
          </div>
        </div>
        <ChevronUpIcon className="size-4 stroke-stone-400 group-hover:stroke-stone-700 group-data-[open=false]:rotate-180 transition-all" />
      </button>
      {isOpen && (
        <>
          {player.ownedStocks.length < 1 ? (
            <span className="text-sm text-stone-400">
              Your portfolio is empty
            </span>
          ) : (
            <div className="space-y-3 max-h-[264px] pt-4 overflow-y-scroll snap-y scroll-pt-2">
              {" "}
              {player.ownedStocks.map(({ stock, count, position }) => (
                <div className="relative h-12 w-full snap-start">
                  <OwnedStockCard
                    stock={stock}
                    count={count}
                    position={position}
                    key={stock.stockId}
                    showSell={player.session == sessionId}
                  />
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Portfolio;
