
import { makeRequest } from '@/lib/makeRequest';
import type { Skill, SkillArea } from '../../types/skill';


export const getSkill = async (skillId: number | null) : Promise<Skill> => {
   return makeRequest(`/competencies/${skillId}/`)
}

export const getSkillsByEmployee = async (employeeId: string) : Promise<Skill[]> => {
    const data = await makeRequest(`/competencies/?employee=${employeeId}/`)
    return data
 }


export const getSkills = async(): Promise<Skill[]> => {
    const data = await makeRequest("/competencies/")
    return data
}


export const createSkill = async (skill: Partial<Skill>) => {
    return makeRequest(`/competencies/`, {
        method: "POST",
        data: skill,
    })
}


export const updateSkill= async(skill: Partial<Skill>) => {
   return makeRequest(`/competencies/${skill.id}/`, {
        method: "PATCH",
        data: skill
   })
}


export const deleteSkill = async(id: number | string) => {
    return makeRequest(`/competencies/${id}/`, {
        method: "DELETE"
   })  
}


// Skill area

export const getSkillArea  = async (skillAreaId: number | null) : Promise<SkillArea> => {
    return makeRequest(`/competency-areas/${skillAreaId}/`)
 }
 

 
 export const getSkillAreas = async(): Promise<SkillArea[]> => {
     const data = await makeRequest("/competency-areas/")
     return data
 }
 
 
 export const createSkillArea  = async (skillArea: Partial<SkillArea>) => {
     return makeRequest(`/competency-areas/`, {
         method: "POST",
         data: skillArea,
     })
 }
 

 export const updateSkillArea = async(skillArea: Partial<SkillArea>) => {
    return makeRequest(`/competency-areas/${skillArea.id}/`, {
         method: "PATCH",
         data: skillArea
    })
 }
 
 
 export const deleteSkillArea  = async(id: number | string) => {
     return makeRequest(`/competency-areas/${id}/`, {
         method: "DELETE"
    })  
 }
 

 
 
 
