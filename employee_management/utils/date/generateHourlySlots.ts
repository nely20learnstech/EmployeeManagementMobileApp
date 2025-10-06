export const generateHourlySlots = () => {
    const slots: string[] = [];
    for (let hour = 0; hour <24; hour ++) {
        const h = String(hour).padStart(2, "0");
        slots.push(`${h}:00`)
    }

    return slots;
}

