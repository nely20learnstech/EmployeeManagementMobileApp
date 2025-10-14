import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
} from "@react-navigation/native";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import "react-native-reanimated";
import { PortalHost } from "@rn-primitives/portal";
import { useColorScheme } from "@/hooks/use-color-scheme";
import "@/global.css";
import { focusManager, QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { onlineManager } from "@tanstack/react-query";
import * as Network from "expo-network";
import { useEffect } from "react";
import { AppState, AppStateStatus, Platform } from "react-native";
import Toast from 'react-native-toast-message';
import { AuthProvider } from "@/context/AuthContext";


export const unstable_settings = {
  anchor: "(tabs)",
};

// onlineManager.setEventListener((setOnline) => {
//   const eventSubscription = Network.addNetworkStateListener((state) => {
//     setOnline(!!state.isConnected);
//   });
//   return eventSubscription.remove;
// });

// Trigger an update when the app state changes to "active"

function onAppStateChange(status: AppStateStatus) {
  if (Platform.OS !== 'web') {
    focusManager.setFocused(status === 'active')
  }
}




export default function RootLayout() {
  const colorScheme = useColorScheme();

  const queryClient = new QueryClient();

  useEffect(() => {
    const subscription = AppState.addEventListener('change', onAppStateChange)
  
    return () => subscription?.remove()
  }, [])

  

  return (
    <QueryClientProvider client={queryClient}>
     <AuthProvider>
     <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
        <Stack>
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen
            name="modal"
            options={{ presentation: "modal", title: "Modal" }}
          />
        </Stack>
        <StatusBar style="auto" />
        <PortalHost />
      </ThemeProvider>
      <Toast/>
     </AuthProvider>
    </QueryClientProvider>
  );
}
