import type { Translations } from '../../i18n/types';

/**
 * Modelos prontos da lousa (fase 2).
 *
 * Cada modelo é uma definição nos formatos que o app já sabe converter
 * (Markdown para mapa mental e Mermaid para fluxograma), reaproveitando os
 * conversores existentes em vez de inventar um formato novo de elementos.
 * O conteúdo inserido é em português, que é a proposta da lousa, e nasce
 * editável: são os mesmos elementos que a pessoa criaria à mão.
 */
export type TemplateKind = 'markdown' | 'mermaid';

export interface BoardTemplate {
  id: 'mindMap' | 'flowchart' | 'orgChart' | 'taskBoard';
  kind: TemplateKind;
  nameKey: keyof Translations;
  descriptionKey: keyof Translations;
  definition: string;
}

export const BOARD_TEMPLATES: BoardTemplate[] = [
  {
    id: 'mindMap',
    kind: 'markdown',
    nameKey: 'templates.mindMap.name',
    descriptionKey: 'templates.mindMap.description',
    definition: `# Tema central

## Ideias
- Primeira ideia
- Segunda ideia

## Tarefas
- O que precisa ser feito

## Prazos
- Data importante

## Responsáveis
- Quem cuida de quê`,
  },
  {
    id: 'flowchart',
    kind: 'mermaid',
    nameKey: 'templates.flowchart.name',
    descriptionKey: 'templates.flowchart.description',
    definition: `flowchart TD
    inicio(Início) --> processo[Processo]
    processo --> decisao{Funcionou?}
    decisao -->|Sim| fim(Fim)
    decisao -->|Não| processo`,
  },
  {
    id: 'orgChart',
    kind: 'mermaid',
    nameKey: 'templates.orgChart.name',
    descriptionKey: 'templates.orgChart.description',
    definition: `flowchart TD
    direcao[Direção] --> coordenacao[Coordenação]
    coordenacao --> equipeA[Equipe A]
    coordenacao --> equipeB[Equipe B]
    direcao --> apoio[Apoio]`,
  },
  {
    id: 'taskBoard',
    kind: 'markdown',
    nameKey: 'templates.taskBoard.name',
    descriptionKey: 'templates.taskBoard.description',
    definition: `# Quadro de tarefas

## A fazer
- Tarefa nova
- Outra tarefa

## Fazendo
- Tarefa em andamento

## Feito
- Tarefa concluída`,
  },
];
