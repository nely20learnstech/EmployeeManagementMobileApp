import { queryOptions } from "@tanstack/react-query";
import { getWorkplace, getWorkplaces } from "../api/workplaces";

export const fetchWorkplaceQueryOptions = (workplaceId : number | null) => 
    queryOptions({
        queryKey: ['workplace', workplaceId],
        queryFn: () => getWorkplace(workplaceId),
        enabled: !!workplaceId, // Only fetch if workplaceId is not null
    })


export const fetchWorkplacesQueryOptions = () => 
    queryOptions({
        queryKey: ['workplaces'],
        queryFn: getWorkplaces,
    })


   