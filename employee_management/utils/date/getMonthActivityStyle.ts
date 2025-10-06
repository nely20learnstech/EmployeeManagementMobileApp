import type { Activity } from "@/types/activity";

export const getMonthActivityStyle = (
    activity: Activity,
    currentDay: Date
  ) => {
    const HOUR_HEIGHT = 64; // match your time slot height
  
    const startDateTime = new Date(`${activity.start_date}T${activity.start_time}`);
    const endDateTime = new Date(`${activity.end_date}T${activity.end_time}`);
  
    const dayStart = new Date(currentDay);
    dayStart.setHours(0, 0, 0, 0);
  
    const dayEnd = new Date(currentDay);
    dayEnd.setHours(23, 59, 59, 999);
  
    // Clip start/end to the current day
    const clippedStart = startDateTime < dayStart ? dayStart : startDateTime;
    const clippedEnd = endDateTime > dayEnd ? dayEnd : endDateTime;
  
    const topMinutes = clippedStart.getHours() * 60 + clippedStart.getMinutes();
    const endMinutes = clippedEnd.getHours() * 60 + clippedEnd.getMinutes();
    const heightMinutes = endMinutes - topMinutes;
  
    return {
      top: `${(topMinutes / 60) * HOUR_HEIGHT}px`,
      height: `${(heightMinutes / 60) * HOUR_HEIGHT}px`,
    };
  };
  