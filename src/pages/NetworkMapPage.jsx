import ActualSubwayMap from '../components/ActualSubwayMap.jsx';

export default function NetworkMapPage({ stationRecords, onOpenStation }) {
  return <ActualSubwayMap stationRecords={stationRecords} onOpenStation={onOpenStation} />;
}
