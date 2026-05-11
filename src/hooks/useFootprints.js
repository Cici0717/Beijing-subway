import { useEffect, useMemo, useState } from 'react';

const STORAGE_KEY = 'beijing-subway-footprints:v1';

const readStoredFootprints = () => {
  if (typeof window === 'undefined') {
    return {};
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
};

export function useFootprints(stations) {
  const [records, setRecords] = useState(readStoredFootprints);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
  }, [records]);

  const stationRecords = useMemo(() => {
    return stations.map((station) => ({
      ...station,
      record: records[station.id] ?? {
        visited: false,
        note: '',
        tags: []
      }
    }));
  }, [records, stations]);

  const updateRecord = (stationId, updater) => {
    setRecords((current) => {
      const previous = current[stationId] ?? {
        visited: false,
        note: '',
        tags: []
      };

      const nextRecord =
        typeof updater === 'function' ? updater(previous) : { ...previous, ...updater };

      return {
        ...current,
        [stationId]: {
          visited: Boolean(nextRecord.visited),
          note: nextRecord.note ?? '',
          tags: nextRecord.tags ?? []
        }
      };
    });
  };

  const toggleVisited = (stationId) => {
    updateRecord(stationId, (record) => ({
      ...record,
      visited: !record.visited
    }));
  };

  const updateNote = (stationId, note) => {
    updateRecord(stationId, { note });
  };

  const toggleTag = (stationId, tag) => {
    updateRecord(stationId, (record) => {
      const tags = record.tags.includes(tag)
        ? record.tags.filter((item) => item !== tag)
        : [...record.tags, tag];

      return {
        ...record,
        tags
      };
    });
  };

  const addTag = (stationId, tag) => {
    const normalizedTag = tag.trim();
    if (!normalizedTag) {
      return;
    }

    updateRecord(stationId, (record) => ({
      ...record,
      tags: record.tags.includes(normalizedTag)
        ? record.tags
        : [...record.tags, normalizedTag]
    }));
  };

  const removeTag = (stationId, tag) => {
    updateRecord(stationId, (record) => ({
      ...record,
      tags: record.tags.filter((item) => item !== tag)
    }));
  };

  return {
    records,
    stationRecords,
    toggleVisited,
    updateNote,
    toggleTag,
    addTag,
    removeTag
  };
}
