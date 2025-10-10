
import { ActivityFormValues } from '@/types/activityformValues';
import type { Activity, Event, Occurrence } from '../../types/activity';
import { makeRequest } from './access';


export const getActivity = async (activityId: number) : Promise<Activity> => {
   return makeRequest(`/activities/${activityId}/`)
}


export const getActivities = async(): Promise<Activity[]> => {
    const data = await makeRequest("/activities/")
    return data
}

export const getOccurrences = async(): Promise<Occurrence[]> => {
    return makeRequest("/occurrences");
}




export const createActivity = async (activity: Partial<ActivityFormValues>) => {
    return makeRequest(`/activities/`, {
        method: "POST",
        data: activity,
    })
}

export const deleteActivity = async (activityId: number | string) => {
    return makeRequest(`/activities/${activityId}/`, {
        method: "DELETE",
    })
}


export const updateActivity = async(activity: Partial<ActivityFormValues>): Promise<Event> => {
    return makeRequest(`/activities/${activity.activity_id}/`, {
         method: "PATCH",
         data: activity
    });
 }
 


export const getEvents = async (startDate?: string, endDate?: string): Promise<Event[]> => {
    const queryParams = new URLSearchParams();
    if(startDate) queryParams.append('start_date', startDate);
    if(endDate) queryParams.append('end_date', endDate);
    return makeRequest(`/events/?${queryParams.toString()}`)
}

