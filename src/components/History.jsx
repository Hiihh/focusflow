import React from 'react';
import Metrics from './Metrics';
import SessionLog from './SessionLog';
import styles from './History.module.css';

export default function History({ sessions, onExport }) {
  const allDeep  = sessions.filter(s => s.tag === 'deep' || s.tag === 'learning').reduce((a, s) => a + s.dur, 0);
  const score    = sessions.length > 0 ? Math.min(99, Math.round(50 + allDeep * 1.2)) : null;

  const byDate = sessions.reduce((acc, s) => {
    acc[s.date] = acc[s.date] || [];
    acc[s.date].push(s);
    return acc;
  }, {});

  const dates = Object.keys(byDate).sort((a, b) => b.localeCompare(a));

  return (
    <div className={styles.wrap}>
      <div className={styles.summary}>
        <div className={styles.metric}>
          <div className={styles.metricLabel}>Total deep work</div>
          <div className={styles.metricValue}>{allDeep > 0 ? allDeep + 'm' : '—'}</div>
        </div>
        <div className={styles.metric}>
          <div className={styles.metricLabel}>All sessions</div>
          <div className={styles.metricValue}>{sessions.length || '—'}</div>
        </div>
        <div className={styles.metric}>
          <div className={styles.metricLabel}>Avg focus score</div>
          <div className={styles.metricValue}>{score ?? '—'}</div>
        </div>
      </div>

      {dates.length === 0 && (
        <div className={styles.empty}>Complete a session to see history here</div>
      )}

      {dates.map(date => (
        <div key={date} className={styles.dateGroup}>
          <div className={styles.dateLabel}>{formatDate(date)}</div>
          <SessionLog sessions={byDate[date]} />
        </div>
      ))}

      {sessions.length > 0 && (
        <button className={styles.exportBtn} onClick={onExport}>
          Export to CSV
        </button>
      )}
    </div>
  );
}

function formatDate(iso) {
  const d = new Date(iso + 'T00:00:00');
  const today = new Date().toISOString().slice(0, 10);
  if (iso === today) return 'Today';
  return d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });
}
