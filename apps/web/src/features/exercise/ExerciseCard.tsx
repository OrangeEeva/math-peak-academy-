import { useState, type FormEvent } from 'react';
import { checkAnswer, parseNumber, type Verdict } from '../../../../../packages/math-engine';
import { useI18n } from '../../app/i18n';
import { Formula, MathText } from '../../components/MathText';
import type { Exercise } from '../../services/content';
import { saveAttempt } from '../../services/progress';

export function ExerciseCard({ exercise }: { exercise: Exercise }) {
  const { t, locale } = useI18n();
  const [input, setInput] = useState('');
  const [result, setResult] = useState<{ verdict: Verdict; mistake?: number; saved: boolean } | null>(null);
  const parsed = parseNumber(input);

  function submit(answer: string) {
    const checked = checkAnswer(answer, exercise);
    const saved = checked.verdict === 'unreadable' || saveAttempt({
      exerciseId: exercise.id, version: exercise.version, skills: exercise.skills,
      answer, ...checked, at: new Date().toISOString(),
    });
    setResult({ ...checked, saved });
  }
  const onSubmit = (event: FormEvent) => { event.preventDefault(); submit(input); };
  const mistake = result?.mistake === undefined ? undefined : exercise.mistakes[result.mistake];

  return (
    <div className="example">
      <Formula tex={exercise.task} block />
      <form className="answer" onSubmit={onSubmit}>
        <input aria-label={t('exercise.answer')} placeholder={t('exercise.answer')} autoComplete="off" value={input}
          onChange={(e) => { setInput(e.target.value); setResult(null); }} />
        <button type="submit" disabled={!input.trim()}>{t('exercise.check')}</button>
        {exercise.task.includes('=') && <button type="button" onClick={() => submit('none')}>{t('exercise.none')}</button>}
        {exercise.task.includes('=') && <button type="button" onClick={() => submit('all')}>{t('exercise.all')}</button>}
      </form>
      {parsed && <p className="note">{t('exercise.readAs')}: <Formula tex={parsed.tex} /></p>}
      {result && (
        <div role="status">
          <p><strong>{t(`exercise.${result.verdict}`)}</strong></p>
          {mistake && <p><MathText text={mistake.feedback[locale]} /></p>}
          {(result.verdict === 'correct' || result.verdict === 'incorrect') && <p><MathText text={exercise.explanation[locale]} /></p>}
          {!result.saved && <p>{t('exercise.notSaved')}</p>}
        </div>
      )}
    </div>
  );
}
