import { useContext } from 'react';
import { CurrencyContext } from '../../contexts/CurrencyContext';

export default function TotalSummary({ total, clearCounts }) {
  const { currency } = useContext(CurrencyContext);

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency,
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value);
  };

  return (
    <div className="mt-8 p-4 bg-white dark:bg-gray-900 rounded-lg shadow-md flex justify-between items-center">
      <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200">
        Total: {formatCurrency(total)}
      </h2>
      <button
        onClick={clearCounts}
        className="flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium text-white bg-red-600 hover:bg-red-700 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400"
      >
        Clear
      </button>
    </div>
  );
}
