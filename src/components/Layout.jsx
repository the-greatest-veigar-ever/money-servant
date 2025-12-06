import React from 'react';
import { Wallet, Sun, Moon, Linkedin, Facebook, Eye, EyeOff, LogOut, Maximize2, Minimize2, Lock } from 'lucide-react';
import useTheme from '../hooks/useTheme';
import DataTools from './DataTools';

const Layout = ({ children, currency, setCurrency, onImport, dataToExport, compactMode, setCompactMode, privacyMode, setPrivacyMode, onSetupPin, hasPin, onRemovePin, onLogout, onLock }) => {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="container header-content">
          <div className="logo-container">
            <Wallet className="logo-icon" size={32} color="#d4a373" strokeWidth={1.5} />
            <h1 className="highlight-text">Garold's Money Servant</h1>
          </div>

          <div className="header-actions">

            <select
              className="currency-select"
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
            >
              <option value="VND">VND</option>
              <option value="USD">USD</option>
              <option value="EUR">EUR</option>
              <option value="JPY">JPY</option>
            </select>

            <button
              onClick={() => setCompactMode(!compactMode)}
              className="btn-icon"
              title={compactMode ? "Switch to Detailed View" : "Switch to Compact View"}
              style={{ marginRight: '0.5rem' }}
            >
              {compactMode ? <Maximize2 size={20} /> : <Minimize2 size={20} />}
            </button>

            {hasPin && (
              <button
                onClick={onLock}
                className="btn-icon"
                title="Lock App Now"
                style={{ marginRight: '0.5rem' }}
              >
                <Lock size={20} />
              </button>
            )}

            <button
              onClick={() => setPrivacyMode(!privacyMode)}
              className="btn-icon"
              title={privacyMode ? "Show Numbers" : "Hide Numbers"}
              style={{ marginRight: '0.5rem' }}
            >
              {privacyMode ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>

            <button onClick={toggleTheme} className="btn-icon theme-toggle" aria-label="Toggle Theme">
              {theme === 'dark' ? <Sun size={24} /> : <Moon size={24} />}
            </button>

            <button onClick={onLogout} className="btn-icon" title="Sign Out" style={{ marginLeft: '0.5rem', color: 'var(--danger-color)' }}>
              <LogOut size={20} />
            </button>
          </div>
        </div>
      </header>

      <main className="main-content container">
        {children}
      </main>

      <footer className="app-footer">
        <div className="container footer-content">
          <div className="footer-left">
            <p>&copy; {new Date().getFullYear()} Garold's Money Servant</p>
          </div>

          <div className="footer-center">
            <span>Created by <strong>Nguyen Minh Quan</strong></span>
          </div>

          <div className="footer-right">
            <a href="https://www.linkedin.com/in/quanng47/" target="_blank" rel="noopener noreferrer" className="social-btn linkedin" aria-label="LinkedIn">
              <Linkedin size={18} />
            </a>
            <a href="https://www.facebook.com/koderqq/" target="_blank" rel="noopener noreferrer" className="social-btn facebook" aria-label="Facebook">
              <Facebook size={18} />
            </a>
          </div>
        </div>
      </footer>

      <style>{`
        .app-container {
          display: flex;
          flex-direction: column;
          min-height: 100vh;
        }

        .app-header {
          padding: var(--spacing-md) 0;
          background: var(--background-main);
          position: sticky;
          top: 0;
          z-index: 100;
          border-bottom: 1px solid var(--border-color);
        }

        .header-content {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .header-actions {
          display: flex;
          align-items: center;
          gap: var(--spacing-sm);
        }

        .currency-select {
          width: auto;
          padding-right: 2rem;
          cursor: pointer;
        }

        .logo-container {
          display: flex;
          align-items: center;
          gap: var(--spacing-xs);
        }

        .logo-container h1 {
          font-size: 1.5rem;
        }

        .main-content {
          flex: 1;
          padding-top: var(--spacing-md);
          padding-bottom: var(--spacing-lg);
        }

        .app-footer {
          padding: var(--spacing-md) 0;
          margin-top: auto;
          background: var(--surface-card);
          border-top: 1px solid var(--border-color);
        }

        .footer-content {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 1rem;
        }

        .footer-left p {
          color: var(--text-muted);
          font-size: 0.875rem;
        }

        .footer-center {
          color: var(--text-main);
          font-size: 0.9rem;
          font-weight: 600;
        }

        .footer-right {
          display: flex;
          gap: 0.75rem;
        }

        .social-btn {
          width: 36px;
          height: 36px;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px solid var(--border-color);
          color: var(--text-muted);
          transition: all 0.2s;
        }

        .social-btn:hover {
          background: var(--primary-color);
          color: var(--secondary-color);
          border-color: var(--primary-color);
        }

        @media (max-width: 768px) {
          .app-header {
            padding: 1rem 0;
          }

          .logo-container h1 {
            font-size: 1.1rem;
          }

          .logo-icon {
            width: 24px;
            height: 24px;
          }

          .footer-content {
            flex-direction: column;
            text-align: center;
            gap: 0.75rem;
          }
          
          .header-content {
            flex-direction: column;
            gap: 0.75rem;
            align-items: stretch;
          }
          
          .logo-container {
            justify-content: center;
          }
          
          .header-actions {
            width: 100%;
            justify-content: center;
            flex-wrap: wrap;
            gap: 0.5rem;
          }

          .currency-select {
            flex: 0 0 auto;
            min-width: 90px;
          }
        }

        @media (min-width: 769px) and (max-width: 1024px) {
          .logo-container h1 {
            font-size: 1.35rem;
          }

          .header-actions {
            gap: 0.75rem;
          }
        }
      `}</style>
    </div>
  );
};

export default Layout;
