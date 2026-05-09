import amapSubway from './amap-beijing-subway.raw.json';

export const tagOptions = ['面试', '大厂', '商场', '美食', '景点'];

const routeIdToLineName = new Map();

amapSubway.l.forEach((line) => {
  const routeIds = String(line.li || line.ls || line.id || '').split('|').filter(Boolean);
  routeIds.forEach((routeId) => {
    routeIdToLineName.set(routeId, line.ln);
  });
});

function getTransferNames(station) {
  const routeIds = String(station.r || '').split('|').filter(Boolean);
  const names = routeIds
    .map((routeId) => routeIdToLineName.get(routeId))
    .filter(Boolean);

  return [...new Set(names)];
}

export const subwayLines = amapSubway.l.map((line) => ({
  id: line.ls || line.li || line.ln,
  name: line.ln,
  displayName: line.kn || line.ln,
  color: `#${line.cl || '64748b'}`,
  description: `来自高德地铁线路图数据，包含 ${line.st.length} 个站点。`,
  stations: line.st.map((station) => {
    const transfers = getTransferNames(station);
    const nearby = station.sl
      ? [`经纬度：${station.sl}`, transfers.length > 1 ? `换乘：${transfers.join(' / ')}` : '暂无周边地点数据']
      : [transfers.length > 1 ? `换乘：${transfers.join(' / ')}` : '暂无周边地点数据'];

    return {
      id: station.si || station.sid || `${line.ls}-${station.n}`,
      sid: station.sid,
      name: station.n,
      pinyin: station.sp,
      coordinate: station.sl,
      mapPoint: station.p,
      isTransfer: station.t === '1',
      transferLines: transfers,
      nearby
    };
  })
}));

export const allStations = subwayLines.flatMap((line) =>
  line.stations.map((station) => ({
    ...station,
    lineId: line.id,
    lineName: line.name,
    lineColor: line.color
  }))
);

export { amapSubway };
