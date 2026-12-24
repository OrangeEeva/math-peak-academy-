import { Link, useParams } from 'react-router-dom';
import { useI18n } from '../../app/i18n';
import { Formula, MathText } from '../../components/MathText';
import { findLesson } from '../../services/content';
import { NotFoundPage } from '../NotFoundPage';
import { ExerciseCard } from '../../features/exercise/ExerciseCard';
import { WorkedExample } from './WorkedExample';

export function LessonPage() {
  const { t, locale } = useI18n();
  const { disciplineId = '', lessonId = '' } = useParams();
  const lesson = findLesson(lessonId);
  if (!lesson || disciplineId !== 'algebra') return <NotFoundPage />;
  return (
    <article key={lesson.id}>
      <Link to={`/disciplines/${disciplineId}`}>{t('lesson.back')}</Link>
      <h1>{lesson.title[locale]}</h1>
      <p className="lead">{lesson.summary[locale]}</p>
      <p>{t('lesson.level')}: {t(`level.${lesson.difficulty}`)}</p>
      <h2>{t('lesson.theory')}</h2>
      {lesson.theory[locale].map((text) => <p key={text}><MathText text={text} /></p>)}
      <h2>{t('lesson.definitions')}</h2>
      <dl>
        {lesson.definitions.map((d) => (
          <div key={d.term.en}>
            <dt><strong>{d.term[locale]}</strong></dt>
            <dd><MathText text={d.text[locale]} /></dd>
          </div>
        ))}
      </dl>
      <h2>{t('lesson.formulas')}</h2>
      {lesson.formulas.map((tex) => <Formula key={tex} tex={tex} block />)}
      <h2>{t('lesson.examples')}</h2>
      {lesson.examples.map((e) => <WorkedExample key={e.id} example={e} />)}
      <h2>{t('exercise.title')}</h2>
      <p>{t('exercise.instruction')}</p>
      {lesson.exercises.map((e) => <ExerciseCard key={e.id} exercise={e} />)}
      {lesson.assessment && <p><Link className="lesson" to={`/disciplines/${disciplineId}/lessons/${lesson.id}/assessment`}>{t('test.open')}</Link></p>}
    </article>
  );
}
