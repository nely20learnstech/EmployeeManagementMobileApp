import { fetchNotificationsQueryOptions } from "@/services/queryOptions/notificationsQueryOptions";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect } from "react";
import { toast } from "react-toastify";
import useWebSocket from "react-use-websocket";

export type NotificationMessage = {
  message: string;
  sender?: any;
  actor?: any;
};

export default function useNotifications(userId?: number) {
  const queryClient = useQueryClient();

  const {data: notifications = [], refetch} = useUserNotifications(userId);
  // console.log("notifications", notifications)
  const socketUrl = userId
    ? `ws://localhost:9000/ws/notifications/${userId}/`
    : null;

  // console.log("App -- socketUrl", socketUrl);

  const { lastJsonMessage } = useWebSocket(socketUrl, {
    shouldReconnect: () => true,
  });

  useEffect(() => {
    // console.log("lastJsonMessage for websocket notifications", lastJsonMessage);

    if (!lastJsonMessage) return;

    const { message, sender, actor } = lastJsonMessage as NotificationMessage;

    toast.info(sender ? `${sender.username}: ${message} \n Acteur : ${ actor.username}` : message, {
      position: "top-right",
      autoClose: 5000,
      hideProgressBar: true,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
    });

    // Refetch notifications cache
    queryClient.invalidateQueries({ queryKey: ["notifications", userId] });
  }, [lastJsonMessage]);

  return { notifications, refetch}
}



export const useUserNotifications = (userId?: number) => {
  return useQuery(fetchNotificationsQueryOptions(userId));
};
