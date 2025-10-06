export interface Activity {
    id: string | number;
    owner?: string | number;
    employee:  string;
    employee_first_name?: string;
    employee_last_name: string;
    workplace_name: string;
    workplace: string | number;
    title: string;
    description?: string;
    start_date: Date;
    end_date: Date;
    start_time: string;
    end_time: string;
    create_at?: string | Date;
    update_at?: string | Date;
    color: string;
    recurrence?: "none" | "daily" | "weekly" | "monthly" | "yearly" | "weekdays" | "custom";
    custom_recurrence?: {
        frequency: "daily" | "weekly" | "monthly" | "yearly";
        interval: number; // every X days/weeks/months/years
        weekdays?: number[]; 
        end_condition: "never" | "after" | "on_date";
        end_after?: number; // occurrences
        end_on_date?: string; 
    };
    occurrence?: string;
    occurrence_override?: boolean;
}

export interface Event {
    id: string | number;
    activity_id: number;
    title: string;
    description?: string;
    employee: string;
    employee_first_name?: string;
    employee_last_name?: string;
    workplace: string | number;
    workplace_name?: string;
    start_date: Date;
    end_date: Date;
    start_time: string;
    end_time: string;
    color: string;
    cancelled: boolean;
    is_recurring: boolean;
    overridden: boolean;
    created_at?: string | Date;
    updated_at?: string | Date;
    original_start: string;
}


export interface Occurrence {
    id: string;
    activity: number;
    start_date : Date;
    end_date: Date;
    cancelled : boolean;
    employee_id: string;
    workplace_id: string;
    title: string;
    description: string;
    color: string;
    employee_first_name?: string;
    employee_last_name: string;
    workplace_name: string;
}


// export interface CalendarDay {
//     date: Date;
//     isCurrentMonth: boolean;
//     isToday: boolean;
//     activities: Activity[];
// }


export interface CalendarDay {
    date: Date;
    isCurrentMonth: boolean;
    isToday: boolean;
    activities: Event[];
}

export const activityColors = [
    { name: 'Blue', value: 'bg-blue-500', light: 'bg-blue-100', text: 'text-blue-700', border: 'border border-blue-600 '},
    { name: 'Red', value: 'bg-red-500', light: 'bg-red-100', text: 'text-red-700', border: 'border border-red-600' },
    { name: 'Green', value: 'bg-green-500', light: 'bg-green-100', text: 'text-green-700', border: 'border border-green-600' },
    { name: 'Purple', value: 'bg-purple-500', light: 'bg-purple-100', text: 'text-purple-700', border: 'border border-purple-600' },
    { name: 'Orange', value: 'bg-orange-500', light: 'bg-orange-100', text: 'text-orange-700', border: 'border border-orange-600' },
    { name: 'Pink', value: 'bg-pink-500', light: 'bg-pink-100', text: 'text-pink-700', border: 'border border-pink-600' },
    { name: 'Amber', value: 'bg-amber-500', light: 'bg-amber-100', text: 'text-amber-700', border: 'border border-amber-600'},
    { name: 'Yellow', value: 'bg-yellow-500', light: 'bg-yellow-100', text: 'text-yellow-700', border: 'border border-yellow-600'},
    { name: 'Zinc', value: 'bg-zinc-500', light: 'bg-zinc-100', text: 'text-zinc-700', border: 'border border-zinc-600'},
    { name: 'Violet', value: 'bg-violet-500', light: 'bg-violet-100', text: 'text-violet-700', border: 'border border-violet-600'},
    // { name: 'Rose', value: 'bg-rose-500', light: 'bg-rose-200', text: 'text-rose-700'},
]