import { useState, useEffect } from 'react';
import Timer from './components/Timer';
import Settings from './components/Settings';
import Controls from './components/Controls';
import ModeSwitcher from './components/ModeSwitcher';
import { useTimer } from './hooks/useTimer';
import './App.css';

function App() {
  const [showSettings, setShowSettings] = useState(false);
  const {
    timeLeft,
    isRunning,
    mode,
    startTimer,
    pauseTimer,
    resetTimer,
    changeMode,
    updateDuration,
    durations,
    MODES,
  } = useTimer();

  // Change background based on mode
  useEffect(() => {
    const root = document.documentElement;
    if (mode === MODES.FOCUS) {
      root.style.setProperty('--bg-color', '#fff0f0');
      root.style.setProperty('--accent-color', '#ff8ba7');
    } else if (mode === MODES.SHORT_BREAK) {
      root.style.setProperty('--bg-color', '#f0fff4');
      root.style.setProperty('--accent-color', '#8bdfa7');
    } else if (mode === MODES.LONG_BREAK) {
      root.style.setProperty('--bg-color', '#f0f8ff');
      root.style.setProperty('--accent-color', '#8bc4ff');
    }
  }, [mode, MODES]);

  return (
    <div className="app-container">
      <div className="card">
        <button className="settings-toggle" onClick={() => setShowSettings(true)}>
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="3"></circle>
            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
          </svg>
        </button>
        <h1 className="title">Pomodoro</h1>
        <ModeSwitcher currentMode={mode} changeMode={changeMode} MODES={MODES} />
        <Timer timeLeft={timeLeft} mode={mode} />
        <Controls
          isRunning={isRunning}
          startTimer={startTimer}
          pauseTimer={pauseTimer}
          resetTimer={resetTimer}
        />
      </div>
      {showSettings && (
        <Settings
          durations={durations} // Pass durations from useTimer
          updateDuration={updateDuration}
          closeSettings={() => setShowSettings(false)}
          MODES={MODES}
        />
      )}
    </div>
  );
}

export default App;
