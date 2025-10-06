import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { Dispatch, SetStateAction } from "react";
import { toast } from "react-toastify";

type UseDeleteItemProps<T> = {
    deleteFn: (id: number | string) => Promise<any>;
    queryKey: string[];
    setItems?: Dispatch<SetStateAction<T[]>>;
    successMessage?: string;
    errorMessage?: string;
}


export const useDeleteItemWithState = <T>({
    deleteFn,
    queryKey,
    setItems,
    successMessage = "Suppression réussie.",
    errorMessage = "Erreur lors de la suppression."

}: UseDeleteItemProps<T>) => {
    const queryClient = useQueryClient()
  return useMutation({
    mutationFn: deleteFn,
    onMutate: async(id:  number | string) => {
        if(setItems){
            setItems((prev) => prev.filter((item: any) => item.id !== id))
        }
    },
    onError: () =>{
        toast.error(errorMessage);
        queryClient.invalidateQueries({ queryKey})
    },
    onSuccess: () => {
        toast.success(successMessage)
        queryClient.invalidateQueries({ queryKey})
    }
  })
}
