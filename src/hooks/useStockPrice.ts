import { useEffect, useState } from "react";
import { Stock } from "../types/game.types";
import { useGameStateStore } from "../stores/gameStateStore";

export function useStocksPrice(stocks: Array<{ stock: Stock; count: number }>) {
  const { gameState, prevGameState } = useGameStateStore();
  const [sum, setSum] = useState(0);
  const [prevSum, setPrevSum] = useState(0);

  useEffect(() => {
    if (gameState) {
      setSum(
        stocks.reduce((acc, { stock, count }) => {
          const sectorOfStock = stock.sector;
          const sectorStanding =
            gameState.board.sectorIndicators[sectorOfStock];
          return acc + stock.stockPriceScale[sectorStanding] * count;
        }, 0)
      );
      setPrevSum(
        stocks.reduce((acc, { stock, count }) => {
          const sectorOfStock = stock.sector;
          const prevSectorStanding =
            prevGameState?.board?.sectorIndicators[sectorOfStock] ?? 5;
          return acc + stock.stockPriceScale[prevSectorStanding] * count;
        }, 0)
      );
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gameState]);

  if (!gameState) {
    return {
      sum: 0,
      prevSum: 0,
      baseValue: 0,
      lastGain: 0,
      lastGainPerc: 0,
      totalGain: 0,
      totalGainPerc: 0,
    };
  }

  const baseValue = stocks.reduce(
    (acc, { stock, count }) => acc + stock.stockPriceScale[5] * count,
    0
  );

  const lastGain = sum - prevSum;
  const lastGainPerc = (sum / prevSum) * 100;

  const totalGain = sum - baseValue;
  const totalGainPerc = (sum / baseValue) * 100;

  return {
    sum,
    prevSum,
    baseValue,
    lastGain,
    lastGainPerc,
    totalGain,
    totalGainPerc,
  };
}

export function useStockPrice(stock: Stock) {
  const { gameState, prevGameState, lastEvent } = useGameStateStore();
  const [currentPrice, setCurrentPrice] = useState(0);
  const [prevPrice, setPrevPrice] = useState(0);

  useEffect(() => {
    if (gameState) {
      const sectorOfStock = stock.sector;
      const sectorStanding = gameState.board.sectorIndicators[sectorOfStock];
      const prevSectorStanding =
        prevGameState?.board?.sectorIndicators[sectorOfStock] ?? 5;
      setCurrentPrice(stock.stockPriceScale[sectorStanding]);
      if (lastEvent?.eventType == "end_turn" || prevPrice == 0) {
        setPrevPrice(stock.stockPriceScale[prevSectorStanding]);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gameState]);

  if (!gameState) {
    return {
      currentPrice: 0,
      prevPrice: 0,
      basePrice: 0,
      lastGain: 0,
      lastGainPerc: 0,
      totalGain: 0,
      totalGainPerc: 0,
    };
  }

  const basePrice = stock.stockPriceScale[5];

  const lastGain = currentPrice - prevPrice;
  const lastGainPerc = ((currentPrice - prevPrice) / prevPrice) * 100;

  const totalGain = currentPrice - basePrice;
  const totalGainPerc = ((currentPrice - basePrice) / basePrice) * 100;

  return {
    currentPrice,
    prevPrice,
    basePrice,
    lastGain,
    lastGainPerc,
    totalGain,
    totalGainPerc,
  };
}

export function usePosition({
  stock,
  count,
  position,
}: {
  stock: Stock;
  count: number;
  position: number;
}) {
  const { currentPrice } = useStockPrice(stock);
  const sellValue = currentPrice * count;

  return {
    totalGain: sellValue - position,
    totalGainPrc: ((sellValue - position) / position) * 100,
  };
}
