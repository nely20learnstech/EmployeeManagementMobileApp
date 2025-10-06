import { useMutation, useQueryClient } from "@tanstack/react-query";
import { getOptimisticDeleteOptions } from "../services/queryOptions/getOptimisticDeleteOptions";

// export const useDeleteItem = (
//     deleteFn: (id: string | number) => Promise<any>,
//     queryKey: string
// ) => {

//     const queryClient = useQueryClient()

//   return useMutation({
//      mutationFn: deleteFn,

//         onMutate: async (id) => {
//             await queryClient.cancelQueries({ queryKey: [queryKey]})

//             const previousData = queryClient.getQueryData<any>([queryKey])

//             // Optmistically update cache
//             queryClient.setQueryData<any>([queryKey], (old: any) => {
//                 if(!old) return old
//                 return {
//                     ...old,
//                     results: old.filter((item: any) => item.id !== id),
//                 }
//             })

//             return {previousData}
//         },

//         onError: (error, id,  context) => {
//             toast.error(`Erreur lors de la mise à jour. Erreur : , ${error}`)

//             if (context?.previousData){
//                 queryClient.setQueryData([queryKey], context.previousData)
//             }
//         },

//         onSuccess: () => {
//             toast.success("Modification effectuée avec succès")
//         },

//         onSettled: () => {
//             queryClient.invalidateQueries({ queryKey: [queryKey]})
//         }
//       })

// }

export const useDeleteItem = <T extends { id: string | number } = any>(
  deleteFn: (id: string | number) => Promise<any>,
  queryKey: string,
  idKey: keyof T = "id"
) => {
  const queryClient = useQueryClient();

  return useMutation(
    getOptimisticDeleteOptions<T>(deleteFn, {
      queryKey,
      queryClient,
      idKey,
    })
  );
};
