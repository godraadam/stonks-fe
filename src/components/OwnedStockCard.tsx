import { useSessionId } from "../api/session.api";
import { useIsMyTurn } from "../hooks/useIsMyTurn";
import { usePosition, useStockPrice } from "../hooks/useStockPrice";
import { socket } from "../socket";
import { GameEvent } from "../types/event.types";
import { Stock } from "../types/game.types";
import DeltaIndicator from "./DeltaIndicator";
import SectorIcon from "./SectorIcon";

const OwnedStockCard = ({
  stock,
  showSell,
  count,
  position,
}: {
  stock: Stock;
  showSell: boolean;
  count: number;
  position: number;
}) => {
  const { currentPrice } = useStockPrice(stock);
  const { sessionId } = useSessionId();
  const enableSell = useIsMyTurn();
  const { totalGainPrc } = usePosition({ stock, count, position });

  function onSell() {
    const event: GameEvent = {
      sessionId: sessionId!,
      eventType: "sell_stock",
      stockId: stock.stockId,
    };
    socket.emit("gameEvent", event);
  }

  return (
    <div
      className={`flex gap-1.5 items-center h-12 w-full bg-white justify-between py-2`}
    >
      <div className="space-y-1">
        <div className="text-stone-500 flex gap-1 text-sm font-medium">
          <SectorIcon sector={stock.sector} />
          {count}&times;{stock.tickerSymbol}{" "}
        </div>
        <div className="flex gap-1">
          <div className="text-xs">${currentPrice * count}</div>{" "}
          <DeltaIndicator delta={totalGainPrc} />
        </div>
      </div>
      {showSell && (
        <button
          disabled={!enableSell}
          onClick={onSell}
          className="w-fit hover:bg-red-700 bg-red-600 transition-colors text-white px-3 py-1.5 text-xs h-7 font-medium rounded-lg hover:cursor-pointer disabled:cursor-not-allowed disabled:hover:bg-red-600 disabled:opacity-50"
        >
          Sell 1
        </button>
      )}
    </div>
  );
};

export default OwnedStockCard;
