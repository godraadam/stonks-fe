import { useState } from "react";
import SectorIcon from "./SectorIcon";
import DonationIcon from "../assets/icons/donate.svg";
import { useCash } from "../hooks/useCash";
import { socket } from "../socket";
import { GameEvent } from "../types/event.types";
import { useSessionId } from "../api/session.api";
import { useCurrentCandidate } from "../hooks/useCurrentCandidate";

const baseDonation = 250; // TODO: should come from candidate config

const CandidateCard = ({ party }: { party: "republican" | "democrat" }) => {
  const candidate = useCurrentCandidate(party);
  const [sumToDonate, setSumToDonate] = useState(baseDonation);
  const availableCash = useCash();
  const { sessionId } = useSessionId();

  function onDonate() {
    if (!candidate?.candidate) {
      return;
    }
    const event: GameEvent = {
      eventType: "fund_candidate",
      amount: sumToDonate,
      sessionId: sessionId!,
      candidateId: candidate.candidate.candidateId,
    };
    socket.emit("gameEvent", event);
  }

  if (!candidate?.candidate) {
    return;
  }

  return (
    <div
      className={`border bg-white ${
        candidate?.candidate.party == "republican"
          ? "border-red-400"
          : "border-blue-400"
      } rounded-lg drop-shadow-md px-3 h-32 py-4 w-full grow flex gap-6 justify-between items-start`}
    >
      <div className="flex gap-2 items-center h-full">
        <img
          src={candidate.candidate.imageUrl}
          className="rounded-full size-18 border border-stone-500 drop-shadow-md"
        />
        <div className="flex flex-col justify-between h-full">
          <div>
            <div className="flex gap-2 items-center">
              <div className="text-lg text-stone-900">
                {candidate.candidate.name}
              </div>
              <div className="text-lg text-stone-500">${candidate.funds}</div>
            </div>
            <div className="text-xs text-stone-500">
              {candidate.candidate.description}
            </div>
          </div>
          <div className="flex gap-4">
            {candidate.candidate.effects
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
      </div>
      <div className="rounded-lg flex items-center text-white w-40">
        <button
          disabled={sumToDonate <= baseDonation}
          onClick={() => setSumToDonate((prev) => prev - baseDonation)}
          className="hover:bg-red-600 bg-red-500 cursor-pointer transition-colors px-3 py-2 disabled:cursor-not-allowed disabled:hover:bg-red-500 disabled:opacity-75 rounded-l-lg"
        >
          -
        </button>
        <button
          disabled={sumToDonate > availableCash}
          onClick={onDonate}
          className="flex grow items-center bg-red-500 justify-center cursor-pointer gap-2 px-3 py-2.5 text-sm hover:bg-red-600 disabled:opacity-75 transition-colors disabled:cursor-not-allowed disabled:hover:bg-red-500"
        >
          <DonationIcon className="size-5 stroke-white" />${sumToDonate}
        </button>
        <button
          onClick={() => setSumToDonate((prev) => prev + baseDonation)}
          className="hover:bg-red-600 bg-red-500 cursor-pointer px-3 py-2 transition-colors rounded-r-lg"
        >
          +
        </button>
      </div>
    </div>
  );
};

export default CandidateCard;
