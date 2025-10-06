import { useQuery, useSuspenseQuery } from "@tanstack/react-query"
import { fetchSkillAreaQueryOptions, fetchSkillAreasQueryOptions, fetchSkillsByEmployee, } from "../services/queryOptions/skillsQueryOptions"


export const useSkillAreas = () => {
  return (useSuspenseQuery(fetchSkillAreasQueryOptions()))
}



export const useSkillArea = (skillAreaId: number) => {
    return (useSuspenseQuery(fetchSkillAreaQueryOptions(skillAreaId)))
  }

// fetch skills for employeeId
export const useSkills = (employeeId: string) => {
  return useQuery(fetchSkillsByEmployee(employeeId));
};

