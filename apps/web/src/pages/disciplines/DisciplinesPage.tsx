import { Link } from 'react-router-dom';
import { useI18n } from '../../app/i18n';
import { listDisciplines } from '../../services/content';

export function DisciplinesPage() {
  const { t, locale } = useI18n();
  const all = listDisciplines();
  const open = all.filter((d) => d.modules.length > 0);
  const planned = all.filter((d) => d.modules.length === 0);
  return (
    <>
      <h1>{t('catalog.title')}</h1>
      <ul className="rows">
        {open.map((d) => (
          <li key={d.id}>
            <Link to={`/disciplines/${d.id}`}>
              <strong>{d.title[locale]}</strong>
              <span>{t('catalog.modules')}: {d.modules.length}</span>
            </Link>
          </li>
        ))}
      </ul>
      <h2>{t('catalog.planned')}</h2>
      <ul className="lead">{planned.map((d) => <li key={d.id}>{d.title[locale]}</li>)}</ul>
    </>
  );
}
