// import { notFound } from "@tanstack/react-router"
import type { AxiosError } from "axios"
import Toast from 'react-native-toast-message';

export default function handleAxiosError(error: AxiosError | any): never {
    const response = error?.response
    const data = response?.data

    let message = "Une erreur s'est produite."

    if(response) {
        const status = response.status
        console.log(response)

        switch (status){
            case 400:
                if (data?.message?.balance_error) {
                    message = data.message.balance_error;
                  } else if (typeof data === "string") {
                    message = data;
                  } else if (data?.detail) {
                    message = data.detail;
                  } else {
                    message = "Requête invalide";
                  }
                  break;
            case 403:
                message = "Vous n'êtes pas autorisé à effectuer cette action."
                break
            case 404:
                message = "Ressource introuvable."
                // throw notFound()
            case 500:
                message = data?.detail || "Erreur interne du serveur."
                break
            default:
                if (typeof data === "string")
                    message = data
                if (data?.message)
                    message = data.message
                if (data?.detail)
                    message = data.detail
        }
    }
    
    if (error?.message?.includes("Network"))
        message = "Impossible de se connecter au serveur."

    Toast.show({
        type: 'error',
        text1: message
    })
    // throw new Error(message)
}

// function notFound() {
//     throw new Error("Function not implemented.")
// }

