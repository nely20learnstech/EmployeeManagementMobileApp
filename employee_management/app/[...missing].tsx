import { View, Text } from 'react-native'
import React from 'react'
import { useRouter } from 'expo-router'
import { Button } from '@/components/ui/button';
import { ArrowRightIcon } from 'lucide-react-native';

export default function NotFoundScreen() {
    const router = useRouter();
  return (
    <View className="grid min-h-full place-items-center">
    <View className="">
        <Text className="text-xl font-semibold text-orange-300 text-center">404</Text>
        <Text className="mt-4 text-5xl font-semiblod tracking-tight text-balance text-center text-white sm:text-7xl">
            Page non trouvée
        </Text>

        <Text className="mt-6 text-lg font-medium text-pretty text-center text-gray-100 sm:text-xl/4">
            {"Désolé, nous n'avons pas pu trouver la page que vous recherchez."}
        </Text>

        <View className="mt-10 flex items-center justify-center gap-6">
            <Button
                className='text-white '
              onPress={() => router.replace("/")}
            >
                <Text>Retour à l'accueil</Text>
            </Button>

            <Button className="text-sm font-semibold text-gray-100 dark:text-gray-900 md:text-base flex justify-center items-center gap-2">
                 <Text> Contacter le support <ArrowRightIcon className="w-5 h-5"/></Text>
            </Button>
        </View>
       
    </View>
</View>
  )
}