import React, { useState, useRef } from 'react';
import { PlusCircle, Calendar, Clock } from 'lucide-react';
import { parseAmount, formatNumberInput } from '../utils/format';
import { CATEGORIES } from '../utils/categories';
import { useToast } from '../context/ToastContext';

import CategorySelect from './CategorySelect';

// Get current time in HH:MM format
const getCurrentTime = () => {
    const now = new Date();
    // Use toLocaleTimeString to respect user's locale but force HH:MM 24h format for input usage
    return now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });
};

const TransactionForm = ({ onAddTransaction, currency }) => {
    const { showToast } = useToast(); // Use hook
    const [title, setTitle] = useState('');
    const [notes, setNotes] = useState('');
    const [amount, setAmount] = useState('');
    const [displayAmount, setDisplayAmount] = useState('');
    const [type, setType] = useState('expense');
    const [category, setCategory] = useState('General');
    const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
    const [time, setTime] = useState(getCurrentTime());

    const dateInputRef = useRef(null);
    const timeInputRef = useRef(null);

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
            createdAt: new Date(`${date}T${time}:00`).toISOString(), // Combine date + time for timestamp
        };

        onAddTransaction(newTransaction);
        showToast('Transaction added successfully!', 'success');

        // Reset form
        setTitle('');
        setNotes('');
        setAmount('');
        setDisplayAmount('');
        setCategory('General');
        setDate(new Date().toISOString().split('T')[0]);
        setTime(getCurrentTime());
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
                        <div className="datetime-input-wrapper">
                            <input
                                ref={dateInputRef}
                                type="date"
                                value={date}
                                onChange={(e) => setDate(e.target.value)}
                                required
                            />
                            <Calendar
                                size={18}
                                className="datetime-icon"
                                onClick={() => dateInputRef.current?.showPicker()}
                            />
                        </div>
                    </div>
                </div>

                <div className="form-group">
                    <label>Time</label>
                    <div className="datetime-input-wrapper">
                        <input
                            ref={timeInputRef}
                            type="time"
                            value={time}
                            onChange={(e) => setTime(e.target.value)}
                            required
                        />
                        <Clock
                            size={18}
                            className="datetime-icon"
                            onClick={() => timeInputRef.current?.showPicker()}
                        />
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
        
        /* Wrapper for date/time inputs with custom icons */
        .datetime-input-wrapper {
          position: relative;
          display: flex;
          align-items: center;
        }
        
        .datetime-input-wrapper input {
          width: 100%;
          padding-right: 2.5rem;
        }
        
        /* Hide native browser icons */
        .datetime-input-wrapper input[type="date"]::-webkit-calendar-picker-indicator,
        .datetime-input-wrapper input[type="time"]::-webkit-calendar-picker-indicator {
          opacity: 0;
          position: absolute;
          right: 0;
          width: 2.5rem;
          height: 100%;
          cursor: pointer;
        }
        
        /* Custom Lucide icons */
        .datetime-icon {
          position: absolute;
          right: 0.875rem;
          color: var(--text-muted);
          pointer-events: none;
          transition: color 0.2s;
        }
        
        .datetime-input-wrapper:hover .datetime-icon {
          color: var(--text-main);
        }
      `}</style>
        </div>
    );
};

export default TransactionForm;
