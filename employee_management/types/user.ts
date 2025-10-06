export interface UpdateUserPayload {
    id: number;
    field: "is_staff" | "is_superuser";
    value: boolean;
}

export interface User {
    id: number;
    username: string;
    email: string;
    is_staff: boolean;
    is_superuser: boolean;
  }

