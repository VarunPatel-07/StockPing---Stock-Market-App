import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

export default function RootLayout() {
  return (
    <>
      <StatusBar style="dark" />
      {/* iOS 26 makes the header see-through by default, so content would start behind it. */}
      <Stack screenOptions={{ headerTransparent: false }}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false, title: 'Back' }} />
        <Stack.Screen name="company/[symbol]" options={{ title: 'Company' }} />
        <Stack.Screen name="results/[symbol]" options={{ title: 'Results' }} />
      </Stack>
    </>
  );
}
