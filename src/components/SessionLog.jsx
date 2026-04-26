import React from 'react';
import styles from './SessionLog.module.css';

const TAG_META = {
  deep:     { dot: '#534AB7', bg: '#EEEDFE', text: '#3C3489', label: 'deep'     },
  shallow:  { dot: '#888780', bg: '#F1EFE8', text: '#444441', label: 'shallow'  },
  break:    { dot: '#1D9E75', bg: '#E1F5EE', text: '#085041', label: 'break'    },
  learning: { dot: '#534AB7', bg: '#EEEDFE', text: '#3C3489', label: 'learning' },
};

export default function SessionLog({ sessions }) {
  if (!sessions.length) {
    return (
      <div className={styles.card}>
        <div className={styles.empty}>No sessions yet — start the timer above</div>
      </div>
    );
  }

  return (
    <div className={styles.card}>
      {sessions.map(s => {
        const m = TAG_META[s.tag] || TAG_META.shallow;
        return (
          <div key={s.id} className={styles.row}>
            <span className={styles.dot} style={{ background: m.dot }} />
            <span className={styles.name}>{s.name}</span>
            <span className={styles.tag} style={{ background: m.bg, color: m.text }}>{m.label}</span>
            <span className={styles.dur}>{s.dur}m</span>
            <span className={styles.time}>{s.time}</span>
          </div>
        );
      })}
    </div>
  );
}
