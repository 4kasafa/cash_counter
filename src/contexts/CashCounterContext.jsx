import { createContext, useState, useEffect, useContext } from 'react';
import { CurrencyContext } from './CurrencyContext';

export const CashCounterContext = createContext();

const denominations = {
  USD: [100, 50, 20, 10, 5, 2, 1],
  EUR: [500, 200, 100, 50, 20, 10, 5],
  JPY: [10000, 5000, 2000, 1000, 500, 100, 50, 10, 5, 1],
  IDR: [100000, 50000, 20000, 10000, 5000, 2000, 1000, 500, 200, 100]
};

const getInitialCounts = (currency) => {
  const savedCounts = JSON.parse(localStorage.getItem(`counts_${currency}`));
  if (savedCounts) {
    return savedCounts;
  }
  return denominations[currency].reduce((acc, denom) => {
    acc[denom] = 0;
    return acc;
  }, {});
};

export const CashCounterProvider = ({ children }) => {
  const { currency } = useContext(CurrencyContext);
  const [counts, setCounts] = useState(() => getInitialCounts(currency));
  const [total, setTotal] = useState(0);

  useEffect(() => {
    // When currency changes, reset the counts.
    setCounts(getInitialCounts(currency));
  }, [currency]);

  useEffect(() => {
    const newTotal = Object.entries(counts).reduce((acc, [denom, count]) => {
      // Ensure count is a number before multiplying
      return acc + (parseInt(denom) * (Number(count) || 0));
    }, 0);
    setTotal(newTotal);
    localStorage.setItem(`counts_${currency}`, JSON.stringify(counts));
  }, [counts, currency]);

  const updateCount = (denomination, newCount) => {
    setCounts(prevCounts => ({
      ...prevCounts,
      [denomination]: newCount
    }));
  };

  const clearCounts = () => {
    const clearedCounts = Object.keys(counts).reduce((acc, denom) => {
      acc[denom] = 0;
      return acc;
    }, {});
    setCounts(clearedCounts);
  };

  // Ensure denominations for the current currency exist before rendering
  const currentDenominations = denominations[currency] || [];

  return (
    <CashCounterContext.Provider value={{ counts, total, updateCount, clearCounts, denominations: currentDenominations }}>
      {children}
    </CashCounterContext.Provider>
  );
};
