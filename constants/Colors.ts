/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

const tintColorLight = '#0a7ea4';
const tintColorDark = '#fff';

export const primaryBackground = '#EDEFF5';

export const Colors = {
  primary: {
    100: '#d9e1f2',
    200: '#b3c2e6',
    300: '#8ca2da',
    400: '#6683cd',
    500: '#4065c1',
    600: '#3353a8',
    700: '#2a458a',
    800: '#22386c',
    900: '#1a2b51',
    950: '#121f3b',
  },
  light: {
    text: '#11181C',
    background: '#fff',
    tint: tintColorLight,
    icon: '#687076',
    tabIconDefault: '#687076',
    tabIconSelected: tintColorLight,
  },
  dark: {
    text: '#ECEDEE',
    background: '#151718',
    tint: tintColorDark,
    icon: '#9BA1A6',
    tabIconDefault: '#9BA1A6',
    tabIconSelected: tintColorDark,
  },
};
