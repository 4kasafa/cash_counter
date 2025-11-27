import { History } from 'lucide-react';

const EmptyContent = () => {
  return (
    <div className="flex flex-col items-center justify-center h-full text-gray-500">
      <History size={48} className="mb-4" />
      <p className="text-xl font-semibold">No History yet.</p>
      <p className="text-md">Add something new to get started!</p>
    </div>
  );
};

export default EmptyContent;
