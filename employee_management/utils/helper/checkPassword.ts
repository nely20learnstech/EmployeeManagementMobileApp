
const passwordRules = [
    {regex: /^(?=.*[a-z])/, message: "Au moins une minuscule"},
    {regex: /(?=.*[A-Z])/, message: "Au moins une majuscule"},
    {regex: /(?=.*[0-9])/, message: "Au moins un chiffre"},
    {regex: /(?=.*[@$!%*?&])/, message: "Au moins un caractère spécial (ex: @$!%*?&)"},
    {regex: /.{8,}/, message: "Au moins 8 caractères"},
]


export const getPasswordErrors = (password:  string): string [] => {
    return passwordRules
        .filter(rule => !rule.regex.test(password))
        .map(rule => rule.message)
}
