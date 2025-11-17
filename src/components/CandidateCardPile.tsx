import CandidateCard from "./CandidateCard";

const CandidateCardPile = ({
  count,
  party,
}: {
  count: number;
  party: "republican" | "democrat";
}) => {
  return (
    <div className="relative h-32 w-full">
      {[...Array(count).keys()].map((i) => (
        <div
          className="absolute"
          style={{ top: i * -2, left: i * 2, zIndex: i }}
          key={i}
        >
          <CandidateCard party={party} />
        </div>
      ))}
    </div>
  );
};

export default CandidateCardPile;
