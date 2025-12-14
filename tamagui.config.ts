import { defaultConfig } from "@tamagui/config/v4";
import { createTamagui } from "tamagui";
import { themes } from "./themes";

export const config = createTamagui({
  ...defaultConfig,
  themes,
});

type OurConfig = typeof config;

declare module "tamagui" {
  interface TamaguiCustomConfig extends OurConfig {}
}
