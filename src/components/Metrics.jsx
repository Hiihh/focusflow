import React from 'react';
import styles from './Metrics.module.css';

export default function Metrics({ sessions }) {
  const deepMins  = sessions.filter(s => s.tag === 'deep' || s.tag === 'learning').reduce((a, s) => a + s.dur, 0);
  const total     = sessions.filter(s => s.tag !== 'break').length;
  const breaks    = sessions.filter(s => s.tag === 'break').length;
  const score     = total > 0 ? Math.min(99, Math.round(50 + deepMins * 1.2)) : null;

  return (
    <div className={styles.grid}>
      <div className={styles.metric}>
        <div className={styles.label}>Deep work</div>
        <div className={styles.value}>{deepMins > 0 ? deepMins + 'm' : '—'}</div>
      </div>
      <div className={styles.metric}>
        <div className={styles.label}>Sessions</div>
        <div className={styles.value}>{total || '—'}</div>
      </div>
      <div className={styles.metric}>
        <div className={styles.label}>Focus score</div>
        <div className={styles.value}>{score ?? '—'}</div>
      </div>
      <div className={styles.metric}>
        <div className={styles.label}>Breaks</div>
        <div className={styles.value}>{breaks || '—'}</div>
      </div>
    </div>
  );
}
