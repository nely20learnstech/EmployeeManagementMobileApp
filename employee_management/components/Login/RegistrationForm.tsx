// src/pages/RegisterPage.tsx
import { useState } from "react";
import api from "@/services/api/access";
import { toast } from "react-toastify";
import { getPasswordErrors } from "@/utils/helper/checkPassword";
import { handleEmail } from "@/utils/handlers/EmailValidator";
import { Eye, EyeOff } from "lucide-react-native";
import { Link, router } from "expo-router";
import { KeyboardAvoidingView, Platform, TextInput, View } from "react-native";
import { Text } from "../ui/text";
import { Button } from "../ui/button";

export default function RegisterPage() {
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    password2: "",
    create_employee: true,
  });
  // const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const [passwordErrors, setPasswordErrors] = useState<string[]>([]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // setForm({ ...form, [e.target.name]: e.target.value });

    const { name, value } = e.target;
    setForm({ ...form, [name]: value });

    if (name === "password") {
      setPasswordErrors(getPasswordErrors(value));
    }

    if (name == "email"){
      const emailError = handleEmail(value);
      setErrors(prev => ({ ...prev, email: emailError || ""}));
    }

  };

  const handleSubmit = async () => {
    setErrors({});
    const fieldErrors: { [key: string]: string } = {};

    if (!form.username.trim()) fieldErrors.username = "Le nom d'utilisateur est requis.";
    if (!form.email.trim()) fieldErrors.email = "L'adresse email est requise.";
    if (!form.password.trim()) fieldErrors.password = "Le mot de passe est requis.";
    if (!form.password2.trim()) fieldErrors.password2 = "Veuillez confirmer le mot de passe.";
  
    // if (form.password && form.password2 && form.password !== form.password2) {
    //   fieldErrors.password2 = "Les mots de passe ne correspondent pas.";
    // }
  
    if (Object.keys(fieldErrors).length > 0) {
      setErrors(fieldErrors);
      return; // stop submit if errors exist
    }

    
    try {
      await api.post("auth/register/", form);
      setSuccess("Compte créé! Redirection vers login...");
      toast.success("Votre compte a été avec succés.");
      setTimeout(() => router.replace("/login"), 1500);
    } catch (err: any) {
      const data = err.response?.data;

      if (data && typeof data === "object") {
        const backendErrors: { [key: string]: string } = {};
        
        Object.entries(data).forEach(([key, value]) => {
          if (Array.isArray(value)) {
            fieldErrors[key] = value.join(" ");
          } else if (typeof value === "string") {
            fieldErrors[key] = value;
          }
        });
        setErrors(backendErrors);
      } else {
        setErrors({
          non_field_error: "Échec de l'inscription. Veuillez réessayer!",
        });
      }
      // console.log(err)
      // console.error(err.response?.data?.detail)
      // setError(
      //   err.response?.data?.detail || err.response?.data?.error || "Echec de l'inscription. Veuillez réessayer!"
      // );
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
        {errors.non_field_error && (
          <Text className="text-red-500 text-sm mb-2">{errors.non_field_error}</Text>
        )}
        {success && <Text className="text-green-500 text-sm mb-2">{success}</Text>}
        <div>
          <Text className="required">
            Nom d'utilisateur
          </Text>
          <TextInput
            className="border border-gray-300 rounded-md px-3 py-2"          
            value={form.username}
            onChange={handleChange}
          />
          {errors.username && <Text className="text-red-500 text-sm mt-2">{errors.username}</Text>}
        </div>
        <div>
          <Text className="required">
            Adresse email
          </Text>
          <input
            type="email"
            name="email"
            placeholder="exemple@domaine.com"
            className="custom-input-text"
            value={form.email}
            onChange={handleChange}
          />
          {errors.email && <Text className="text-red-500 text-sm mt-2">{errors.email}</Text>}
        </div>

        <div className="relative">
          <Text className="required">
            Mot de passe
          </Text>
          <input
            type={showPassword ? "text": "password"}
            name="password"
            // placeholder="Mot de passe"
            className="custom-input-text pr-10"
            value={form.password}
            onChange={handleChange}
          />

          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-[3rem] text-outer-space hover:text-gray-800"
          >
            {showPassword ? <EyeOff size={18}/> : <Eye size={18}/>}
          </button>

          {passwordErrors.length > 0 && (
            <ul className="text-red-500 text-sm mt-2 list-disc ml-5">
              {passwordErrors.map((err, idx) => (
                <li key={idx}>{err}</li>
              ))}
            </ul>
          )}
        </div>

        <div className="relative">
          <Text className="required">
            Confirmer mot de passe
          </Text>
          <input
            type={showConfirmPassword ? "text": "password"}
            name="password2"
            // placeholder="Mot de passe"
            className="custom-input-text"
            value={form.password2}
            onChange={handleChange}
          />

          <Button
           
            onPress={() => setShowConfirmPassword(!showConfirmPassword)}
            className="absolute right-3 top-[3rem] text-outer-space hover:text-gray-800"
          >
            {showConfirmPassword ? <EyeOff size={18}/> : <Eye size={18}/>}
          </Button>

          {form.password2 && form.password !== form.password2 && (
    <Text className="text-red-500 text-sm mt-2">
      Les mots de passe ne correspondent pas.
    </Text>
  )}        </div>

        <Button
         onPress={handleSubmit}
          disabled={
            !form.username || !form.email || !form.password || !form.password2
          }
          className={`font-semibold bg-gradient-to-r from-orange-400 to-halloween-orange text-white w-full py-2.5 rounded-lg lg:text-lg ${
            !form.username || !form.email || !form.password || !form.password2
              ? "opacity-50 cursor-not-allowed"
              : "hover:bg-orange-700"
          }`} >
          S'inscrire
        </Button>
        <Text className="mt-4 text-sm md:text-base text-center items-center">
          <span className="w-full mr-4">Vous avez déjà un compte?</span>
          <Link
            href="/login"
            className="font-semibold text-yellow-orange underline text-base lg:text-lg"
          >
            Login
          </Link>
        </Text>
      </View>
    </KeyboardAvoidingView>
  );
}
