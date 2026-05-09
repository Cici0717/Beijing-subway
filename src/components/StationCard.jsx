import { CheckCircle2, MapPin } from 'lucide-react';

export default function StationCard({ station, onOpen }) {
  const isVisited = station.record.visited;

  return (
    <button
      type="button"
      onClick={() => onOpen(station.id)}
      className={`rounded-lg border bg-white p-4 text-left shadow-soft transition hover:-translate-y-0.5 ${
        isVisited ? 'border-amber-300 ring-1 ring-amber-100' : 'border-ringline hover:border-slate-300'
      }`}
    >
      <div className="flex items-start gap-3">
        <div
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${
            isVisited ? 'bg-amber-100 text-amber-700' : 'bg-slate-100 text-slate-500'
          }`}
        >
          {isVisited ? <CheckCircle2 size={20} /> : <MapPin size={20} />}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <h3 className="truncate font-semibold">{station.name}</h3>
            <span
              className="h-2 w-2 shrink-0 rounded-full"
              style={{ backgroundColor: station.lineColor }}
              aria-hidden="true"
            />
          </div>
          <p className="mt-1 text-sm text-slate-500">{station.lineName}</p>
          <p className="mt-3 line-clamp-1 text-sm text-slate-500">
            {station.nearby.slice(0, 2).join(' / ')}
          </p>
          {station.record.tags.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-1.5">
              {station.record.tags.slice(0, 3).map((tag) => (
                <span key={tag} className="rounded-md bg-slate-100 px-2 py-1 text-xs text-slate-600">
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </button>
  );
}
