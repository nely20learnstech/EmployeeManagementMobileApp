import { useMutation, useQueryClient } from "@tanstack/react-query"
import { updateDepartment } from "../services/api/departments"

export const useUpdateDepartment = () => {
    const queryClient = useQueryClient()

  return useMutation({
    mutationFn: updateDepartment,
    onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["departments"]}) // Refetch all departments after update
    }
  })
}
