import { useEffect, useState } from 'react';
import { KeyRound, Loader2 } from 'lucide-react';

declare global {
  interface Window {
    aistudio?: {
      hasSelectedApiKey: () => Promise<boolean>;
      openSelectKey: () => Promise<void>;
    };
  }
}

export function ApiKeyGate({ children }: { children: React.ReactNode }) {
  const [hasKey, setHasKey] = useState<boolean | null>(null);
  const [isSelecting, setIsSelecting] = useState(false);

  useEffect(() => {
    checkKey();
  }, []);

  const checkKey = async () => {
    if (window.aistudio?.hasSelectedApiKey) {
      try {
        const result = await window.aistudio.hasSelectedApiKey();
        setHasKey(result);
      } catch (error) {
        console.error("Error checking API key:", error);
        setHasKey(false);
      }
    } else {
      // If running outside AI Studio environment where this isn't injected,
      // we might just assume true or handle differently. For now, assume true if missing.
      setHasKey(true);
    }
  };

  const handleSelectKey = async () => {
    if (window.aistudio?.openSelectKey) {
      setIsSelecting(true);
      try {
        await window.aistudio.openSelectKey();
        // Assume success after triggering to mitigate race conditions
        setHasKey(true);
      } catch (error) {
        console.error("Error opening key selector:", error);
      } finally {
        setIsSelecting(false);
      }
    }
  };

  if (hasKey === null) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <Loader2 className="w-8 h-8 animate-spin text-emerald-600" />
      </div>
    );
  }

  if (!hasKey) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-4">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 text-center space-y-6">
          <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto">
            <KeyRound className="w-8 h-8 text-emerald-600" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900">API Key Required</h1>
          <p className="text-gray-600">
            To generate high-quality 4K images and use advanced AI features, you need to select a paid Google Cloud project API key.
          </p>
          <button
            onClick={handleSelectKey}
            disabled={isSelecting}
            className="w-full py-3 px-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-medium transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {isSelecting ? <Loader2 className="w-5 h-5 animate-spin" /> : null}
            Select API Key
          </button>
          <p className="text-sm text-gray-500">
            Learn more about <a href="https://ai.google.dev/gemini-api/docs/billing" target="_blank" rel="noreferrer" className="text-emerald-600 hover:underline">billing and API keys</a>.
          </p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
