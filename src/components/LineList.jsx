import { ChevronRight } from 'lucide-react';

export default function LineList({ lines, stationRecords, onOpenLine }) {
  return (
    <section className="space-y-3">
      <div className="flex items-end justify-between gap-3">
        <div>
          <h2 className="text-xl font-semibold">线路列表</h2>
          <p className="mt-1 text-sm text-slate-500">选择线路查看站点和点亮进度</p>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {lines.map((line) => {
          const lineStations = stationRecords.filter((station) => station.lineId === line.id);
          const visitedCount = lineStations.filter((station) => station.record.visited).length;
          const rate = Math.round((visitedCount / lineStations.length) * 100);

          return (
            <button
              key={line.id}
              type="button"
              onClick={() => onOpenLine(line.id)}
              className="rounded-lg border border-ringline bg-white p-4 text-left shadow-soft transition hover:-translate-y-0.5 hover:border-slate-300"
            >
              <div className="flex items-center gap-3">
                <span
                  className="h-11 w-2 rounded-full"
                  style={{ backgroundColor: line.color }}
                  aria-hidden="true"
                />
                <div className="min-w-0 flex-1">
                  <h3 className="font-semibold">{line.name}</h3>
                  <p className="mt-1 line-clamp-2 text-sm text-slate-500">{line.description}</p>
                </div>
                <ChevronRight className="text-slate-400" size={20} />
              </div>
              <div className="mt-4">
                <div className="mb-2 flex justify-between text-xs text-slate-500">
                  <span>已点亮 {visitedCount} 站</span>
                  <span>{rate}%</span>
                </div>
                <div className="h-2 rounded-full bg-slate-100">
                  <div
                    className="h-2 rounded-full transition-all"
                    style={{ width: `${rate}%`, backgroundColor: line.color }}
                  />
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
