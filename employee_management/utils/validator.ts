// Check if required field is empty
export const isRequired = (value: string) => {
    return value.trim() !== '' 
}

// Valid date
export const isValidDate = (value: string) => {
    const date = new Date(value)
    return !isNaN(date.getTime())
}

// Valid phone number
export const isValidPhoneNumber = (value: string) => {
    const phoneNumberPattern = /^[0-9]{10}$/
    return phoneNumberPattern.test(value)
}