const regex = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i;
const emptyEmailMessage = '* Ce champ ne peut pas être vide.';
const invalidEmailMessage = "Votre adresse est invalide. Essayez de nouveau."

export function handleEmail(userEmail: string)
{
    console.log(userEmail)
    
    if(!regex.test(userEmail))
    {
        // Check if the email input field is empty
        if(!userEmail){
            return emptyEmailMessage;
        }
        return invalidEmailMessage;
    }    
}