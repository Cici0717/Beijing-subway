import { Award, Tags } from 'lucide-react';
import StatsCards from '../components/StatsCards.jsx';

export default function StatsPage({ stats, stationRecords, lines }) {
  const visitedStations = stationRecords.filter((station) => station.record.visited);
  const tagCounts = stationRecords.reduce((result, station) => {
    station.record.tags.forEach((tag) => {
      result[tag] = (result[tag] ?? 0) + 1;
    });
    return result;
  }, {});

  return (
    <div className="space-y-7">
      <section>
        <h2 className="text-2xl font-semibold">我的足迹统计</h2>
        <p className="mt-2 text-sm text-slate-500">查看已点亮站点、线路覆盖和常用标签。</p>
      </section>

      <StatsCards stats={stats} />

      <section className="grid grid-cols-1 gap-4 lg:grid-cols-[1.1fr_0.9fr]">
        <article className="rounded-lg border border-ringline bg-white p-4 shadow-soft">
          <div className="mb-4 flex items-center gap-2">
            <Award size={18} className="text-amber-600" />
            <h3 className="font-semibold">已点亮站点</h3>
          </div>
          {visitedStations.length === 0 ? (
            <p className="rounded-lg bg-slate-50 p-4 text-sm text-slate-500">
              还没有点亮站点。从首页选择一个去过的站开始记录吧。
            </p>
          ) : (
            <div className="space-y-2">
              {visitedStations.map((station) => (
                <div
                  key={station.id}
                  className="flex items-center justify-between rounded-lg border border-ringline px-3 py-2"
                >
                  <div>
                    <p className="font-medium">{station.name}</p>
                    <p className="text-xs text-slate-500">{station.lineName}</p>
                  </div>
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: station.lineColor }}
                    aria-hidden="true"
                  />
                </div>
              ))}
            </div>
          )}
        </article>

        <div className="space-y-4">
          <article className="rounded-lg border border-ringline bg-white p-4 shadow-soft">
            <div className="mb-4 flex items-center gap-2">
              <Tags size={18} className="text-slate-600" />
              <h3 className="font-semibold">标签分布</h3>
            </div>
            {Object.keys(tagCounts).length === 0 ? (
              <p className="rounded-lg bg-slate-50 p-4 text-sm text-slate-500">
                给站点添加标签后，这里会显示你的城市主题。
              </p>
            ) : (
              <div className="flex flex-wrap gap-2">
                {Object.entries(tagCounts).map(([tag, count]) => (
                  <span key={tag} className="rounded-md bg-slate-100 px-3 py-2 text-sm">
                    {tag} · {count}
                  </span>
                ))}
              </div>
            )}
          </article>

          <article className="rounded-lg border border-ringline bg-white p-4 shadow-soft">
            <h3 className="font-semibold">线路完成度</h3>
            <div className="mt-4 space-y-3">
              {lines.map((line) => {
                const stations = stationRecords.filter((station) => station.lineId === line.id);
                const visitedCount = stations.filter((station) => station.record.visited).length;
                const rate = Math.round((visitedCount / stations.length) * 100);

                return (
                  <div key={line.id}>
                    <div className="mb-1.5 flex justify-between text-sm">
                      <span>{line.name}</span>
                      <span className="text-slate-500">{rate}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-slate-100">
                      <div
                        className="h-2 rounded-full"
                        style={{ width: `${rate}%`, backgroundColor: line.color }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </article>
        </div>
      </section>
    </div>
  );
}
