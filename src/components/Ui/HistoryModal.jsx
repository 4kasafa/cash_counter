import React, { useContext } from 'react';
import Modal from './Modal';
import { HistoryContext } from '../../contexts/HistoryContext';
import { LanguageContext } from '../../contexts/LanguageContext';

const HistoryModal = ({ isOpen, onClose }) => {
  const { history, clearHistory } = useContext(HistoryContext);
  const { language } = useContext(LanguageContext);

  const formatCurrency = (value, currency) => {
    return new Intl.NumberFormat(language, {
      style: 'currency',
      currency,
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value);
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <div className="p-4">
        <h2 className="text-xl font-bold mb-4 dark:text-gray-200">History</h2>
        <div className="space-y-4 max-h-96 overflow-y-auto">
          {history.length === 0 ? (
            <p className="text-gray-500 dark:text-gray-400">No history yet.</p>
          ) : (
            history.map((item) => (
              <div key={item.id} className="p-4 bg-gray-100 dark:bg-gray-800 rounded-lg">
                <p className="font-semibold dark:text-gray-200">
                  {new Date(item.date).toLocaleString(language)}
                </p>
                <p className="dark:text-gray-200">Total: {formatCurrency(item.total, item.currency)}</p>
              </div>
            ))
          )}
        </div>
        {history.length > 0 && (
          <button
            onClick={clearHistory}
            className="mt-4 w-full bg-red-600 text-white py-2 rounded-md hover:bg-red-700 transition-colors"
          >
            Clear History
          </button>
        )}
      </div>
    </Modal>
  );
};

export default HistoryModal;
