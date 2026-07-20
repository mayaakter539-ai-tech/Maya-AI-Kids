import { KidsStoryboard } from './KidsStoryboard';

export function Dashboard({ isBangladeshMode }: { isBangladeshMode: boolean }) {
  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-amber-900">
        Welcome back, Maya! {isBangladeshMode && "🇧🇩"}
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Quick Access Cards */}
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-amber-100">
          <h3 className="text-xl font-bold">Kids Learning</h3>
        </div>
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-amber-100">
          <h3 className="text-xl font-bold">Image Creator</h3>
        </div>
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-amber-100">
          <h3 className="text-xl font-bold">AI Chat</h3>
        </div>
      </div>
      <KidsStoryboard />
    </div>
  );
}
