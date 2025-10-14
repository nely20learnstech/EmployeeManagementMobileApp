// src/pages/RegisterPage.tsx
import { useState } from "react";
import api from "@/services/api/access";
import { getPasswordErrors } from "@/utils/helper/checkPassword";
import { handleEmail } from "@/utils/handlers/EmailValidator";
import { Eye, EyeOff } from "lucide-react-native";
import { Link, router } from "expo-router";
import { KeyboardAvoidingView, Platform, TextInput, TouchableOpacity, View } from "react-native";
import { Text } from "../ui/text";
import { Button } from "../ui/button";
import { useForm, Controller } from "react-hook-form";


export default function RegisterForm() {
  const { control, handleSubmit, watch, setError, formState: { errors } } = useForm({
    defaultValues: {
      username: "",
      email: "",
      password: "",
      password2: "",
    },
  });


  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [passwordErrors, setPasswordErrors] = useState<string[]>([]);

  const passwordValue = watch("password");
  // const [backendErrors, setBackendErrors] = useState<{ [key: string]: string }>({});


  const onSubmit = async (data: any) => { 

    try {
      await api.post("auth/register/", {...data, create_employee: true});
      // .success("Votre compte a été avec succés.");
      setTimeout(() => router.replace("/login"), 1500);
    } catch (err: any) {
      const backend = err.response?.data;
      if (backend) {
        Object.keys(backend).forEach((key) => {
          setError(key as any, { message: backend[key].join(" ") });
        });
      }
    }
  };

  return (
    <KeyboardAvoidingView
     behavior={Platform.OS === "ios" ? 'padding': 'height'}
    className="flex items-center justify-center h-full"
    >
      <View
        className="flex flex-col gap-5 bg-white p-10 rounded-lg shadow-md max-w-80 md:min-w-150 border"
      >
        <Text className="text-2xl font-bold text-center mb-4">Inscription</Text>
        {/* {errors.non_field_error && (
          <Text className="text-red-500 text-sm mb-2">{errors.non_field_error}</Text>
        )} */}
        {/* {success && <Text className="text-green-500 text-sm mb-2">{success}</Text>} */}
          {/* Username */}
          <Controller
          control={control}
          name="username"
          rules={{ required: "Le nom d'utilisateur est requis." }}
          render={({ field: { onChange, value } }) => (
            <>
              <Text>Nom d'utilisateur</Text>
              <TextInput
                value={value}
                onChangeText={onChange}
                placeholder="Entrez votre nom d'utilisateur"
                className="border border-gray-300 rounded-md px-3 py-2"
              />
              {errors.username && <Text className="text-red-500">{errors.username.message}</Text>}
            </>
          )}
        />
       
        {/* Email */}
        <Controller
          control={control}
          name="email"
          rules={{
            required: "L'adresse email est requise.",
            validate: (v) => handleEmail(v) || "Email invalide",
          }}
          render={({ field: { onChange, value } }) => (
            <>
              <Text>Adresse email</Text>
              <TextInput
                value={value}
                onChangeText={onChange}
                keyboardType="email-address"
                placeholder="exemple@domaine.com"
                className="border border-gray-300 rounded-md px-3 py-2"
              />
              {errors.email && <Text className="text-red-500">{errors.email.message}</Text>}
            </>
          )}
        />

          <Controller
            control={control}
            name="password"
            rules={{
              required: "Le mot de passe est requis.",
              validate: (v) => {
                const errors = getPasswordErrors(v);
                setPasswordErrors(errors);
                return errors.length === 0 || "Mot de passe invalide"
              }
            }}

            render={({ field: {onChange, value}}) => (
              <>
                <Text>Mot de passe</Text>
                <View className="relative">
                  <TextInput
                    value={value}
                    onChangeText={(val) => {
                      onChange(val);
                      setPasswordErrors(getPasswordErrors(val));
                    }}

                    placeholder="Mot de passe"
                    secureTextEntry={!showPassword}
                    className="border border-gray-300 rounded-md px-3 py-2"
                  />

                  <TouchableOpacity
                    className="absolute right-3 top-[0.8rem]"
                    onPress={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff size={18}/> : <Eye size={18}/>}
                  </TouchableOpacity>
                </View>

                {passwordErrors.length > 0 && (
                  <View className="mt-2">
                    {passwordErrors.map((err, i) => (
                    <Text key={i} className="text-red-500 text-sm list-disc">
                      {err}
                    </Text>
                  ))}
                  </View>
                )}
              </>
            )}
          
          />


  <Controller
          control={control}
          name="password2"
          rules={{
            required: "Veuillez confirmer votre mot de passe.",
            validate: (v) =>
              v === passwordValue || "Les mots de passe ne correspondent pas.",
          }}
          render={({ field: { onChange, value } }) => (
            <>
              <Text>Confirmer le mot de passe</Text>
              <View className="relative">
                <TextInput
                  value={value}
                  onChangeText={onChange}
                  placeholder="Confirmer le mot de passe"
                  secureTextEntry={!showConfirmPassword}
                  className="border border-gray-300 rounded-md px-3 py-2"
                />
                <TouchableOpacity
                  className="absolute right-3 top-[0.8rem]"
                  onPress={() => setShowConfirmPassword(!showConfirmPassword)}
                >
                  {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </TouchableOpacity>
              </View>
              {errors.password2 && <Text className="text-red-500">{errors.password2.message}</Text>}
            </>
          )}
        />

        <Button
         onPress={handleSubmit(onSubmit)}
         
          className={`font-semibold bg-gradient-to-r from-orange-400 to-halloween-orange text-white w-full py-2.5 rounded-lg lg:text-lg}`} >
          S'inscrire
        </Button>
        <Text className="mt-4 text-sm text-center items-center">
          <span className="w-full mr-4">Vous avez déjà un compte?</span>
          <Link
            href="/login"
            className="font-semibold underline"
          >
            Login
          </Link>
        </Text>
      </View>
    </KeyboardAvoidingView>
  );
}
