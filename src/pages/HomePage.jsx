import LineList from '../components/LineList.jsx';
import StationList from '../components/StationList.jsx';
import StatsCards from '../components/StatsCards.jsx';

export default function HomePage({ lines, stationRecords, stats, onOpenLine, onOpenStation }) {
  return (
    <div className="space-y-7">
      <section className="rounded-lg border border-ringline bg-white p-5 shadow-soft">
        <p className="text-sm font-medium text-slate-500">Beijing Subway Footprints</p>
        <h2 className="mt-2 text-3xl font-semibold tracking-normal">点亮你走过的每一站</h2>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">
          用地铁站串起面试、逛街、吃饭和散步的城市记忆。数据保存在本机浏览器中，适合慢慢积累自己的北京地图。
        </p>
      </section>
      <StatsCards stats={stats} />
      <LineList lines={lines} stationRecords={stationRecords} onOpenLine={onOpenLine} />
      <StationList stations={stationRecords} onOpenStation={onOpenStation} />
    </div>
  );
}
