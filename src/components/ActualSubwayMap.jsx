import { LocateFixed, Route } from 'lucide-react';
import { useMemo, useState } from 'react';
import { amapSubway } from '../data/subway.js';

function parsePoint(point) {
  const [x, y] = String(point).trim().split(/\s+/).map(Number);
  return Number.isFinite(x) && Number.isFinite(y) ? [x, y] : null;
}

function parsePolyline(points = []) {
  return points.map(parsePoint).filter(Boolean);
}

function getBounds(lines) {
  const points = lines.flatMap((line) => [
    ...parsePolyline(line.c),
    ...line.st.map((station) => parsePoint(station.p)).filter(Boolean)
  ]);

  const xs = points.map(([x]) => x);
  const ys = points.map(([, y]) => y);
  const padding = 90;

  const minX = Math.min(...xs) - padding;
  const minY = Math.min(...ys) - padding;
  const maxX = Math.max(...xs) + padding;
  const maxY = Math.max(...ys) + padding;

  return {
    minX,
    minY,
    width: maxX - minX,
    height: maxY - minY
  };
}

function createStationLookup(stationRecords) {
  return stationRecords.reduce(
    (lookup, station) => {
      lookup.byId.set(station.id, station);
      if (!lookup.byName.has(station.name)) {
        lookup.byName.set(station.name, station);
      }
      return lookup;
    },
    { byId: new Map(), byName: new Map() }
  );
}

function createUniqueStations(lines) {
  const stations = new Map();

  lines.forEach((line) => {
    line.st.forEach((station) => {
      const point = parsePoint(station.p);
      if (!point) {
        return;
      }

      const current = stations.get(station.n);
      if (!current || station.t === '1') {
        stations.set(station.n, {
          ...station,
          lineName: line.ln,
          lineColor: line.cl,
          x: point[0],
          y: point[1]
        });
      }
    });
  });

  return [...stations.values()];
}

function getLabelPlacement(station) {
  const placements = {
    0: { dx: 0, dy: -18, anchor: 'middle' },
    1: { dx: 18, dy: -12, anchor: 'start' },
    2: { dx: 18, dy: 8, anchor: 'start' },
    3: { dx: 18, dy: 24, anchor: 'start' },
    4: { dx: 0, dy: 30, anchor: 'middle' },
    5: { dx: -18, dy: 24, anchor: 'end' },
    6: { dx: -18, dy: 8, anchor: 'end' },
    7: { dx: -18, dy: -12, anchor: 'end' }
  };

  return placements[station.lg] ?? placements[1];
}

export default function ActualSubwayMap({ stationRecords, onOpenStation }) {
  const lines = amapSubway.l;
  const [activeLineId, setActiveLineId] = useState(lines[0]?.ls);
  const bounds = useMemo(() => getBounds(lines), [lines]);
  const stationLookup = useMemo(() => createStationLookup(stationRecords), [stationRecords]);
  const uniqueStations = useMemo(() => createUniqueStations(lines), [lines]);
  const activeLine = lines.find((line) => line.ls === activeLineId) ?? lines[0];
  const activeStationNames = useMemo(
    () => new Set(activeLine.st.map((station) => station.n)),
    [activeLine]
  );
  const legendColumns = 3;
  const legendItemWidth = 210;
  const legendItemHeight = 38;
  const legendX = bounds.minX + 38;
  const legendY = bounds.minY + 34;

  const openStation = (station) => {
    const matchedStation =
      stationLookup.byId.get(station.si) ||
      stationLookup.byId.get(station.sid) ||
      stationLookup.byName.get(station.n);

    if (matchedStation) {
      onOpenStation(matchedStation.id);
    }
  };

  return (
    <section className="space-y-4">
      <div className="rounded-lg border border-ringline bg-white shadow-soft">
        <div className="border-b border-ringline p-4">
          <p className="text-sm text-slate-500">北京地铁官网线路图 · 2026-02-15</p>
          <h2 className="mt-1 text-2xl font-semibold">官方北京地铁线网图</h2>
        </div>
        <div className="overflow-auto bg-slate-50 p-3 scrollbar-thin">
          <img
            src="/beijing-subway-official.png"
            alt="北京地铁官网线路图"
            className="min-w-[1180px] rounded-lg bg-white"
          />
        </div>
      </div>

      <div className="rounded-lg border border-ringline bg-white shadow-soft">
      <div className="flex flex-col gap-3 border-b border-ringline p-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-sm text-slate-500">高德地铁 JSON · 可点击足迹数据</p>
          <h2 className="mt-1 text-2xl font-semibold">可交互北京地铁线网</h2>
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-thin lg:max-w-xl">
          {lines.map((line) => (
            <button
              key={line.ls}
              type="button"
              onClick={() => setActiveLineId(line.ls)}
              className={`flex h-9 shrink-0 items-center gap-2 rounded-lg border px-3 text-sm transition ${
                activeLine.ls === line.ls
                  ? 'border-slate-900 bg-slate-900 text-white'
                  : 'border-ringline bg-white text-slate-700 hover:border-slate-400'
              }`}
            >
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: `#${line.cl}` }}
                aria-hidden="true"
              />
              {line.ln}
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-auto bg-slate-50 p-3 scrollbar-thin">
        <svg
          viewBox={`${bounds.minX} ${bounds.minY} ${bounds.width} ${bounds.height}`}
          className="min-h-[620px] min-w-[1280px] rounded-lg bg-white"
          role="img"
          aria-label="北京地铁高德线路图"
        >
          <defs>
            <filter id="actualLineShadow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="4" stdDeviation="5" floodOpacity="0.16" />
            </filter>
          </defs>

          <rect
            x={bounds.minX}
            y={bounds.minY}
            width={bounds.width}
            height={bounds.height}
            fill="#ffffff"
          />

          {lines.map((line) => {
            const points = parsePolyline(line.c);
            const isActive = activeLine.ls === line.ls;

            return (
              <polyline
                key={line.ls}
                points={points.map(([x, y]) => `${x},${y}`).join(' ')}
                fill="none"
                stroke={`#${line.cl}`}
                strokeWidth={isActive ? 14 : 9}
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity={isActive ? 0.95 : 0.34}
                filter={isActive ? 'url(#actualLineShadow)' : undefined}
              />
            );
          })}

          {lines.map((line) =>
            line.st.map((station) => {
              const point = parsePoint(station.p);
              if (!point) {
                return null;
              }

              const [x, y] = point;
              const isActive = activeLine.ls === line.ls;
              const isTransfer = station.t === '1';
              const matchedStation =
                stationLookup.byId.get(station.si) ||
                stationLookup.byId.get(station.sid) ||
                stationLookup.byName.get(station.n);
              const isVisited = matchedStation?.record.visited;

              return (
                <g
                  key={`${line.ls}-${station.si}`}
                  role="button"
                  tabIndex="0"
                  onClick={() => openStation(station)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      openStation(station);
                    }
                  }}
                  className="cursor-pointer"
                  opacity={isActive || isTransfer ? 1 : 0.62}
                >
                  <title>{`${line.ln} · ${station.n}`}</title>
                  <circle
                    cx={x}
                    cy={y}
                    r={isTransfer ? 11 : 7}
                    fill={isVisited ? '#f59e0b' : '#ffffff'}
                    stroke={isVisited ? '#92400e' : `#${line.cl}`}
                    strokeWidth={isTransfer ? 5 : 3.4}
                  />
                </g>
              );
            })
          )}

          {uniqueStations.map((station) => {
            const placement = getLabelPlacement(station);
            const isActive = activeStationNames.has(station.n);
            const isTransfer = station.t === '1';
            const matchedStation =
              stationLookup.byId.get(station.si) ||
              stationLookup.byId.get(station.sid) ||
              stationLookup.byName.get(station.n);

            return (
              <text
                key={`${station.n}-label`}
                x={station.x + placement.dx}
                y={station.y + placement.dy}
                fill={isActive ? '#0f172a' : '#475569'}
                fontSize={isActive ? 23 : isTransfer ? 19 : 15}
                fontWeight={isActive || isTransfer ? 700 : 500}
                textAnchor={placement.anchor}
                paintOrder="stroke"
                stroke="#ffffff"
                strokeWidth={isActive ? 9 : 7}
                className="cursor-pointer select-none"
                onClick={() => openStation(matchedStation ?? station)}
              >
                {station.n}
              </text>
            );
          })}

          <g>
            <rect
              x={legendX}
              y={legendY}
              width={legendColumns * legendItemWidth + 28}
              height={Math.ceil(lines.length / legendColumns) * legendItemHeight + 66}
              rx="16"
              fill="rgba(255,255,255,0.94)"
              stroke="#d8dde8"
              strokeWidth="3"
            />
            <text x={legendX + 18} y={legendY + 35} fill="#1f2937" fontSize="28" fontWeight="800">
              线路图例
            </text>
            {lines.map((line, index) => {
              const column = index % legendColumns;
              const row = Math.floor(index / legendColumns);
              const x = legendX + 18 + column * legendItemWidth;
              const y = legendY + 60 + row * legendItemHeight;
              const isActive = activeLine.ls === line.ls;

              return (
                <g
                  key={`${line.ls}-legend`}
                  role="button"
                  tabIndex="0"
                  onClick={() => setActiveLineId(line.ls)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      setActiveLineId(line.ls);
                    }
                  }}
                  className="cursor-pointer"
                >
                  <rect
                    x={x - 8}
                    y={y - 23}
                    width={legendItemWidth - 16}
                    height="30"
                    rx="8"
                    fill={isActive ? '#0f172a' : '#ffffff'}
                    opacity={isActive ? 0.95 : 0}
                  />
                  <line
                    x1={x}
                    y1={y - 8}
                    x2={x + 40}
                    y2={y - 8}
                    stroke={`#${line.cl}`}
                    strokeWidth="10"
                    strokeLinecap="round"
                  />
                  <text
                    x={x + 52}
                    y={y}
                    fill={isActive ? '#ffffff' : '#334155'}
                    fontSize="22"
                    fontWeight={isActive ? 800 : 650}
                  >
                    {line.ln}
                  </text>
                </g>
              );
            })}
          </g>
        </svg>
      </div>

      <div className="grid grid-cols-1 gap-4 border-t border-ringline p-4 lg:grid-cols-[260px_1fr]">
        <div className="rounded-lg bg-slate-50 p-4">
          <div className="flex items-center gap-2">
            <Route size={18} />
            <h3 className="font-semibold">{activeLine.ln}</h3>
          </div>
          <p className="mt-2 text-sm text-slate-500">{activeLine.kn || activeLine.ln}</p>
          <p className="mt-4 inline-flex items-center gap-1 rounded-md bg-white px-2.5 py-1 text-sm text-slate-600">
            <LocateFixed size={15} />
            {activeLine.st.length} 站
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {activeLine.st.map((station) => {
            const matchedStation =
              stationLookup.byId.get(station.si) ||
              stationLookup.byId.get(station.sid) ||
              stationLookup.byName.get(station.n);
            const isVisited = matchedStation?.record.visited;

            return (
              <button
                key={station.si}
                type="button"
                onClick={() => openStation(station)}
                className={`rounded-md border px-2.5 py-1.5 text-sm transition ${
                  isVisited
                    ? 'border-amber-300 bg-amber-50 text-amber-800'
                    : 'border-slate-300 bg-white text-slate-700 hover:border-slate-500'
                }`}
              >
                {station.n}
              </button>
            );
          })}
        </div>
      </div>
      </div>
    </section>
  );
}
