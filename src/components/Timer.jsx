import React from 'react';
import '../styles/Timer.css';

const Timer = ({ timeLeft, mode }) => {
    const formatTime = (seconds) => {
        const minutes = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    // Dynamic document title
    React.useEffect(() => {
        document.title = `${formatTime(timeLeft)} - ${mode === 'focus' ? 'Focus' : 'Break'}`;
    }, [timeLeft, mode]);

    return (
        <div className="timer-container">
            <div className="timer-display">
                {formatTime(timeLeft)}
            </div>
            <div className="timer-label">
                {mode === 'focus' ? 'Focus Time' : mode === 'shortBreak' ? 'Short Break' : 'Long Break'}
            </div>
        </div>
    );
};

export default Timer;
