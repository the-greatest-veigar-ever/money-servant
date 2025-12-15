import React, { useEffect, useState } from 'react';
import { X, Check, AlertOctagon, Info, Zap } from 'lucide-react';

const Toast = ({ id, message, type = 'info', onClose, duration = 3000 }) => {
    const [isExiting, setIsExiting] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => {
            handleClose();
        }, duration);

        return () => clearTimeout(timer);
    }, [duration]);

    const handleClose = () => {
        setIsExiting(true);
        setTimeout(() => {
            onClose(id);
        }, 400); // Wait for exit animation
    };

    const getIcon = () => {
        switch (type) {
            case 'success': return <Check size={20} strokeWidth={3} />;
            case 'error': return <AlertOctagon size={20} strokeWidth={2.5} />;
            default: return <Zap size={20} strokeWidth={2.5} fill="currentColor" />; // 'Zap' for "Impressive" generic info
        }
    };

    const getStyles = () => {
        const baseStyle = {
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
            padding: '16px 20px',
            borderRadius: '16px',
            minWidth: '320px',
            maxWidth: '420px',
            backdropFilter: 'blur(12px)',
            WebkitBackdropFilter: 'blur(12px)', // Safari support
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.12), 0 2px 8px rgba(0, 0, 0, 0.08)',
            marginBottom: '16px',
            pointerEvents: 'auto',
            animation: isExiting
                ? 'toastSlideOut 0.4s cubic-bezier(0.4, 0, 0.2, 1) forwards'
                : 'toastSlideIn 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) forwards',
            overflow: 'hidden',
        };

        const schemes = {
            success: {
                background: 'rgba(16, 185, 129, 0.85)', // Green
                border: '1px solid rgba(255, 255, 255, 0.2)',
                color: '#ffffff',
                iconBg: 'rgba(255, 255, 255, 0.25)',
            },
            error: {
                background: 'rgba(239, 68, 68, 0.85)', // Red
                border: '1px solid rgba(255, 255, 255, 0.2)',
                color: '#ffffff',
                iconBg: 'rgba(255, 255, 255, 0.25)',
            },
            info: {
                background: 'rgba(255, 255, 255, 0.85)', // Glassy White
                border: '1px solid rgba(255, 255, 255, 0.6)',
                color: '#1e293b',
                iconBg: 'rgba(99, 102, 241, 0.15)', // Indigo tint
                iconColor: '#6366f1',
            }
        };

        // Dark mode adjustment for info toast could be done via classes, but inline styles are used here for the "glass" effect logic
        const scheme = schemes[type] || schemes.info;

        // If it's info type, check if we want a dark glass effect (manual toggle or detect theme - simplifying to light glass for now as requested "impressive")
        // For standard "info", we'll use a premium dark blur if the app is dark, but here we enforce a "Luxury" feel.

        return { ...baseStyle, ...scheme };
    };

    const style = getStyles();

    return (
        <div style={style} role="alert">
            {/* Progress Bar */}
            <div style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                height: '3px',
                background: 'rgba(255, 255, 255, 0.5)',
                width: '100%',
                animation: `progressShrink ${duration}ms linear forwards`,
                transformOrigin: 'left'
            }} />

            <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '36px',
                height: '36px',
                borderRadius: '12px',
                background: style.iconBg,
                color: style.iconColor || 'inherit',
                flexShrink: 0,
                boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.1)'
            }}>
                {getIcon()}
            </div>

            <div style={{ flex: 1 }}>
                <p style={{
                    margin: 0,
                    fontSize: '0.95rem',
                    fontWeight: 600,
                    letterSpacing: '0.01em',
                    lineHeight: 1.4
                }}>
                    {type === 'success' ? 'Success' : type === 'error' ? 'Error' : 'Notification'}
                </p>
                <p style={{
                    margin: '2px 0 0',
                    fontSize: '0.85rem',
                    opacity: 0.9,
                    lineHeight: 1.4
                }}>
                    {message}
                </p>
            </div>

            <button
                onClick={handleClose}
                style={{
                    background: 'transparent',
                    border: 'none',
                    padding: '8px',
                    color: 'inherit',
                    opacity: 0.7,
                    cursor: 'pointer',
                    transition: 'opacity 0.2s',
                    marginTop: '-20px',
                    marginRight: '-10px'
                }}
                onMouseEnter={(e) => e.target.style.opacity = 1}
                onMouseLeave={(e) => e.target.style.opacity = 0.7}
            >
                <X size={18} />
            </button>
        </div>
    );
};

export default Toast;
