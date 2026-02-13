import { io } from "socket.io-client";

export const socket = io(import.meta.env.VITE_SERVER_URL || "http://localhost:3000", {
    transports: ["websocket", "polling"],
    reconnection: true,
    reconnectionDelay: 1000,
    reconnectionAttempts: 5,
});

socket.on("connect_error", (error) => {
    console.warn("Socket.IO connection error:", error.message);
});

socket.on("disconnect", (reason) => {
    console.warn("Socket.IO disconnected:", reason);
});

export default socket;
