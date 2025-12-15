import React, { useMemo, useState, useEffect } from 'react';
import {
    PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip, Legend,
    AreaChart, Area, XAxis, YAxis, CartesianGrid
} from 'recharts';
import { DollarSign, TrendingUp, TrendingDown, Activity, Edit2, X, Check } from 'lucide-react';
import { formatCurrency, formatNumberInput, parseAmount, formatCompactNumber } from '../utils/format';
import { getCategoryIcon } from '../utils/categories';
import NumberTooltip from './NumberTooltip';

import BudgetModal from './BudgetModal';

const COLORS = ['#6366f1', '#ec4899', '#10b981', '#f59e0b', '#8b5cf6', '#ef4444', '#06b6d4', '#f97316'];

const Dashboard = ({ transactions, currency, budgetLimits, setBudgetLimits, compactMode, privacyMode }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);

    // Calculate Summary Metrics
    const summary = useMemo(() => {
        const income = transactions
            .filter(t => t.type === 'income')
            .reduce((acc, t) => acc + t.amount, 0);

        const expense = transactions
            .filter(t => t.type === 'expense')
            .reduce((acc, t) => acc + t.amount, 0);

        return {
            income,
            expense,
            balance: income - expense
        };
    }, [transactions]);

    // Calculate Total Budget Limit
    const totalBudgetLimit = useMemo(() => {
        return Object.values(budgetLimits || {}).reduce((acc, val) => acc + (val || 0), 0);
    }, [budgetLimits]);

    // Prepare Data for Pie Chart (Expenses by Category)
    const categoryData = useMemo(() => {
        const expenses = transactions.filter(t => t.type === 'expense');
        const grouped = expenses.reduce((acc, t) => {
            acc[t.category] = (acc[t.category] || 0) + t.amount;
            return acc;
        }, {});

        return Object.keys(grouped).map(key => ({
            name: key,
            value: grouped[key]
        })).sort((a, b) => b.value - a.value);
    }, [transactions]);

    // Calculate Expenses by Category for Budget Comparison
    const expensesByCategory = useMemo(() => {
        return transactions
            .filter(t => t.type === 'expense')
            .reduce((acc, t) => {
                acc[t.category] = (acc[t.category] || 0) + t.amount;
                return acc;
            }, {});
    }, [transactions]);

    // Prepare Data for Area Chart (Balance over time - simplified)
    const timelineData = useMemo(() => {
        // Sort by date
        const sorted = [...transactions].sort((a, b) => new Date(a.date) - new Date(b.date));

        // Running balance
        let balance = 0;
        return sorted.map(t => {
            balance += t.type === 'income' ? t.amount : -t.amount;
            return {
                date: new Date(t.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
                balance: balance,
                amount: t.amount // just for reference
            };
        });
    }, [transactions]);

    // Helper to determine display value and style
    const getDisplayValue = (value) => {
        if (privacyMode) {
            return {
                text: '••••••',
                style: { letterSpacing: '2px' }
            };
        }

        if (compactMode) {
            return {
                text: formatCompactNumber(value, currency),
                style: {}
            };
        } else {
            const formatted = formatCurrency(value, currency);
            return {
                text: formatted,
                style: {
                    fontSize: formatted.length > 15 ? '1rem' : '1.5rem'
                }
            };
        }
    };

    return (
        <div className="dashboard">
            <BudgetModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                budgetLimits={budgetLimits}
                onSave={setBudgetLimits}
                currency={currency}
                income={summary.income}
                expensesByCategory={expensesByCategory}
            />

            {/* Summary Cards */}
            <div className="summary-grid">
                <div className="card summary-card balance" style={{ animationDelay: '0.1s' }}>
                    <div className="card-icon"><DollarSign size={24} /></div>
                    <div className="card-content">
                        <h3>Total Balance</h3>
                        <NumberTooltip fullValue={formatCurrency(summary.balance, currency)} privacyMode={privacyMode}>
                            <p
                                className="amount"
                                style={getDisplayValue(summary.balance).style}
                            >
                                {getDisplayValue(summary.balance).text}
                            </p>
                        </NumberTooltip>
                    </div>
                </div>

                <div className="card summary-card income" style={{ animationDelay: '0.2s' }}>
                    <div className="card-icon"><TrendingUp size={24} /></div>
                    <div className="card-content">
                        <h3>Total Income</h3>
                        <NumberTooltip fullValue={formatCurrency(summary.income, currency)} privacyMode={privacyMode}>
                            <p
                                className="amount"
                                style={getDisplayValue(summary.income).style}
                            >
                                +{getDisplayValue(summary.income).text.replace('+', '')}
                            </p>
                        </NumberTooltip>
                    </div>
                </div>

                <div className="card summary-card expense" style={{ animationDelay: '0.3s' }}>
                    <div className="card-icon"><TrendingDown size={24} /></div>
                    <div className="card-content">
                        <h3>Total Expenses</h3>
                        <NumberTooltip fullValue={formatCurrency(summary.expense, currency)} privacyMode={privacyMode}>
                            <p
                                className="amount"
                                style={getDisplayValue(summary.expense).style}
                            >
                                -{getDisplayValue(summary.expense).text.replace('-', '')}
                            </p>
                        </NumberTooltip>
                    </div>
                </div>

                <div className="card summary-card goal" style={{ animationDelay: '0.35s' }}>
                    <div className="card-icon"><Activity size={24} /></div>
                    <div className="card-content" style={{ flex: 1 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <h3>Monthly Budget</h3>
                            <button
                                onClick={() => !privacyMode && setIsModalOpen(true)}
                                className="btn-icon edit-goal-btn"
                                title={privacyMode ? "Disabled in Privacy Mode" : "Edit Goal"}
                                disabled={privacyMode}
                                style={{ opacity: privacyMode ? 0.5 : 1, cursor: privacyMode ? 'not-allowed' : 'pointer' }}
                            >
                                <Edit2 size={14} />
                            </button>
                        </div>

                        <div className="goal-display">
                            <NumberTooltip fullValue={totalBudgetLimit > 0 ? formatCurrency(totalBudgetLimit, currency) : 'No Limit Set'} privacyMode={privacyMode}>
                                <span
                                    className="goal-amount"
                                    style={totalBudgetLimit > 0 ? getDisplayValue(totalBudgetLimit).style : {}}
                                >
                                    {totalBudgetLimit > 0 ? getDisplayValue(totalBudgetLimit).text : 'No Limit Set'}
                                </span>
                            </NumberTooltip>
                        </div>

                        <div className="progress-bar-container">
                            <div
                                className="progress-bar"
                                style={{
                                    width: `${totalBudgetLimit > 0 ? Math.min((summary.expense / totalBudgetLimit) * 100, 100) : 0}%`,
                                    backgroundColor: summary.expense > totalBudgetLimit ? 'var(--danger-color)' : 'var(--primary-color)'
                                }}
                            ></div>
                        </div>
                        <p className="budget-status">
                            {totalBudgetLimit > 0 ? `${Math.round((summary.expense / totalBudgetLimit) * 100)}% used` : 'Tap pencil to set'}
                        </p>
                    </div>
                </div>
            </div>

            {/* Budget Health Section */}
            <div className="budget-health-section">
                <div className="budget-health-section-header">
                    <h3>Budget Health</h3>
                    <button
                        onClick={() => !privacyMode && setIsModalOpen(true)}
                        className="btn-secondary"
                        disabled={privacyMode}
                        title={privacyMode ? "Disabled in Privacy Mode" : "Manage Budget"}
                        style={{
                            fontSize: '0.85rem',
                            padding: '0.4rem 0.8rem',
                            opacity: privacyMode ? 0.5 : 1,
                            cursor: privacyMode ? 'not-allowed' : 'pointer'
                        }}
                    >
                        Manage Budget
                    </button>
                </div>
                <div className="budget-health-grid">
                    {useMemo(() => {
                        const allCategories = Object.keys({ ...budgetLimits, ...expensesByCategory });
                        return allCategories.filter(c => c !== 'Clothes').sort();
                    }, [budgetLimits, expensesByCategory]).map(category => {
                        const limit = budgetLimits[category] || 0;
                        const spent = expensesByCategory[category] || 0;
                        const remaining = limit - spent;
                        const percent = limit > 0 ? (spent / limit) * 100 : (spent > 0 ? 100 : 0);

                        let status = 'success';
                        if (percent > 100) status = 'danger';
                        else if (percent > 80) status = 'warning';

                        if (limit === 0 && spent === 0) return null;

                        const displaySpent = privacyMode ? '••••••' : formatCurrency(spent, currency);
                        const displayLimit = privacyMode ? '••••••' : formatCurrency(limit, currency);
                        const displayRemaining = privacyMode ? '••••••' : (remaining < 0 ? `${formatCurrency(Math.abs(remaining), currency)} over` : `${formatCurrency(remaining, currency)} left`);

                        return (
                            <div key={category} className="budget-health-card">
                                <div className="budget-health-header">
                                    <div className="budget-health-title">
                                        <span style={{ color: 'var(--primary-color)' }}>{getCategoryIcon(category)}</span>
                                        <span>{category}</span>
                                    </div>
                                    <div className="budget-health-amount">
                                        <div style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>{displaySpent}</div>
                                        <div className="budget-health-limit">of {displayLimit}</div>
                                    </div>
                                </div>
                                <div className="budget-health-progress">
                                    <div
                                        className={`budget-health-bar ${status}`}
                                        style={{ width: `${Math.min(percent, 100)}%` }}
                                    ></div>
                                </div>
                                <div className="budget-health-footer">
                                    <span className={`budget-status-pill ${status}`}>
                                        {percent > 100 ? 'Over Budget' : (percent > 80 ? 'Near Limit' : 'On Track')}
                                    </span>
                                    <span style={{ color: status === 'danger' ? 'var(--danger-color)' : 'var(--text-muted)' }}>
                                        {displayRemaining}
                                    </span>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>


            {/* Charts Section */}
            <div className="charts-grid">
                <div className="card chart-card" style={{ animationDelay: '0.4s' }}>
                    <h3>Expense Breakdown</h3>
                    <div className={`chart-container ${privacyMode ? 'privacy-blur' : ''}`}>
                        {categoryData.length > 0 ? (
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={categoryData}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={60}
                                        outerRadius={80}
                                        paddingAngle={5}
                                        dataKey="value"
                                    >
                                        {categoryData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                        ))}
                                    </Pie>
                                    {!privacyMode && (
                                        <RechartsTooltip
                                            contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px' }}
                                            itemStyle={{ color: '#f8fafc' }}
                                            formatter={(value) => formatCurrency(value, currency)}
                                        />
                                    )}
                                    <Legend />
                                </PieChart>
                            </ResponsiveContainer>
                        ) : (
                            <div className="no-data animate-fade-in" style={{
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                justifyContent: 'center',
                                height: '100%',
                                color: 'var(--text-muted)'
                            }}>
                                <div style={{
                                    background: 'rgba(255, 255, 255, 0.05)',
                                    padding: '0.75rem',
                                    borderRadius: '50%',
                                    marginBottom: '0.75rem'
                                }}>
                                    <TrendingDown size={24} opacity={0.6} />
                                </div>
                                <p style={{ margin: 0, fontSize: '0.9rem' }}>No expenses yet</p>
                            </div>
                        )}
                    </div>
                </div>

                <div className="card chart-card">
                    <h3>Financial Trend</h3>
                    <div className={`chart-container ${privacyMode ? 'privacy-blur' : ''}`}>
                        {timelineData.length > 0 ? (
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={timelineData}>
                                    <defs>
                                        <linearGradient id="colorBalance" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#d4a373" stopOpacity={0.2} />
                                            <stop offset="95%" stopColor="#d4a373" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" vertical={false} />
                                    <XAxis dataKey="date" stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
                                    <YAxis
                                        stroke="var(--text-muted)"
                                        fontSize={12}
                                        tickLine={false}
                                        axisLine={false}
                                        tickFormatter={(value) => compactMode ? formatCompactNumber(value, currency) : formatCompactNumber(value, currency)}
                                        width={compactMode ? 60 : 80}
                                    />
                                    {!privacyMode && (
                                        <RechartsTooltip
                                            contentStyle={{ backgroundColor: 'var(--surface-card)', border: '1px solid var(--border-color)', borderRadius: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                                            itemStyle={{ color: 'var(--text-main)' }}
                                            formatter={(value) => formatCurrency(value, currency)}
                                        />
                                    )}
                                    <Area
                                        type="monotone"
                                        dataKey="balance"
                                        stroke="#d4a373"
                                        strokeWidth={2}
                                        fillOpacity={1}
                                        fill="url(#colorBalance)"
                                    />
                                </AreaChart>
                            </ResponsiveContainer>
                        ) : (
                            <div className="no-data animate-fade-in" style={{
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                justifyContent: 'center',
                                height: '100%',
                                color: 'var(--text-muted)'
                            }}>
                                <div style={{
                                    background: 'rgba(255, 255, 255, 0.05)',
                                    padding: '0.75rem',
                                    borderRadius: '50%',
                                    marginBottom: '0.75rem'
                                }}>
                                    <TrendingUp size={24} opacity={0.6} />
                                </div>
                                <p style={{ margin: 0, fontSize: '0.9rem' }}>No trend data available</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>

        </div>
    );
};

export default Dashboard;
