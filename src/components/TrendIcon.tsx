import UpTick from "../assets/icons/trend-up.svg";
import DownTick from "../assets/icons/trend-down.svg";

const TrendIcon = ({ move }: { move: number }) => {
  if (move < 0) {
    return <DownTick className="size-4 stroke-red-500" />;
  } else if (move > 0) {
    return <UpTick className="size-4 stroke-green-500" />;
  }
};

export default TrendIcon;
