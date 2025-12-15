import React, { useState } from 'react';
import { Trash2, ArrowUp, ArrowDown, ClipboardList } from 'lucide-react';
import { formatCurrency } from '../utils/format';
import { getCategoryIcon } from '../utils/categories';
import TransactionDetailModal from './TransactionDetailModal';
import { useToast } from '../context/ToastContext';

const TransactionList = ({ transactions, onDeleteTransaction, currency, privacyMode }) => {
  const { showToast } = useToast();
  const [selectedTransaction, setSelectedTransaction] = useState(null);
  const [sortOrder, setSortOrder] = useState('desc'); // 'desc' = newest first, 'asc' = oldest first

  const handleTransactionClick = (transaction) => {
    setSelectedTransaction(transaction);
  };

  const handleDelete = (e, id) => {
    e.stopPropagation();
    onDeleteTransaction(id);
    showToast('Transaction deleted', 'info');
  };

  const handleCloseModal = () => {
    setSelectedTransaction(null);
  };

  // Format time as HH:MM
  const formatTime = (isoString) => {
    if (!isoString) return null;
    const date = new Date(isoString);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  // Sort transactions by createdAt, respecting sort order
  const sortedTransactions = [...transactions].sort((a, b) => {
    const timeA = a.createdAt ? new Date(a.createdAt).getTime() : a.id;
    const timeB = b.createdAt ? new Date(b.createdAt).getTime() : b.id;
    return sortOrder === 'desc' ? timeB - timeA : timeA - timeB;
  });

  const toggleSortOrder = () => {
    setSortOrder(prev => prev === 'desc' ? 'asc' : 'desc');
  };

  const SortIcon = sortOrder === 'desc' ? ArrowDown : ArrowUp;

  return (
    <div className="card">
      <div className="transaction-header">
        <h3>Recent Transactions</h3>
        {transactions.length > 0 && (
          <button
            className="sort-btn"
            onClick={toggleSortOrder}
            title={sortOrder === 'desc' ? 'Showing newest first' : 'Showing oldest first'}
          >
            <SortIcon size={16} />
            <span>{sortOrder === 'desc' ? 'Newest' : 'Oldest'}</span>
          </button>
        )}
      </div>

      {transactions.length === 0 ? (
        <div className="empty-state animate-fade-in" style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '2rem 1rem',
          color: 'var(--text-muted)'
        }}>
          <div style={{
            background: 'rgba(255, 255, 255, 0.05)',
            padding: '1rem',
            borderRadius: '50%',
            marginBottom: '1rem'
          }}>
            <ClipboardList size={32} opacity={0.6} />
          </div>
          <p style={{ margin: 0, fontWeight: 500 }}>No transactions yet</p>
          <p style={{ margin: '0.5rem 0 0', fontSize: '0.85rem', opacity: 0.7 }}>Start tracking by adding one!</p>
        </div>
      ) : (
        <div className="transaction-list animate-fade-in">
          {sortedTransactions.map((transaction) => (
            <div
              key={transaction.id}
              className="transaction-item animate-slide-in"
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
                  {transaction.createdAt && ` at ${formatTime(transaction.createdAt)}`}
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
                onClick={(e) => handleDelete(e, transaction.id)}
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
        .transaction-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: var(--spacing-sm);
        }
        
        .transaction-header h3 {
          margin: 0;
        }
        
        .sort-btn {
          display: flex;
          align-items: center;
          gap: 4px;
          padding: 6px 10px;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: var(--border-radius-sm);
          color: var(--text-muted);
          font-size: 0.75rem;
          cursor: pointer;
          transition: all 0.2s ease;
        }
        
        .sort-btn:hover {
          background: rgba(255, 255, 255, 0.1);
          color: var(--text-main);
        }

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
