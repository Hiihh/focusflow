import React, { useState, useEffect, useRef, useCallback } from 'react';
import styles from './App.module.css';
import Timer from './components/Timer';
import SessionLog from './components/SessionLog';
import Metrics from './components/Metrics';
import History from './components/History';

const MODES = {
  focus:   { label: 'Focus 25m',  secs: 25 * 60, tag: 'deep'    },
  deep:    { label: 'Deep 50m',   secs: 50 * 60, tag: 'deep'    },
  break:   { label: 'Break 5m',   secs:  5 * 60, tag: 'break'   },
};

const TAGS = ['deep', 'shallow', 'break', 'learning'];

export default function App() {
  const [view, setView]           = useState('timer');
  const [mode, setMode]           = useState('focus');
  const [tag, setTag]             = useState('deep');
  const [taskName, setTaskName]   = useState('');
  const [elapsed, setElapsed]     = useState(0);
  const [running, setRunning]     = useState(false);
  const [sessions, setSessions]   = useState(() => {
    try { return JSON.parse(localStorage.getItem('ff_sessions') || '[]'); }
    catch { return []; }
  });
  const [streak, setStreak]       = useState(() => {
    return parseInt(localStorage.getItem('ff_streak') || '0', 10);
  });
  const [toast, setToast]         = useState(null);
  const intervalRef               = useRef(null);

  const totalSecs = MODES[mode].secs;

  // Persist sessions
  useEffect(() => {
    localStorage.setItem('ff_sessions', JSON.stringify(sessions));
  }, [sessions]);

  // Persist streak
  useEffect(() => {
    localStorage.setItem('ff_streak', String(streak));
  }, [streak]);

  const showToast = useCallback((msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  }, []);

  const completeSession = useCallback(() => {
    clearInterval(intervalRef.current);
    setRunning(false);

    const dur = Math.round(totalSecs / 60);
    const now = new Date();
    const timeStr = now.getHours().toString().padStart(2, '0') + ':' + now.getMinutes().toString().padStart(2, '0');
    const dateStr = now.toISOString().slice(0, 10);

    const session = {
      id: Date.now(),
      name: taskName.trim() || 'Focus session',
      tag,
      dur,
      time: timeStr,
      date: dateStr,
    };

    setSessions(prev => [session, ...prev]);
    setStreak(s => s + 1);
    setElapsed(0);
    showToast(`Session complete — ${dur}m logged!`);
  }, [totalSecs, taskName, tag, showToast]);

  // Timer tick
  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => {
        setElapsed(e => {
          if (e + 1 >= totalSecs) {
            completeSession();
            return 0;
          }
          return e + 1;
        });
      }, 1000);
    } else {
      clearInterval(intervalRef.current);
    }
    return () => clearInterval(intervalRef.current);
  }, [running, totalSecs, completeSession]);

  const handleModeChange = (m) => {
    if (running) return;
    setMode(m);
    setTag(MODES[m].tag);
    setElapsed(0);
  };

  const toggleTimer = () => setRunning(r => !r);

  const resetTimer = () => {
    setRunning(false);
    setElapsed(0);
  };

  const exportCSV = () => {
    const header = 'Date,Time,Task,Tag,Duration (min)';
    const rows = sessions.map(s =>
      `${s.date},${s.time},"${s.name}",${s.tag},${s.dur}`
    );
    const csv = [header, ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url  = URL.createObjectURL(blob);
    const a    = document.createElement('a');
    a.href     = url;
    a.download = 'focusflow-sessions.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const todaySessions = sessions.filter(s => s.date === new Date().toISOString().slice(0, 10));

  return (
    <div className={styles.layout}>
      <header className={styles.header}>
        <div className={styles.logo}>Focus<span>Flow</span></div>
        <nav className={styles.navTabs}>
          <button className={`${styles.tab} ${view === 'timer' ? styles.active : ''}`} onClick={() => setView('timer')}>Timer</button>
          <button className={`${styles.tab} ${view === 'history' ? styles.active : ''}`} onClick={() => setView('history')}>History</button>
        </nav>
        <div className={styles.streakChip}>{streak}d streak</div>
      </header>

      {toast && <div className={styles.toast}>{toast}</div>}

      {view === 'timer' && (
        <main className={styles.main}>
          <input
            className={styles.taskInput}
            type="text"
            placeholder="What are you working on?"
            value={taskName}
            onChange={e => setTaskName(e.target.value)}
            maxLength={60}
          />

          <div className={styles.modeRow}>
            {Object.entries(MODES).map(([key, val]) => (
              <button
                key={key}
                className={`${styles.modeBtn} ${mode === key ? styles.modeBtnActive : ''}`}
                onClick={() => handleModeChange(key)}
                disabled={running}
              >
                {val.label}
              </button>
            ))}
          </div>

          <Timer
            elapsed={elapsed}
            totalSecs={totalSecs}
            running={running}
            tag={tag}
            onToggle={toggleTimer}
            onReset={resetTimer}
          />

          <div className={styles.tagRow}>
            {TAGS.map(t => (
              <button
                key={t}
                className={`${styles.tagPill} ${tag === t ? styles.tagPillActive : ''}`}
                onClick={() => setTag(t)}
              >
                {t}
              </button>
            ))}
          </div>

          <Metrics sessions={todaySessions} />

          <div className={styles.sectionLabel}>Today's sessions</div>
          <SessionLog sessions={todaySessions} />
        </main>
      )}

      {view === 'history' && (
        <main className={styles.main}>
          <History sessions={sessions} onExport={exportCSV} />
        </main>
      )}
    </div>
  );
}
