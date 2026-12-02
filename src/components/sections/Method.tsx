import { method } from '../../data/content';
import { useInView } from '../../hooks/useInView';
import { Reveal } from '../ui/Reveal';
import shared from '../../styles/shared.module.css';
import styles from './Method.module.css';

type StepProps = { index: number; title: string; text: string };

function Step({ index, title, text }: StepProps) {
  const { ref, inView } = useInView<HTMLLIElement>({ threshold: 0.5, rootMargin: '0px 0px -10% 0px' });

  return (
    <li ref={ref} className={[styles.step, inView ? styles.active : ''].join(' ')}>
      <span className={styles.num}>{String(index + 1).padStart(2, '0')}</span>
      <div>
        <h3 className={styles.stepTitle}>{title}</h3>
        <p className={styles.stepText}>{text}</p>
      </div>
    </li>
  );
}

export function Method() {
  return (
    <section id="metodo" className={`${shared.section} ${styles.method}`} aria-labelledby="metodo-title">
      <div className={`${shared.wrap} ${styles.grid}`}>
        <Reveal className={styles.intro}>
          <p className={shared.eyebrow}>{method.eyebrow}</p>
          <h2 id="metodo-title" className={shared.heading}>
            {method.title}
          </h2>
          <p className={`${shared.lead} ${styles.lead}`}>{method.intro}</p>
        </Reveal>

        <ol className={styles.steps}>
          {method.steps.map((step, index) => (
            <Step key={step.title} index={index} title={step.title} text={step.text} />
          ))}
        </ol>
      </div>
    </section>
  );
}
