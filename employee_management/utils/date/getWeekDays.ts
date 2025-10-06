import type { Activity, CalendarDay, Event } from "@/types/activity";
import { getStartOfWeek } from "./getStartOfWeek";
import { getActivitiesForDate } from "./getActivitiesForDate";

// export const getWeekDays = (date: Date, activities: Activity[]): CalendarDay[] => {
//     const start = getStartOfWeek(date);
//     const days : CalendarDay[] = [];
//     const today = new Date();

//     for (let i = 0; i < 7; i++){
//         const dayDate = new Date(start);
//         dayDate.setDate(start.getDate() + i);
//         days.push({
//             date: dayDate,
//             isCurrentMonth: dayDate.getMonth() === date.getMonth(),
//             isToday: dayDate.toDateString() === today.toDateString(),
//             activities: getActivitiesForDate(activities, dayDate)
//         })
//     }
    
//     return days;
// }

export const getWeekDays = (date: Date, activities: Event[]): CalendarDay[] => {
    const start = getStartOfWeek(date);
    const days : CalendarDay[] = [];
    const today = new Date();

    for (let i = 0; i < 7; i++){
        const dayDate = new Date(start);
        dayDate.setDate(start.getDate() + i);
        days.push({
            date: dayDate,
            isCurrentMonth: dayDate.getMonth() === date.getMonth(),
            isToday: dayDate.toDateString() === today.toDateString(),
            activities: getActivitiesForDate(activities, dayDate)
        })
    }
    
    return days;
}