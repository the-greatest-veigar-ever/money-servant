import React, { useState } from 'react';
import { Trash2 } from 'lucide-react';
import { formatCurrency } from '../utils/format';
import { getCategoryIcon } from '../utils/categories';
import TransactionDetailModal from './TransactionDetailModal';

const TransactionList = ({ transactions, onDeleteTransaction, currency, privacyMode }) => {
  const [selectedTransaction, setSelectedTransaction] = useState(null);

  const handleTransactionClick = (transaction) => {
    setSelectedTransaction(transaction);
  };

  const handleCloseModal = () => {
    setSelectedTransaction(null);
  };

  return (
    <div className="card">
      <h3 style={{ marginBottom: 'var(--spacing-sm)' }}>Recent Transactions</h3>

      {transactions.length === 0 ? (
        <p style={{ color: 'var(--text-muted)', textAlign: 'center', padding: 'var(--spacing-md) 0' }}>
          No transactions yet. Start by adding one!
        </p>
      ) : (
        <div className="transaction-list">
          {transactions.slice().reverse().map((transaction) => (
            <div
              key={transaction.id}
              className="transaction-item"
              onClick={() => handleTransactionClick(transaction)}
            >
              <div className="transaction-icon" style={{
                backgroundColor: transaction.type === 'income' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(212, 163, 115, 0.1)',
                color: transaction.type === 'income' ? 'var(--success-color)' : 'var(--primary-color)'
              }}>
                {getCategoryIcon(transaction.category)}
              </div>

              <div className="transaction-details">
                <div className="transaction-desc">{transaction.title || transaction.description}</div>
                <div className="transaction-meta">
                  {transaction.category} • {new Date(transaction.date).toLocaleDateString()}
                </div>
              </div>

              <div className="transaction-amount" style={{
                color: transaction.type === 'income' ? 'var(--success-color)' : 'var(--text-main)'
              }}>
                {privacyMode ? '••••••' : (
                  <>
                    {transaction.type === 'income' ? '+' : '-'}{formatCurrency(transaction.amount, currency)}
                  </>
                )}
              </div>

              <button
                className="btn-icon delete-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  onDeleteTransaction(transaction.id);
                }}
                aria-label="Delete transaction"
              >
                <Trash2 size={18} />
              </button>
            </div>
          ))}
        </div>
      )}

      {selectedTransaction && (
        <TransactionDetailModal
          transaction={selectedTransaction}
          onClose={handleCloseModal}
          onDelete={onDeleteTransaction}
          currency={currency}
          privacyMode={privacyMode}
        />
      )}

      <style>{`
        .transaction-list {
          display: flex;
          flex-direction: column;
          gap: var(--spacing-xs);
          max-height: 400px;
          overflow-y: auto;
          padding-right: 5px;
        }
        
        /* Custom Scrollbar */
        .transaction-list::-webkit-scrollbar {
          width: 6px;
        }
        .transaction-list::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.05);
          border-radius: 3px;
        }
        .transaction-list::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.1);
          border-radius: 3px;
        }

        .transaction-item {
          display: flex;
          align-items: center;
          padding: var(--spacing-sm);
          background-color: rgba(255, 255, 255, 0.02);
          border-radius: var(--border-radius-sm);
          transition: background-color 0.2s;
          cursor: pointer;
        }

        .transaction-item:hover {
          background-color: rgba(255, 255, 255, 0.05);
        }

        .transaction-icon {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-right: var(--spacing-sm);
          flex-shrink: 0;
        }

        .transaction-details {
          flex: 1;
          min-width: 0; /* Truncate text */
        }

        .transaction-desc {
          font-weight: 500;
          margin-bottom: 2px;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .transaction-meta {
          font-size: 0.75rem;
          color: var(--text-muted);
        }

        .transaction-amount {
          font-weight: 600;
          margin-right: var(--spacing-sm);
          white-space: nowrap;
        }

        .delete-btn {
          opacity: 0;
          transition: opacity 0.2s;
        }

        .transaction-item:hover .delete-btn {
          opacity: 1;
        }
      `}</style>
    </div>
  );
};

export default TransactionList;
