import catalog from '../../../../content/catalog.json';
import type { Locale } from '../app/i18n';

export type Text = Record<Locale, string>;
export interface Module { id: string; title: Text; summary: Text }
export interface Discipline { id: string; title: Text; modules: Module[] }

const disciplines: Discipline[] = catalog;

export const listDisciplines = () => disciplines;
export const findPublished = (id: string) => disciplines.find((d) => d.id === id && d.modules.length > 0);
