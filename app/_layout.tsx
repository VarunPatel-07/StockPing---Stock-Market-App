import { DefaultTheme, router, Stack, ThemeProvider } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

import { colors } from '../components/theme';

const navigationTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: colors.green,
    background: colors.background,
    card: colors.background,
    text: colors.text,
    border: colors.line,
  },
};

export default function RootLayout() {
  return (
    <ThemeProvider value={navigationTheme}>
      <StatusBar style="dark" />
      {/* iOS 26 makes the header see-through by default, so content would start behind it. */}
      <Stack
        screenOptions={{
          headerTransparent: false,
          // iOS only: a plain back arrow instead of the default glass button.
          unstable_headerLeftItems: ({ canGoBack }) =>
            canGoBack
              ? [
                  {
                    type: 'button',
                    label: 'Back',
                    icon: { type: 'sfSymbol', name: 'chevron.left' },
                    tintColor: colors.text,
                    hidesSharedBackground: true,
                    onPress: router.back,
                  },
                ]
              : [],
        }}
      >
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="company/[symbol]" options={{ title: 'Company' }} />
        <Stack.Screen name="results/[symbol]" options={{ title: 'Results' }} />
      </Stack>
    </ThemeProvider>
  );
}
