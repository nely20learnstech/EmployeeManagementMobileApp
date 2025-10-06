import { updateLeaveRequest } from "@/services/api/leaves";
import type { LeaveRequest } from "@/types/leave";
import { useMutation, useQueryClient } from "@tanstack/react-query"


export const useUpdateLeaveStatus = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateLeaveRequest,

    onMutate: async (updatedLeave: Partial<LeaveRequest>) => {
      // Cancel any outgoing refetches
      await queryClient.cancelQueries({ queryKey: ["leaveRequests"] });

      // Snapshot previous state
      const previousLeaves = queryClient.getQueryData<LeaveRequest[]>(["leaveRequests"]);

      // Optimistically update leaveRequests list
      if (previousLeaves) {
        queryClient.setQueryData<LeaveRequest[]>(["leaveRequests"], (old) =>
          old?.map((leave) =>
            leave.id === updatedLeave.id ? { ...leave, ...updatedLeave } : leave
          )
        );
      }

      // Handle leave balance for the *user of that leave*
      const leaveUserId = updatedLeave.user;
      if (leaveUserId) {
        const previousBalance = queryClient.getQueryData<{ 
          id: number; 
          user: number; 
          annual_leave: number; 
          remaining_annual_leave: number;
        }[]>(["annualLeaveBalance", leaveUserId]);

        if (previousBalance && updatedLeave.status) {
          const leave = previousLeaves?.find((l) => l.id === updatedLeave.id);
          let diff = 0;

          if (updatedLeave.status === "approved") {
            diff = leave?.total_days ?? 0;
          } else if (updatedLeave.status === "rejected") {
            diff = -(leave?.total_days ?? 0);
          }

          // Optimistically update the balance
          queryClient.setQueryData(
            ["annualLeaveBalance", leaveUserId],
            previousBalance.map((b) =>
              b.user === Number(leaveUserId)
                ? { ...b, remaining_annual_leave: b.remaining_annual_leave - diff }
                : b
            )
          );
        }

        return { previousLeaves, previousBalance, leaveUserId };
      }

      return { previousLeaves };
    },

    onError: (_err, _updatedLeave, context) => {
      if (context?.previousLeaves) {
        queryClient.setQueryData(["leaveRequests"], context.previousLeaves);
      }
      if (context?.previousBalance && context.leaveUserId) {
        queryClient.setQueryData(
          ["annualLeaveBalance", context.leaveUserId],
          context.previousBalance
        );
      }
    },

    onSettled: (_data, _error, _variables, context) => {
      // Always refetch after mutation to sync with server
      queryClient.invalidateQueries({ queryKey: ["leaveRequests"] });

      if (context?.leaveUserId) {
        queryClient.invalidateQueries({
          queryKey: ["annualLeaveBalance", context.leaveUserId],
        });
      }
    },
  });
};




