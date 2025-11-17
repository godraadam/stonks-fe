import { useState } from "react";

import ChevronUpIcon from "../assets/icons/chevron-up.svg";
import InfluenceCard from "./InfluenceCard";
import { usePlayerState } from "../hooks/usePlayerState";

const InfluenceList = () => {
  const [isOpen, setIsOpen] = useState(true);
  const playerState = usePlayerState();

  if (!playerState) {
    return;
  }

  return (
    <div className="space-y-4">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex justify-between items-center cursor-pointer w-full group"
        data-open={isOpen}
      >
        <h2 className="font-medium text-sm text-stone-900">Influences</h2>

        <ChevronUpIcon className="size-4 stroke-stone-400 group-hover:stroke-stone-700 group-data-[open=false]:rotate-180 transition-all" />
      </button>
      {isOpen &&
        playerState.ownedInfluenceCards.map((influence, index) => (
          <InfluenceCard effect={influence.effect} key={index} />
        ))}
    </div>
  );
};

export default InfluenceList;
