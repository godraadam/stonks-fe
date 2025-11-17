import type { Stock } from "../types/game.types";
import StockCard from "./StockCard";

const StockCardPile = ({ stock, count }: { stock: Stock; count: number }) => {
  return (
    <div className="relative h-48 w-44">
      {[...Array(count).keys()].map((i) => (
        <div
          className="absolute"
          style={{ top: i * -2, left: i * 2, zIndex: i }}
          key={i}
        >
          <StockCard stock={stock} />
        </div>
      ))}
    </div>
  );
};

export default StockCardPile;
