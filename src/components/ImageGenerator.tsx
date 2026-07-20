import { useState } from 'react';
import { getGeminiClient, SYSTEM_INSTRUCTION_BANGLADESH } from '../lib/gemini';
import { Image as ImageIcon, Loader2, Sparkles, Download } from 'lucide-react';
import { motion } from 'motion/react';

export function ImageGenerator() {
  const [prompt, setPrompt] = useState('');
  const [size, setSize] = useState<'1K' | '2K' | '4K'>('1K');
  const [isGenerating, setIsGenerating] = useState(false);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    
    setIsGenerating(true);
    setError(null);
    setImageUrl(null);

    try {
      const ai = getGeminiClient();
      
      // First, enhance the prompt using a fast model to ensure Bangladeshi aesthetic
      const enhancedPromptResponse = await ai.models.generateContent({
        model: 'gemini-3.1-flash-lite-preview',
        contents: `Enhance this image prompt to strongly feature Bangladeshi aesthetic realism, natural beauty, and authentic cultural elements. Keep it descriptive for an image generator. Original prompt: ${prompt}`,
        config: {
          systemInstruction: SYSTEM_INSTRUCTION_BANGLADESH,
        }
      });
      
      const enhancedPrompt = enhancedPromptResponse.text || prompt;

      // Generate the image
      const response = await ai.models.generateContent({
        model: 'gemini-3-pro-image-preview',
        contents: {
          parts: [{ text: enhancedPrompt }],
        },
        config: {
          imageConfig: {
            aspectRatio: "16:9",
            imageSize: size
          }
        },
      });

      let foundImage = false;
      for (const part of response.candidates?.[0]?.content?.parts || []) {
        if (part.inlineData) {
          const base64EncodeString = part.inlineData.data;
          setImageUrl(`data:${part.inlineData.mimeType || 'image/png'};base64,${base64EncodeString}`);
          foundImage = true;
          break;
        }
      }

      if (!foundImage) {
        throw new Error("No image was returned by the model.");
      }

    } catch (err: any) {
      console.error("Image generation error:", err);
      // Handle the specific "Requested entity was not found" error which might indicate API key issues
      if (err.message?.includes("Requested entity was not found")) {
        setError("API Key error. Please refresh the page and select your API key again.");
      } else {
        setError(err.message || "Failed to generate image. Please try again.");
      }
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-4 space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-gray-900 flex items-center justify-center gap-2">
          <Sparkles className="w-8 h-8 text-emerald-600" />
          Bangla Aesthetic Studio
        </h2>
        <p className="text-gray-600">Generate stunning 4K images with authentic Bangladeshi realism.</p>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Your Imagination</label>
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="e.g., A serene village morning with a river, boats, and mist..."
            className="w-full p-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 resize-none h-32"
          />
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <label className="block text-sm font-medium text-gray-700">Quality</label>
            <div className="flex gap-2">
              {(['1K', '2K', '4K'] as const).map((s) => (
                <button
                  key={s}
                  onClick={() => setSize(s)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    size === s 
                      ? 'bg-emerald-100 text-emerald-800 border-2 border-emerald-500' 
                      : 'bg-gray-50 text-gray-600 border-2 border-transparent hover:bg-gray-100'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={handleGenerate}
            disabled={isGenerating || !prompt.trim()}
            className="w-full sm:w-auto px-8 py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-medium transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {isGenerating ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <ImageIcon className="w-5 h-5" />
                Generate Image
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

      {imageUrl && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 overflow-hidden"
        >
          <div className="relative group rounded-xl overflow-hidden">
            <img 
              src={imageUrl} 
              alt="Generated" 
              className="w-full h-auto object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <a 
                href={imageUrl} 
                download="bangla-studio-generation.png"
                className="px-6 py-3 bg-white text-gray-900 rounded-full font-medium flex items-center gap-2 hover:bg-gray-100 transition-colors"
              >
                <Download className="w-5 h-5" />
                Download Image
              </a>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
