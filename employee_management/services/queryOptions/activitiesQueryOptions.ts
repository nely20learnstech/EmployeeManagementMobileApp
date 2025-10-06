import { queryOptions } from "@tanstack/react-query";
import { getActivity, getActivities, getEvents } from "../api/activities";

export const fetchActivitiesQueryOptions = () =>
  queryOptions({
    queryKey: ["activities"],
    queryFn: () => getActivities(),
  });

export const fetchActivityQueryOptions = (activityId: number) =>
  queryOptions({
    queryKey: ["activitie", activityId],
    queryFn: () => getActivity(activityId),
    enabled: !!activityId,
  });


  export const fetchEventsQueryOptions = (startDate?: string, endDate?: string) =>
    queryOptions({
      queryKey: ["events", startDate, endDate],
      queryFn: () => getEvents(startDate, endDate),
    });
