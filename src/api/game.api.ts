import { HTTP_BACKEND_URL } from "../consts";

export async function createGame(sessionId: string, userName: string) {
  const resp = await fetch(`${HTTP_BACKEND_URL}/game`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ownerSessionId: sessionId, userName }),
  });
  const { gameId } = (await resp.json()) as { gameId: string };
  return gameId;
}

export async function startGame(sessionId: string, gameId: string) {
  await fetch(`${HTTP_BACKEND_URL}/game/${gameId}/start`, {
    method: "POST",
    headers: { Authorization: `Session ${sessionId}` },
  });
}

export async function joinGame(sessionId: string, gameId: string) {
  await fetch(`${HTTP_BACKEND_URL}/game/${gameId}/join`, {
    method: "POST",
    headers: { Authorization: `Session ${sessionId}` },
  });
}
