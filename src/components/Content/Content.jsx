import { useContext } from 'react';
import { CashCounterContext } from '../../contexts/CashCounterContext';
import DenomRow from './DenomRow';
import TotalSummary from './TotalSummary';

export default function Content() {
  const { denominations, counts, updateCount, total, clearCounts } = useContext(CashCounterContext);

  return (
    <div className="mt-8">
      <div className="grid gap-4">
        {denominations.map(denom => (
          <DenomRow
            key={denom}
            denomination={denom}
            count={counts[denom]}
            updateCount={updateCount}
          />
        ))}
      </div>
      <TotalSummary total={total} clearCounts={clearCounts} />
    </div>
  );
}
