import React from 'react';
import {
    ShoppingBag,
    Utensils,
    Bus,
    Zap,
    Film,
    Heart,
    Briefcase,
    TrendingUp,
    Activity,
    MoreHorizontal
} from 'lucide-react';

export const CATEGORIES = [
    { id: 'General', name: 'General', icon: <MoreHorizontal size={20} />, emoji: '📝' },
    { id: 'Food', name: 'Food', icon: <Utensils size={20} />, emoji: '🍔' },
    { id: 'Transport', name: 'Transport', icon: <Bus size={20} />, emoji: '🚌' },
    { id: 'Utilities', name: 'Utilities', icon: <Zap size={20} />, emoji: '💡' },
    { id: 'Entertainment', name: 'Entertainment', icon: <Film size={20} />, emoji: '🎬' },
    { id: 'Shopping', name: 'Shopping', icon: <ShoppingBag size={20} />, emoji: '🛍️' },
    { id: 'Health', name: 'Health', icon: <Activity size={20} />, emoji: '❤️' },
    { id: 'Family', name: 'Family & Love', icon: <Heart size={20} />, emoji: '👨‍👩‍👧‍👦' },
    { id: 'Salary', name: 'Salary', icon: <Briefcase size={20} />, emoji: '💰' },
    { id: 'Investment', name: 'Investment', icon: <TrendingUp size={20} />, emoji: '📈' }
];

export const getCategoryIcon = (categoryName) => {
    const category = CATEGORIES.find(c => c.name === categoryName);
    return category ? category.icon : <MoreHorizontal size={20} />;
};

export const getCategoryEmoji = (categoryName) => {
    const category = CATEGORIES.find(c => c.name === categoryName);
    return category ? category.emoji : '📝';
};
