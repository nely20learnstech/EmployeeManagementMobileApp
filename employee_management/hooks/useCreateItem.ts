import { useMutation, useQueryClient } from "@tanstack/react-query"
import { toast } from "react-toastify"

export const useCreateItem = <TData = any, TVariables = any>(
    mutationFn: (data: TVariables) => Promise<TData>,
    queryKeyToInvalidate?: string,
    successMessage = "Création réussie",
    errorMessage = "Erreur lors de la création",
    onSuccessCallback?: (data: TData) => void
) => {
    
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn,
        onSuccess: (data) => {
            toast.success(successMessage)
            if(queryKeyToInvalidate){
                queryClient.invalidateQueries({ 
                    queryKey: Array.isArray(queryKeyToInvalidate) 
                    ? queryKeyToInvalidate
                    : [queryKeyToInvalidate]
                });
            }

            if(onSuccessCallback){
                onSuccessCallback(data);
            }
        },
        onError: (error: any) => {
            // toast.error(error?.message ?? errorMessage)
            console.error(error?.message ?? errorMessage)
        }
    })
}


