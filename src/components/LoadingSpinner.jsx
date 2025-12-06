import React from 'react';

const LoadingSpinner = ({ fullScreen = true }) => {
    return (
        <div className={`loading-container ${fullScreen ? 'fullscreen' : ''}`}>
            <div className="spinner"></div>
            <style>{`
                .loading-container {
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    width: 100%;
                    height: 100%;
                }
                .loading-container.fullscreen {
                    position: fixed;
                    top: 0;
                    left: 0;
                    height: 100vh;
                    background: var(--background-main);
                    z-index: 9999;
                }
                .spinner {
                    width: 40px;
                    height: 40px;
                    border: 3px solid rgba(212, 163, 115, 0.3);
                    border-radius: 50%;
                    border-top-color: var(--primary-color);
                    animation: spin 0.8s ease-in-out infinite;
                }
                @keyframes spin {
                    to { transform: rotate(360deg); }
                }
            `}</style>
        </div>
    );
};

export default LoadingSpinner;
