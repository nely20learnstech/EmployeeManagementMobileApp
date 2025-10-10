import { EmployeeList } from "@/components/Employees/EmployeeList";
import { View } from "react-native";


export default function employees() {
  return (
    <View className="flex-1 bg-gray-50 dark:bg-gray-900">
        <EmployeeList/>
    </View>
  )
}
