export const formatCurrency = (amount, currency = 'VND') => {
    if (amount === undefined || amount === null) return '';

    // For VND, we want no decimals and thousands separators
    if (currency === 'VND') {
        return new Intl.NumberFormat('vi-VN', {
            style: 'currency',
            currency: 'VND',
            maximumFractionDigits: 0
        }).format(amount);
    }

    // Default for others (USD, etc)
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: currency
    }).format(amount);
};

export const parseAmount = (value) => {
    // Remove all non-numeric characters except dot (for decimals if needed, but VND usually doesn't)
    // For this specific request "no fractral", we can just keep digits.
    return value.replace(/[^0-9]/g, '');
};

export const formatNumberInput = (value) => {
    if (!value) return '';
    // Format as 1,000,000
    return new Intl.NumberFormat('en-US').format(value);
};

export const formatCompactNumber = (number, currency = 'VND') => {
    if (number === undefined || number === null) return '';

    const absNumber = Math.abs(number);

    // If number is small enough, just use normal formatting
    if (absNumber < 1000000) {
        return formatCurrency(number, currency);
    }

    // For large numbers, use compact notation
    const formatter = new Intl.NumberFormat(currency === 'VND' ? 'vi-VN' : 'en-US', {
        notation: "compact",
        compactDisplay: "short",
        maximumFractionDigits: 1,
        style: currency === 'VND' ? 'decimal' : 'currency',
        currency: currency
    });

    let formatted = formatter.format(number);

    // Custom handling for VND to make it look cleaner if needed, or just append symbol
    if (currency === 'VND') {
        return `${formatted} ₫`;
    }

    return formatted;
};
