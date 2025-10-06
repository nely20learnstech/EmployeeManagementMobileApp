export type Notification = {
    id: number;
    message: string;
    sender?: { username: string };
    is_read: boolean;
    created_at: string;
  };