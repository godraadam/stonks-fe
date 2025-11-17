import { io } from "socket.io-client";
import { WS_BACKEND_URL } from "./consts.ts";

export const socket = io(WS_BACKEND_URL);
