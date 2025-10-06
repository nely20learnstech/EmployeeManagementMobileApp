import { QueryClient } from "@tanstack/react-query"
import { toast } from "react-toastify"

interface Options<T> {
  queryKey: string
  queryClient: QueryClient
  idKey?: keyof T
}

export function getOptimisticDeleteOptions<T = {id: number | string; employee_id : string; payroll_id: string}>(
  deleteFn: (id: string | number) => Promise<any>,
  { queryKey, queryClient, idKey = "id" as keyof T }: Options<T>
) {
  return {
    mutationFn: deleteFn,
    
    onMutate: async (id: string | number) => {
      await queryClient.cancelQueries({ queryKey: [queryKey] })

      const previousData = queryClient.getQueryData<any>([queryKey])

      queryClient.setQueryData<any>([queryKey], (old: any) => {
        if (!old) return old
        return {
          ...old,
          results: old.filter((item: T) => item[idKey] !== id),
        }
      })

      return { previousData }
    },

    onError: (error: any, _id: any, context: any) => {
      toast.error(`Erreur lors de la suppression. Erreur : ${error}`)

      if (context?.previousData) {
        queryClient.setQueryData([queryKey], context.previousData)
      }
    },

    onSuccess: () => {
      toast.success("Suppression réussie")
    },

    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: [queryKey] })
    },
  }
}


export function getOptimisticDeleteOptionsForEmployee<T = any>(
  deleteFn: (id: string | number) => Promise<any>,
  { queryKey, queryClient, idKey = "id" as keyof T }: Options<T>
) {
  return {
    mutationFn: deleteFn,
    
    onMutate: async (id: string | number) => {
      await queryClient.cancelQueries({ queryKey: [queryKey] })

      const previousData = queryClient.getQueryData<any>([queryKey])

      queryClient.setQueryData<any>([queryKey], (old: any) => {
        if (!old) return old
        return {
          ...old,
          results: old.filter((item: T) => item[idKey] !== id),
        }
      })

      return { previousData }
    },

    onError: (error: any, _id: any, context: any) => {
      toast.error(`Erreur lors de la suppression. Erreur : ${error}`)

      if (context?.previousData) {
        queryClient.setQueryData([queryKey], context.previousData)
      }
    },

    onSuccess: () => {
      toast.success("Suppression réussie")
    },

    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: [queryKey] })
    },
  }
}



export function getOptimisticPayrollDeleteOptions<T = { id: number | string }>(
  deleteFn: (id: string | number) => Promise<any>,
  { queryKey, queryClient, idKey = "id" as keyof T }: Options<T>
) {
  return {
    mutationFn: deleteFn,

    onMutate: async (id: string | number) => {
      await queryClient.cancelQueries({ queryKey: [queryKey] });

      const previousData = queryClient.getQueryData<any>([queryKey]);

      queryClient.setQueryData<any>([queryKey], (old: any) => {
        if (!old) return old;
        return old.filter((item: T) => item[idKey] !== id); // ✅ directly filter array
      });

      return { previousData };
    },

    onError: (error: any, _id: any, context: any) => {
      toast.error(`Erreur lors de la suppression. Erreur : ${error}`);

      if (context?.previousData) {
        queryClient.setQueryData([queryKey], context.previousData);
      }
    },

    onSuccess: () => {
      toast.success("Suppression réussie");
    },

    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: [queryKey] });
    },
  };
}

