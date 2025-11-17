import SectorIcon from "./SectorIcon";
import type { Candidate } from "../types/game.types";

const CandidateCard = ({ candidate }: { candidate: Candidate }) => {
  return (
    <div className={`bg-white py-2 w-full space-y-1`}>
      <div className="flex gap-2 items-center">
        <div
          className={`rounded-full ${
            candidate.party == "republican" ? "bg-red-400" : "bg-blue-400"
          } size-4 drop-shadow-md`}
        />
        <div className="text-sm font-medium text-stone-500 truncate">
          {candidate.name}
        </div>
      </div>
      <div className="flex gap-3">
        {candidate.effects
          .sort((a, b) => b.diff - a.diff)
          .map(({ sector, diff }, index) => (
            <div
              className="flex gap-0.5 items-center text-sm text-gray-500"
              key={index}
            >
              <SectorIcon sector={sector} />
              {diff < 0 ? (
                <span className="text-red-400">{diff}</span>
              ) : (
                <span className="text-green-600">+{diff}</span>
              )}
            </div>
          ))}
      </div>
    </div>
  );
};

export default CandidateCard;
