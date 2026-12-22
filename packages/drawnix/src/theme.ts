import { DrawThemeColors } from '@plait/draw';
import { MindDarkThemeColor, type MindThemeColor } from '@plait/mind';

// Tema "Lousa": o verde de lousa de sala de aula, padrão quando o
// navegador está em modo escuro. O Plait só conhece os modos do enum
// ThemeColorMode, mas ThemeColor.mode aceita string, então o modo novo
// entra como 'lousa' na lista de themeColors do quadro.
export const LOUSA_THEME_MODE = 'lousa';

export const LousaThemeColor: MindThemeColor = {
  mode: LOUSA_THEME_MODE,
  boardBackground: '#0f2015',
  textColor: '#eeefd9',
  // Ramos do mapa mental reaproveitam a paleta do tema escuro atual
  // (Chalkboard), que já foi pensada para fundo escuro.
  branchColors: MindDarkThemeColor.branchColors,
  rootFill: '#eeefd9',
  rootTextColor: '#0f2015',
};

// O @plait/draw indexa DrawThemeColors pelo modo do tema para decidir a
// cor padrão de traço (setas e formas) e o preenchimento de fluxograma;
// um modo desconhecido quebraria a renderização. Registramos o Lousa
// nesse mapa uma única vez: setas novas nascem em #f0f0f0, como pedido,
// e o preenchimento padrão acompanha o verde dos menus.
let registered = false;
export const registerLousaTheme = () => {
  if (registered) {
    return;
  }
  registered = true;
  (DrawThemeColors as Record<string, { strokeColor: string; fill: string }>)[LOUSA_THEME_MODE] = {
    strokeColor: '#f0f0f0',
    fill: '#0d2c19',
  };
};
