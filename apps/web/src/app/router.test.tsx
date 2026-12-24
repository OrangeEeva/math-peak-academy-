import { renderToString } from 'react-dom/server';
import { RouterProvider, createMemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { I18nProvider } from './i18n';
import { routes } from './router';
import en from '../locales/en.json';
import ru from '../locales/ru.json';

const open = (path: string) =>
  renderToString(
    <I18nProvider>
      <RouterProvider router={createMemoryRouter(routes, { initialEntries: [path] })} />
    </I18nProvider>,
  );

describe('routes', () => {
  it('opens the home page', () => expect(open('/')).toContain('3x + 5 = 20'));
  it('handles unknown addresses', () => expect(open('/nope')).toContain('href="/"'));
  it('lists the Algebra modules', () => expect(open('/disciplines/algebra')).toContain('Quadratic equations'));
  it('does not open a planned discipline', () => expect(open('/disciplines/geometry')).not.toContain('<ol'));
  it('opens a lesson with rendered formulas', () =>
    expect(open('/disciplines/algebra/lessons/linear-basics')).toContain('class="katex'));
  it('has the same keys in both languages', () =>
    expect(Object.keys(ru).sort()).toEqual(Object.keys(en).sort()));
});
