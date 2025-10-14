import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { KeyboardAvoidingView, Platform, TextInput, View } from "react-native";
import { Text } from "../ui/text";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { Link, router } from "expo-router";

export default function LoginForm() {
  const { login } = useAuth();


  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  // const [error, setError] = useState("");
  const [errors, setErrors] = useState<{ detail?: string }>({});
  const handleSubmit = async () => {
    setErrors({});


    try {
      const loggedUser = await login(username, password);
      if(loggedUser.is_staff || loggedUser.is_superuser){
          console.log("is_staff or is_superuser", loggedUser.is_staff, loggedUser.is_superuser)
          router.replace("/home");
        } // redirect after login
      else 
        router.replace("/welcome");

    } catch (err: any) {
      console.error(err)
      console.error("login error", err.response?.data?.detail )

      if(err.response?.data){
        const data = err.response.data;

        setErrors({
          detail: data.detail,
        })
      }
      else {
        setErrors({detail: "Login échoué"});
      }
      
    }
  };

  return (
    <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? 'padding': 'height'}
        className="flex-1 items-center justify-center bg-background px-4"
    >
      <View
        className="w-full bg-white p-10 rounded-lg shadow-md max-w-md border"
      >
        <Text className="text-2xl font-bold text-center mb-4">Login</Text>
        {errors.detail && <Text className="text-red-500 text-sm mb-2">{errors.detail}</Text>}

        <View className="mb-4">
          <Text>Nom d'utilisateur</Text>
          <TextInput
            value={username}
            className="border border-gray-300 rounded-md px-3 py-2"          
            onChangeText={setUsername}
          />
        </View>
        <View>
          {" "}
          <Text>Mot de passe</Text>
          <TextInput
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            className="border border-gray-300 rounded-md px-3 py-2"           
             
            
          />
        </View>
        <Button
            onPress={handleSubmit}
          disabled={!username || !password}
          className={`font-semibold bg-gradient-to-r from-orange-400 to-halloween-orange text-white w-full py-2.5 rounded-lg lg:text-lg ${
            !username || !password
              ? "opacity-50 cursor-not-allowed"
              : "hover:bg-orange-700"
          }`}        
          >
          <Text>Login</Text>
        </Button>
        <View className="mt-4 text-sm md:text-base text-center items-center">
          <Text className="w-full mr-4">Vous n'avez pas de compte?</Text>
          <Link
            href="/register"
            className="font-semibold text-yellow-orange underline text-base lg:text-lg"
          >
            S'inscrire
          </Link>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}
