export function getFootprintStats(stations, lines) {
  const visitedStations = stations.filter((station) => station.record.visited);
  const visitedLineIds = new Set(visitedStations.map((station) => station.lineId));

  return {
    visitedCount: visitedStations.length,
    totalCount: stations.length,
    coverageLineCount: visitedLineIds.size,
    totalLineCount: lines.length,
    completionRate:
      stations.length === 0 ? 0 : Math.round((visitedStations.length / stations.length) * 100)
  };
}
