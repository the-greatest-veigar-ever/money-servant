import React, { useRef } from 'react';
import { Download, Upload, Lock, Unlock } from 'lucide-react';

const DataTools = ({ onImport, dataToExport, onSetupPin, hasPin, onRemovePin }) => {
    const fileInputRef = useRef(null);

    const handleExport = () => {
        const dataStr = JSON.stringify(dataToExport, null, 2);
        const blob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `budget-planner-backup-${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const handleImportClick = () => {
        fileInputRef.current.click();
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (event) => {
            try {
                const importedData = JSON.parse(event.target.result);
                onImport(importedData);
                alert('Data imported successfully!');
            } catch (error) {
                console.error('Import error:', error);
                alert('Failed to import data. Invalid JSON file.');
            }
        };
        reader.readAsText(file);
        e.target.value = ''; // Reset input
    };

    const handleSecurityClick = () => {
        if (hasPin) {
            if (window.confirm('Remove PIN protection?')) {
                onRemovePin();
            }
        } else {
            onSetupPin();
        }
    };

    return (
        <div className="data-tools">
            <button
                className="btn-icon"
                onClick={handleSecurityClick}
                title={hasPin ? "Remove PIN" : "Set PIN Protection"}
                style={{ color: hasPin ? 'var(--primary-color)' : 'var(--text-muted)' }}
            >
                {hasPin ? <Lock size={18} /> : <Unlock size={18} />}
            </button>

            <button
                className="btn-icon"
                onClick={handleExport}
                title="Export Data"
            >
                <Download size={18} />
            </button>

            <button
                className="btn-icon"
                onClick={handleImportClick}
                title="Import Data"
            >
                <Upload size={18} />
            </button>

            <input
                type="file"
                ref={fileInputRef}
                style={{ display: 'none' }}
                accept=".json"
                onChange={handleFileChange}
            />
        </div>
    );
};

export default DataTools;
