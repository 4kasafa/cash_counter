import React, { useState, useMemo } from 'react';
import DenomRow from './DenomRow';

const denominationsData = [
  { id: 1, value: 100000 },
  { id: 2, value: 50000 },
  { id: 3, value: 20000 },
  { id: 4, value: 10000 },
  { id: 5, value: 5000 },
  { id: 6, value: 2000 },
  { id: 7, value: 1000 },
];

function DenomRowTest() {
  const [quantities, setQuantities] = useState(
    denominationsData.reduce((acc, denom) => {
      acc[denom.id] = 0;
      return acc;
    }, {})
  );

  const handleQtyChange = (id, newQty) => {
    setQuantities((prev) => ({
      ...prev,
      [id]: newQty,
    }));
  };

  const totalValue = useMemo(() => {
    return denominationsData.reduce((acc, denom) => {
      return acc + denom.value * quantities[denom.id];
    }, 0);
  }, [quantities]);
  
  const formatNumber = (num) => {
    return new Intl.NumberFormat('id-ID').format(num);
  }

  return (
    <div className="bg-gray-100 min-h-screen">
      <div className="max-w-3xl mx-auto">
        <div className="">
          <div className="space-y-4">
            {denominationsData.map((denom) => (
              <DenomRow
                key={denom.id}
                denomination={denom.value}
                qty={quantities[denom.id]}
                onQtyChange={(newQty) => handleQtyChange(denom.id, newQty)}
                currencySymbol="Rp"
                localeMap="id-ID"
              />
            ))}
          </div>
          <div className="mt-8 pt-6 border-t-2 border-gray-200">
            <div className="flex justify-between items-center">
              <span className="text-xl font-bold text-gray-800">Total</span>
              <span className="text-2xl font-bold text-blue-600">
                Rp{formatNumber(totalValue)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DenomRowTest;
