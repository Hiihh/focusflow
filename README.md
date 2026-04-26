# FocusFlow

An AI-powered deep work tracker for remote workers and freelancers.

## Features

- **Focus timer** — 25m / 50m / 5m break modes with animated progress ring
- **Session tagging** — deep, shallow, break, learning
- **Live metrics** — deep work time, focus score, session count
- **History view** — grouped by date with CSV export
- **Streak tracking** — daily motivation
- **Persistent storage** — sessions saved to localStorage

## Getting started

```bash
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000)

## Build for production

```bash
npm run build
```

## Project structure

```
src/
  App.jsx                  # Root component, timer state machine
  App.module.css
  components/
    Timer.jsx              # SVG ring timer + controls
    Timer.module.css
    Metrics.jsx            # Daily summary cards
    Metrics.module.css
    SessionLog.jsx         # Session list
    SessionLog.module.css
    History.jsx            # All sessions grouped by date + CSV export
    History.module.css
```

## Roadmap

- [ ] AI coaching insights via Claude API
- [ ] Weekly focus charts
- [ ] Calendar integration
- [ ] Team leaderboard (Pro tier)
- [ ] PWA / offline support

## Tech stack

React 18 · CSS Modules · localStorage · No external dependencies
