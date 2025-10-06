import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateSkill } from "@/services/api/skills";
import { getUpdateSkillOptimisticOptions } from "@/services/queryOptions/updateSkillOptimistic";

export function useUpdateSkill() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateSkill,
    ...getUpdateSkillOptimisticOptions(queryClient, ["competencies"]),
  });
}
