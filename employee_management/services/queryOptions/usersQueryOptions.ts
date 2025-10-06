import { queryOptions } from "@tanstack/react-query";
import { getUsers } from "../api/users";

export const fetchUsersQueryOptions = () => 
    queryOptions({
        queryKey: ["users"],
        queryFn: getUsers
    })