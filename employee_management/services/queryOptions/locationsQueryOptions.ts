import { queryOptions } from "@tanstack/react-query";
import { getLocation, getLocations } from "../api/locations";

export const fetchLocationQueryOptions = (locationId : number | null) => 
    queryOptions({
        queryKey: ['location', locationId],
        queryFn: () => getLocation(locationId),
        enabled: !!locationId, // Only fetch if locationId is not null
    })


export const fetchLocationsQueryOptions = () => 
    queryOptions({
        queryKey: ['locations'],
        queryFn: getLocations,
    })


   