import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { checkAnswer } from '../../../../../packages/math-engine';
import { useI18n, type MessageKey } from '../../app/i18n';
import { Formula } from '../../components/MathText';
import { NotFoundPage } from '../../pages/NotFoundPage';
import { findLesson, type Lesson } from '../../services/content';
import { clearSession, listResults, loadSession, saveResult, saveSession, type Session } from '../../services/progress';
import { grade, pick } from './engine';

export function AssessmentPage() {
  const { lessonId = '' } = useParams();
  const lesson = findLesson(lessonId);
  return lesson?.assessment ? <Assessment key={lesson.id} lesson={lesson} /> : <NotFoundPage />;
}

function Assessment({ lesson }: { lesson: Lesson }) {
  const { t, locale } = useI18n();
  const bank = lesson.assessment!.questions;
  const [session, setSession] = useState<Session | null>(() => {
    const saved = loadSession(lesson.id);
    return saved?.ids.every((id) => bank.some((q) => q.id === id)) ? saved : null;
  });
  const [done, setDone] = useState(false);
  const [failed, setFailed] = useState(false);
  const questions = session?.ids.map((id) => bank.find((q) => q.id === id)!) ?? [];
  const answers = session?.answers ?? {};
  const show = (a: string) => (a === 'none' ? t('exercise.none') : a === 'all' ? t('exercise.all') : a);

  function update(next: Session) {
    setSession(next);
    setFailed(!saveSession(lesson.id, next));
  }
  function start() {
    setDone(false);
    update({ ids: pick(bank, lesson.assessment!.blueprint).map((q) => q.id), answers: {} });
  }
  function finish() {
    const saved = saveResult({ lessonId: lesson.id, at: new Date().toISOString(), ...grade(questions, answers) });
    setFailed(!saved);
    clearSession(lesson.id);
    setDone(true);
  }
  const ready = questions.every((q) => checkAnswer(answers[q.id] ?? '', q).verdict !== 'unreadable');
  const set = (id: string, value: string) => update({ ids: session!.ids, answers: { ...answers, [id]: value } });
  const result = done ? grade(questions, answers) : null;
  const history = listResults(lesson.id).reverse();

  return (
    <>
      <Link to={`/disciplines/algebra/lessons/${lesson.id}`}>{t('test.back')}</Link>
      <h1>{t('test.title')}</h1>
      <p className="lead">{lesson.title[locale]}</p>
      {failed && <p role="alert">{t('test.notSaved')}</p>}

      {!session && <><p>{t('test.intro')}</p><button onClick={start}>{t('test.start')}</button></>}

      {session && !done && (
        <>
          {questions.map((q) => {
            const value = answers[q.id] ?? '';
            const word = value === 'none' || value === 'all';
            return (
              <div className="example" key={q.id}>
                <Formula tex={q.task} block />
                <div className="answer">
                  <input aria-label={t('exercise.answer')} placeholder={t('exercise.answer')} autoComplete="off"
                    value={show(value)} readOnly={word} onChange={(e) => set(q.id, e.target.value)} />
                  {(['none', 'all'] as const).map((w) => (
                    <button key={w} aria-pressed={value === w} onClick={() => set(q.id, value === w ? '' : w)}>{show(w)}</button>
                  ))}
                </div>
                {value && checkAnswer(value, q).verdict === 'unreadable' && <p>{t('exercise.unreadable')}</p>}
              </div>
            );
          })}
          <button disabled={!ready} onClick={finish}>{t('test.finish')}</button>
        </>
      )}

      {result && (
        <>
          <h2 role="status">{t('test.result')}: {result.score}/{result.total}</h2>
          {questions.map((q) => (
            <div className="example" key={q.id}>
              <Formula tex={q.task} block />
              <p><strong>{t(checkAnswer(answers[q.id] ?? '', q).verdict === 'correct' ? 'exercise.correct' : 'exercise.incorrect')}</strong></p>
              <p>{t('test.yours')}: {show(answers[q.id] ?? '')}</p>
              <p>{t('test.right')}: {show(q.answer)}</p>
              <Formula tex={q.solution} block />
            </div>
          ))}
          <h2>{t('test.skills')}</h2>
          <ul>{Object.entries(result.skills).map(([s, v]) => <li key={s}>{t(`skill.${s}` as MessageKey)}: {v.right}/{v.total}</li>)}</ul>
          <button onClick={start}>{t('test.again')}</button>
        </>
      )}

      {history.length > 0 && (
        <>
          <h2>{t('test.history')}</h2>
          <ul>{history.map((r) => <li key={r.at}>{new Date(r.at).toLocaleString(locale)}: {r.score}/{r.total}</li>)}</ul>
        </>
      )}
    </>
  );
}
