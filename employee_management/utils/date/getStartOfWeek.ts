// Get start of the current week (Sunday)
export const getStartOfWeek = (date: Date) => {
    const d = new Date(date);
    const day = d.getDay();  // 0 (Sunday) - 6 (Saturday)
    d.setDate(d.getDate() - day);
    return d;
}