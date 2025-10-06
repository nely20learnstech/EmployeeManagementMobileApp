import { getLeaveBalance, updateLeaveBalance } from "@/services/api/leaves"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"

export const useAnnualLeaveBalance = (userId?: number | string) => {
    return useQuery({
      queryKey: ["annualLeaveBalance", userId],
      queryFn: () => getLeaveBalance(userId!),
      enabled: !!userId,
    });
  };

