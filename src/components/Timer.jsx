import React from 'react';
import styles from './Timer.module.css';

const TAG_COLORS = {
  deep:     '#534AB7',
  shallow:  '#888780',
  break:    '#1D9E75',
  learning: '#534AB7',
};

const CIRCUMFERENCE = 2 * Math.PI * 80; // r=80

export default function Timer({ elapsed, totalSecs, running, tag, onToggle, onReset }) {
  const remaining = Math.max(0, totalSecs - elapsed);
  const mins = Math.floor(remaining / 60);
  const secs = remaining % 60;
  const progress = totalSecs > 0 ? elapsed / totalSecs : 0;
  const dashOffset = CIRCUMFERENCE * (1 - progress);
  const color = TAG_COLORS[tag] || TAG_COLORS.deep;

  const label = running ? 'focusing...' : elapsed > 0 ? 'paused' : 'ready';

  return (
    <div className={styles.wrap}>
      <div className={styles.ringWrap}>
        <svg width="180" height="180" viewBox="0 0 180 180" style={{ transform: 'rotate(-90deg)' }}>
          <circle cx="90" cy="90" r="80" fill="none" stroke="var(--gray-100)" strokeWidth="7" />
          <circle
            cx="90" cy="90" r="80"
            fill="none"
            stroke={color}
            strokeWidth="7"
            strokeLinecap="round"
            strokeDasharray={CIRCUMFERENCE}
            strokeDashoffset={dashOffset}
            style={{ transition: 'stroke-dashoffset 0.5s linear, stroke 0.3s' }}
          />
        </svg>
        <div className={styles.center}>
          <div className={styles.time}>
            {String(mins).padStart(2, '0')}:{String(secs).padStart(2, '0')}
          </div>
          <div className={styles.label}>{label}</div>
        </div>
      </div>

      <div className={styles.controls}>
        <button className={styles.btnPrimary} onClick={onToggle} style={{ background: color }}>
          {running ? 'Pause' : elapsed > 0 ? 'Resume' : 'Start'}
        </button>
        <button className={styles.btnSecondary} onClick={onReset}>
          Reset
        </button>
      </div>
    </div>
  );
}
