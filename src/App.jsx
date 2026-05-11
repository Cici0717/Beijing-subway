import { useMemo, useState } from 'react';
import AppShell from './components/AppShell.jsx';
import StationModal from './components/StationModal.jsx';
import { allStations, subwayLines } from './data/subway.js';
import { useFootprints } from './hooks/useFootprints.js';
import HomePage from './pages/HomePage.jsx';
import LinePage from './pages/LinePage.jsx';
import NetworkMapPage from './pages/NetworkMapPage.jsx';
import StatsPage from './pages/StatsPage.jsx';
import { getFootprintStats } from './utils/stats.js';

export default function App() {
  const [page, setPage] = useState('home');
  const [selectedLineId, setSelectedLineId] = useState(null);
  const [selectedStationId, setSelectedStationId] = useState(null);

  const { stationRecords, toggleVisited, updateNote, toggleTag, addTag, removeTag } =
    useFootprints(allStations);
  const stats = useMemo(
    () => getFootprintStats(stationRecords, subwayLines),
    [stationRecords]
  );

  const selectedLine = subwayLines.find((line) => line.id === selectedLineId);
  const selectedStation = stationRecords.find((station) => station.id === selectedStationId);
  const selectedLineStations = stationRecords.filter(
    (station) => station.lineId === selectedLineId
  );

  const navigate = (nextPage) => {
    setPage(nextPage);
    if (nextPage !== 'line') {
      setSelectedLineId(null);
    }
  };

  const openLine = (lineId) => {
    setSelectedLineId(lineId);
    setPage('line');
  };

  return (
    <AppShell page={page} onNavigate={navigate}>
      {page === 'home' && (
        <HomePage
          lines={subwayLines}
          stationRecords={stationRecords}
          stats={stats}
          onOpenLine={openLine}
          onOpenStation={setSelectedStationId}
        />
      )}

      {page === 'line' && selectedLine && (
        <LinePage
          line={selectedLine}
          stations={selectedLineStations}
          onBack={() => navigate('home')}
          onOpenStation={setSelectedStationId}
        />
      )}

      {page === 'network' && (
        <NetworkMapPage
          stationRecords={stationRecords}
          onOpenStation={setSelectedStationId}
        />
      )}

      {page === 'stats' && (
        <StatsPage stats={stats} stationRecords={stationRecords} lines={subwayLines} />
      )}

      <StationModal
        station={selectedStation}
        onClose={() => setSelectedStationId(null)}
        onToggleVisited={toggleVisited}
        onUpdateNote={updateNote}
        onToggleTag={toggleTag}
        onAddTag={addTag}
        onRemoveTag={removeTag}
      />
    </AppShell>
  );
}
