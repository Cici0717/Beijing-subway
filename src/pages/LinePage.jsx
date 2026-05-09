import { ArrowLeft } from 'lucide-react';
import StationList from '../components/StationList.jsx';

export default function LinePage({ line, stations, onBack, onOpenStation }) {
  const visitedCount = stations.filter((station) => station.record.visited).length;
  const rate = Math.round((visitedCount / stations.length) * 100);

  return (
    <div className="space-y-6">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex h-10 items-center gap-2 rounded-lg border border-ringline bg-white px-3 text-sm text-slate-600 shadow-sm hover:text-slate-900"
      >
        <ArrowLeft size={17} />
        返回首页
      </button>

      <section className="rounded-lg border border-ringline bg-white p-5 shadow-soft">
        <div className="flex items-start gap-4">
          <span
            className="h-16 w-2 rounded-full"
            style={{ backgroundColor: line.color }}
            aria-hidden="true"
          />
          <div className="min-w-0 flex-1">
            <h2 className="text-3xl font-semibold">{line.name}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">{line.description}</p>
          </div>
        </div>
        <div className="mt-5">
          <div className="mb-2 flex justify-between text-sm text-slate-500">
            <span>
              已点亮 {visitedCount} / {stations.length} 站
            </span>
            <span>{rate}%</span>
          </div>
          <div className="h-2.5 rounded-full bg-slate-100">
            <div
              className="h-2.5 rounded-full"
              style={{ width: `${rate}%`, backgroundColor: line.color }}
            />
          </div>
        </div>
      </section>

      <StationList title={`${line.name}站点`} stations={stations} onOpenStation={onOpenStation} />
    </div>
  );
}
