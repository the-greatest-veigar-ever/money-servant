import React, { useState, useEffect, useMemo } from 'react';
import { X } from 'lucide-react';
import { formatCurrency, formatNumberInput, parseAmount } from '../utils/format';
import { getCategoryIcon, CATEGORIES } from '../utils/categories';

const BudgetModal = ({ isOpen, onClose, budgetLimits, onSave, currency, income = 0, expensesByCategory = {} }) => {
    const [localLimits, setLocalLimits] = useState(budgetLimits);

    useEffect(() => {
        if (isOpen) {
            setLocalLimits(budgetLimits);
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }

        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isOpen, budgetLimits]);

    // Combine all unique categories from:
    // 1. Standard CATEGORIES list
    // 2. Existing budget limits
    // 3. Existing expenses
    const allCategories = useMemo(() => {
        const standardCategories = CATEGORIES.map(c => c.name);
        const limitCategories = Object.keys(localLimits || {});
        const expenseCategories = Object.keys(expensesByCategory || {});

        const uniqueCategories = new Set([
            ...standardCategories,
            ...limitCategories,
            ...expenseCategories
        ]);

        return Array.from(uniqueCategories).filter(c => c !== 'Clothes').sort();
    }, [localLimits, expensesByCategory]);

    if (!isOpen) return null;

    const handleChange = (category, value) => {
        const rawValue = parseAmount(value);
        setLocalLimits(prev => ({
            ...prev,
            [category]: rawValue === '' ? 0 : parseFloat(rawValue)
        }));
    };

    const handleSave = () => {
        onSave(localLimits);
        onClose();
    };

    const getTotalBudget = () => {
        return Object.values(localLimits).reduce((acc, val) => acc + (parseFloat(val) || 0), 0);
    };

    const totalBudget = getTotalBudget();
    const percentOfIncome = income > 0 ? Math.min((totalBudget / income) * 100, 100) : 0;

    return (
        <div className="modal-overlay">
            <div className="modal-content animate-in" style={{ maxWidth: '600px' }}>
                <div className="modal-header">
                    <h3>Monthly Budget Plan</h3>
                    <button onClick={onClose} className="btn-icon"><X size={20} /></button>
                </div>
                <div className="modal-body" style={{ maxHeight: '70vh', overflowY: 'auto', paddingRight: '0.5rem' }}>

                    <div className="budget-modal-header-summary">
                        <div className="budget-summary-row">
                            <span className="text-muted">Total Budget</span>
                            <span className="budget-total-amount">
                                {formatCurrency(totalBudget, currency)}
                            </span>
                        </div>

                        {income > 0 && (
                            <div className="budget-progress-container">
                                <div className="budget-progress-labels">
                                    <span>{Math.round(percentOfIncome)}% of Income</span>
                                    <span>{formatCurrency(income, currency)} Income</span>
                                </div>
                                <div className="progress-bar-container" style={{ marginTop: '0.25rem' }}>
                                    <div
                                        className="progress-bar"
                                        style={{
                                            width: `${percentOfIncome}%`,
                                            backgroundColor: percentOfIncome > 100 ? 'var(--danger-color)' : 'var(--primary-color)'
                                        }}
                                    ></div>
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="budget-inputs">
                        {allCategories.map(category => {
                            const spent = expensesByCategory[category] || 0;
                            const limit = localLimits[category] || 0;
                            const percentSpent = limit > 0 ? Math.min((spent / limit) * 100, 100) : (spent > 0 ? 100 : 0);

                            return (
                                <div key={category} className="budget-card">
                                    <div className="budget-card-header">
                                        <div className="budget-category-info">
                                            <span className="category-icon-wrapper" style={{ color: 'var(--primary-color)' }}>{getCategoryIcon(category)}</span>
                                            <span>{category}</span>
                                        </div>
                                        <div className="budget-input-wrapper">
                                            <input
                                                type="text"
                                                value={localLimits[category] ? formatNumberInput(localLimits[category]) : ''}
                                                onChange={(e) => handleChange(category, e.target.value)}
                                                onKeyDown={(e) => e.key === 'Enter' && e.target.blur()}
                                                placeholder="0"
                                                inputMode="numeric"
                                            />
                                        </div>
                                    </div>

                                    <div className="budget-slider-container">
                                        <input
                                            type="range"
                                            min="0"
                                            max={Math.max(income, 10000)}
                                            step="10"
                                            value={localLimits[category] || 0}
                                            onChange={(e) => handleChange(category, e.target.value)}
                                            className="budget-slider"
                                        />
                                    </div>

                                    <div className="budget-comparison-mini">
                                        <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)', fontSize: '0.75rem' }}>
                                            <span>Spent: {formatCurrency(spent, currency)}</span>
                                            <span>{Math.round(percentSpent)}%</span>
                                        </div>
                                        <div className="budget-mini-progress">
                                            <div
                                                className="budget-mini-bar"
                                                style={{
                                                    width: `${percentSpent}%`,
                                                    backgroundColor: spent > limit && limit > 0 ? 'var(--danger-color)' : 'var(--primary-color)'
                                                }}
                                            ></div>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
                <div className="modal-footer">
                    <button onClick={onClose} className="btn-secondary">Cancel</button>
                    <button onClick={handleSave} className="btn-primary">Save Plan</button>
                </div>
            </div>
        </div>
    );
};

export default BudgetModal;
