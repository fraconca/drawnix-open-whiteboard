import { useState, useEffect, useRef } from 'react';
import { Drawnix, DrawnixToolState, detectLanguage, LOUSA_THEME_MODE } from '@drawnix/drawnix';
import {
  BoardTransforms,
  PlaitBoard,
  PlaitElement,
  PlaitTheme,
  ThemeColorMode,
  Viewport,
} from '@plait/core';
import localforage from 'localforage';
import { ChangelogPage, SobrePage } from './pages';

type AppValue = {
  children: PlaitElement[];
  viewport?: Viewport;
  theme?: PlaitTheme;
};

type Language = 'zh' | 'en' | 'ru' | 'ar' | 'vi' | 'pt-BR';

type MainBoardPreference = {
  language: Language;
  copyTransparent: boolean;
  exportTransparent: boolean;
  // Tema escolhido à mão (botão de modo escuro ou menu de temas).
  // Sem este campo, vale o modo do navegador: escuro abre no tema
  // Lousa, claro abre no quadro branco.
  themeMode?: string;
};

const MAIN_BOARD_CONTENT_KEY = 'main_board_content';
const MAIN_BOARD_TOOL_STATE_KEY = 'main_board_tool_state';
const MAIN_BOARD_PREFERENCE_KEY = 'main_board_preference';

localforage.config({
  name: 'Drawnix',
  storeName: 'drawnix_store',
  driver: [localforage.INDEXEDDB, localforage.LOCALSTORAGE],
});

export function App() {
  // Rotas leves em português; a inicial continua sendo o quadro.
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  if (path === '/sobre') return <SobrePage />;
  if (path === '/changelog') return <ChangelogPage />;
  return <BoardApp />;
}

function BoardApp() {
  const [value, setValue] = useState<AppValue>({ children: [] });
  const [initialToolState, setInitialToolState] = useState<Partial<DrawnixToolState>>();
  const [preference, setPreference] = useState<MainBoardPreference>({
    language: detectLanguage(),
    copyTransparent: false,
    exportTransparent: false,
  });
  const [loaded, setLoaded] = useState(false);
  const [themeMode, setThemeMode] = useState<string>(ThemeColorMode.default);
  const boardRef = useRef<PlaitBoard | null>(null);
  const explicitThemeModeRef = useRef<string | undefined>(undefined);
  const autoThemeChangeRef = useRef(false);

  const [tutorial, setTutorial] = useState(false);

  const updatePreference = (partialPreference: Partial<MainBoardPreference>) => {
    setPreference((currentPreference) => {
      const nextPreference = { ...currentPreference, ...partialPreference };
      localforage.setItem(MAIN_BOARD_PREFERENCE_KEY, nextPreference);
      return nextPreference;
    });
  };

  useEffect(() => {
    const loadData = async () => {
      const [storedData, storedToolState, storedPreference] = await Promise.all([
        localforage.getItem(MAIN_BOARD_CONTENT_KEY),
        localforage.getItem(MAIN_BOARD_TOOL_STATE_KEY),
        localforage.getItem(MAIN_BOARD_PREFERENCE_KEY),
      ]);
      if (storedData) {
        const appValue = storedData as AppValue;
        setValue(appValue);
        if (appValue.children && appValue.children.length === 0) {
          setTutorial(true);
        }
      } else {
        setTutorial(true);
      }
      if (storedToolState) {
        setInitialToolState(storedToolState as Partial<DrawnixToolState>);
      }
      const storedThemeMode = (storedData as AppValue | null)?.theme?.themeColorMode as
        | string
        | undefined;
      const preference = storedPreference as MainBoardPreference | null;
      if (preference) {
        setPreference(preference);
      }
      // Quem manda no tema inicial: a escolha manual salva; depois, um
      // tema diferente do padrão já salvo no quadro (escolha de antes
      // desta função existir, que passa a valer como preferência);
      // por fim, o modo do navegador.
      let initialThemeMode: string;
      if (preference?.themeMode) {
        explicitThemeModeRef.current = preference.themeMode;
        initialThemeMode = preference.themeMode;
      } else if (
        storedThemeMode &&
        storedThemeMode !== ThemeColorMode.default &&
        storedThemeMode !== LOUSA_THEME_MODE
      ) {
        explicitThemeModeRef.current = storedThemeMode;
        initialThemeMode = storedThemeMode;
        updatePreference({ themeMode: storedThemeMode });
      } else {
        initialThemeMode = window.matchMedia('(prefers-color-scheme: dark)').matches
          ? LOUSA_THEME_MODE
          : ThemeColorMode.default;
      }
      setThemeMode(initialThemeMode);
      setLoaded(true);
    };
    loadData();
  }, []);
  // Sem escolha manual salva, o tema acompanha o navegador ao vivo:
  // ligou o modo escuro do sistema, a lousa entra no verde; desligou,
  // volta ao quadro branco. A troca automática não vira preferência.
  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = (event: MediaQueryListEvent) => {
      if (explicitThemeModeRef.current || !boardRef.current) {
        return;
      }
      const nextThemeMode = event.matches ? LOUSA_THEME_MODE : ThemeColorMode.default;
      if (boardRef.current.theme.themeColorMode !== nextThemeMode) {
        autoThemeChangeRef.current = true;
        BoardTransforms.updateThemeColor(boardRef.current, nextThemeMode as ThemeColorMode);
      }
    };
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  if (!loaded) {
    return null;
  }
  return (
    <Drawnix
      value={value.children}
      viewport={value.viewport}
      theme={{ themeColorMode: themeMode as ThemeColorMode }}
      initialToolState={initialToolState}
      initialLanguage={preference.language}
      initialPreference={{
        copyTransparent: preference.copyTransparent,
        exportTransparent: preference.exportTransparent,
      }}
      onThemeChange={(mode) => {
        setThemeMode(mode);
        if (autoThemeChangeRef.current) {
          autoThemeChangeRef.current = false;
          return;
        }
        // Troca feita à mão: vira preferência e vence o navegador.
        explicitThemeModeRef.current = mode;
        updatePreference({ themeMode: mode });
      }}
      onLanguageChange={(language) => {
        updatePreference({ language });
      }}
      onPreferenceChange={({ copyTransparent, exportTransparent }) => {
        updatePreference({ copyTransparent, exportTransparent });
      }}
      onChange={(value) => {
        const newValue = value as AppValue;
        localforage.setItem(MAIN_BOARD_CONTENT_KEY, newValue);
        setValue(newValue);
        if (newValue.children && newValue.children.length > 0) {
          setTutorial(false);
        }
      }}
      onToolStateChange={(toolState) => {
        localforage.setItem(MAIN_BOARD_TOOL_STATE_KEY, toolState);
      }}
      tutorial={tutorial}
      afterInit={(board) => {
        boardRef.current = board;
        console.log('board initialized');
      }}
    ></Drawnix>
  );
}

export default App;
