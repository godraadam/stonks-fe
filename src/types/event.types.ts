import type { LobbyState } from "./lobby.types";

export type GameEvent =
  | { eventType: "user_joined"; sessionId: string }
  | { eventType: "user_rejoined"; sessionId: string }
  | { eventType: "user_left"; sessionId: string }
  | { eventType: "game_started" }
  | { eventType: "game_over" }
  | { eventType: "begin_turn"; sessionId: string }
  | { eventType: "end_turn"; sessionId: string }
  | { eventType: "buy_stock"; sessionId: string; stockId: number }
  | { eventType: "sell_stock"; sessionId: string; stockId: number }
  | { eventType: "buy_influence_card"; sessionId: string; cardId: number }
  | { eventType: "play_influence_card"; sessionId: string; cardId: number }
  | { eventType: "play_event_card"; sessionId: string; cardId: number }
  | {
      eventType: "fund_candidate";
      sessionId: string;
      candidateId: number;
      amount: number;
    };

export type LobbyEvent =
  | { eventType: "lobby_created"; lobby: LobbyState }
  | { eventType: "user_joined"; lobby: LobbyState }
  | { eventType: "user_left"; lobby: LobbyState }
  | { eventType: "game_started" };
