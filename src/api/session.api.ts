import { useEffect, useState } from "react";
import { HTTP_BACKEND_URL } from "../consts";
import { UserInfo } from "../types/user.types";

export async function createSession() {
  const resp = await fetch(`${HTTP_BACKEND_URL}/session`, { method: "POST" });
  const { sessionId } = (await resp.json()) as { sessionId: string };
  return sessionId;
}

export async function fetchUserInfo(sessionId: string) {
  const resp = await fetch(`${HTTP_BACKEND_URL}/session`, {
    headers: { Authorization: `Session ${sessionId}` },
  });
  return (await resp.json()) as UserInfo;
}

export async function updateUserInfo(
  sessionId: string,
  payload: { userName?: string }
) {
  const resp = await fetch(`${HTTP_BACKEND_URL}/session`, {
    method: "PUT",
    headers: {
      Authorization: `Session ${sessionId}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });
  return (await resp.json()) as UserInfo;
}

export function useSessionId() {
  const [sessionId, setSessionId] = useState<string>();
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const maybeSessionId = localStorage.getItem("session");
    if (maybeSessionId) {
      setSessionId(maybeSessionId);
    } else {
      setIsLoading(true);
      createSession()
        .then((sessionId) => {
          localStorage.setItem("session", sessionId);
          setSessionId(sessionId);
        })
        .finally(() => setIsLoading(false));
    }
  }, []);

  return { sessionId, isLoading };
}
