import { queryOptions } from "@tanstack/react-query"
import { fetchNotifications } from "../api/notifications"

export const fetchNotificationsQueryOptions = (userId?: number) => {
    return queryOptions({
        queryKey: ["notifications", userId],
        queryFn: () => fetchNotifications(userId),
        enabled: !!userId,
    })
}