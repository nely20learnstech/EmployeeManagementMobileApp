// hooks/useCreateItem.ts
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'react-toastify';

export function useCreateItemWithResponseAndPayload<TResponse, TPayload>(
  mutationFn: (payload: TPayload) => Promise<TResponse>,
  queryKeysToInvalidate: string[] = [],
  successMessage = 'Item created successfully.',
  errorMessage = 'An error occurred while creating the item.'
) {
  const queryClient = useQueryClient();

  const {
    mutate,
    data,
    isPending,
    isSuccess,
    isError,
    error,
  } = useMutation<TResponse, Error, TPayload>({
    mutationFn,
    onSuccess: () => {
      // Show success toast
      toast.success(successMessage);

      // Invalidate relevant queries
      queryKeysToInvalidate.forEach((key) => {
        queryClient.invalidateQueries({ queryKey: [key] });
      });
    },
    onError: (err) => {
      toast.error(errorMessage);
      console.error('Create item error:', err);
    },
  });

  return {
    mutate,
    data,
    isPending,
    isSuccess,
    isError,
    error,
  };
}
