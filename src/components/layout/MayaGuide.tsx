import { useState } from 'react';

export function MayaGuide({ isBangladeshMode }: { isBangladeshMode: boolean }) {
  const [message, setMessage] = useState(
    isBangladeshMode 
      ? "আসসালামু আলাইকুম! আমি মায়া, আমি আজ তোমাকে কী শেখাতে সাহায্য করতে পারি?" 
      : "Hello! I am Maya, your AI guide. What shall we learn today?"
  );

  return (
    <div className="fixed bottom-6 right-6 flex flex-col items-end gap-2">
      <div className="bg-white p-4 rounded-2xl shadow-lg border border-amber-200 max-w-xs">
        <p className="text-sm text-gray-800">{message}</p>
      </div>
      <div className="w-16 h-16 bg-amber-400 rounded-full border-4 border-white shadow-lg animate-bounce" />
    </div>
  );
}
