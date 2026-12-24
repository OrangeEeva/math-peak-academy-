import catalog from '../../../../content/catalog.json';
import type { Locale } from '../app/i18n';

export type Text = Record<Locale, string>;
export interface Module { id: string; title: Text; summary: Text }
export interface Discipline { id: string; title: Text; modules: Module[] }

const disciplines: Discipline[] = catalog;

export const listDisciplines = () => disciplines;
export const findPublished = (id: string) => disciplines.find((d) => d.id === id && d.modules.length > 0);

export interface Example { id: string; task: string; steps: { text: Text; tex: string }[] }
export interface Exercise {
  id: string; version: number; difficulty: string; skills: string[]; task: string; answer: string; form?: string;
  explanation: Text; mistakes: { answer: string; feedback: Text }[];
}
export interface Question { id: string; difficulty: string; skill: string; task: string; answer: string; solution: string }
export interface Lesson {
  id: string; moduleId: string; order: number;
  difficulty: 'beginner' | 'basic' | 'intermediate' | 'advanced' | 'expert' | 'olympiad';
  title: Text; summary: Text; theory: Record<Locale, string[]>;
  definitions: { term: Text; text: Text }[]; formulas: string[]; examples: Example[]; exercises: Exercise[];
  assessment?: { blueprint: Record<string, number>; questions: Question[] };
}

const lessons = Object.values(
  import.meta.glob<Lesson>('../../../../content/algebra/*/*.json', { eager: true, import: 'default' }),
).sort((a, b) => a.order - b.order);

export const listLessons = (moduleId: string) => lessons.filter((l) => l.moduleId === moduleId);
export const findLesson = (id: string) => lessons.find((l) => l.id === id);
