import { useMutation, useQueryClient } from "@tanstack/react-query"
import { string } from "zod"
import { deleteEmployeeFile } from "../services/api/files"
import { toast } from "react-toastify"

export const useDeleteEmployeeFile = () => {
    const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({
        type, id, employeeId
    }: {
        type:  "resumes" | "cover-letters" | "multiple-documents",  
        id: string | number
        employeeId: string
    }) => deleteEmployeeFile({ type, id}),
    onSuccess:(_, {type, employeeId })=> {
        queryClient.invalidateQueries({ queryKey: [type, employeeId]})
        toast.success("Fichier supprimé avec succès.")
    },
    onError: (error: any) => {
        const message = 
            error?.response?.data?.detail ||
            error?.response?.data?.message ||
            "Erreur lors de la suppression du fichier."

        toast.error(message)
    }
  })
}
