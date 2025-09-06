'use client';

type Props = {
  selected: string;
  onSelect: (key: string) => void;
};

const ranges = ["3D","7D","10D","30D"];

export default function FilterBar({ selected, onSelect }: Props) {
  return (
    <div className="flex gap-2">
      {ranges.map(r => (
        <button key={r}
          onClick={() => onSelect(r)}
          className={`px-3 py-1 rounded-md border text-sm ${selected===r ? 'bg-brand-red text-white border-brand-red' : 'bg-white dark:bg-neutral-900 border-gray-200 dark:border-neutral-800'}`}>
          {r.replace('D',' Days')}
        </button>
      ))}
    </div>
  );
}
