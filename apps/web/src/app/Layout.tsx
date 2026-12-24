import { NavLink, Outlet } from 'react-router-dom';
import { useI18n, type Locale } from './i18n';

export function Layout() {
  const { t, locale, setLocale } = useI18n();
  return (
    <>
      <header className="header">
        <strong className="brand">Math Academy</strong>
        <nav><NavLink to="/" end>{t('nav.home')}</NavLink>
          <NavLink to="/disciplines">{t('nav.disciplines')}</NavLink></nav>
        <select aria-label={t('language')} value={locale} onChange={(e) => setLocale(e.target.value as Locale)}>
          <option value="en">English</option>
          <option value="ru">Русский</option>
        </select>
      </header>
      <main><Outlet /></main>
    </>
  );
}
