import { useEffect } from "react";
import { useParams } from "react-router";

import { joinGame } from "./api/game.api";
import StockCardPile from "./components/StockCardPile";
import { useGameStateStore } from "./stores/gameStateStore";
import Portfolio from "./components/Portfolio";
import EndTurnButton from "./components/EndTurnButton";
import NewsMarquee from "./components/NewsMarquee";
import { useSessionId } from "./api/session.api";
import CandidateCardPile from "./components/CandidateCardPile";
import ElectedCandidateList from "./components/ElectedCandidateList";
import SectorIndicators from "./components/SectorIndicators";
import GameInfo from "./components/GameInfo";
import PlayerList from "./components/PlayerList";
import InfluenceList from "./components/InfluenceList";

const Game = () => {
  const { gameId } = useParams<{ gameId: string }>();
  const { sessionId } = useSessionId();
  const { gameState, connected, connect } = useGameStateStore();

  useEffect(() => {
    if (connected && sessionId) {
      joinGame(sessionId, gameId!);
    }
  }, [connected, sessionId, gameId]);

  useEffect(() => {
    connect(gameId!);
  }, [connect, gameId]);

  if (!gameState) {
    return <div>Loading...</div>;
  }

  return (
    <div className="h-screen p-8 space-y-8">
      <div className="flex gap-12">
        <div className="w-4/5 space-y-5">
          <div className="grid grid-rows-3 grid-cols-5 grid-flow-col gap-y-5 gap-x-2">
            {gameState.board.availableStocks.map((stock, index) => (
              <StockCardPile
                stock={stock.stock}
                count={stock.available}
                key={index}
              />
            ))}
          </div>
          <div className="flex gap-4 items-center justify-between">
            <CandidateCardPile
              party="republican"
              count={gameState.board.republicanCandidateDeck.length}
            />
            <span className="font-semibold text-stone-500">vs.</span>
            <CandidateCardPile
              party="democrat"
              count={gameState.board.democratCandidateDeck.length}
            />
          </div>
        </div>
        <div className="w-1/5 space-y-4">
          <GameInfo />
          <div className="h-px bg-gray-300"></div>
          <SectorIndicators />
          <div className="h-px bg-gray-300"></div>
          <PlayerList />
          <div className="h-px bg-gray-300"></div>
          <Portfolio />
          <div className="h-px bg-gray-300"></div>
          <ElectedCandidateList />
          <div className="h-px bg-gray-300"></div>
          <InfluenceList />
        </div>
      </div>

      <EndTurnButton />
      <NewsMarquee />
    </div>
  );
};

export default Game;
