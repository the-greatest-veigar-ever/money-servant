import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Check } from 'lucide-react';
import { CATEGORIES } from '../utils/categories';

const CategorySelect = ({ value, onChange }) => {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef(null);

    const selectedCategory = CATEGORIES.find(c => c.name === value) || CATEGORIES[0];

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleSelect = (categoryName) => {
        onChange(categoryName);
        setIsOpen(false);
    };

    return (
        <div className="category-select-container" ref={dropdownRef}>
            <button
                type="button"
                className={`category-select-trigger ${isOpen ? 'open' : ''}`}
                onClick={() => setIsOpen(!isOpen)}
            >
                <div className="selected-value">
                    <span className="cat-icon">{selectedCategory.icon}</span>
                    <span className="cat-name">{selectedCategory.name}</span>
                </div>
                <ChevronDown size={16} className={`chevron ${isOpen ? 'rotate' : ''}`} />
            </button>

            {isOpen && (
                <div className="category-dropdown animate-in">
                    {CATEGORIES.map((category) => (
                        <div
                            key={category.id}
                            className={`category-option ${category.name === value ? 'selected' : ''}`}
                            onClick={() => handleSelect(category.name)}
                        >
                            <span className="cat-icon">{category.icon}</span>
                            <span className="cat-name">{category.name}</span>
                            {category.name === value && <Check size={16} className="check-icon" />}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default CategorySelect;
