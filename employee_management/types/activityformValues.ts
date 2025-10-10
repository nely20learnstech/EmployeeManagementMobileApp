export interface ActivityFormValues {
    activity_id: string | number; // For linking to parent Activity
    employee: string;
    workplace: string | number;
    title: string;
    description?: string;
    start_date: Date;
    end_date: Date;
    dateRange: { from: Date; to: Date };
    start_time: string;
    end_time: string;
    color: string;
    workplace_name: string;
    recurrence?: "none" | "daily" | "weekly" | "monthly" | "yearly" | "weekdays" | "custom";
    custom_recurrence?: {
      frequency: "daily" | "weekly" | "monthly" | "yearly";
      interval: number; // every X days/weeks/months/years
      weekdays?: number[];
      end_condition: "never" | "after" | "on_date";
      end_after?: number; // occurrences
      end_on_date?: string;
    };
    edit_mode?: "this" | "this_and_following" | "all";
    original_start?: string;
    cancelled: boolean;
  }