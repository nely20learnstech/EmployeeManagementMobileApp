import type { UpdateUserPayload, User } from "@/types/user"
import { makeRequest } from "./access"

export const getUsers = async() : Promise<User[]> => {
    return makeRequest("/users/privileges/");
}

export const updateUser= async({id, field, value}: UpdateUserPayload) => {
   const response = await makeRequest(`/users/privileges/${id}/`, {
        method: "PATCH",
        data: {[field] : value} // computed property name
   });

   return response.data
}

export const deleteUser = async(id : number) => {
    return makeRequest(`/users/privileges/${id}/`,{
        method: "DELETE",
    });
}

