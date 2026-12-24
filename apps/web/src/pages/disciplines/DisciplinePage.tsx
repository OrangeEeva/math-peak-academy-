import { Link, useParams } from 'react-router-dom';
import { useI18n } from '../../app/i18n';
import { findPublished } from '../../services/content';
import { NotFoundPage } from '../NotFoundPage';

export function DisciplinePage() {
  const { t, locale } = useI18n();
  const { disciplineId = '' } = useParams();
  const discipline = findPublished(disciplineId);
  if (!discipline) return <NotFoundPage />;
  return (
    <>
      <Link to="/disciplines">{t('discipline.back')}</Link>
      <h1>{discipline.title[locale]}</h1>
      <p className="lead">{t('discipline.note')}</p>
      <ol className="modules">
        {discipline.modules.map((m) => (
          <li key={m.id}>
            <h2>{m.title[locale]}</h2>
            <p>{m.summary[locale]}</p>
          </li>
        ))}
      </ol>
    </>
  );
}
