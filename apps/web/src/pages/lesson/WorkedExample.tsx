import { useState } from 'react';
import { useI18n } from '../../app/i18n';
import { Formula, MathText } from '../../components/MathText';
import type { Example } from '../../services/content';

export function WorkedExample({ example }: { example: Example }) {
  const { t, locale } = useI18n();
  const [shown, setShown] = useState(0);
  return (
    <div className="example">
      <Formula tex={example.task} block />
      {example.steps.slice(0, shown).map((step) => (
        <div key={step.tex}>
          <p><MathText text={step.text[locale]} /></p>
          <Formula tex={step.tex} block />
        </div>
      ))}
      {shown < example.steps.length && <button onClick={() => setShown(shown + 1)}>{t('lesson.nextStep')}</button>}
    </div>
  );
}
