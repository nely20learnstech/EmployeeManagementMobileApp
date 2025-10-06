import { useSuspenseQuery } from "@tanstack/react-query"
import { fetchLocationQueryOptions, fetchLocationsQueryOptions, } from "../services/queryOptions/locationsQueryOptions"


export const useLocations = () => {
  return (useSuspenseQuery(fetchLocationsQueryOptions()))
}



export const useLocation = (locationId: number) => {
    return (useSuspenseQuery(fetchLocationQueryOptions(locationId)))
  }


