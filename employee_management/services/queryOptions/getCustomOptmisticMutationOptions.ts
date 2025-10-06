import { QueryClient } from '@tanstack/react-query'

export const getCustomOptimisticMutationOptions = <T extends { id: number | string }>(
  queryClient: QueryClient,
  queryKey: string[]
) => ({
  onMutate: async (updatedItem: T) => {
    await queryClient.cancelQueries({ queryKey })

    const previousData = queryClient.getQueryData<T[]>(queryKey)

    queryClient.setQueryData<T[]>(queryKey, (oldData) =>
      oldData?.map((item) =>
        item.id === updatedItem.id ? { ...item, ...updatedItem } : item
      ) ?? []
    )

    return { previousData }
  },

  onError: (_err: unknown, _newItem: T, context: { previousData?: T[] } | undefined) => {
    if (context?.previousData) {
      queryClient.setQueryData(queryKey, context.previousData)
    }
  },

  onSettled: () => {
    queryClient.invalidateQueries({ queryKey })
  },
})


export const getCustomOptimisticMutationOptionsForEmployee = <T extends { employee_id: number | string }>(
  queryClient: QueryClient,
  queryKey: string[]
) => ({
  onMutate: async (updatedItem: T) => {
    await queryClient.cancelQueries({ queryKey })

    const previousData = queryClient.getQueryData<T[]>(queryKey)

    queryClient.setQueryData<T[]>(queryKey, (oldData) =>
      oldData?.map((item) =>
        item.employee_id === updatedItem.employee_id ? { ...item, ...updatedItem } : item
      ) ?? []
    )

    return { previousData }
  },

  onError: (_err: unknown, _newItem: T, context: { previousData?: T[] } | undefined) => {
    if (context?.previousData) {
      queryClient.setQueryData(queryKey, context.previousData)
    }
  },

  onSettled: () => {
    queryClient.invalidateQueries({ queryKey })
  },
})


export const getCustomOptimisticMutationOptionsForPayroll = <T extends { payroll_id: number | string }>(
  queryClient: QueryClient,
  queryKey: string[]
) => ({
  onMutate: async (updatedItem: T) => {
    await queryClient.cancelQueries({ queryKey })

    const previousData = queryClient.getQueryData<T[]>(queryKey)

    queryClient.setQueryData<T[]>(queryKey, (oldData) =>
      oldData?.map((item) =>
        item.payroll_id === updatedItem.payroll_id ? { ...item, ...updatedItem } : item
      ) ?? []
    )

    return { previousData }
  },

  onError: (_err: unknown, _newItem: T, context: { previousData?: T[] } | undefined) => {
    if (context?.previousData) {
      queryClient.setQueryData(queryKey, context.previousData)
    }
  },

  onSettled: () => {
    queryClient.invalidateQueries({ queryKey })
  },
})


export const getCustomOptimisticMutationOptionsForActivities = <T extends { activity_id: number | string }>(
  queryClient: QueryClient,
  queryKey: string[]
) => ({
  onMutate: async (updatedItem: T) => {
    await queryClient.cancelQueries({ queryKey })

    const previousData = queryClient.getQueryData<T[]>(queryKey)

    queryClient.setQueryData<T[]>(queryKey, (oldData) =>
      oldData?.map((item) =>
        item.activity_id === updatedItem.activity_id ? { ...item, ...updatedItem } : item
      ) ?? []
    )

    return { previousData }
  },

  onError: (_err: unknown, _newItem: T, context: { previousData?: T[] } | undefined) => {
    if (context?.previousData) {
      queryClient.setQueryData(queryKey, context.previousData)
    }
  },

  onSettled: () => {
    queryClient.invalidateQueries({ queryKey })
  },
})
