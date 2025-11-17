import { useState } from "react";
import { useGameStateStore } from "../stores/gameStateStore";
import ElectedCandidateCard from "./ElectedCandidateCard";
import ChevronUpIcon from "../assets/icons/chevron-up.svg";

const ElectedCandidateList = () => {
  const { gameState } = useGameStateStore();
  const [isOpen, setIsOpen] = useState(true);

  if (!gameState) {
    return;
  }
  const candidates = gameState.board.electedCandidates;
  if (candidates.length == 0) {
    return (
      <span className="text-sm text-stone-400">
        No policymakers elected yet
      </span>
    );
  }
  return (
    <div className="space-y-2">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex justify-between items-center cursor-pointer w-full group"
        data-open={isOpen}
      >
        <h2 className="font-medium text-sm text-stone-900">Senate</h2>

        <ChevronUpIcon className="size-4 stroke-stone-400 group-hover:stroke-stone-700 group-data-[open=false]:rotate-180 transition-all" />
      </button>
      {isOpen &&
        candidates.map((candidate) => (
          <ElectedCandidateCard
            candidate={candidate}
            key={candidate.candidateId}
          />
        ))}
    </div>
  );
};

export default ElectedCandidateList;
