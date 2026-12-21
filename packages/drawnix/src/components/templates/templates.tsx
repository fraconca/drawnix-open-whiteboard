import { useState } from 'react';
import { useBoard } from '@plait-board/react-board';
import {
  getViewportOrigination,
  PlaitBoard,
  PlaitElement,
  PlaitGroupElement,
  Point,
  RectangleClient,
  WritableClipboardOperationType,
} from '@plait/core';
import { Dialog, DialogContent } from '../dialog/dialog';
import { useDrawnix } from '../../hooks/use-drawnix';
import { useI18n } from '../../i18n';
import { BOARD_TEMPLATES, BoardTemplate } from './template-definitions';
import './templates.scss';

/**
 * Converte a definição do modelo nos mesmos elementos que os diálogos
 * Markdown/Mermaid já inserem, usando os conversores existentes do app.
 */
const convertTemplate = async (template: BoardTemplate): Promise<PlaitElement[]> => {
  if (template.kind === 'markdown') {
    // Mesmo formato de API declarado no diálogo Markdown existente.
    const { parseMarkdownToDrawnix } =
      (await import('@plait-board/markdown-to-drawnix')) as unknown as {
        parseMarkdownToDrawnix: (
          definition: string,
          mainTopic?: string
        ) => Promise<PlaitElement & { points: Point[] }>;
      };
    const mind = await parseMarkdownToDrawnix(template.definition);
    mind.points = [[0, 0]];
    return [mind];
  }
  const { parseMermaidToDrawnix } = await import('@plait-board/mermaid-to-drawnix');
  const { elements } = await parseMermaidToDrawnix(template.definition);
  return elements;
};

export const TemplatesDialog = ({ container }: { container: HTMLElement | null }) => {
  const board = useBoard();
  const { appState, setAppState } = useDrawnix();
  const { t } = useI18n();
  const [insertingId, setInsertingId] = useState<string | null>(null);
  const [error, setError] = useState(false);

  const close = () => {
    setError(false);
    setAppState({ ...appState, openTemplates: false });
  };

  /**
   * Insere o modelo somando elementos ao quadro atual, sem apagar nada,
   * centralizado na vista atual (mesmo cálculo do diálogo Mermaid).
   */
  const insertTemplate = async (template: BoardTemplate) => {
    if (insertingId) {
      return;
    }
    setInsertingId(template.id);
    setError(false);
    try {
      const elements = await convertTemplate(template);
      if (!elements.length) {
        throw new Error('empty template');
      }
      const boardContainerRect = PlaitBoard.getBoardContainer(board).getBoundingClientRect();
      const zoom = board.viewport.zoom;
      const origination = getViewportOrigination(board);
      const centerX = origination![0] + boardContainerRect.width / 2 / zoom;
      const centerY = origination![1] + boardContainerRect.height / 2 / zoom;
      const elementRectangle = RectangleClient.getBoundingRectangle(
        elements
          .filter((ele) => !PlaitGroupElement.isGroup(ele))
          .map((ele) => RectangleClient.getRectangleByPoints(ele.points as Point[]))
      );
      const startPoint = [
        centerX - elementRectangle.width / 2,
        centerY - elementRectangle.height / 2,
      ] as Point;
      board.insertFragment(
        {
          elements: JSON.parse(JSON.stringify(elements)),
        },
        startPoint,
        WritableClipboardOperationType.paste
      );
      setInsertingId(null);
      close();
    } catch (err) {
      console.error('Failed to insert template:', err);
      setInsertingId(null);
      setError(true);
    }
  };

  return (
    <Dialog
      open={appState.openTemplates}
      onOpenChange={(open) => {
        if (!open) {
          close();
        } else {
          setAppState({ ...appState, openTemplates: open });
        }
      }}
    >
      <DialogContent className="templates" container={container}>
        <h2 className="templates__title">{t('templates.title')}</h2>
        <p className="templates__description">{t('templates.description')}</p>
        <div className="templates__list">
          {BOARD_TEMPLATES.map((template) => (
            <button
              key={template.id}
              className="templates__item"
              data-testid={`template-${template.id}`}
              disabled={insertingId !== null}
              onClick={() => {
                insertTemplate(template);
              }}
            >
              <span className="templates__item-name">{t(template.nameKey)}</span>
              <span className="templates__item-description">{t(template.descriptionKey)}</span>
            </button>
          ))}
        </div>
        {error && <p className="templates__error">{t('templates.error')}</p>}
        <div className="templates__actions">
          <button className="templates__button" autoFocus onClick={close}>
            {t('templates.close')}
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
