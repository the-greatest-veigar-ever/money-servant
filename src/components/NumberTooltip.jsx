import React, { useState, useEffect } from 'react';

const NumberTooltip = ({ children, fullValue, privacyMode }) => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        if (privacyMode) {
            setIsVisible(false);
        }
    }, [privacyMode]);

    const handleInteraction = (show) => {
        if (privacyMode) return;
        setIsVisible(show);
    };

    return (
        <div
            className="number-tooltip-wrapper"
            onMouseEnter={() => handleInteraction(true)}
            onMouseLeave={() => handleInteraction(false)}
            onClick={() => handleInteraction(true)}
            style={{
                position: 'relative',
                display: 'block',
                cursor: privacyMode ? 'default' : 'pointer',
                maxWidth: '100%'
            }}
        >
            {children}
            {isVisible && !privacyMode && (
                <div className="custom-tooltip animate-in">
                    {fullValue}
                </div>
            )}
        </div>
    );
};

export default NumberTooltip;
