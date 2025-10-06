// import type { Employee } from "./employee";
export type ProfiencyLevel = "beginner" | "junior" | "confirmed" | "senior" | "lead" 

// export interface Skill {
//     id: number | string;
//     employee: string;
//     competency_area: string | number;
//     competency_name: string;
//     competency_proficiency_level: string;
//     competency_proficiency_score: string;
//     competency_years_of_experience: number;
// }

export type Skill = {
  id?: string | number;
  competency_area: string;
  competency_name: string;
  employee: string;
  competency_definition: string;
  competency_proficiency_level: string;
  competency_proficiency_score: number;
  competency_years_of_experience: number;
};


export interface SkillArea {
    id: number;
    competency_area_name: string;
    competency_area_description: string;
}