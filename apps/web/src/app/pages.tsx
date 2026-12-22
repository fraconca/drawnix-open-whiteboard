import type { CSSProperties, ReactNode } from 'react';

// Páginas leves em português: /sobre e /changelog.
// A página inicial continua sendo o quadro, direto, sem login.

const styles: Record<string, CSSProperties> = {
  // O CSS global trava html/body/#root com overflow hidden para o quadro
  // não rolar; as páginas de texto rolam dentro deste contêiner próprio.
  scroll: {
    height: '100dvh',
    overflowY: 'auto',
    overflowX: 'hidden',
    WebkitOverflowScrolling: 'touch',
    overscrollBehavior: 'contain',
    touchAction: 'pan-y',
  },
  page: {
    maxWidth: 720,
    margin: '0 auto',
    padding: '48px 24px 80px',
    fontFamily: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
    color: '#1a1a2e',
    lineHeight: 1.65,
    fontSize: 17,
  },
  title: { fontSize: 40, margin: '0 0 8px', letterSpacing: -0.5 },
  subtitle: { fontSize: 19, color: '#444', margin: '0 0 32px' },
  h2: { fontSize: 22, margin: '36px 0 10px' },
  p: { margin: '0 0 14px' },
  ul: { margin: '0 0 14px', paddingLeft: 22 },
  link: { color: '#5b4bc4' },
  back: { display: 'inline-block', marginBottom: 28, color: '#5b4bc4', textDecoration: 'none' },
  date: { color: '#666', fontSize: 15, margin: '28px 0 6px' },
  footer: { marginTop: 56, paddingTop: 20, borderTop: '1px solid #e5e5ef', color: '#555' },
};

const Page = ({ children }: { children: ReactNode }) => (
  // tabIndex/autoFocus: o teclado (PageDown, setas, espaço) rola este
  // contêiner, já que o documento em si está travado para o quadro.
  <div style={styles.scroll} tabIndex={-1} autoFocus>
    <main style={styles.page}>
      <a style={styles.back} href="/">
        ← Voltar para a lousa
      </a>
      {children}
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

export const SobrePage = () => (
  <Page>
    <h1 style={styles.title}>lousa</h1>
    <p style={styles.subtitle}>
      Quadro branco aberto, em português, direto no navegador. A página inicial é o quadro: abriu,
      desenhou. Sem cadastro, sem login obrigatório.
    </p>

    <h2 style={styles.h2}>O que é gratuito</h2>
    <p style={styles.p}>
      Tudo que você espera de um quadro branco: desenhar, montar mapas mentais e fluxogramas, salvar
      o arquivo do quadro, exportar em PNG e SVG e usar os modelos prontos em português. O uso local
      é gratuito, a exportação é gratuita, e o seu trabalho fica salvo no seu próprio navegador.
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
      A lousa nasceu a partir do Drawnix, projeto de código aberto do Plait Board, sob licença MIT.
      Nosso agradecimento a quem construiu a base. O código original está em{' '}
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

const entries: { date: string; title: string; items: string[] }[] = [
  {
    date: '2026-12-21',
    title: 'Instalável, offline e páginas novas',
    items: [
      'A lousa pode ser instalada como aplicativo no celular e no computador.',
      'Depois da primeira visita, abre e desenha sem internet.',
      'Arquivos exportados e salvos com nomes em português e data, como lousa-2026-12-21.png.',
      'Páginas novas: /sobre, explicando o projeto, e esta página de atualizações.',
    ],
  },
  {
    date: '2026-12-21',
    title: 'Modelos prontos em português',
    items: [
      'Menu Modelos com mapa mental, fluxograma, organograma e quadro de tarefas.',
      'O modelo entra somando elementos ao quadro atual, sem apagar o seu trabalho.',
    ],
  },
  {
    date: '2026-12-21',
    title: 'Nasce a lousa',
    items: [
      'A versão brasileira ganhou nome e endereço próprios: lousa.space.',
      'Item Sobre no menu, com a origem do projeto e o crédito ao código aberto original.',
    ],
  },
  {
    date: '2026-12-16',
    title: 'Português completo',
    items: [
      'Interface traduzida por completo para português brasileiro.',
      'O idioma do navegador é detectado na primeira visita; quem não usa um idioma suportado cai no inglês, em vez de abrir em chinês.',
    ],
  },
];

export const ChangelogPage = () => (
  <Page>
    <h1 style={styles.title}>Atualizações</h1>
    <p style={styles.subtitle}>O que já entrou na lousa, do mais recente para o mais antigo.</p>
    {entries.map((entry) => (
      <section key={entry.date + entry.title}>
        <p style={styles.date}>{entry.date}</p>
        <h2 style={{ ...styles.h2, marginTop: 0 }}>{entry.title}</h2>
        <ul style={styles.ul}>
          {entry.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>
    ))}
  </Page>
);
