export type Session = {
  sessionId: string;
  userName: string;
  gameId: string;
};

export type LobbyState = {
  gameId: string;
  players: Array<Session>;
  owner: string;
  started: boolean;
};
