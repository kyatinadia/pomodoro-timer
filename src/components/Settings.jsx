import React from 'react';
import '../styles/Settings.css';

const Settings = ({ durations, updateDuration, closeSettings, MODES }) => {
    const handleChange = (e, mode) => {
        const val = parseInt(e.target.value);
        if (!isNaN(val) && val > 0) {
            updateDuration(mode, val);
        }
    };

    return (
        <div className="settings-overlay">
            <div className="settings-modal">
                <div className="settings-header">
                    <h2>Settings</h2>
                    <button className="close-btn" onClick={closeSettings}>&times;</button>
                </div>
                <div className="settings-content">
                    <div className="setting-group">
                        <label>Focus (minutes)</label>
                        <input
                            type="number"
                            value={durations[MODES.FOCUS] / 60}
                            onChange={(e) => handleChange(e, MODES.FOCUS)}
                            min="1"
                        />
                    </div>
                    <div className="setting-group">
                        <label>Short Break (minutes)</label>
                        <input
                            type="number"
                            value={durations[MODES.SHORT_BREAK] / 60}
                            onChange={(e) => handleChange(e, MODES.SHORT_BREAK)}
                            min="1"
                        />
                    </div>
                    <div className="setting-group">
                        <label>Long Break (minutes)</label>
                        <input
                            type="number"
                            value={durations[MODES.LONG_BREAK] / 60}
                            onChange={(e) => handleChange(e, MODES.LONG_BREAK)}
                            min="1"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Settings;
