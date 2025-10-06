export const getDefaultDateRange = () => {
    const now = new Date();
    const year = now.getFullYear()
    const month = now.getMonth()

    const start = new Date(year, month, 1);
    const end = new Date(year, month + 1, 0, 23, 59, 59) // last day of the current month

    return{
        start_date: start,
        end_date: end
    };
}