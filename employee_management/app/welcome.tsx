import { useRouter } from "expo-router";
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { View } from "react-native";

export default function WelcomePage() {
  const router = useRouter();

  return (
    <View className="flex-1 place-items-center ">
      <Text className="text-2xl text-white">
        Gestion des salariés
      </Text>
    <Button onPress={() => router.push("/login")}>
     <Text>Login</Text>
    </Button>
    </View>
  );
}
