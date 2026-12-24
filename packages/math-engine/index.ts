export type Verdict = 'correct' | 'partial' | 'incorrect' | 'unreadable';
export interface AnswerKey { answer: string; form?: string; mistakes?: { answer: string }[] }
export interface Parsed { num: bigint; den: bigint; tex: string; reduced: boolean }

const NUMBER = /^([+-])?\s*(\d+(?:[.,]\d+)?)(?:\s*\/\s*(-)?(\d+(?:[.,]\d+)?))?$/;

function decimal(text: string): [bigint, bigint] {
  const [whole, part = ''] = text.split(/[.,]/);
  return [BigInt(whole + part), 10n ** BigInt(part.length)];
}
const gcd = (a: bigint, b: bigint): bigint => (b === 0n ? a : gcd(b, a % b));

export function parseNumber(input: string): Parsed | null {
  const text = input.trim().replace(/−/g, '-').replace(/^[xх]\s*=\s*/i, '');
  if (text.length > 30) return null;
  const match = NUMBER.exec(text);
  if (!match) return null;
  const [, sign, top = '', minus, bottom] = match;
  const [a, b] = decimal(top);
  const [c, d] = bottom ? decimal(bottom) : [1n, 1n];
  if (c === 0n) return null;
  const negative = (sign === '-') !== (minus === '-');
  const tex = (sign === '-' ? '-' : '') + (bottom ? `\\dfrac{${top}}{${minus ?? ''}${bottom}}` : top);
  const reduced = !bottom || (!minus && b === 1n && d === 1n && c > 1n && gcd(a, c) === 1n);
  return { num: (negative ? -a : a) * d, den: b * c, tex: tex.replace(/,/g, '{,}'), reduced };
}

const isWord = (s: string) => s === 'none' || s === 'all';
function same(input: string, expected: string): boolean {
  if (isWord(input) || isWord(expected)) return input === expected;
  const a = parseNumber(input);
  const b = parseNumber(expected);
  return !!a && !!b && a.num * b.den === b.num * a.den;
}

export function checkAnswer(input: string, key: AnswerKey): { verdict: Verdict; mistake?: number } {
  if (!isWord(input) && !parseNumber(input)) return { verdict: 'unreadable' };
  if (same(input, key.answer)) {
    const unreduced = key.form === 'reduced' && !parseNumber(input)?.reduced;
    return { verdict: unreduced ? 'partial' : 'correct' };
  }
  const mistake = key.mistakes?.findIndex((m) => same(input, m.answer)) ?? -1;
  return mistake < 0 ? { verdict: 'incorrect' } : { verdict: 'incorrect', mistake };
}
