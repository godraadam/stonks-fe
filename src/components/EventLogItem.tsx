import type { GameEvent } from "../types/event.types";

const EventLogItem = ({ event }: { event: GameEvent }) => {
  if (event.eventType == "user_joined") {
    return (
      <div className="text-stone-700">
        <span className="text-stone-900 font-medium">{event.userName}</span>{" "}
        joined the game!
      </div>
    );
  }

  if (event.eventType == "user_left") {
    return (
      <div className="text-stone-700">
        <span className="text-stone-900 font-medium">{event.userName}</span> has
        left the game!
      </div>
    );
  }
  if (event.eventType == "end_turn") {
    return (
      <div className="text-stone-700">
        <span className="text-stone-900 font-medium">{event.userName}</span> has
        ended their turn!
      </div>
    );
  }
  if (event.eventType == "user_rejoined") {
    return (
      <div className="text-stone-700">
        <span className="text-stone-900 font-medium">{event.userName}</span> has
        rejoined the game!
      </div>
    );
  }
};

export default EventLogItem;
