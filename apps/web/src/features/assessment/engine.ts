import { checkAnswer } from '../../../../../packages/math-engine';
import type { Question } from '../../services/content';

/** Draws questions without repeats, following the number required per difficulty. */
export function pick(bank: Question[], blueprint: Record<string, number>, random = Math.random): Question[] {
  return Object.entries(blueprint).flatMap(([level, count]) => {
    const pool = bank.filter((q) => q.difficulty === level);
    return Array.from({ length: Math.min(count, pool.length) }, () => pool.splice(Math.floor(random() * pool.length), 1)[0]!);
  });
}

export function grade(questions: Question[], answers: Record<string, string>) {
  const skills: Record<string, { right: number; total: number }> = {};
  let score = 0;
  for (const q of questions) {
    const right = checkAnswer(answers[q.id] ?? '', q).verdict === 'correct';
    const skill = (skills[q.skill] ??= { right: 0, total: 0 });
    skill.total += 1;
    if (right) { skill.right += 1; score += 1; }
  }
  return { score, total: questions.length, skills };
}
