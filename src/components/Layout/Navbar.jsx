import { useContext } from 'react';
import { Save, Menu, EllipsisVertical, Sun, Moon } from "lucide-react";
import { useSidebar } from "../../contexts/SidebarContext";
import { HistoryContext } from '../../contexts/HistoryContext';
import { CashCounterContext } from '../../contexts/CashCounterContext';
import { CurrencyContext } from '../../contexts/CurrencyContext';

export default function Navbar({ toggleTheme, theme, onOpenSettings }) {
  const { setIsMobileNavOpen } = useSidebar();
  const { addHistory } = useContext(HistoryContext);
  const { counts, total } = useContext(CashCounterContext);
  const { currency } = useContext(CurrencyContext);

  const handleSave = () => {
    const calculation = {
      id: new Date().toISOString(),
      date: new Date(),
      counts,
      total,
      currency,
    };
    addHistory(calculation);
  };

  return (
    <nav className="bg-white dark:bg-gray-900 shadow-sm pl-4 pr-2 py-3 flex items-center justify-between">
      {/* left Section */}
      <div className="flex items-center gap-4">
        <button
          onClick={() => setIsMobileNavOpen(true)}
          className="md:hidden text-gray-500 hover:text-gray-800 dark:text-gray-400 dark:hover:text-gray-200 transition-colors duration-200"
        >
          <Menu size={24} />
        </button>
        <div>
          <h1 className="text-xl font-bold tracking-tight text-gray-800 dark:text-gray-200">
            Cash Counter
          </h1>
        </div>
      </div>
      {/* right section */}
      <div className="flex items-center gap-3">
        <button onClick={toggleTheme} className="text-gray-500 hover:text-gray-800 dark:text-gray-400 dark:hover:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-700 p-2 rounded-full active:text-gray-800 active:bg-gray-200 transition-colors duration-200">
          {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
        </button>
        <button onClick={handleSave} className="flex items-center sm:gap-2 rounded-lg px-3 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2">
          <Save size={16} />
          <span className="hidden sm:inline">Save</span>
        </button>
        <button onClick={onOpenSettings} className="text-gray-500 hover:text-gray-800 dark:text-gray-400 dark:hover:text-gray-200
        hover:bg-gray-200 dark:hover:bg-gray-700 p-2 rounded-full
        active:text-gray-800
        active:bg-gray-200 transition-colors duration-200">
          <EllipsisVertical size={16} />
        </button>
      </div>
    </nav>
  );
}