import { BookOpen, Camera, Sparkles, Film, Palette, Users } from 'lucide-react';

export function Sidebar({ isOpen, toggle }: { isOpen: boolean; toggle: () => void }) {
  const menuItems = [
    { name: 'Dashboard', icon: Sparkles },
    { name: 'Kids Studio', icon: BookOpen },
    { name: 'Image Creator', icon: Camera },
    { name: 'Storyboard', icon: Film },
    { name: 'Drawing Corner', icon: Palette },
  ];

  return (
    <aside className={`bg-white border-r border-amber-100 transition-all ${isOpen ? 'w-64' : 'w-20'}`}>
      <div className="p-6">
        <h1 className="font-bold text-2xl text-amber-600">Maya AI</h1>
      </div>
      <nav className="mt-6">
        {menuItems.map((item) => (
          <button key={item.name} className="flex items-center gap-4 p-4 hover:bg-amber-50 w-full">
            <item.icon className="w-6 h-6 text-amber-500" />
            {isOpen && <span className="font-medium text-gray-700">{item.name}</span>}
          </button>
        ))}
      </nav>
    </aside>
  );
}
