import React, { useState } from 'react';
import { X, Shield, Clock, Key } from 'lucide-react';

const SettingsModal = ({ isOpen, onClose, settings, onUpdateSettings, hasPin, onSetupPin, onRemovePin }) => {
    if (!isOpen) return null;

    const handleChange = (key, value) => {
        onUpdateSettings({ ...settings, [key]: value });
    };

    return (
        <div className="modal-overlay">
            <div className="modal-content animate-in" style={{ maxWidth: '500px' }}>
                <div className="modal-header">
                    <h3><Shield size={20} style={{ marginRight: '8px', display: 'inline' }} /> Security Settings</h3>
                    <button onClick={onClose} className="btn-icon"><X size={20} /></button>
                </div>
                <div className="modal-body">

                    <div className="setting-group">
                        <label className="setting-label">
                            <Key size={16} /> PIN Protection
                        </label>
                        <div className="setting-control">
                            {hasPin ? (
                                <button onClick={onRemovePin} className="btn-danger-outline">Remove PIN</button>
                            ) : (
                                <button onClick={onSetupPin} className="btn-primary">Set Up PIN</button>
                            )}
                        </div>
                    </div>

                    {hasPin && (
                        <>
                            <div className="setting-group">
                                <label className="setting-label">
                                    PIN Length
                                </label>
                                <div className="setting-control">
                                    <div className="toggle-group">
                                        <button
                                            className={`toggle-btn ${settings.pinLength === 4 ? 'active' : ''}`}
                                            onClick={() => handleChange('pinLength', 4)}
                                        >
                                            4 Digits
                                        </button>
                                        <button
                                            className={`toggle-btn ${settings.pinLength === 6 ? 'active' : ''}`}
                                            onClick={() => handleChange('pinLength', 6)}
                                        >
                                            6 Digits
                                        </button>
                                    </div>
                                </div>
                            </div>

                            <div className="setting-group">
                                <label className="setting-label">
                                    <Clock size={16} /> Auto-Lock Timeout
                                </label>
                                <div className="setting-control">
                                    <select
                                        value={settings.lockTimeout}
                                        onChange={(e) => handleChange('lockTimeout', Number(e.target.value))}
                                        className="setting-select"
                                    >
                                        <option value={1}>After 1 minute</option>
                                        <option value={5}>After 5 minutes</option>
                                        <option value={15}>After 15 minutes</option>
                                        <option value={30}>After 30 minutes</option>
                                    </select>
                                </div>
                            </div>
                        </>
                    )}

                </div>
                <div className="modal-footer">
                    <button onClick={onClose} className="btn-primary">Done</button>
                </div>
            </div>
            <style>{`
                .setting-group {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    padding: 1rem 0;
                    border-bottom: 1px solid var(--border-color);
                }
                .setting-group:last-child {
                    border-bottom: none;
                }
                .setting-label {
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                    font-weight: 500;
                    color: var(--text-main);
                    white-space: nowrap;
                    flex-shrink: 0;
                }
                .toggle-group {
                    display: flex;
                    background: var(--background-main);
                    padding: 4px;
                    border-radius: 8px;
                    border: 1px solid var(--border-color);
                }
                .toggle-btn {
                    padding: 6px 12px;
                    border-radius: 6px;
                    border: none;
                    background: transparent;
                    color: var(--text-muted);
                    cursor: pointer;
                    font-size: 0.875rem;
                    transition: all 0.2s;
                    min-height: 44px;
                }
                .toggle-btn.active {
                    background: var(--surface-card);
                    color: var(--primary-color);
                    font-weight: 600;
                    box-shadow: 0 2px 4px rgba(0,0,0,0.1);
                }
                .setting-select {
                    padding: 8px 12px;
                    border-radius: 8px;
                    border: 1px solid var(--border-color);
                    background: var(--background-main);
                    color: var(--text-main);
                    cursor: pointer;
                    min-height: 44px;
                }
                .btn-danger-outline {
                    padding: 8px 16px;
                    border: 1px solid var(--danger-color);
                    color: var(--danger-color);
                    background: transparent;
                    border-radius: 8px;
                    cursor: pointer;
                    transition: all 0.2s;
                    min-height: 44px;
                }
                .btn-danger-outline:hover {
                    background: var(--danger-color);
                    color: white;
                }

                @media (max-width: 640px) {
                    .setting-group {
                        flex-direction: column;
                        align-items: flex-start;
                        gap: 0.75rem;
                    }

                    .toggle-group {
                        width: 100%;
                    }

                    .toggle-btn {
                        flex: 1;
                    }

                    .setting-select {
                        width: 100%;
                    }
                }
            `}</style>
        </div>
    );
};

export default SettingsModal;
