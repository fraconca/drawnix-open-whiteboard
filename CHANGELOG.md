# Registro de mudanças

Todas as mudanças importantes da lousa ficam registradas aqui, da mais
recente para a mais antiga.

O formato segue [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/)
e as versões seguem o [Versionamento Semântico](https://semver.org/lang/pt-BR/).
As datas estão no formato ISO 8601 (AAAA-MM-DD). Enquanto a lousa estiver
em desenvolvimento inicial, as versões ficam na faixa 0.x; a 1.0.0 será
declarada quando ela estiver estável.

O histórico anterior do Drawnix original, projeto do qual a lousa nasceu,
está preservado em [CHANGELOG.upstream.md](CHANGELOG.upstream.md). As
versões de lá são do projeto original e não se confundem com as daqui.

## [Não lançado]

## [0.6.0] - 2026-12-24

### Adicionado

- Imagem de prévia ao compartilhar o link da lousa, para a capa
  aparecer no WhatsApp e nas redes sociais.

### Alterado

- Cor de tema do aplicativo instalável passa a ser o verde do quadro
  da lousa.

- Título da tela de abertura passa a ser lousa.space, na fonte
  Fredericka the Great hospedada no próprio site.
- Novos favicons e ícones do aplicativo instalável, com o símbolo da
  lousa desenhado a giz sobre o quadro verde.
- Repositório renomeado para `lousa-space-opensource`, com os READMEs
  atualizados para o nome novo.
- Nova capa nos READMEs (inglês e português), com a identidade visual da
  fase aberta da lousa, válida até antes da 1.0.0.

### Removido

- Logos antigos do Drawnix que restavam sem uso no repositório.

## [0.5.0] - 2026-12-21

### Adicionado

- Tema Lousa, o verde de lousa de sala de aula: com o navegador em modo
  escuro, a lousa já abre nele, e o botão de modo escuro na barra
  superior liga e desliga. O tema também pode ser escolhido no menu de
  temas, e a escolha feita à mão é lembrada nas próximas visitas.

### Alterado

- O tema escuro preto foi renomeado para Chalkboard e continua
  disponível no menu de temas.

- Página de atualizações reorganizada no padrão SemVer + Keep a Changelog,
  com versão, data e categorias (Adicionado, Alterado e Corrigido).
- Versão atual exibida no Sobre do aplicativo e na página /sobre.
- Registro no README da fronteira de versões: abaixo de 1.0.0, open source
  neste repositório; a partir da 1.0.0, versão comercial fechada em outro
  repositório.

## [0.4.1] - 2026-12-21

### Corrigido

- Rolagem das páginas /sobre e /changelog, que estava travada e cortava o
  conteúdo.

## [0.4.0] - 2026-12-21

### Adicionado

- A lousa pode ser instalada como aplicativo no celular e no computador.
- Depois da primeira visita, a lousa abre e desenha sem internet.
- Página /sobre, explicando o projeto, e página /changelog, com o
  histórico de atualizações.

### Alterado

- Arquivos exportados e salvos com nomes em português e data, como
  `lousa-2026-12-21.png` e `lousa-2026-12-21.drawnix`.

## [0.3.0] - 2026-12-21

### Adicionado

- Modelos prontos em português no menu Modelos: mapa mental, fluxograma,
  organograma e quadro de tarefas. O modelo entra somando elementos ao
  quadro atual, sem apagar o seu trabalho.
- Item Sobre no menu, com a origem do projeto e o crédito ao código
  aberto original.

## [0.2.0] - 2026-12-21

### Alterado

- A versão brasileira ganhou nome e endereço próprios: lousa, em
  lousa.space.

## [0.1.0] - 2026-12-16

### Adicionado

- Interface traduzida por completo para português brasileiro.
- O idioma do navegador é detectado na primeira visita; quem não usa um
  idioma suportado cai no inglês, em vez de abrir em chinês.
