import { io, Socket } from "socket.io-client";

const sockets: Record<string, Socket> = {};

export const getSocket = (namespace: string): Socket => {
  if (!sockets[namespace]) {
    sockets[namespace] = io(`${process.env.NEXT_PUBLIC_SOCKET_URL}/${namespace}`, {
      transports: ["websocket"],
      autoConnect: true,
    });
  }
  return sockets[namespace];
};
