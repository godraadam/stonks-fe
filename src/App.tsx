import { useState } from "react";
import { useNavigate } from "react-router";
import { useSessionId } from "./api/session.api";
import { createGame } from "./api/game.api";

function App() {
  const [gameId, setGameId] = useState<string>("");
  const [userName, setUserName] = useState<string>("");
  const navigate = useNavigate();
  const { sessionId, isLoading } = useSessionId();

  async function onCreateGame() {
    if (!sessionId) {
      return;
    }
    const gameId = await createGame(sessionId, userName);
    navigate(`/lobby/${gameId}`);
  }

  function onJoinGame() {
    navigate(`/lobby/${gameId}`);
  }

  if (isLoading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="flex items-center justify-center h-screen">
      <div className="w-lg flex items-center flex-col gap-2">
        <input
          type="text"
          placeholder="Enter your name"
          className="placeholder:text-gray-400 w-full px-3 py-2 h-fit caret-stone-700 focus:outline-none border border-stone-400 focus:border-stone-700 rounded-lg"
          value={userName}
          onChange={(e) => setUserName(e.target.value)}
        />
        <button
          onClick={onCreateGame}
          disabled={userName.length === 0}
          className="w-full border cursor-pointer border-stone-700 bg-stone-700 text-white rounded-lg px-3 py-2 hover:bg-stone-600 transition-colors disabled:cursor-not-allowed disabled:opacity-75"
        >
          Create game
        </button>
        Or
        <div className="flex gap-2 w-full">
          <input
            type="text"
            placeholder="Enter game Id"
            className="placeholder:text-gray-400 px-3 py-2 w-1/2 h-fit caret-stone-700 focus:outline-none border border-stone-400 focus:border-stone-700 rounded-lg"
            value={gameId}
            onChange={(e) => setGameId(e.target.value)}
          />
          <button
            disabled={gameId.length < 4 || userName.length === 0}
            onClick={onJoinGame}
            className="border w-full cursor-pointer hover:bg-stone-50 border-stone-700 text-stone-700 rounded-lg px-3 py-2 hover:text-stone-600 transition-colors disabled:cursor-not-allowed disabled:opacity-75"
          >
            Join game
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
