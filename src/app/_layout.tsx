import "expo-sqlite/localStorage/install";
import "../i18n";

import { DarkTheme, DefaultTheme, ThemeProvider } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useColorScheme } from "react-native";

import { AnimatedSplashOverlay } from "@/components/animated-icon";
import AppTabs from "@/components/app-tabs";
import { LanguageSync } from "@/components/language-sync";
import LanguageSelectionScreen from "./language-selection";
import { useLanguageStore } from "@/store/language-store";

void SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const colorScheme = useColorScheme();

  const language = useLanguageStore((state) => state.language);

  const hasHydrated = useLanguageStore((state) => state.hasHydrated);

  // Keep the native splash screen visible while
  // the persisted language is being restored.
  if (!hasHydrated) {
    return null;
  }

  return (
    <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
      <LanguageSync />
      <AnimatedSplashOverlay />
      {language ? <AppTabs /> : <LanguageSelectionScreen />}
    </ThemeProvider>
  );
}
