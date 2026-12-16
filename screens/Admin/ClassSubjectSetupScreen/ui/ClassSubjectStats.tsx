import { cardStyle } from '../utils/ui';

type Props = { total: number; compulsory: number; optional: number; notOffered: number };

/** Quick count of where every subject stands for the selected class. */
export default function ClassSubjectStats({ total, compulsory, optional, notOffered }: Props) {
  const items = [
    { label: 'All subjects', value: total, color: '#14213D' },
    { label: 'Compulsory', value: compulsory, color: '#12805C' },
    { label: 'Optional', value: optional, color: '#B26A00' },
    { label: 'Not offered', value: notOffered, color: '#8A94A6' },
  ];
  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {items.map((item) => (
        <div key={item.label} style={cardStyle} className="rounded-xl bg-white px-4 py-3 shadow-sm">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#8A94A6]">{item.label}</p>
          <p className="mt-1 text-[24px] font-extrabold leading-none" style={{ color: item.color }}>{item.value}</p>
        </div>
      ))}
    </div>
  );
}
