import { View, Text } from 'react-native'
import React from 'react'
import { useRouter } from 'expo-router'
import { Button } from '@/components/ui/button';
import { ArrowRightIcon } from 'lucide-react-native';

export default function NotFoundScreen() {
    const router = useRouter();
  return (
    <main className="grid min-h-full place-items-center">
    <View className="text-center">
        <Text className="text-xl font-semibold text-orange-300">404</Text>
        <Text className="mt-4 text-5xl font-semiblod tracking-tight text-balance text-gray-900 sm:text-7xl">
            Page non trouvée
        </Text>

        <Text className="mt-6 text-lg font-medium text-pretty text-gray-500 sm:text-xl/4">
            {"Désolé, nous n'avons pas pu trouver la page que vous recherchez."}
        </Text>

        <View className="mt-10 flex items-center justify-center gap-x-6">
            <Button
              onPress={() => router.replace("/")}
            >
                Retour à l'accueil
            </Button>

            <Button className="text-sm font-semibold text-gray-900 md:text-base flex justify-center items-center gap-2">
                Contacter le support <span aria-hidden="true"><ArrowRightIcon className="w-5 h-5"/></span>
            </Button>
        </View>
       
    </View>
</main>
  )
}