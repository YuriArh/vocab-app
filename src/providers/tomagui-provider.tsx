import { createTamagui, TamaguiProvider } from "tamagui";

import { config as tamahuiConfig } from "../../tamagui.config";
const config = createTamagui(tamahuiConfig);

export default function MyTamaguiProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return <TamaguiProvider config={config}>{children}</TamaguiProvider>;
}
