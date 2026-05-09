import { BarChart3, Home, MapPinned, Network } from 'lucide-react';

export default function AppShell({ children, page, onNavigate }) {
  const items = [
    { id: 'home', label: '首页', icon: Home },
    { id: 'network', label: '线网', icon: Network },
    { id: 'stats', label: '统计', icon: BarChart3 }
  ];

  return (
    <div className="min-h-screen bg-paper text-ink">
      <header className="sticky top-0 z-30 border-b border-ringline bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center gap-3 px-4 py-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-ink text-white">
            <MapPinned size={21} />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-xs text-slate-500">个人城市记录</p>
            <h1 className="truncate text-lg font-semibold">北京地铁足迹地图</h1>
          </div>
          <nav className="flex rounded-lg bg-slate-100 p-1">
            {items.map((item) => {
              const Icon = item.icon;
              const isActive = page === item.id;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  className={`flex h-9 items-center gap-1.5 rounded-md px-3 text-sm transition ${
                    isActive
                      ? 'bg-white text-ink shadow-sm'
                      : 'text-slate-500 hover:text-slate-900'
                  }`}
                >
                  <Icon size={16} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-4 py-5 sm:py-8">{children}</main>
    </div>
  );
}
