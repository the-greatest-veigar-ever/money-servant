import React from 'react';
import { X, Trash2 } from 'lucide-react';
import { formatCurrency } from '../utils/format';
import { getCategoryIcon } from '../utils/categories';

const TransactionDetailModal = ({ transaction, onClose, onDelete, currency, privacyMode }) => {
    if (!transaction) return null;

    const displayTitle = transaction.title || transaction.description;
    const displayNotes = transaction.notes || (transaction.title ? null : null);

    const handleDelete = () => {
        onDelete(transaction.id);
        onClose();
    };

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content transaction-detail-modal" onClick={(e) => e.stopPropagation()}>
                <div className="modal-header">
                    <div className="transaction-detail-header">
                        <div className="transaction-detail-icon" style={{
                            backgroundColor: transaction.type === 'income' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(212, 163, 115, 0.1)',
                            color: transaction.type === 'income' ? 'var(--success-color)' : 'var(--primary-color)'
                        }}>
                            {getCategoryIcon(transaction.category)}
                        </div>
                        <div>
                            <h2 className="transaction-detail-title">{displayTitle}</h2>
                            <span className="transaction-detail-category">{transaction.category}</span>
                        </div>
                    </div>
                    <button className="btn-icon" onClick={onClose} aria-label="Close">
                        <X size={20} />
                    </button>
                </div>

                <div className="modal-body transaction-detail-body">
                    <div className="transaction-detail-amount" style={{
                        color: transaction.type === 'income' ? 'var(--success-color)' : 'var(--text-main)'
                    }}>
                        {privacyMode ? '••••••' : (
                            <>
                                {transaction.type === 'income' ? '+' : '-'}{formatCurrency(transaction.amount, currency)}
                            </>
                        )}
                    </div>

                    <div className="transaction-detail-info">
                        <div className="transaction-detail-row">
                            <span className="detail-label">Type</span>
                            <span className="detail-value" style={{
                                color: transaction.type === 'income' ? 'var(--success-color)' : 'var(--danger-color)'
                            }}>
                                {transaction.type === 'income' ? 'Income' : 'Expense'}
                            </span>
                        </div>
                        <div className="transaction-detail-row">
                            <span className="detail-label">Date</span>
                            <span className="detail-value">
                                {new Date(transaction.date).toLocaleDateString('en-US', {
                                    weekday: 'short',
                                    year: 'numeric',
                                    month: 'short',
                                    day: 'numeric'
                                })}
                            </span>
                        </div>
                    </div>

                    {displayNotes && (
                        <div className="transaction-detail-notes">
                            <span className="detail-label">Notes</span>
                            <p className="notes-content">{displayNotes}</p>
                        </div>
                    )}
                </div>

                <div className="modal-footer">
                    <button className="btn-secondary" onClick={onClose}>
                        Close
                    </button>
                    <button className="btn-danger" onClick={handleDelete}>
                        <Trash2 size={16} />
                        Delete
                    </button>
                </div>

                <style>{`
                    .transaction-detail-modal {
                        max-width: 420px;
                    }

                    .transaction-detail-header {
                        display: flex;
                        align-items: center;
                        gap: var(--spacing-sm);
                    }

                    .transaction-detail-icon {
                        width: 48px;
                        height: 48px;
                        border-radius: 12px;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        flex-shrink: 0;
                    }

                    .transaction-detail-title {
                        font-size: 1.1rem;
                        font-weight: 600;
                        margin: 0;
                        line-height: 1.3;
                    }

                    .transaction-detail-category {
                        font-size: 0.85rem;
                        color: var(--text-muted);
                    }

                    .transaction-detail-body {
                        padding: var(--spacing-sm) 0;
                    }

                    .transaction-detail-amount {
                        font-size: 2rem;
                        font-weight: 700;
                        text-align: center;
                        padding: var(--spacing-sm) 0;
                        margin-bottom: var(--spacing-sm);
                    }

                    .transaction-detail-info {
                        background: var(--background-main);
                        border-radius: var(--border-radius-sm);
                        padding: var(--spacing-sm);
                        margin-bottom: var(--spacing-sm);
                    }

                    .transaction-detail-row {
                        display: flex;
                        justify-content: space-between;
                        align-items: center;
                        padding: 0.5rem 0;
                    }

                    .transaction-detail-row:not(:last-child) {
                        border-bottom: 1px solid var(--border-color);
                    }

                    .detail-label {
                        color: var(--text-muted);
                        font-size: 0.875rem;
                    }

                    .detail-value {
                        font-weight: 500;
                    }

                    .transaction-detail-notes {
                        background: var(--background-main);
                        border-radius: var(--border-radius-sm);
                        padding: var(--spacing-sm);
                    }

                    .transaction-detail-notes .detail-label {
                        display: block;
                        margin-bottom: 0.5rem;
                    }

                    .notes-content {
                        margin: 0;
                        color: var(--text-main);
                        line-height: 1.5;
                        white-space: pre-wrap;
                    }

                    .btn-danger {
                        background: rgba(239, 68, 68, 0.1);
                        color: var(--danger-color);
                        border: 1px solid transparent;
                        padding: 0.6rem 1.2rem;
                        border-radius: var(--border-radius-sm);
                        cursor: pointer;
                        font-weight: 500;
                        display: flex;
                        align-items: center;
                        gap: 0.5rem;
                        transition: all 0.2s;
                    }

                    .btn-danger:hover {
                        background: rgba(239, 68, 68, 0.2);
                        border-color: var(--danger-color);
                    }
                `}</style>
            </div>
        </div>
    );
};

export default TransactionDetailModal;
