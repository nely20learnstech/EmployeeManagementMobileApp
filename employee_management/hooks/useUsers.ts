import { fetchUsersQueryOptions } from "@/services/queryOptions/usersQueryOptions"
import { useQuery } from "@tanstack/react-query"

export const useUsers = () => 
    useQuery(fetchUsersQueryOptions())