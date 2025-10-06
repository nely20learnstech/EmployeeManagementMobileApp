import { useSuspenseQuery } from "@tanstack/react-query"
import { fetchWorkplaceQueryOptions, fetchWorkplacesQueryOptions, } from "../services/queryOptions/workplacesQueryOptions"


export const useWorkplaces = () => {
  return (useSuspenseQuery(fetchWorkplacesQueryOptions()))
}



export const useWorkplace = (workplaceId: number) => {
    return (useSuspenseQuery(fetchWorkplaceQueryOptions(workplaceId)))
  }


