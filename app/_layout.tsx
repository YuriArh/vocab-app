import migrations from "@/drizzle/migrations";
import MyTamaguiProvider from "@/providers/tomagui-provider";
import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
} from "@react-navigation/native";
import { drizzle } from "drizzle-orm/expo-sqlite";
import { useMigrations } from "drizzle-orm/expo-sqlite/migrator";
import { useDrizzleStudio } from "expo-drizzle-studio-plugin";
import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { openDatabaseSync, SQLiteProvider } from "expo-sqlite";
import { Suspense, useEffect } from "react";
import { ActivityIndicator, useColorScheme } from "react-native";

SplashScreen.preventAutoHideAsync();

export const DATABASE_NAME = "vocab";

export default function Layout() {
  const colorScheme = useColorScheme();

  const expoDb = openDatabaseSync(DATABASE_NAME);
  const db = drizzle(expoDb);
  useDrizzleStudio(expoDb);
  const { success, error } = useMigrations(db, migrations);

  const [loaded] = useFonts({
    Inter: require("@tamagui/font-inter/otf/Inter-Medium.otf"),
    InterBold: require("@tamagui/font-inter/otf/Inter-Bold.otf"),
  });

  useEffect(() => {
    if (loaded) {
      SplashScreen.hideAsync();
    }
  }, [loaded]);

  if (!loaded) return null;

  return (
    <Suspense fallback={<ActivityIndicator size={"large"} />}>
      <MyTamaguiProvider>
        <ThemeProvider
          value={colorScheme === "light" ? DefaultTheme : DarkTheme}
        >
          <SQLiteProvider
            databaseName={DATABASE_NAME}
            options={{ enableChangeListener: true }}
            useSuspense
          >
            <Stack screenOptions={{ headerShown: false }} />
          </SQLiteProvider>
        </ThemeProvider>
      </MyTamaguiProvider>
    </Suspense>
  );
}
