export function Header({ 
  toggleSidebar, 
  isBangladeshMode, 
  toggleBangladeshMode 
}: { 
  toggleSidebar: () => void; 
  isBangladeshMode: boolean;
  toggleBangladeshMode: () => void;
}) {
  return (
    <header className="bg-white border-b border-amber-100 p-4 flex items-center justify-between">
      <button onClick={toggleSidebar} className="text-gray-500">Menu</button>
      <div className="flex items-center gap-4">
        <button 
          onClick={toggleBangladeshMode}
          className={`px-4 py-2 rounded-full transition-colors ${
            isBangladeshMode ? 'bg-emerald-500 text-white' : 'bg-gray-200 text-gray-600'
          }`}
        >
          Bangladesh Mode: {isBangladeshMode ? 'ON' : 'OFF'}
        </button>
        <div className="w-10 h-10 bg-amber-200 rounded-full" />
      </div>
    </header>
  );
}
