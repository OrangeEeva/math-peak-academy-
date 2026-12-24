import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { RouterProvider, createHashRouter } from 'react-router-dom';
import { routes } from './app/router';
import { I18nProvider } from './app/i18n';
import '@fontsource/literata/400.css';
import '@fontsource/literata/700.css';
import 'katex/dist/katex.min.css';
import './styles/tokens.css';
import './styles/global.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <I18nProvider>
      <RouterProvider router={createHashRouter(routes)} />
    </I18nProvider>
  </StrictMode>,
);
