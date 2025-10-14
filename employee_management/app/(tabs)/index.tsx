import { View } from 'react-native';

import "@/global.css"
import Toast from 'react-native-toast-message';
import WelcomePage from '../welcome';

export default function HomeScreen() {

  const showToast = () => {
    Toast.show({
      type: 'success',
      text1: 'Hello',
      text2: 'This is some something 👋'
    });
  }
  return (
    <View>
      <WelcomePage/>
    </View>
  );
}

