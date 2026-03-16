import { useEffect, useRef } from "react";
import { getSocket, connectSocket, disconnectSocket } from "../services/socket";
import { useAuth } from "../contexts/AuthContext";

export function useSocket() {
  const { token, isAuthenticated } = useAuth();
  const connectedRef = useRef(false);

  useEffect(() => {
    if (isAuthenticated && token && !connectedRef.current) {
      connectSocket(token);
      connectedRef.current = true;
    }

    return () => {
      if (connectedRef.current) {
        disconnectSocket();
        connectedRef.current = false;
      }
    };
  }, [isAuthenticated, token]);

  return getSocket();
}

export function useSocketEvent(event, handler) {
  const handlerRef = useRef(handler);
  handlerRef.current = handler;

  useEffect(() => {
    const socket = getSocket();

    const listener = (data) => handlerRef.current(data);

    socket.on(event, listener);

    return () => {
      socket.off(event, listener);
    };
  }, [event]);
}