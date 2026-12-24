import { Link } from 'react-router-dom';
import { useI18n } from '../../app/i18n';

export function HomePage() {
  const { t } = useI18n();
  return (
    <>
      <h1>{t('home.title')}</h1>
      <p className="lead">{t('home.lead')}</p>
      <p><Link to="/disciplines">{t('home.browse')}</Link></p>
      <section className="sheet" aria-label={t('home.example')}>
        <p className="math">3x + 5 = 20</p>
        <p className="note">{t('home.subtract')}</p>
        <p className="math">3x = 15</p>
        <p className="note">{t('home.divide')}</p>
        <p className="math">x = 5</p>
      </section>
    </>
  );
}
