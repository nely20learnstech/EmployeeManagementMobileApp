const currentYear = new Date().getFullYear()

export const years = Array.from(
    {length: (currentYear + 5 ) - 2010 + 1 },
    (_, i) => {
        const year = 2010 + i
        return {value: year, label: year.toString()}
    }
)