import React from 'react'
import { Plus, Minus } from 'lucide-react'

function DenomRow({denomination, qty, onQtyChange, currencySymbol, localeMap}) {
  const handleIncrement = () => {
    onQtyChange(qty + 1)
  }

  const handleDecrement = () => {
    const newQty = Math.max(0, qty - 1)
    onQtyChange(newQty)
  }

  const handleInputChange = (e) => {
    const newQty = parseInt(e.target.value, 10)
    onQtyChange(isNaN(newQty) || newQty < 0 ? 0 : newQty)
  }

  const formatNumber = (num) => {
    return new Intl.NumberFormat(localeMap).format(num);
  }

  const total = denomination * qty;

  return (
    <div className='grid grid-cols-2 md:grid-cols-3 gap-y-2 md:gap-x-4 items-center bg-white p-4 rounded-lg shadow-sm mb-4 sm:w-2xl'>
      {/* Denomination */}
      <div className="col-span-1 md:col-span-1 flex items-center gap-1">
          <span className='text-base md:text-lg font-semibold text-gray-800'>{currencySymbol}{formatNumber(denomination)}</span>
          <span className='text-base md:text-lg text-gray-500'>x</span>
      </div>

      {/* Controls */}
      <div className="col-span-1 md:col-span-1 flex items-center justify-end md:justify-center gap-2">
          <button onClick={handleDecrement} className='rounded-lg px-3 py-2 text-sm font-medium bg-gray-100 text-gray-500 hover:bg-gray-200 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-400 focus-visible:ring-offset-2'>
            <Minus size={16} />
          </button>
          <input type="number" value={qty} onChange={handleInputChange} min="0" className='w-16 md:w-20 text-center border border-gray-300 rounded-md py-1' />
          <button onClick={handleIncrement} className='rounded-lg px-3 py-2 text-sm font-medium bg-gray-100 text-gray-500 hover:bg-gray-200 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-400 focus-visible:ring-offset-2'>
            <Plus size={16} />
          </button>
      </div>

      {/* Total */}
      <div className="col-span-2 md:col-span-1 text-right flex items-center justify-end gap-1">
          <span className='text-base md:text-base text-gray-500'>=</span>
          <span className='text-base md:text-base font-semibold text-gray-800'>{currencySymbol}{formatNumber(total)}</span>
      </div>
    </div>
  )
}
export default DenomRow
