import { describe, expect, it } from 'vitest';
import { checkAnswer } from '../../../../../packages/math-engine';
import { findLesson } from '../../services/content';

describe('checkAnswer', () => {
  const half = { answer: '1/2' };
  it.each(['1/2', '0.5', '0,5', '2/4', 'x = 1/2'])('accepts %s', (a) => expect(checkAnswer(a, half).verdict).toBe('correct'));
  it.each(['', '1/0', '1 1/2', '1/2x'])('cannot read %s', (a) => expect(checkAnswer(a, half).verdict).toBe('unreadable'));
  it('does not accept a rounded value', () => expect(checkAnswer('0.333', { answer: '1/3' }).verdict).toBe('incorrect'));
  it('asks to reduce', () => expect(checkAnswer('6/8', { answer: '3/4', form: 'reduced' }).verdict).toBe('partial'));
  it('agrees with every answer key', () => {
    for (const e of findLesson('linear-basics')!.exercises) {
      expect(checkAnswer(e.answer, e).verdict).toBe('correct');
      for (const m of e.mistakes) expect(checkAnswer(m.answer, e).verdict).toBe('incorrect');
    }
  });
});
