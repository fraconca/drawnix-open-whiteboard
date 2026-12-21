# lousa

**lousa** ([lousa.space](https://lousa.space)) é um quadro branco aberto e gratuito com mapa mental, fluxograma e desenho livre, mantido por [Flávio Conca](https://github.com/fraconca) neste fork: `fraconca/drawnix-open-whiteboard`, baseado no Drawnix, projeto aberto do Plait Board, licença MIT.

A ideia é simples: quem fala português abre a ferramenta e já trabalha em português, sem precisar caçar configuração de idioma nem cair numa interface em chinês na primeira visita.

## O que esta versão tem

- **Interface completa em português brasileiro (pt-BR)**, traduzida chave por chave a partir do inglês.
- **Detecção do idioma do navegador** na primeira visita: quem tem o navegador em português abre em português, quem tem em outro idioma suportado abre nele, e idioma não suportado cai para inglês. A escolha manual no seletor de idioma continua valendo nas visitas seguintes.
- **Identidade própria da versão brasileira**: título, descrição e metadados em português, sem apontar para o site do projeto original.
- Tudo o que a ferramenta já faz: mapa mental, fluxograma, desenho livre, imagens, exportação para PNG, JPG e JSON (`.drawnix`), salvamento automático no navegador, tela infinita com zoom, temas e conversão de sintaxe Mermaid e Markdown.

As melhorias que fazem sentido para todo mundo são propostas de volta ao projeto original. As demais ficam aqui, nesta versão, no ritmo dela.

## Como rodar localmente

Pré-requisitos: Node.js e npm.

```bash
git clone https://github.com/fraconca/drawnix-open-whiteboard.git
cd drawnix-open-whiteboard
git checkout develop
npm install
npm start
```

Isso sobe o aplicativo web em modo de desenvolvimento. Para gerar a versão de produção:

```bash
npm run build:web
```

O resultado fica em `dist/apps/web`.

## Crédito e licença

Este projeto é um fork do [Drawnix](https://github.com/plait-board/drawnix), criado pela equipe do Plait Board, e continua sob a mesma licença MIT. Todo o crédito pela ferramenta original é deles; esta versão adiciona a tradução pt-BR, a detecção de idioma e a identidade brasileira por cima do trabalho deles.

## Outros READMEs

- [README em inglês](./README.md)
- [README em chinês](./README_zh-CN.md)
