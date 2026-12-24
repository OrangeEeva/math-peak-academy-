import { readFileSync, readdirSync } from 'node:fs';
import { URL } from 'node:url';
import katex from 'katex';

const root = new URL('../content/', import.meta.url);
const read = (path) => JSON.parse(readFileSync(new URL(path, root), 'utf8'));
const errors = [];
const catalog = read('catalog.json');
const lessons = readdirSync(root, { recursive: true })
  .map((p) => p.replaceAll('\\', '/'))
  .filter((p) => p.endsWith('.json') && p !== 'catalog.json')
  .map((path) => ({ path, data: read(path) }));
const ids = new Set(lessons.map((l) => l.data.id));

function formula(tex, where) {
  try { katex.renderToString(tex, { throwOnError: true }); }
  catch (e) { errors.push(`${where}: ${e.message}`); }
}
function walk(value, where) {
  if (typeof value === 'string') {
    if ((value.split('$').length - 1) % 2) errors.push(`${where}: unmatched $`);
    for (const match of value.matchAll(/\$([^$]+)\$/g)) formula(match[1], where);
  } else if (value && typeof value === 'object') {
    if ('en' in value || 'ru' in value) {
      if (!value.en?.length || !value.ru?.length) errors.push(`${where}: missing a language`);
      else if (value.en.length !== value.ru.length && Array.isArray(value.en)) errors.push(`${where}: languages differ in length`);
    }
    for (const [key, child] of Object.entries(value)) walk(child, `${where}.${key}`);
  }
}

walk(catalog, 'catalog');
if (ids.size !== lessons.length) errors.push('duplicate lesson id');
for (const { path, data } of lessons) {
  for (const field of ['id', 'moduleId', 'order', 'difficulty', 'title', 'summary', 'theory', 'definitions', 'formulas', 'examples', 'prerequisites'])
    if (data[field] === undefined) errors.push(`${path}: no ${field}`);
  const [disciplineId, moduleId, file] = path.split('/');
  const found = catalog.find((d) => d.id === disciplineId)?.modules.some((m) => m.id === moduleId);
  if (!found || data.moduleId !== moduleId || file !== `${data.id}.json`) errors.push(`${path}: path does not match content`);
  for (const id of data.prerequisites ?? []) if (!ids.has(id)) errors.push(`${path}: unknown prerequisite ${id}`);
  for (const tex of data.formulas ?? []) formula(tex, path);
  for (const example of data.examples ?? []) {
    formula(example.task, path);
    for (const step of example.steps) formula(step.tex, path);
  }
  for (const e of data.exercises ?? []) {
    formula(e.task, path);
    if (!/^(none|all|-?\d+(\/\d+)?)$/.test(e.answer)) errors.push(`${path}: bad answer in ${e.id}`);
  }
  const bank = data.assessment?.questions ?? [];
  if (new Set(bank.map((q) => q.task)).size !== bank.length) errors.push(`${path}: duplicate question`);
  for (const [level, count] of Object.entries(data.assessment?.blueprint ?? {}))
    if (bank.filter((q) => q.difficulty === level).length < 3 * count) errors.push(`${path}: too few ${level} questions`);
  for (const q of bank) { formula(q.task, path); formula(q.solution, path); }
  walk(data, path);
}
if (errors.length) throw new Error(`Content check failed:\n${errors.join('\n')}`);
