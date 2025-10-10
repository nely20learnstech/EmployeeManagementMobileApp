import type { Notification } from "@/types/notification";
import { makeRequest } from "./access";

// Fetch notifications (with optional user_id)
export const fetchNotifications = async (
  userId?: number
): Promise<Notification[]> => {
  const params: Record<string, any> = {};
  if (userId) params.user_id = userId;
  return makeRequest(`/notifications/`, { params });
};

// Mark single notification
export const markNotificationRead = async (id: number) => {
  return makeRequest(`notifications/${id}/mark-read/`, {
    method: "PATCH",
  });
};

// Mark all notifications as read
export const markAllNotificationsRead = async (userId?: number) => {
  const params: Record<string, any> = {};
  if (userId) params.user_id = userId;
  return makeRequest(`notifications/mark-all-read/`, {
    method: "PATCH",
    params,
  });
};


// Delete one notification
export const deleteNotification = async (id: number) => {
    return makeRequest(`notifications/${id}/delete/`, {
      method: "DELETE",
    })
  }
  
// Delete all user's notifications
export const deleteAllNotifications = async () => {
    return makeRequest(`notifications/delete/`, {
      method: "DELETE",
    })
}