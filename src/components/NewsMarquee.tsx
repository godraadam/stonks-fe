import { useGameStateStore } from "../stores/gameStateStore";
import TrendIcon from "./TrendIcon";

const NewsMarquee = () => {
  const { gameState } = useGameStateStore();
  if (!gameState) {
    return;
  }
  const latestEvents = gameState.events.reverse();
  return (
    <div className="absolute bottom-0 left-0 py-2.5 w-screen bg-gray-900 text-white border-t border-stone-400 drop-shadow-md">
      <div className="marquee flex gap-12 text-sm font-medium ">
        {latestEvents.map((event, index) => (
          <div className="flex gap-4" key={index}>
            <span className="whitespace-nowrap">{event.description}</span>
            <span className="flex gap-2.5 items-center">
              {event?.effects?.map((effect, index) => (
                <span className="flex gap-1 items-center" key={index}>
                  {effect.sector}
                  <TrendIcon move={effect.diff} />
                  {effect.diff}
                </span>
              ))}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NewsMarquee;
