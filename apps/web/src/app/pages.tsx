import { createContext, useContext, useEffect, useState } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import localforage from 'localforage';
// Fonte única: a página /changelog lê o CHANGELOG.md da raiz do
// repositório (Keep a Changelog em pt-BR). Para registrar uma mudança,
// edite só o CHANGELOG.md; esta página acompanha no próximo deploy.
import changelogMarkdown from '../../../../CHANGELOG.md?raw';
import { LOUSA_VERSION } from '@drawnix/drawnix';

// Páginas leves em português: /sobre e /changelog.
// A página inicial continua sendo o quadro, direto, sem login.

// As páginas acompanham o tema do quadro: a preferência salva manda;
// sem ela, vale o modo do navegador, escuro no verde do tema Lousa.
type PagePalette = {
  background: string;
  text: string;
  muted: string;
  link: string;
  border: string;
};

const palettes: Record<string, PagePalette> = {
  light: {
    background: '#ffffff',
    text: '#1a1a2e',
    muted: '#555555',
    link: '#5b4bc4',
    border: '#e5e5ef',
  },
  lousa: {
    background: '#0f2015',
    text: '#eeefd9',
    muted: '#a9bfa0',
    link: '#a8d8b0',
    border: '#1d4a2e',
  },
  dark: {
    background: '#141414',
    text: '#f5f5f5',
    muted: '#b8b8b8',
    link: '#a5c8ff',
    border: '#3d3d3d',
  },
  starry: {
    background: '#0d2537',
    text: '#f5fbff',
    muted: '#c8d9e6',
    link: '#8fd0ff',
    border: '#284b66',
  },
};

const paletteForThemeMode = (themeMode?: string): PagePalette => {
  if (themeMode && palettes[themeMode]) {
    return palettes[themeMode];
  }
  if (themeMode) {
    return palettes.light;
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches
    ? palettes.lousa
    : palettes.light;
};

const makeStyles = (palette: PagePalette): Record<string, CSSProperties> => ({
  // O CSS global trava html/body/#root com overflow hidden para o quadro
  // não rolar; as páginas de texto rolam dentro deste contêiner próprio.
  scroll: {
    height: '100dvh',
    overflowY: 'auto',
    overflowX: 'hidden',
    WebkitOverflowScrolling: 'touch',
    overscrollBehavior: 'contain',
    touchAction: 'pan-y',
    background: palette.background,
  },
  page: {
    maxWidth: 720,
    margin: '0 auto',
    padding: '48px 24px 80px',
    fontFamily: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
    color: palette.text,
    lineHeight: 1.65,
    fontSize: 17,
  },
  title: { fontSize: 40, margin: '0 0 8px', letterSpacing: -0.5 },
  subtitle: { fontSize: 19, color: palette.muted, margin: '0 0 32px' },
  h2: { fontSize: 22, margin: '36px 0 10px' },
  h3: { fontSize: 17, margin: '20px 0 8px' },
  version: { color: palette.muted, fontSize: 15, margin: '-20px 0 32px' },
  p: { margin: '0 0 14px' },
  ul: { margin: '0 0 14px', paddingLeft: 22 },
  link: { color: palette.link },
  back: { display: 'inline-block', marginBottom: 28, color: palette.link, textDecoration: 'none' },
  date: { color: palette.muted, fontSize: 15, fontWeight: 400 },
  footer: {
    marginTop: 56,
    paddingTop: 20,
    borderTop: `1px solid ${palette.border}`,
    color: palette.muted,
  },
});

const PageStylesContext = createContext<Record<string, CSSProperties>>(makeStyles(palettes.light));
const usePageStyles = () => useContext(PageStylesContext);

const Page = ({ children }: { children: ReactNode }) => {
  const [palette, setPalette] = useState<PagePalette>(() => paletteForThemeMode());
  useEffect(() => {
    let cancelled = false;
    (async () => {
      const [preference, content] = await Promise.all([
        localforage.getItem('main_board_preference'),
        localforage.getItem('main_board_content'),
      ]);
      if (cancelled) return;
      const savedMode =
        (preference as { themeMode?: string } | null)?.themeMode ??
        (content as { theme?: { themeColorMode?: string } } | null)?.theme?.themeColorMode;
      // Tema salvo igual ao padrão ou ao Lousa pode ser só o automático
      // de uma visita anterior; nesse caso o navegador decide de novo.
      setPalette(
        paletteForThemeMode(
          savedMode === 'default' || savedMode === 'lousa'
            ? (preference as { themeMode?: string } | null)?.themeMode
            : savedMode
        )
      );
    })();
    return () => {
      cancelled = true;
    };
  }, []);
  const styles = makeStyles(palette);
  return (
    // tabIndex/autoFocus: o teclado (PageDown, setas, espaço) rola este
    // contêiner, já que o documento em si está travado para o quadro.
    <div style={styles.scroll} tabIndex={-1} autoFocus>
      <main style={styles.page}>
        <a style={styles.back} href="/">
          ← Voltar para a lousa
        </a>
        <PageStylesContext.Provider value={styles}>{children}</PageStylesContext.Provider>
        <footer style={styles.footer}>
          <p style={styles.p}>
            lousa ·{' '}
            <a style={styles.link} href="/sobre">
              Sobre
            </a>{' '}
            ·{' '}
            <a style={styles.link} href="/changelog">
              Atualizações
            </a>
          </p>
        </footer>
      </main>
    </div>
  );
};

export const SobrePage = () => {
  const styles = usePageStyles();
  return (
    <Page>
      <h1 style={styles.title}>lousa</h1>
      <p style={styles.subtitle}>
        Quadro branco aberto, em português, direto no navegador. A página inicial é o quadro: abriu,
        desenhou. Sem cadastro, sem login obrigatório.
      </p>
      <p style={styles.version}>Versão {LOUSA_VERSION}</p>

      <h2 style={styles.h2}>O que é gratuito</h2>
      <p style={styles.p}>
        Tudo que você espera de um quadro branco: desenhar, montar mapas mentais e fluxogramas,
        salvar o arquivo do quadro, exportar em PNG e SVG e usar os modelos prontos em português. O
        uso local é gratuito, a exportação é gratuita, e o seu trabalho fica salvo no seu próprio
        navegador.
      </p>
      <p style={styles.p}>
        A lousa também pode ser instalada como aplicativo no celular e no computador e, depois da
        primeira visita, abre e funciona sem internet.
      </p>
      <p style={styles.p}>
        Nosso compromisso é simples: tudo que ferramentas parecidas já oferecem de graça, a lousa
        também oferece de graça. Se um dia houver algo pago, será apenas por diferenciais que os
        outros não fazem, nunca para trancar o básico.
      </p>

      <h2 style={styles.h2}>Modelos em português</h2>
      <p style={styles.p}>
        Para não começar da tela vazia, o menu Modelos traz mapa mental, fluxograma, organograma e
        quadro de tarefas prontos em português, editáveis como qualquer desenho seu.
      </p>

      <h2 style={styles.h2}>Origem</h2>
      <p style={styles.p}>
        A lousa nasceu a partir do Drawnix, projeto de código aberto do Plait Board, sob licença
        MIT. Nosso agradecimento a quem construiu a base. O código original está em{' '}
        <a
          style={styles.link}
          href="https://github.com/plait-board/drawnix"
          target="_blank"
          rel="noreferrer"
        >
          github.com/plait-board/drawnix
        </a>
        .
      </p>
      <p style={styles.p}>
        A versão brasileira, com tradução completa, modelos e identidade próprios, é mantida por{' '}
        <a
          style={styles.link}
          href="https://www.linkedin.com/in/flavio-conca"
          target="_blank"
          rel="noreferrer"
        >
          Flávio Conca
        </a>
        .
      </p>

      <h2 style={styles.h2}>Atualizações</h2>
      <p style={styles.p}>
        O histórico do que já entrou está em{' '}
        <a style={styles.link} href="/changelog">
          lousa.space/changelog
        </a>
        .
      </p>
    </Page>
  );
};

type ChangelogCategory = { name: string; items: string[] };
type ChangelogRelease = { version: string; date: string; categories: ChangelogCategory[] };

// Lê as seções "## [versão] - AAAA-MM-DD" do CHANGELOG.md, com as
// categorias "### Adicionado/Alterado/Corrigido" e os itens "- ...".
// A seção [Não lançado] fica de fora da página: ela ainda não foi
// lançada, e a página mostra só o que já entrou na lousa.
const parseChangelog = (markdown: string): ChangelogRelease[] => {
  const releases: ChangelogRelease[] = [];
  let release: ChangelogRelease | null = null;
  let category: ChangelogCategory | null = null;

  const plainText = (text: string) =>
    text
      .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
      .replace(/`([^`]+)`/g, '$1')
      .replace(/\*\*([^*]+)\*\*/g, '$1')
      .trim();

  for (const line of markdown.split('\n')) {
    const releaseMatch = line.match(/^## \[(\d+\.\d+\.\d+)\] - (\d{4}-\d{2}-\d{2})\s*$/);
    if (releaseMatch) {
      release = { version: releaseMatch[1], date: releaseMatch[2], categories: [] };
      releases.push(release);
      category = null;
      continue;
    }
    if (line.startsWith('## ')) {
      // Outra seção (ex.: [Não lançado]): não entra na página.
      release = null;
      category = null;
      continue;
    }
    if (!release) continue;

    const categoryMatch = line.match(/^### (.+?)\s*$/);
    if (categoryMatch) {
      category = { name: categoryMatch[1], items: [] };
      release.categories.push(category);
      continue;
    }
    if (!category) continue;

    const itemMatch = line.match(/^- (.+)$/);
    if (itemMatch) {
      category.items.push(plainText(itemMatch[1]));
    } else if (line.trim() && category.items.length > 0) {
      // Linha de continuação de um item quebrado em duas linhas.
      category.items[category.items.length - 1] += ` ${plainText(line)}`;
    }
  }

  return releases.filter((item) => item.categories.some((cat) => cat.items.length > 0));
};

const releases = parseChangelog(changelogMarkdown);

export const ChangelogPage = () => {
  const styles = usePageStyles();
  return (
    <Page>
      <h1 style={styles.title}>Atualizações</h1>
      <p style={styles.subtitle}>
        O que já entrou na lousa, da versão mais recente para a mais antiga.
      </p>
      {releases.map((release) => (
        <section key={release.version}>
          <h2 style={styles.h2}>
            {release.version} <span style={styles.date}>- {release.date}</span>
          </h2>
          {release.categories.map((category) => (
            <div key={category.name}>
              <h3 style={styles.h3}>{category.name}</h3>
              <ul style={styles.ul}>
                {category.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>
      ))}
    </Page>
  );
};
