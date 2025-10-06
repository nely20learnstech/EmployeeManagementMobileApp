import { queryOptions } from "@tanstack/react-query";
import { getSkillArea, getSkillAreas, getSkillsByEmployee } from "../api/skills";

export const fetchSkillAreaQueryOptions = (skillAreaId : number | null) => 
    queryOptions({
        queryKey: ['skill-area', skillAreaId],
        queryFn: () => getSkillArea(skillAreaId),
        enabled: !!skillAreaId, // Only fetch if skillAreaId is not null
    })


export const fetchSkillAreasQueryOptions = () => 
    queryOptions({
        queryKey: ['skill-areas'],
        queryFn: getSkillAreas,
    })


export const fetchSkillsByEmployee = (employeeId : string) => 
    queryOptions({
        queryKey: ['competencies', employeeId],
        queryFn: () => getSkillsByEmployee(employeeId),
        enabled: !!employeeId, // Only fetch if skillAreaId is not null
    })