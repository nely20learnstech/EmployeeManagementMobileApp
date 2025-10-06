import { useQueryClient } from "@tanstack/react-query"
import { useEffect } from "react";
import useWebSocket from "react-use-websocket";

export type LeaveWSMessage = {
    type: string;
    action?: string;
    id?: number;
    status?: string;
    user?: string;
}


export const useLeavesSocket = () => {
    const queryClient = useQueryClient();
    const wsUrl = "ws://localhost:9000/ws/leaves/"

    const {lastJsonMessage} = useWebSocket(wsUrl, {
        shouldReconnect: () => true,
    })

    // console.log("WebSocket Data", lastJsonMessage)
  
    useEffect(() => {
        const message = lastJsonMessage as LeaveWSMessage | null;
        if(message?.type?.startsWith("leave")){
            // Invalidate queries on any leave change
            queryClient.invalidateQueries({queryKey: ["leaveStatus"]})
            queryClient.invalidateQueries({queryKey: ["leaveReport"]})
        }
    }, [lastJsonMessage])
}
