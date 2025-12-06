import { useState, useEffect } from 'react';
import useLocalStorage from './useLocalStorage';

const useTheme = () => {
    const [theme, setTheme] = useLocalStorage('budget-planner-theme', 'dark');

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme(prev => prev === 'dark' ? 'light' : 'dark');
    };

    return { theme, toggleTheme };
};

export default useTheme;
