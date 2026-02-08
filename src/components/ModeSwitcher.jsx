import React from 'react';
import '../styles/ModeSwitcher.css';

const ModeSwitcher = ({ currentMode, changeMode, MODES }) => {
    return (
        <div className="mode-switcher">
            <button
                className={`mode-btn ${currentMode === MODES.FOCUS ? 'active' : ''}`}
                onClick={() => changeMode(MODES.FOCUS)}
            >
                Focus
            </button>
            <button
                className={`mode-btn ${currentMode === MODES.SHORT_BREAK ? 'active' : ''}`}
                onClick={() => changeMode(MODES.SHORT_BREAK)}
            >
                Short Break
            </button>
            <button
                className={`mode-btn ${currentMode === MODES.LONG_BREAK ? 'active' : ''}`}
                onClick={() => changeMode(MODES.LONG_BREAK)}
            >
                Long Break
            </button>
        </div>
    );
};

export default ModeSwitcher;
