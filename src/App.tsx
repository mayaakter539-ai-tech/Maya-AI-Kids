import { useState } from 'react';
import { Sidebar } from './components/layout/Sidebar';
import { Header } from './components/layout/Header';
import { Dashboard } from './components/features/Dashboard';
import { MayaGuide } from './components/layout/MayaGuide';

export default function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isBangladeshMode, setIsBangladeshMode] = useState(false);

  return (
    <div className="flex h-screen bg-amber-50 relative">
      <Sidebar isOpen={isSidebarOpen} toggle={() => setIsSidebarOpen(!isSidebarOpen)} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header 
          toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} 
          isBangladeshMode={isBangladeshMode}
          toggleBangladeshMode={() => setIsBangladeshMode(!isBangladeshMode)}
        />
        <main className="flex-1 overflow-y-auto p-4 md:p-6">
          <Dashboard isBangladeshMode={isBangladeshMode} />
        </main>
      </div>
      <MayaGuide isBangladeshMode={isBangladeshMode} />
    </div>
  );
}
