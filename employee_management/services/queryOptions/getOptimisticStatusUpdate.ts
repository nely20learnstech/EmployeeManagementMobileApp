// services/queryOptions/getOptimisticStatusUpdate.ts
import type { QueryClient } from "@tanstack/react-query";
import type { LeaveRequest } from "@/types/leave";

export const getOptimisticStatusUpdate = (
  queryClient: QueryClient,
  id: number,
  updates: Partial<Pick<LeaveRequest, "status" | "rejection_reason">>
) => {
  return {
    onMutate: async () => {
      await queryClient.cancelQueries({ queryKey: ["leaves"] });
      await queryClient.cancelQueries({ queryKey: ["leave", id] });

      const prevLeaves =
        queryClient.getQueryData<LeaveRequest[]>(["leaves"]) || [];
      const prevLeave = queryClient.getQueryData<LeaveRequest>(["leave", id]);

      // Optimistically update the single item
      queryClient.setQueryData<LeaveRequest>(["leave", id], (old) =>
        old ? { ...old, ...updates } : old
      );

      // Optimistically update the list
      queryClient.setQueryData<LeaveRequest[]>(["leaves"], (old) =>
        old
          ? old.map((leave) =>
              leave.id === id ? { ...leave, ...updates } : leave
            )
          : []
      );

      return { prevLeave, prevLeaves };
    },
    onError: (_err: unknown, _vars: unknown, ctx: any) => {
      if (ctx?.prevLeave) {
        queryClient.setQueryData(["leave", id], ctx.prevLeave);
      }
      if (ctx?.prevLeaves) {
        queryClient.setQueryData(["leaves"], ctx.prevLeaves);
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["leave", id] });
      queryClient.invalidateQueries({ queryKey: ["leaves"] });
    },
  };
};
