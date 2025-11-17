import { useSessionId } from "../api/session.api";
import { useCash } from "../hooks/useCash";
import { useIsMyTurn } from "../hooks/useIsMyTurn";
import { useStockPrice } from "../hooks/useStockPrice";
import { socket } from "../socket";
import { GameEvent } from "../types/event.types";
import type { Sector, Stock } from "../types/game.types";
import DeltaIndicator from "./DeltaIndicator";
import SectorIndicator from "./SectorIcon";

// eslint-disable-next-line react-refresh/only-export-components
export const cardBorderColor: Record<Sector, string> = {
  Defense: "border-red-200",
  Energy: "border-sky-300",
  Technology: "border-gray-400",
  Healthcare: "border-purple-400",
  Entertainment: "border-orange-400",
  Finance: "border-green-400",
};

const StockCard = ({ stock }: { stock: Stock }) => {
  const { currentPrice, totalGainPerc } = useStockPrice(stock);
  const { sessionId } = useSessionId();
  const isMyTurn = useIsMyTurn();
  const availableCash = useCash();

  function onBuyStock() {
    const event: GameEvent = {
      sessionId: sessionId!,
      eventType: "buy_stock",
      stockId: stock.stockId,
    };
    socket.emit("gameEvent", event);
  }

  const disabled = !isMyTurn || currentPrice > availableCash;

  return (
    <div
      className={`flex flex-col h-48 w-44 bg-white justify-between ${
        cardBorderColor[stock.sector]
      } border drop-shadow-sm rounded-md px-3 py-2`}
    >
      <div className="space-y-2">
        <div className="text-stone-900 flex gap-1 font-medium text-lg items-center">
          <SectorIndicator sector={stock.sector} />
          {stock.tickerSymbol}
          {totalGainPerc != 0 && <DeltaIndicator delta={totalGainPerc} />}
        </div>
        <div className="space-y-1">
          <div className="text-stone-700 text-xs font-medium">{stock.name}</div>
          <div className="text-stone-500 text-xs font-light">
            {stock.description}
          </div>
        </div>
      </div>
      <button
        onClick={onBuyStock}
        disabled={disabled}
        className="hover:bg-green-700 bg-green-600 transition-colors w-full text-white px-3 h-9 rounded-lg hover:cursor-pointer disabled:cursor-not-allowed disabled:hover:bg-green-600 disabled:opacity-50"
      >
        ${currentPrice}
      </button>
    </div>
  );
};

export default StockCard;
