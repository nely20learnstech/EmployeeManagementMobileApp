import type { ChangeEvent, Dispatch, SetStateAction } from "react"


/**
 * A date input handler with strong validation:
 * - Checks valid date format
 * - Optional: disallow future dates
 * */ 
export const handleDateChange = <T extends object>(
    setFormData: Dispatch<SetStateAction<T>>,
    options?: { disallowFuture?: boolean}
) => (event: ChangeEvent<HTMLInputElement>)=> {

    const {name, value } = event.target;

    const isValidDate = /^\d{4}-\d{2}-\d{2}$/.test(value);

    // Validate if the value is avalid ISO date string
    const date = new Date(value);

    if (!isValidDate) {
        console.error("Invalid date format");
        return;
    }

    const parsedDate = new Date(value);

    if(isNaN(parsedDate.getTime()))
    {
        console.error("Invalid date value");
        return;
    }

    if(options?.disallowFuture && parsedDate > new Date()){
        console.error("Date cannot be in the future.")
        return;
    }

    setFormData((prev) => ({
        ...prev,
        [name]: parsedDate.toISOString(),
    }));

 
};
