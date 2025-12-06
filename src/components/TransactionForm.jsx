import React, { useState } from 'react';
import { PlusCircle, Calendar } from 'lucide-react';
import { parseAmount, formatNumberInput } from '../utils/format';
import { CATEGORIES } from '../utils/categories';

import CategorySelect from './CategorySelect';

const TransactionForm = ({ onAddTransaction, currency }) => {
    const [title, setTitle] = useState('');
    const [notes, setNotes] = useState('');
    const [amount, setAmount] = useState('');
    const [displayAmount, setDisplayAmount] = useState('');
    const [type, setType] = useState('expense');
    const [category, setCategory] = useState('General');
    const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

    const handleAmountChange = (e) => {
        const val = e.target.value;
        const rawValue = parseAmount(val);

        if (rawValue === '') {
            setAmount('');
            setDisplayAmount('');
            return;
        }

        const numValue = parseInt(rawValue, 10);
        setAmount(numValue);
        setDisplayAmount(formatNumberInput(rawValue));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!title || !amount) return;

        const newTransaction = {
            id: Date.now(),
            title,
            notes: notes.trim() || null,
            // Keep description for backward compatibility
            description: title,
            amount: parseFloat(amount),
            type,
            category,
            date: date,
        };

        onAddTransaction(newTransaction);

        // Reset form
        setTitle('');
        setNotes('');
        setAmount('');
        setDisplayAmount('');
        setCategory('General');
        setDate(new Date().toISOString().split('T')[0]);
    };

    return (
        <div className="card">
            <h3 style={{ marginBottom: 'var(--spacing-sm)' }}>Add Transaction</h3>
            <form onSubmit={handleSubmit} className="transaction-form">
                <div className="form-group">
                    <label>Title</label>
                    <input
                        type="text"
                        placeholder="e.g. Grocery Shopping"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        required
                    />
                </div>

                <div className="form-group">
                    <label>Notes <span style={{ color: 'var(--text-muted)', fontWeight: 400 }}>(optional)</span></label>
                    <textarea
                        placeholder="Add additional details..."
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        rows={2}
                    />
                </div>

                <div className="form-row">
                    <div className="form-group">
                        <label>Amount ({currency})</label>
                        <input
                            type="text"
                            placeholder="0"
                            value={displayAmount}
                            onChange={handleAmountChange}
                            required
                            inputMode="numeric"
                        />
                    </div>

                    <div className="form-group">
                        <label>Type</label>
                        <select value={type} onChange={(e) => setType(e.target.value)}>
                            <option value="expense">Expense</option>
                            <option value="income">Income</option>
                        </select>
                    </div>
                </div>

                <div className="form-row">
                    <div className="form-group">
                        <label>Category</label>
                        <CategorySelect
                            value={category}
                            onChange={(val) => setCategory(val)}
                        />
                    </div>

                    <div className="form-group">
                        <label>Date</label>
                        <div className="date-input-wrapper">
                            <input
                                type="date"
                                value={date}
                                onChange={(e) => setDate(e.target.value)}
                                required
                                className="date-input"
                            />
                        </div>
                    </div>
                </div>

                <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: 'var(--spacing-sm)', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem' }}>
                    <PlusCircle size={20} />
                    Add Transaction
                </button>
            </form>

            <style>{`
        .transaction-form {
          display: flex;
          flex-direction: column;
          gap: var(--spacing-sm);
        }
        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: var(--spacing-sm);
        }
        @media (max-width: 640px) {
          .form-row {
            grid-template-columns: 1fr;
          }
        }
        .date-input-wrapper {
          position: relative;
        }
        .date-input {
          padding-right: 2.5rem;
        }
        .calendar-icon {
          position: absolute;
          right: 1rem;
          top: 50%;
          transform: translateY(-50%);
          pointer-events: none;
          color: var(--text-muted);
        }
      `}</style>
        </div>
    );
};

export default TransactionForm;
