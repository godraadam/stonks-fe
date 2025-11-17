export type Sector =
  | "Technology"
  | "Healthcare"
  | "Defense"
  | "Energy"
  | "Entertainment"
  | "Finance";

export type Stock = {
  stockId: number;
  name: string;
  tickerSymbol: string;
  stockPriceScale: StockPriceScale;
  description: string;
  sector: Sector;
};

export type InfluenceEffect =
  | "MARKET_MANIPULATION_1"
  | "MARKET_MANIPULATION_2"
  | "MARKET_MANIPULATION_3"
  | "INSIDER_INFO_1"
  | "INSIDER_INFO_2"
  | "INSIDER_INFO_3";

export type InfluenceCard = {
  cardId: number;
  name: string;
  description: string;
  effect: InfluenceEffect;
};

export type Candidate = {
  candidateId: number;
  name: string;
  party: "republican" | "democrat";
  description: string;
  effects: Array<StockMovement>;
  imageUrl?: string;
  influences: Array<InfluenceCard>;
};

export type StockMovement = {
  sector: Sector;
  diff: number;
};

export type Event = {
  eventCardId: number;
  description: string;
  effects: Array<StockMovement>;
};

export type StockPriceScale = Record<number, number>;

export type PlayerState = {
  session: string;
  userName: string;
  cash: number;
  ownedStocks: Array<{ stock: Stock; count: number; position: number }>;
  influencePoints: number;
  ownedInfluenceCards: Array<InfluenceCard>;
};

export type GameState = {
  currentPlayer: string;
  currentRound: number;
  players: Record<string, PlayerState>;
  playerOrder: Array<string>;
  board: {
    availableStocks: Array<{ stock: Stock; available: number }>;
    eventCardDeck: Array<Event>;
    influenceCardDeck: Array<InfluenceCard>;
    republicanCandidateDeck: Array<Candidate>;
    democratCandidateDeck: Array<Candidate>;
    currentCandidates: [
      { candidate: Candidate | undefined; funds: number },
      { candidate: Candidate | undefined; funds: number }
    ];
    sectorIndicators: Record<Sector, number>;
    electedCandidates: Array<Candidate>;
  };
  events: Array<Event>;
};
