import StationCard from './StationCard.jsx';

export default function StationList({ title = '站点列表', stations, onOpenStation }) {
  return (
    <section className="space-y-3">
      <div>
        <h2 className="text-xl font-semibold">{title}</h2>
        <p className="mt-1 text-sm text-slate-500">点击站点编辑足迹、备注和标签</p>
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {stations.map((station) => (
          <StationCard key={station.id} station={station} onOpen={onOpenStation} />
        ))}
      </div>
    </section>
  );
}
