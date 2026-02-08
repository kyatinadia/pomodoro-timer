import { useState, useEffect, useRef } from 'react';

const MODES = {
  FOCUS: 'focus',
  SHORT_BREAK: 'shortBreak',
  LONG_BREAK: 'longBreak',
};

const DEFAULT_DURATIONS = {
  [MODES.FOCUS]: 25 * 60,
  [MODES.SHORT_BREAK]: 5 * 60,
  [MODES.LONG_BREAK]: 15 * 60,
};

export const useTimer = () => {
  const [mode, setMode] = useState(MODES.FOCUS);
  const [timeLeft, setTimeLeft] = useState(DEFAULT_DURATIONS[MODES.FOCUS]);
  const [isRunning, setIsRunning] = useState(false);
  const [durations, setDurations] = useState(DEFAULT_DURATIONS);
  const timerRef = useRef(null);

  useEffect(() => {
    if (isRunning && timeLeft > 0) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      // Timer finished
      setIsRunning(false);
      playNotificationSound();
    }

    return () => clearInterval(timerRef.current);
  }, [isRunning, timeLeft]);

  useEffect(() => {
    // Reset timer when mode changes
    setTimeLeft(durations[mode]);
    setIsRunning(false);
  }, [mode, durations]);

  const playNotificationSound = () => {
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return;

      const ctx = new AudioContext();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.connect(gain);
      gain.connect(ctx.destination);

      // Soft bell-like sound
      osc.type = 'sine';
      osc.frequency.setValueAtTime(523.25, ctx.currentTime); // C5

      gain.gain.setValueAtTime(0, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.3, ctx.currentTime + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 2.0);

      osc.start();
      osc.stop(ctx.currentTime + 2.0);
    } catch (e) {
      console.error("Audio playback failed", e);
    }
  };

  const startTimer = () => setIsRunning(true);
  const pauseTimer = () => setIsRunning(false);
  const resetTimer = () => {
    setIsRunning(false);
    setTimeLeft(durations[mode]);
  };

  const changeMode = (newMode) => {
    setMode(newMode);
  };

  const updateDuration = (modeToUpdate, newDurationInMinutes) => {
    const newDurations = {
      ...durations,
      [modeToUpdate]: newDurationInMinutes * 60,
    };
    setDurations(newDurations);
    if (mode === modeToUpdate) {
      setTimeLeft(newDurationInMinutes * 60);
    }
  };

  return {
    timeLeft,
    isRunning,
    mode,
    durations,
    startTimer,
    pauseTimer,
    resetTimer,
    changeMode,
    updateDuration,
    MODES,
  };
};
