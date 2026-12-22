import { Dialog, DialogContent } from '../dialog/dialog';
import { useDrawnix } from '../../hooks/use-drawnix';
import './about.scss';
import { useI18n } from '../../i18n';
import { LOUSA_VERSION } from '../../version';

export const AboutDialog = ({ container }: { container: HTMLElement | null }) => {
  const { appState, setAppState } = useDrawnix();
  const { t } = useI18n();
  return (
    <Dialog
      open={appState.openAbout}
      onOpenChange={(open) => {
        setAppState({ ...appState, openAbout: open });
      }}
    >
      <DialogContent className="about" container={container}>
        <h2 className="about__title">{t('about.title')}</h2>
        <p className="about__version">
          {t('about.version')} {LOUSA_VERSION}
        </p>
        <p className="about__description">{t('about.description')}</p>
        <p className="about__description">{t('about.credit')}</p>
        <p className="about__description">
          <a
            className="about__link"
            href="https://github.com/plait-board/drawnix"
            target="_blank"
            rel="noreferrer"
          >
            {t('about.originalCode')}
          </a>
        </p>
        <p className="about__description">
          <a
            className="about__link"
            href="https://www.linkedin.com/in/flavio-conca"
            target="_blank"
            rel="noreferrer"
          >
            {t('about.linkedin')}
          </a>
          {' · '}
          <a className="about__link" href="/sobre">
            {t('about.moreInfo')}
          </a>
          {' · '}
          <a className="about__link" href="/changelog">
            {t('about.changelog')}
          </a>
        </p>
        <div className="about__actions">
          <button
            className="about__button"
            autoFocus
            onClick={() => {
              setAppState({ ...appState, openAbout: false });
            }}
          >
            {t('about.close')}
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
