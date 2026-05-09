import ActualSubwayMap from '../components/ActualSubwayMap.jsx';
import StatsCards from '../components/StatsCards.jsx';

export default function HomePage({ stationRecords, stats, onOpenStation }) {
  return (
    <div className="space-y-6">
      <StatsCards stats={stats} />
      <ActualSubwayMap stationRecords={stationRecords} onOpenStation={onOpenStation} />
    </div>
  );
}
