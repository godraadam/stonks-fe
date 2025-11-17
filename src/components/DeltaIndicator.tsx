const UpTick = () => {
  return (
    <svg
      clipRule="evenodd"
      fillRule="evenodd"
      strokeLinejoin="round"
      strokeMiterlimit="2"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      className="fill-green-500 size-2"
    >
      <path
        d="m2.095 19.882 9.248-16.5c.133-.237.384-.384.657-.384.272 0 .524.147.656.384l9.248 16.5c.064.115.096.241.096.367 0 .385-.309.749-.752.749h-18.496c-.44 0-.752-.36-.752-.749 0-.126.031-.252.095-.367z"
        fillRule="nonzero"
      />
    </svg>
  );
};

const DownTick = () => {
  return (
    <svg
      clipRule="evenodd"
      fillRule="evenodd"
      strokeLinejoin="round"
      strokeMiterlimit="2"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      className="fill-red-500 rotate-180 size-2"
    >
      <path
        d="m2.095 19.882 9.248-16.5c.133-.237.384-.384.657-.384.272 0 .524.147.656.384l9.248 16.5c.064.115.096.241.096.367 0 .385-.309.749-.752.749h-18.496c-.44 0-.752-.36-.752-.749 0-.126.031-.252.095-.367z"
        fillRule="nonzero"
      />
    </svg>
  );
};

const DeltaIndicator = ({
  delta,
  as = "percentage",
}: {
  delta: number;
  as?: "value" | "percentage";
}) => {
  return (
    <div
      className={`flex gap-0.5 items-center text-xs ${
        delta > 0
          ? "text-green-600"
          : delta < 0
          ? "text-red-600"
          : "text-gray-700"
      }`}
    >
      {delta > 0 && <UpTick />} {delta < 0 && <DownTick />}
      {as == "value" && "$"}
      {delta.toFixed(2)}
      {as == "percentage" && "%"}
    </div>
  );
};

export default DeltaIndicator;
