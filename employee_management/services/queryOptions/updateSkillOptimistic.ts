// updateSkillOptimistic.ts
import { QueryClient, type UseMutationOptions } from "@tanstack/react-query";
import type { Skill } from "@/types/skill";

// Force that the updated item has an `id`
type SkillWithId = Partial<Skill>;

export function getUpdateSkillOptimisticOptions(
  queryClient: QueryClient,
  queryKey: unknown[]
): UseMutationOptions<Skill, unknown, SkillWithId, { previousData?: Skill[] }> {
  return {
    onMutate: async (updatedItem) => {
      await queryClient.cancelQueries({ queryKey });

      const previousData = queryClient.getQueryData<Skill[]>(queryKey);

      // Optimistically update cache
      queryClient.setQueryData<Skill[]>(queryKey, (old) =>
        old
          ? old.map((item) =>
              item.id === updatedItem.id
                ? { ...item, ...updatedItem }
                : item
            )
          : []
      );

      return { previousData };
    },
    onError: (_err, _newItem, context) => {
      if (context?.previousData) {
        queryClient.setQueryData(queryKey, context.previousData);
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey });
    },
  };
}
