import {
  fetchActivityQueryOptions,
  fetchActivitiesQueryOptions,
  fetchEventsQueryOptions,
} from "@/services/queryOptions/activitiesQueryOptions";
import { useQuery, useSuspenseQuery } from "@tanstack/react-query";

export const useActivities = () => {
  return useSuspenseQuery(fetchActivitiesQueryOptions());
};

export const useActivity = (activityId: number) => {
  return useQuery(fetchActivityQueryOptions(activityId));
};

export const useEvents = (startDate?: string, endDate?: string) => {
  return useSuspenseQuery(fetchEventsQueryOptions(startDate, endDate));
};

