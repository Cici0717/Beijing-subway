import { Award, Map, Route } from 'lucide-react';

export default function StatsCards({ stats }) {
  const items = [
    {
      label: '已去过站点',
      value: stats.visitedCount,
      suffix: `/${stats.totalCount}`,
      icon: Award
    },
    {
      label: '覆盖线路',
      value: stats.coverageLineCount,
      suffix: `/${stats.totalLineCount}`,
      icon: Route
    },
    {
      label: '点亮进度',
      value: stats.completionRate,
      suffix: '%',
      icon: Map
    }
  ];

  return (
    <section className="grid grid-cols-1 gap-3 sm:grid-cols-3">
      {items.map((item) => {
        const Icon = item.icon;

        return (
          <article
            key={item.label}
            className="rounded-lg border border-ringline bg-white p-4 shadow-soft"
          >
            <div className="flex items-center justify-between gap-3">
              <p className="text-sm text-slate-500">{item.label}</p>
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-100 text-slate-700">
                <Icon size={18} />
              </div>
            </div>
            <p className="mt-3 text-3xl font-semibold tracking-normal">
              {item.value}
              <span className="text-base font-medium text-slate-400">{item.suffix}</span>
            </p>
          </article>
        );
      })}
    </section>
  );
}
