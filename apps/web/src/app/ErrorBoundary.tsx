import { useI18n } from './i18n';

export function ErrorBoundary() {
  const { t } = useI18n();
  return (
    <main role="alert">
      <h1>{t('error.title')}</h1>
      <button onClick={() => window.location.reload()}>{t('error.reload')}</button>
    </main>
  );
}
