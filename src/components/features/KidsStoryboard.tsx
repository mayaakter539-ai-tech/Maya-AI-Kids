export function KidsStoryboard() {
  return (
    <div className="bg-white p-6 rounded-3xl shadow-sm border border-amber-100">
      <h3 className="text-2xl font-bold text-amber-900 mb-4">🎨 Kids Storyboard Creator</h3>
      <p className="text-gray-600 mb-6">Create a magical story sequence!</p>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="aspect-square bg-amber-50 rounded-2xl border-2 border-dashed border-amber-200 flex items-center justify-center text-amber-300 font-bold">
            Scene {i}
          </div>
        ))}
      </div>
    </div>
  );
}
