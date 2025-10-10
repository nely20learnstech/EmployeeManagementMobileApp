import { useAllEmployees } from "@/hooks/useEmployees"
import { ActivityIndicator, View } from "react-native";
import Animated, { FadeInDown, FadeOut } from "react-native-reanimated";
import { Text } from "../ui/text";
import { Employee } from "@/types/employee";
import { uppercaseWord } from "@/utils/stringFormatter/uppercaseWord";
import { FlatList } from "react-native-reanimated/lib/typescript/Animated";
import "@/global.css"

export const EmployeeList = () => {
    const {data: employees, isLoading, error} = useAllEmployees();

    if (isLoading) {
      return(
        <View className="flex-1 justify-center items-center">
          <ActivityIndicator size="large" className="bg-slate-300"/>
        </View>
      )
    }

    if(error)
    {
      return(
        <View className="flex-1 justify-center items-center">
          <Text className="text-red-400">Une erreur est survenue lors du chargement des données des employés</Text>
        </View>
      )
    }

    const renderItem = ({ item, index} : {item: Employee; index: number})=> (
      <Animated.View
        entering={FadeInDown.delay(index * 100).springify()}
        exiting={FadeOut}
        className="bg-orange-50 p-4 rounded-lg elevation-md border"
      >
        <Text>{uppercaseWord(item.employee_last_name)}</Text>
        <Text>{item.employee_first_name}</Text>
        <Text>{item.department_name}</Text>
        <Text>{item.job_role_name}</Text>  
        <Text>{item.employee_email}</Text>
        <Text>{item.employee_phone_number}</Text>
      
      </Animated.View>
    );

    return(
      <Animated.FlatList
        data={employees}
        keyExtractor={(item) => item.employee_id.toString()}
        renderItem={renderItem}
        contentContainerStyle={{padding: 16}}
      />
    )
}
