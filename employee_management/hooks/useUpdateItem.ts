import { toast } from "react-toastify"

// export const useUpdateItem = <T>(
//     updateFn: (data: T) => Promise<any>,
//     successMessage = "Mise à jour réussie",
//     errorMessage = "Erreur lors de la mise à jour"
// ) => {
//         const handleUpdate = async(
//          data: T,
//          onSuccess?: ()=> void

//         ):Promise<void> =>{
//             try {
//                 await updateFn(data)
//                 toast.success(successMessage)
//                 onSuccess?.()
//             }
//             catch(error: any){
//                 toast.error(error?.message || errorMessage)
//             }
//         }

//     return { handleUpdate }
// }

// import { useMutation, useQueryClient } from "@tanstack/react-query"

// export const useUpdateItem = <T extends { [key: string]: any}>(
//     mutationFn: (item: T) => Promise<any>,
//     queryKey: string
// ) => {

//     const queryClient = useQueryClient()


//   return useMutation({
//     mutationFn,

//     onMutate: async (updatedItem: T) => {
//         await queryClient.cancelQueries({ queryKey: [queryKey]})

//         const previousData = queryClient.getQueryData<T[]>([queryKey])

//         // Optmistically update cache
//         queryClient.setQueryData<T[]>([queryKey], (old: any) => {
//             if(!old) return old
//             return {
//                 ...old,
//                 results: old.map((item: T) => 
//                     item.id === updatedItem.id ? {...item, ...updatedItem } : item
//                 ),
//             }
//         })

//         return {previousData}
//     },

//     onError: (error, updatedItem,  context) => {
//         toast.error(`Erreur lors de la mise à jour. Erreur : , ${error}`)
//         console.error(error)
//         if (context?.previousData){
//             queryClient.setQueryData([queryKey], context.previousData)
//         }
//     },

//     onSuccess: () => {
//         toast.success("Modification effectuée avec succès")
//     },

//     onSettled: () => {
//         queryClient.invalidateQueries({ queryKey: [queryKey]})
//     }
//   })
// }




