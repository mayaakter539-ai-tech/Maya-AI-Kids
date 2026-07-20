import { useState } from 'react';
import { getGeminiClient, SYSTEM_INSTRUCTION_BANGLADESH } from '../lib/gemini';
import { Film, Loader2, Upload, Type } from 'lucide-react';
import { motion } from 'motion/react';
import { Type as GenAIType } from '@google/genai';

interface Scene {
  description: string;
  imageUrl?: string;
  isLoading?: boolean;
  error?: string;
}

export function StoryboardGenerator() {
  const [script, setScript] = useState('');
  const [scenes, setScenes] = useState<Scene[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!script.trim()) return;
    
    setIsAnalyzing(true);
    setError(null);
    setScenes([]);

    try {
      const ai = getGeminiClient();
      
      // 1. Analyze script and break into scenes (max 4 to avoid long waits/rate limits)
      const analysisResponse = await ai.models.generateContent({
        model: 'gemini-3.1-pro-preview',
        contents: `Break this script down into exactly 3 or 4 key visual scenes for a storyboard. 
        For each scene, provide a highly descriptive image generation prompt that strongly features Bangladeshi aesthetic realism, natural beauty, and authentic cultural elements.
        
        Script: ${script}`,
        config: {
          systemInstruction: SYSTEM_INSTRUCTION_BANGLADESH,
          responseMimeType: "application/json",
          responseSchema: {
            type: GenAIType.ARRAY,
            items: {
              type: GenAIType.OBJECT,
              properties: {
                description: {
                  type: GenAIType.STRING,
                  description: "The detailed image generation prompt for the scene."
                }
              },
              required: ["description"]
            }
          }
        }
      });

      const scenesData = JSON.parse(analysisResponse.text || '[]');
      const initialScenes = scenesData.slice(0, 4).map((s: any) => ({ ...s, isLoading: true }));
      setScenes(initialScenes);
      setIsAnalyzing(false);

      // 2. Generate images for each scene sequentially
      for (let i = 0; i < initialScenes.length; i++) {
        try {
          const imageResponse = await ai.models.generateContent({
            model: 'gemini-3-pro-image-preview',
            contents: {
              parts: [{ text: initialScenes[i].description }],
            },
            config: {
              imageConfig: {
                aspectRatio: "16:9",
                imageSize: "1K" // Force 1K for storyboards to be faster
              }
            },
          });

          let imageUrl = '';
          for (const part of imageResponse.candidates?.[0]?.content?.parts || []) {
            if (part.inlineData) {
              imageUrl = `data:${part.inlineData.mimeType || 'image/png'};base64,${part.inlineData.data}`;
              break;
            }
          }

          setScenes(prev => {
            const newScenes = [...prev];
            newScenes[i] = { ...newScenes[i], imageUrl, isLoading: false };
            return newScenes;
          });

        } catch (imgErr: any) {
          console.error(`Error generating image for scene ${i}:`, imgErr);
          setScenes(prev => {
            const newScenes = [...prev];
            newScenes[i] = { ...newScenes[i], isLoading: false, error: "Failed to generate image" };
            return newScenes;
          });
        }
      }

    } catch (err: any) {
      console.error("Storyboard generation error:", err);
      setError(err.message || "Failed to process script. Please try again.");
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto p-4 space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-gray-900 flex items-center justify-center gap-2">
          <Film className="w-8 h-8 text-emerald-600" />
          Script to Storyboard
        </h2>
        <p className="text-gray-600">Turn your stories into a visual sequence with authentic Bangladeshi realism.</p>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Your Script or Story</label>
          <textarea
            value={script}
            onChange={(e) => setScript(e.target.value)}
            placeholder="Paste your script or story here..."
            className="w-full p-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 resize-none h-40"
          />
        </div>

        <div className="flex justify-end">
          <button
            onClick={handleGenerate}
            disabled={isAnalyzing || !script.trim()}
            className="px-8 py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-medium transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {isAnalyzing ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Analyzing Script...
              </>
            ) : (
              <>
                <Film className="w-5 h-5" />
                Generate Storyboard
              </>
            )}
          </button>
        </div>
      </div>

      {error && (
        <div className="p-4 bg-red-50 text-red-700 rounded-xl border border-red-100">
          {error}
        </div>
      )}

      {scenes.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {scenes.map((scene, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col"
            >
              <div className="aspect-video bg-gray-100 relative flex items-center justify-center">
                {scene.isLoading ? (
                  <div className="flex flex-col items-center text-emerald-600">
                    <Loader2 className="w-8 h-8 animate-spin mb-2" />
                    <span className="text-sm font-medium">Drawing scene...</span>
                  </div>
                ) : scene.error ? (
                  <div className="text-red-500 text-sm p-4 text-center">{scene.error}</div>
                ) : scene.imageUrl ? (
                  <img 
                    src={scene.imageUrl} 
                    alt={`Scene ${index + 1}`} 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                ) : null}
                <div className="absolute top-2 left-2 bg-black/60 text-white text-xs font-bold px-2 py-1 rounded">
                  Scene {index + 1}
                </div>
              </div>
              <div className="p-4 flex-grow">
                <p className="text-sm text-gray-700 italic">"{scene.description}"</p>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
