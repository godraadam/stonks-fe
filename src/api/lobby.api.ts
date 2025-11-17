import { HTTP_BACKEND_URL } from "../consts";

export async function joinLobby(
  gameId: string,
  sessionId: string,
  userName: string
) {
  await fetch(`${HTTP_BACKEND_URL}/lobby/${gameId}/join`, {
    method: "POST",
    headers: {
      Authorization: `Session ${sessionId}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ userName }),
  });
}

export async function leaveLobby(gameId: string, sessionId: string) {
  await fetch(`${HTTP_BACKEND_URL}/lobby/${gameId}/leave`, {
    method: "POST",
    headers: { Authorization: `Session ${sessionId}` },
  });
}
