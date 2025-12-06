import React, { useState, useEffect, useRef } from 'react';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import TransactionForm from './components/TransactionForm';
import TransactionList from './components/TransactionList';
import LoginScreen from './components/LoginScreen';
import LockScreen from './components/LockScreen';
import { AuthProvider, useAuth } from './context/AuthContext';
import useFirestore from './hooks/useFirestore';
import LoadingSpinner from './components/LoadingSpinner';

import SettingsModal from './components/SettingsModal';
import { Settings } from 'lucide-react';

const AuthenticatedApp = () => {
  const { currentUser, logout } = useAuth();
  const { data, updateData, loading } = useFirestore();
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [isSettingUpPin, setIsSettingUpPin] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isVerifyingRemoval, setIsVerifyingRemoval] = useState(false);
  const [lastActive, setLastActive] = useState(Date.now());

  const {
    transactions = [],
    currency = 'VND',
    budgetLimits = {
      "Food": 0,
      "Shopping": 0,
      "Transport": 0,
      "Entertainment": 0,
      "Bills": 0,
      "Health": 0,
      "Family & Love": 0,
      "Other": 0
    },
    compactMode = true,
    privacyMode = true,
    pin = null,
    settings = { lockTimeout: 0, pinLength: 6 }
  } = data;

  // Auto-lock logic
  useEffect(() => {
    if (!pin || !isUnlocked) return;

    const checkAutoLock = () => {
      const now = Date.now();
      const timeoutMs = settings.lockTimeout * 60 * 1000;

      if (settings.lockTimeout > 0 && (now - lastActive > timeoutMs)) {
        setIsUnlocked(false);
      }
    };

    // Optimization: Only update state if significant time has passed (e.g. 1 minute)
    // or use a ref for immediate tracking if needed. For now, simple throttling:
    const activityHandler = () => {
      const now = Date.now();
      if (now - lastActive > 60000) { // Only update lastActive state every minute
        setLastActive(now);
      }
    };

    // Listen for user activity
    window.addEventListener('mousemove', activityHandler);
    window.addEventListener('keydown', activityHandler);
    window.addEventListener('click', activityHandler);
    window.addEventListener('touchstart', activityHandler);

    const interval = setInterval(checkAutoLock, 10000); // Check every 10s

    return () => {
      window.removeEventListener('mousemove', activityHandler);
      window.removeEventListener('keydown', activityHandler);
      window.removeEventListener('click', activityHandler);
      window.removeEventListener('touchstart', activityHandler);
      clearInterval(interval);
    };
  }, [pin, isUnlocked, settings.lockTimeout, lastActive]);

  useEffect(() => {
    if (!pin) {
      setIsUnlocked(true);
    }
  }, [pin]);

  // Migration: Merge "Clothes" into "Shopping"
  const migrationHasRun = useRef(false);

  useEffect(() => {
    if (budgetLimits["Clothes"] !== undefined && !migrationHasRun.current) {
      migrationHasRun.current = true; // Mark as run immediately

      const clothesLimit = budgetLimits["Clothes"] || 0;
      const shoppingLimit = budgetLimits["Shopping"] || 0;

      const newBudgetLimits = { ...budgetLimits };
      delete newBudgetLimits["Clothes"];
      newBudgetLimits["Shopping"] = shoppingLimit + clothesLimit;

      // Ensure "Family & Love" exists if not present
      if (newBudgetLimits["Family & Love"] === undefined) {
        newBudgetLimits["Family & Love"] = 0;
      }

      const newTransactions = transactions.map(t => {
        if (t.category === 'Clothes') {
          return { ...t, category: 'Shopping' };
        }
        return t;
      });

      updateData({
        budgetLimits: newBudgetLimits,
        transactions: newTransactions
      });
    }
  }, [budgetLimits, transactions, updateData]);

  if (loading) {
    return <LoadingSpinner />;
  }

  const setTransactions = (newTransactions) => {
    const updatedTransactions = typeof newTransactions === 'function'
      ? newTransactions(transactions)
      : newTransactions;
    updateData({ transactions: updatedTransactions });
  };

  const setCurrency = (newCurrency) => updateData({ currency: newCurrency });
  const setBudgetLimits = (newLimits) => updateData({ budgetLimits: newLimits });
  const setCompactMode = (newMode) => updateData({ compactMode: newMode });
  const setPrivacyMode = (newMode) => updateData({ privacyMode: newMode });
  const updateSettings = (newSettings) => updateData({ settings: newSettings });

  const handleSetPin = (newPin) => {
    updateData({ pin: newPin });
    setIsSettingUpPin(false);
    setIsUnlocked(true);
  };

  const handleRemovePin = () => {
    setIsSettingsOpen(false);
    setIsVerifyingRemoval(true);
  };

  const confirmRemovePin = () => {
    updateData({ pin: null });
    setIsVerifyingRemoval(false);
  };

  const handleLock = () => {
    setIsUnlocked(false);
  };

  const addTransaction = (transaction) => {
    setTransactions([...transactions, transaction]);
  };

  const deleteTransaction = (id) => {
    setTransactions(transactions.filter(t => t.id !== id));
  };

  const handleImport = (importedData) => {
    updateData({
      transactions: importedData.transactions || transactions,
      currency: importedData.currency || currency,
      budgetLimits: importedData.budgetLimits || budgetLimits
    });
  };

  const dataToExport = { transactions, currency, budgetLimits };

  if (pin && !isUnlocked) {
    return (
      <LockScreen
        savedPin={pin}
        onUnlock={() => setIsUnlocked(true)}
        pinLength={settings.pinLength}
      />
    );
  }

  return (
    <>
      {isSettingUpPin && (
        <LockScreen
          isSettingUp={true}
          onSetPin={handleSetPin}
          onCancelSetup={() => setIsSettingUpPin(false)}
          pinLength={settings.pinLength}
        />
      )}

      {isVerifyingRemoval && (
        <LockScreen
          savedPin={pin}
          onUnlock={confirmRemovePin}
          pinLength={settings.pinLength}
          onCancelSetup={() => setIsVerifyingRemoval(false)}
        />
      )}

      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        settings={settings}
        onUpdateSettings={updateSettings}
        hasPin={!!pin}
        onSetupPin={() => { setIsSettingsOpen(false); setIsSettingUpPin(true); }}
        onRemovePin={handleRemovePin}
      />

      <Layout
        currency={currency}
        setCurrency={setCurrency}
        onImport={handleImport}
        dataToExport={dataToExport}
        compactMode={compactMode}
        setCompactMode={setCompactMode}
        privacyMode={privacyMode}
        setPrivacyMode={setPrivacyMode}
        onLogout={logout}
        onSetupPin={() => setIsSettingsOpen(true)}
        hasPin={!!pin}
        onRemovePin={() => setIsSettingsOpen(true)}
        onLock={handleLock}
      >
        <button
          className="btn-icon settings-floating-btn"
          onClick={() => setIsSettingsOpen(true)}
          title="Settings"
        >
          <Settings size={24} color="var(--text-main)" />
        </button>

        <style>{`
          .settings-floating-btn {
            position: fixed;
            bottom: 20px;
            right: 20px;
            background: var(--surface-card);
            padding: 10px;
            border-radius: 50%;
            box-shadow: 0 4px 12px rgba(0,0,0,0.2);
            z-index: 90;
          }

          @media (max-width: 768px) {
            .settings-floating-btn {
              bottom: auto;
              top: 10px;
              right: 10px;
              padding: 8px;
              box-shadow: 0 2px 8px rgba(0,0,0,0.15);
            }

            .settings-floating-btn svg {
              width: 20px;
              height: 20px;
            }
          }
        `}</style>

        <div className="app-content">
          <Dashboard
            transactions={transactions}
            currency={currency}
            budgetLimits={budgetLimits}
            setBudgetLimits={setBudgetLimits}
            compactMode={compactMode}
            privacyMode={privacyMode}
          />

          <div className="transactions-grid">
            <div className="form-section">
              <TransactionForm onAddTransaction={addTransaction} currency={currency} />
            </div>
            <div className="list-section">
              <TransactionList
                transactions={transactions}
                onDeleteTransaction={deleteTransaction}
                currency={currency}
                privacyMode={privacyMode}
              />
            </div>
          </div>
        </div>
      </Layout>
    </>
  );
};

const AppContent = () => {
  const { currentUser, loading } = useAuth();

  if (loading) {
    return <LoadingSpinner />;
  }

  return currentUser ? <AuthenticatedApp /> : <LoginScreen />;
};

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
