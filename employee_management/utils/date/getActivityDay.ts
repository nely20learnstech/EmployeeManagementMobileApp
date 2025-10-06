import type { Activity, CalendarDay, Event } from "@/types/activity";
import { getActivitiesForDate } from "./getActivitiesForDate";


// export const getActivityDay = (date: Date, activities: Activity[]): CalendarDay => {
//     const today = new Date();
//     const dateFormatted = date;
//     return {
//         date,
//         isCurrentMonth: true,
//         isToday: dateFormatted === today,
//         activities: getActivitiesForDate(activities, dateFormatted)
//     }
// }


export const getActivityDay = (date: Date, activities: Event[]): CalendarDay => {
    const today = new Date();
    const dateFormatted = date;
    return {
        date,
        isCurrentMonth: true,
        isToday: dateFormatted.toDateString() === today.toDateString(),
        activities: getActivitiesForDate(activities, dateFormatted)
    }
}