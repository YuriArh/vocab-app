import { createTamagui, TamaguiProvider } from "tamagui";

import { useColorScheme } from "react-native";
import { tamaguiConfig } from "../../tamagui.config";
const config = createTamagui(tamaguiConfig);

const MyTamaguiProvider = ({ children }: { children: React.ReactNode }) => {
  const colorScheme = useColorScheme();
  return (
    <TamaguiProvider config={config} defaultTheme={colorScheme!}>
      {children}
    </TamaguiProvider>
  );
};

export default MyTamaguiProvider;
