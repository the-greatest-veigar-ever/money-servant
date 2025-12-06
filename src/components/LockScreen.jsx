import React, { useState, useEffect } from 'react';
import { Delete, Lock, Plus, RefreshCw } from 'lucide-react';

const LockScreen = ({ savedPin, onUnlock, isSettingUp, onSetPin, onCancelSetup, pinLength = 6 }) => {
    const [pin, setPin] = useState('');
    const [confirmPin, setConfirmPin] = useState('');
    const [step, setStep] = useState(isSettingUp ? 'create' : 'unlock'); // create, confirm, unlock
    const [error, setError] = useState('');
    const [shake, setShake] = useState(false);

    useEffect(() => {
        if (pin.length === pinLength) {
            handlePinComplete(pin);
        }
    }, [pin]);

    // Keyboard support
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key >= '0' && e.key <= '9') {
                handleNumberClick(parseInt(e.key));
            } else if (e.key === 'Backspace') {
                handleDelete();
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [pin, pinLength]); // Re-bind when pin changes to ensure latest state

    const handlePinComplete = (enteredPin) => {
        if (step === 'unlock') {
            if (enteredPin === savedPin) {
                onUnlock();
            } else {
                triggerError('Incorrect PIN');
            }
        } else if (step === 'create') {
            setConfirmPin(enteredPin);
            setPin('');
            setStep('confirm');
        } else if (step === 'confirm') {
            if (enteredPin === confirmPin) {
                onSetPin(enteredPin);
            } else {
                triggerError('PINs do not match. Try again.');
                setStep('create');
                setConfirmPin('');
            }
        }
    };

    const triggerError = (msg) => {
        setError(msg);
        setShake(true);
        setTimeout(() => {
            setPin('');
            setShake(false);
            setError('');
        }, 500);
    };

    const handleNumberClick = (num) => {
        if (pin.length < pinLength) {
            setPin(prev => prev + num);
        }
    };

    const handleDelete = () => {
        setPin(prev => prev.slice(0, -1));
    };

    return (
        <div className="lock-screen">
            <div className="lock-content">
                <div className="lock-header">
                    <div className="lock-icon">
                        {step === 'unlock' ? <Lock size={28} /> : step === 'create' ? <Plus size={28} /> : <RefreshCw size={28} />}
                    </div>
                    <h2>
                        {step === 'unlock' ? 'Enter Passcode' :
                            step === 'create' ? 'Create Passcode' : 'Confirm Passcode'}
                    </h2>
                    <p className={`status-text ${error ? 'error' : ''}`}>
                        {error || (step === 'unlock' ? 'Enter your PIN to access' :
                            step === 'create' ? `Enter a ${pinLength}-digit PIN` : 'Re-enter your PIN')}
                    </p>
                </div>

                <div className={`pin-dots ${shake ? 'shake' : ''}`}>
                    {Array.from({ length: pinLength }).map((_, i) => (
                        <div key={i} className={`dot ${i < pin.length ? 'filled' : ''}`} />
                    ))}
                </div>

                <div className="numpad">
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(num => (
                        <button key={num} className="num-btn" onClick={() => handleNumberClick(num)}>
                            {num}
                        </button>
                    ))}
                    <div className="num-row-bottom">
                        {isSettingUp && (
                            <button className="text-btn" onClick={onCancelSetup}>Cancel</button>
                        )}
                        {!isSettingUp && <div style={{ width: '75px' }}></div>}

                        <button className="num-btn" onClick={() => handleNumberClick(0)}>0</button>

                        <button className="text-btn delete-btn" onClick={handleDelete}>
                            {pin.length > 0 ? 'Delete' : ''}
                        </button>
                    </div>
                </div>
            </div>

            <style>{`
                .lock-screen {
                    position: fixed;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100vh;
                    background: rgba(255, 255, 255, 0.75);
                    backdrop-filter: blur(20px) saturate(180%);
                    -webkit-backdrop-filter: blur(20px) saturate(180%);
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    z-index: 1000;
                    color: var(--text-main);
                }

                [data-theme="dark"] .lock-screen {
                    background: rgba(0, 0, 0, 0.75);
                }

                .lock-content {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    gap: 2rem;
                    width: 100%;
                    max-width: 400px;
                }

                .lock-header {
                    text-align: center;
                }

                .lock-header h2 {
                    font-size: 1.5rem;
                    font-weight: 500;
                    margin: 1rem 0 0.5rem;
                    color: var(--text-main);
                }

                .lock-icon {
                    width: 60px;
                    height: 60px;
                    border-radius: 50%;
                    background: rgba(0, 0, 0, 0.08);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    margin: 0 auto;
                    color: var(--primary-color);
                }

                [data-theme="dark"] .lock-icon {
                    background: rgba(255, 255, 255, 0.1);
                }

                .status-text {
                    font-size: 0.9rem;
                    color: var(--text-muted);
                    height: 20px;
                }

                .status-text.error {
                    color: #ff4d4d;
                }

                .pin-dots {
                    display: flex;
                    gap: 1.5rem;
                    margin-bottom: 2rem;
                }

                .dot {
                    width: 12px;
                    height: 12px;
                    border-radius: 50%;
                    border: 1.5px solid var(--text-muted);
                    background: transparent;
                    transition: all 0.2s;
                }

                .dot.filled {
                    background: var(--text-main);
                    border-color: var(--text-main);
                }

                .numpad {
                    display: grid;
                    grid-template-columns: repeat(3, 1fr);
                    gap: 1.5rem 2rem;
                    justify-items: center;
                }

                .num-btn {
                    width: 75px;
                    height: 75px;
                    border-radius: 50%;
                    background: rgba(0, 0, 0, 0.08);
                    border: none;
                    color: var(--text-main);
                    font-size: 2rem;
                    font-weight: 400;
                    cursor: pointer;
                    transition: background 0.2s;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }

                [data-theme="dark"] .num-btn {
                    background: rgba(255, 255, 255, 0.1);
                }

                .num-btn:hover {
                    background: rgba(0, 0, 0, 0.12);
                }

                [data-theme="dark"] .num-btn:hover {
                    background: rgba(255, 255, 255, 0.15);
                }

                .num-btn:active {
                    background: rgba(0, 0, 0, 0.2);
                }

                [data-theme="dark"] .num-btn:active {
                    background: rgba(255, 255, 255, 0.25);
                }

                .num-row-bottom {
                    grid-column: 1 / -1;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    width: 100%;
                    padding: 0 1rem;
                }

                .text-btn {
                    background: none;
                    border: none;
                    color: var(--text-main);
                    font-size: 1rem;
                    font-weight: 500;
                    cursor: pointer;
                    width: 75px;
                    text-align: center;
                    opacity: 0.8;
                }

                .text-btn:hover {
                    opacity: 1;
                }

                .shake {
                    animation: shake 0.4s cubic-bezier(.36,.07,.19,.97) both;
                }

                @keyframes shake {
                    10%, 90% { transform: translate3d(-1px, 0, 0); }
                    20%, 80% { transform: translate3d(2px, 0, 0); }
                    30%, 50%, 70% { transform: translate3d(-4px, 0, 0); }
                    40%, 60% { transform: translate3d(4px, 0, 0); }
                }

                @media (max-width: 640px) {
                    .lock-content {
                        gap: 1.5rem;
                        padding: 0 1rem;
                    }

                    .lock-header h2 {
                        font-size: 1.25rem;
                    }

                    .status-text {
                        font-size: 0.85rem;
                    }

                    .pin-dots {
                        gap: 1rem;
                        margin-bottom: 1.5rem;
                    }

                    .dot {
                        width: 10px;
                        height: 10px;
                    }

                    .numpad {
                        gap: 1rem 1.5rem;
                    }

                    .num-btn {
                        width: 60px;
                        height: 60px;
                        font-size: 1.75rem;
                    }

                    .num-row-bottom {
                        padding: 0;
                    }

                    .text-btn {
                        width: 60px;
                        font-size: 0.9rem;
                    }
                }
            `}</style>
        </div>
    );
};

export default LockScreen;
