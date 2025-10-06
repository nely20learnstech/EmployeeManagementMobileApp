// import type { Activity } from "@/types/activity";

// export const getActivitiesForDate = (
//     activities: Activity[],
//     date: Date
// ): Activity[] => {
//     // return activities.filter((activity) => activity.start_date === date);
//     return activities.filter(activity => {
//         return date >= new Date(activity.start_date) && date <= new Date(activity.end_date);
//     });
//   };

import type { Activity, Event } from "@/types/activity";

/**
 * Returns all activities that overlap with the given date.
 * @param activities - array of all activities
 * @param date - Date object for the day you want to get activities
 */
// export const getActivitiesForDate = (
//   activities: Activity[],
//   date: Date
// ): Activity[] => {
//   const dayStart = new Date(date);
//   dayStart.setHours(0, 0, 0, 0);

//   const dayEnd = new Date(date);
//   dayEnd.setHours(23, 59, 59, 999);

//   return activities.filter((activity) => {
//     const activityStart = new Date(activity.start_date);
//     const activityEnd = new Date(activity.end_date);

//     // Return true if activity overlaps the day
//     return activityStart <= dayEnd && activityEnd >= dayStart;
//   });
// };


export const getActivitiesForDate = (
  activities: Event[],
  date: Date
): Event[] => {
  const dayStart = new Date(date);
  dayStart.setHours(0, 0, 0, 0);

  const dayEnd = new Date(date);
  dayEnd.setHours(23, 59, 59, 999);

  return activities.filter((activity) => {
    const activityStart = new Date(activity.start_date);
    const activityEnd = new Date(activity.end_date);

    // Return true if activity overlaps the day
    return activityStart <= dayEnd && activityEnd >= dayStart;
  });
};




export const getActivitiesForDayView = (activities: Event[], date: Date): Event[] => {
  const dateStr = date.toDateString();
  return activities.filter(
    (activity) => new Date(activity.start_date).toDateString() === dateStr
  );
};
