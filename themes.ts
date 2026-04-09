import * as Colors from "@tamagui/colors";
import { createThemes, defaultComponentThemes } from "@tamagui/theme-builder";

// Dark theme: Soft neon purple
const darkPalette = [
  "hsla(270, 30%, 8%, 1)", // Deep purple-black background
  "hsla(270, 35%, 12%, 1)", // Dark purple base
  "hsla(270, 40%, 16%, 1)", // Darker surface
  "hsla(270, 45%, 20%, 1)", // Dark surface
  "hsla(270, 50%, 25%, 1)", // Medium-dark purple
  "hsla(270, 55%, 32%, 1)", // Mid purple
  "hsla(270, 60%, 40%, 1)", // Soft neon purple
  "hsla(270, 65%, 50%, 1)", // Bright neon purple
  "hsla(270, 60%, 60%, 1)", // Light neon purple
  "hsla(270, 55%, 70%, 1)", // Very light purple
  "hsla(270, 40%, 85%, 1)", // Pale purple text
  "hsla(270, 30%, 95%, 1)", // Almost white with purple tint
];

// Light theme: Blue
const lightPalette = [
  "hsla(210, 40%, 98%, 1)", // Almost white background
  "hsla(210, 45%, 94%, 1)", // Very light blue
  "hsla(210, 50%, 88%, 1)", // Light blue surface
  "hsla(210, 52%, 82%, 1)", // Lighter blue
  "hsla(210, 55%, 75%, 1)", // Light-medium blue
  "hsla(210, 58%, 68%, 1)", // Medium blue
  "hsla(210, 60%, 60%, 1)", // Blue
  "hsla(210, 65%, 52%, 1)", // Vibrant blue
  "hsla(210, 70%, 45%, 1)", // Deep blue
  "hsla(210, 75%, 38%, 1)", // Darker blue
  "hsla(210, 80%, 20%, 1)", // Very dark blue text
  "hsla(210, 60%, 10%, 1)", // Almost black with blue tint
];

const lightShadows = {
  shadow1: "rgba(0,0,0,0.04)",
  shadow2: "rgba(0,0,0,0.08)",
  shadow3: "rgba(0,0,0,0.16)",
  shadow4: "rgba(0,0,0,0.24)",
  shadow5: "rgba(0,0,0,0.32)",
  shadow6: "rgba(0,0,0,0.4)",
};

const darkShadows = {
  shadow1: "rgba(0,0,0,0.2)",
  shadow2: "rgba(0,0,0,0.3)",
  shadow3: "rgba(0,0,0,0.4)",
  shadow4: "rgba(0,0,0,0.5)",
  shadow5: "rgba(0,0,0,0.6)",
  shadow6: "rgba(0,0,0,0.7)",
};

// we're adding some example sub-themes for you to show how they are done, "success" "warning", "error":

const builtThemes = createThemes({
  componentThemes: defaultComponentThemes,

  base: {
    palette: {
      dark: darkPalette,
      light: lightPalette,
    },

    extra: {
      light: {
        ...Colors.green,
        ...Colors.red,
        ...Colors.yellow,
        ...lightShadows,
        shadowColor: lightShadows.shadow1,
      },
      dark: {
        ...Colors.greenDark,
        ...Colors.redDark,
        ...Colors.yellowDark,
        ...darkShadows,
        shadowColor: darkShadows.shadow1,
      },
    },
  },

  accent: {
    palette: {
      // Dark accent: Bright neon magenta-purple
      dark: [
        "hsla(290, 70%, 35%, 1)",
        "hsla(290, 72%, 40%, 1)",
        "hsla(290, 74%, 45%, 1)",
        "hsla(290, 76%, 50%, 1)",
        "hsla(290, 78%, 55%, 1)",
        "hsla(290, 80%, 60%, 1)",
        "hsla(290, 82%, 65%, 1)",
        "hsla(290, 80%, 70%, 1)",
        "hsla(290, 75%, 75%, 1)",
        "hsla(290, 70%, 80%, 1)",
        "hsla(290, 60%, 90%, 1)",
        "hsla(290, 50%, 95%, 1)",
      ],
      // Light accent: Vibrant cyan-blue
      light: [
        "hsla(190, 75%, 40%, 1)",
        "hsla(190, 76%, 44%, 1)",
        "hsla(190, 78%, 48%, 1)",
        "hsla(190, 80%, 52%, 1)",
        "hsla(190, 82%, 56%, 1)",
        "hsla(190, 84%, 60%, 1)",
        "hsla(190, 82%, 64%, 1)",
        "hsla(190, 80%, 68%, 1)",
        "hsla(190, 78%, 72%, 1)",
        "hsla(190, 75%, 76%, 1)",
        "hsla(190, 60%, 90%, 1)",
        "hsla(190, 50%, 95%, 1)",
      ],
    },
  },

  childrenThemes: {
    warning: {
      palette: {
        dark: Object.values(Colors.yellowDark),
        light: Object.values(Colors.yellow),
      },
    },

    error: {
      palette: {
        dark: Object.values(Colors.redDark),
        light: Object.values(Colors.red),
      },
    },

    success: {
      palette: {
        dark: Object.values(Colors.greenDark),
        light: Object.values(Colors.green),
      },
    },
  },

  // optionally add more, can pass palette or template

  // grandChildrenThemes: {
  //   alt1: {
  //     template: 'alt1',
  //   },
  //   alt2: {
  //     template: 'alt2',
  //   },
  //   surface1: {
  //     template: 'surface1',
  //   },
  //   surface2: {
  //     template: 'surface2',
  //   },
  //   surface3: {
  //     template: 'surface3',
  //   },
  // },
});

export type Themes = typeof builtThemes;

// the process.env conditional here is optional but saves web client-side bundle
// size by leaving out themes JS. tamagui automatically hydrates themes from CSS
// back into JS for you, and the bundler plugins set TAMAGUI_ENVIRONMENT. so
// long as you are using the Vite, Next, Webpack plugins this should just work,
// but if not you can just export builtThemes directly as themes:
export const themes: Themes =
  process.env.TAMAGUI_ENVIRONMENT === "client" &&
  process.env.NODE_ENV === "production"
    ? ({} as any)
    : (builtThemes as any);
