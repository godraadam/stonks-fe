import { useCallback, useEffect, useState } from "react";
import { UserInfo } from "../types/user.types";
import { fetchUserInfo, useSessionId } from "../api/session.api";

export function useUserInfo() {
  const { sessionId } = useSessionId();
  const [userInfo, setUserInfo] = useState<UserInfo>();
  const [isLoading, setIsLoading] = useState(false);

  const getUserInfo = useCallback(() => {
    if (sessionId) {
      setIsLoading(true);
      fetchUserInfo(sessionId)
        .then(setUserInfo)
        .finally(() => setIsLoading(false));
    }
  }, [sessionId]);

  useEffect(() => {
    // fetch user info
    getUserInfo();
  }, [getUserInfo]);

  return { userInfo, isLoading, refetch: getUserInfo };
}
