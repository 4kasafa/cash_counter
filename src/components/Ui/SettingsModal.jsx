import React, { useContext } from 'react';
import Modal from './Modal';
import { ThemeContext } from '../../contexts/ThemeContext';
import { LanguageContext } from '../../contexts/LanguageContext';
import { CurrencyContext } from '../../contexts/CurrencyContext';

const SettingsModal = ({ isOpen, onClose }) => {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const { language, changeLanguage } = useContext(LanguageContext);
  const { currency, changeCurrency } = useContext(CurrencyContext);

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <div className="p-4">
        <h2 className="text-xl font-bold mb-4 dark:text-gray-200">Settings</h2>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="dark:text-gray-200">Theme</span>
            <button
              onClick={toggleTheme}
              className="px-4 py-2 bg-gray-200 dark:bg-gray-700 rounded-lg"
            >
              {theme === 'light' ? 'Dark' : 'Light'}
            </button>
          </div>
          <div className="flex items-center justify-between">
            <span className="dark:text-gray-200">Language</span>
            <select
              value={language}
              onChange={(e) => changeLanguage(e.target.value)}
              className="px-4 py-2 bg-gray-200 dark:bg-gray-700 rounded-lg dark:text-gray-200"
            >
              <option value="en">English</option>
              <option value="id">Bahasa Indonesia</option>
            </select>
          </div>
          <div className="flex items-center justify-between">
            <span className="dark:text-gray-200">Currency</span>
            <select
              value={currency}
              onChange={(e) => changeCurrency(e.target.value)}
              className="px-4 py-2 bg-gray-200 dark:bg-gray-700 rounded-lg dark:text-gray-200"
            >
              <option value="USD">USD</option>
              <option value="EUR">EUR</option>
              <option value="JPY">JPY</option>
              <option value="IDR">IDR</option>
            </select>
          </div>
        </div>
      </div>
    </Modal>
  );
};

export default SettingsModal;
