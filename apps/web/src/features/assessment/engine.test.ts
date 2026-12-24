import { describe, expect, it } from 'vitest';
import { findLesson } from '../../services/content';
import { grade, pick } from './engine';

const { questions, blueprint } = findLesson('linear-basics')!.assessment!;

describe('assessment', () => {
  it('draws the required number without repeats', () => {
    for (let i = 0; i < 100; i++) expect(new Set(pick(questions, blueprint).map((q) => q.id)).size).toBe(5);
  });
  it('gives full marks for the answer keys', () => {
    const keys = Object.fromEntries(questions.map((q) => [q.id, q.answer]));
    expect(grade(questions, keys).score).toBe(questions.length);
  });
});
