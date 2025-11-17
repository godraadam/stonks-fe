import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { joinLobby, leaveLobby } from "./api/lobby.api";
import { updateUserInfo } from "./api/session.api";
import { startGame } from "./api/game.api";
import { useLobbyStateStore } from "./stores/lobbyStateStore";
import { useUserInfo } from "./hooks/useUserInfo";

const LobbyPage = () => {
  const { gameId } = useParams<{ gameId: string }>();
  const { userInfo, refetch: refetchUserInfo } = useUserInfo();
  const { lobbyState, connected, connect } = useLobbyStateStore();
  const [userName, setUserName] = useState<string>("");

  const navigate = useNavigate();

  function onStartGame() {
    if (!userInfo) {
      return;
    }
    startGame(userInfo?.sessionId, gameId!);
  }

  function onLeave() {
    if (!userInfo) {
      return;
    }
    leaveLobby(gameId!, userInfo.sessionId).then(() => navigate("/"));
  }

  useEffect(() => connect(gameId!), [gameId, connect]);

  async function onJoin() {
    if (!userInfo || !userName?.length) {
      return;
    }
    await updateUserInfo(userInfo.sessionId, { userName });
    refetchUserInfo();
  }

  useEffect(() => {
    if (userInfo?.userName && connected) {
      joinLobby(gameId!, userInfo.sessionId, userInfo.userName);
    }
  }, [connected, gameId, userInfo]);

  useEffect(() => {
    if (lobbyState?.started) {
      navigate(`/game/${gameId}`);
    }
  }, [lobbyState, navigate, gameId]);

  if (!userInfo) {
    return (
      <div className="flex items-center justify-center h-screen text-sm text-stone-700">
        Loading...
      </div>
    );
  }

  if (!userInfo.userName) {
    return (
      <div className="h-screen flex items-center justify-center">
        <div className="space-y-2 w-md">
          <input
            type="text"
            placeholder="Enter name"
            className="placeholder:text-gray-400 px-3 py-2 w-full h-fit caret-stone-700 focus:outline-none border border-stone-400 focus:border-stone-700 rounded-lg"
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
          />
          <button
            disabled={userName.length === 0}
            className="w-full border cursor-pointer border-stone-700 bg-stone-700 text-white rounded-lg px-3 py-2 hover:bg-stone-600 transition-colors disabled:cursor-not-allowed disabled:opacity-75"
            onClick={onJoin}
          >
            Join game {gameId}
          </button>
        </div>
      </div>
    );
  }

  if (!lobbyState) {
    return (
      <div className="flex items-center justify-center h-screen text-sm text-stone-700">
        Loading..
      </div>
    );
  }

  return (
    <div className="h-screen flex justify-center items-center flex-col gap-4">
      <h1 className="text-4xl text-stone-900 font-medium">
        Lobby for {gameId}
      </h1>
      <div className="flex gap-2">
        <div className="text-stone-700">Players:</div>
        {lobbyState.players.map((player) => (
          <div key={player.sessionId} className="text-stone-900 font-medium">
            {player.userName}
          </div>
        ))}
      </div>
      <div className="flex gap-2 w-lg">
        {lobbyState.owner == localStorage.getItem("session") && (
          <button
            onClick={onStartGame}
            className="w-full border cursor-pointer border-stone-700 bg-stone-700 text-white rounded-lg px-3 py-2 hover:bg-stone-600 transition-colors disabled:cursor-not-allowed disabled:opacity-75"
          >
            Start game
          </button>
        )}
        <button
          onClick={onLeave}
          className="border w-full cursor-pointer hover:bg-stone-50 border-stone-700 text-stone-700 rounded-lg px-3 py-2 hover:text-stone-600 transition-colors disabled:cursor-not-allowed disabled:opacity-75"
        >
          Leave game
        </button>
      </div>
    </div>
  );
};

export default LobbyPage;
