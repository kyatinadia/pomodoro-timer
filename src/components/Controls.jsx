import React from 'react';
import '../styles/Controls.css';

const Controls = ({ isRunning, startTimer, pauseTimer, resetTimer }) => {
    return (
        <div className="controls-container">
            {!isRunning ? (
                <button className="control-btn start-btn" onClick={startTimer}>
                    Start
                </button>
            ) : (
                <button className="control-btn pause-btn" onClick={pauseTimer}>
                    Pause
                </button>
            )}
            <button className="control-btn reset-btn" onClick={resetTimer}>
                Reset
            </button>
        </div>
    );
};

export default Controls;
