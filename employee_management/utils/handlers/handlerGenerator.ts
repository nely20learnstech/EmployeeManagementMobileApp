 // Reusable handler update that takes any data object and calls the provided mutation function.
 // Fonction de mise à jour réutilisable qui prend un objet de données et appelle la mutation fournie.
 // Reusable handler update that takes any data object and calls the provided mutation function.
// Fonction de mise à jour réutilisable qui prend un objet de données et appelle la mutation fournie.
import type { NavigateFn } from "@tanstack/react-router";
 
 export const createUpdateHandler = <T>(mutateFn: { mutate: (data: T) => void}) => {
    return async (updated: T) => {
      mutateFn.mutate(updated)
    }
 }


export const createDeleteHandler =<T>(
  deleteMutation: {mutate: (id: T) => void}
) => {
  return async (id: T) => {
    deleteMutation.mutate(id);
  }
}

export const createDeleteAndRedirectHandler =<T>(
  deleteMutation: {mutate: (id: T, options?: { onSuccess?: () => void}) => void},
  navigate: NavigateFn,
  redirectPath: string = "/employees",
) => {
  return async (id: T, onSuccess?: () => void) => {
    deleteMutation.mutate(id, {
      onSuccess: () => {
        navigate({ to: redirectPath });
        if (onSuccess) onSuccess();
      },
    });
  }
}
// Reusable delete handler that extracts the ID field (e.g., 'id', 'employee_id')
// from any entity object and calls the provided mutation.

// Fonction de suppression réutilisable qui extrait le champ ID (ex. : 'id', 'employee_id')
// depuis un objet et appelle la mutation fournie.

// export const createDeleteHandler = <T extends Record<string, any>, K extends keyof T>(
//   deleteMutation: { mutate: (id: T[K]) => void},
//   idKey: K
// ) => {
//   return async (entity: T) => {
//     const id = entity[idKey]
//     deleteMutation.mutate(id as string | number)
//   }
// }