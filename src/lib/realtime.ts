import { useTaskStore } from "../store/Tasks";

export function connectRealtime() {
    const socket = new WebSocket("ws://localhost:8080");

    socket.onopen = () => {
        //console.log("Realtime connected");
    };

    socket.onmessage = (event) => {
        const data = JSON.parse(event.data);
        //console.log("Realtime message:", data);
    };

  return socket;
}

