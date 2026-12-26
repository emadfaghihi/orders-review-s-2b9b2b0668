import { labels, statuses, type Status } from '@orders/data-access';

interface Props {
  value?: Status;
  counts: Record<Status | 'all', number>;
  onChange: (status?: Status) => void;
}

export function OrderFilters({ value, counts, onChange }: Props) {
  return (
    <div className="filters" role="group" aria-label="فیلتر وضعیت">
      <button aria-pressed={!value} onClick={() => onChange()}>
        همه {counts.all.toLocaleString('fa-IR')}
      </button>
      {statuses.map((status) => (
        <button
          key={status}
          aria-pressed={status === value}
          onClick={() => onChange(status)}
        >
          {labels[status]} {counts[status].toLocaleString('fa-IR')}
        </button>
      ))}
    </div>
  );
}
