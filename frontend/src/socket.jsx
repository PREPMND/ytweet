import { io } from "socket.io-client";
import api from "./api/api.jsx";

/*
  How the socket proves who you are:

  1. Before every connect (and every automatic reconnect), socket.io-client
     calls the `auth` function below.
  2. It asks the API for a fresh 60-second "socket ticket". That request
     carries the normal login cookie, so the API knows who you are.
  3. The ticket is handed to the socket service in the handshake. The socket
     service checks its signature and takes your user id from it.

  If you are not logged in, the ticket request fails, we send no ticket, and
  the socket service refuses the connection ("unauthorized").
*/
export const socket = io(import.meta.env.VITE_SOCKET_BACKEND, {
    autoConnect: false,
    transports: ["websocket"],
    withCredentials: true,
    auth: (cb) => {
        api.get("/socket/ticket")
            .then((res) => cb({ ticket: res.data?.data?.ticket }))
            .catch(() => cb({}));
    },
});
