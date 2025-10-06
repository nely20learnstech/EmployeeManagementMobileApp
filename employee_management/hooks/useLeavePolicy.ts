import { createLeavePolicy, getLeavePolicy, updateLeavePolicy } from "@/services/api/leaves";
import type { LeavePolicy } from "@/types/leave";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";

export const useLeavePolicy = (policyId : number | string) => {
  return useQuery({
    queryKey: ["leavePolicy", policyId],
    queryFn: () => getLeavePolicy(policyId),
    enabled: !!policyId
  });
};


export const useCreateLeavePolicy = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: createLeavePolicy,
    onSuccess: () => {
      queryClient.invalidateQueries({queryKey: ["leavePolicy"]}) // recharge la politique après création
        toast.success("Politique créée avec succès")
    },
  })
}


export const useUpdateLeavePolicy = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async(leavePolicy: Partial<LeavePolicy>) => {
        updateLeavePolicy(leavePolicy)
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["leavePolicy"] });
      queryClient.invalidateQueries({ queryKey: ["leaveBalances"] });
    }
  });
};
