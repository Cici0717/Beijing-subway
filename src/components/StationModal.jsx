import { Check, MapPin, Sparkles, X } from 'lucide-react';
import { tagOptions } from '../data/subway.js';

export default function StationModal({ station, onClose, onToggleVisited, onUpdateNote, onToggleTag }) {
  if (!station) {
    return null;
  }

  const isVisited = station.record.visited;

  return (
    <div className="fixed inset-0 z-50 flex items-end bg-slate-950/45 px-3 pb-3 pt-16 sm:items-center sm:justify-center sm:p-6">
      <div className="max-h-full w-full max-w-lg overflow-hidden rounded-lg bg-white shadow-2xl">
        <div className="flex items-start gap-3 border-b border-ringline p-4">
          <div
            className="mt-1 h-11 w-2 rounded-full"
            style={{ backgroundColor: station.lineColor }}
            aria-hidden="true"
          />
          <div className="min-w-0 flex-1">
            <p className="text-sm text-slate-500">{station.lineName}</p>
            <h2 className="mt-1 text-2xl font-semibold">{station.name}</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900"
            aria-label="关闭"
          >
            <X size={19} />
          </button>
        </div>

        <div className="max-h-[72vh] space-y-5 overflow-auto p-4 scrollbar-thin">
          <button
            type="button"
            onClick={() => onToggleVisited(station.id)}
            className={`flex w-full items-center justify-center gap-2 rounded-lg px-4 py-3 font-semibold transition ${
              isVisited
                ? 'bg-amber-100 text-amber-800 hover:bg-amber-200'
                : 'bg-ink text-white hover:bg-slate-700'
            }`}
          >
            {isVisited ? <Sparkles size={19} /> : <Check size={19} />}
            {isVisited ? '已点亮这个站点' : '我去过，点亮站点'}
          </button>

          <section>
            <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700">
              <MapPin size={16} />
              附近地点
            </div>
            <div className="flex flex-wrap gap-2">
              {station.nearby.map((place) => (
                <span
                  key={place}
                  className="rounded-md border border-ringline bg-slate-50 px-3 py-1.5 text-sm text-slate-600"
                >
                  {place}
                </span>
              ))}
            </div>
          </section>

          <section>
            <label htmlFor="station-note" className="text-sm font-semibold text-slate-700">
              个人备注
            </label>
            <textarea
              id="station-note"
              value={station.record.note}
              onChange={(event) => onUpdateNote(station.id, event.target.value)}
              placeholder="记录一次面试、一顿饭、一次散步，或者你对这个站的印象。"
              className="mt-2 min-h-28 w-full resize-none rounded-lg border border-ringline bg-white px-3 py-3 text-sm outline-none transition focus:border-slate-400 focus:ring-4 focus:ring-slate-100"
            />
          </section>

          <section>
            <p className="text-sm font-semibold text-slate-700">标签</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {tagOptions.map((tag) => {
                const active = station.record.tags.includes(tag);

                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => onToggleTag(station.id, tag)}
                    className={`rounded-md border px-3 py-2 text-sm transition ${
                      active
                        ? 'border-slate-900 bg-slate-900 text-white'
                        : 'border-ringline bg-white text-slate-600 hover:border-slate-400'
                    }`}
                  >
                    {tag}
                  </button>
                );
              })}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
