import { format, parseISO, isValid } from "date-fns";

export const safeFormat = (date: any) => {
    if (!date) return null;
    const parsedDate = typeof date === "string" ? parseISO(date) : new Date(date);
    return isValid(parsedDate) ? format(parsedDate, "yyyy-MM-dd") : null;
  };