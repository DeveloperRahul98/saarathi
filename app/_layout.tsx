import React from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useFonts } from 'expo-font';
import {
  Poppins_400Regular,
  Poppins_400Regular_Italic,
  Poppins_500Medium,
  Poppins_600SemiBold,
  Poppins_700Bold,
} from '@expo-google-fonts/poppins';
import { useThemeStore } from '../src/stores/useThemeStore';
import { COLORS } from '../src/constants/theme';

// TODO: Re-enable notifications when using a development build
// import { useNotificationStore } from '../src/stores/useNotificationStore';
// import { addNotificationResponseListener } from '../src/services/notifications';

export default function RootLayout() {
  const isDark = useThemeStore((s) => s.isDark);
  const colors = isDark ? COLORS.dark : COLORS.light;

  // TODO: Re-enable when using a development build instead of Expo Go
  // const notifEnabled = useNotificationStore((s) => s.enabled);
  // useEffect(() => {
  //   if (!notifEnabled) return;
  //   const subscription = addNotificationResponseListener((response) => {
  //     const screen = response.notification.request.content.data?.screen;
  //     if (screen === 'wisdom' || screen === 'journal' || screen === 'chat') {
  //       router.push(`/(main)/${screen}`);
  //     }
  //   });
  //   return () => subscription.remove();
  // }, [notifEnabled]);

  const [fontsLoaded] = useFonts({
    Poppins_400Regular,
    Poppins_400Regular_Italic,
    Poppins_500Medium,
    Poppins_600SemiBold,
    Poppins_700Bold,
  });

  if (!fontsLoaded) return null;

  return (
    <>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: colors.background },
          animation: 'fade',
        }}
      >
        <Stack.Screen name="index" />
        <Stack.Screen name="(main)" />
      </Stack>
    </>
  );
}
