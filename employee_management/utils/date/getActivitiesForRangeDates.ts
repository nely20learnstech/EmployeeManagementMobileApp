import type { Activity } from "@/types/activity";

export const getActivitiesForRangeDates = (
    activities: Activity[],
    date: string
): Activity[] => {
    return activities.filter(activity => {
        return date >= activity.start_date && date <= activity.end_date;
    });
};