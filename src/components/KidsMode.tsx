import { useState, useRef, useEffect } from 'react';
import { getGeminiClient, SYSTEM_INSTRUCTION_KIDS } from '../lib/gemini';
import { Baby, Send, Loader2, Sparkles, BookOpen, Clock, Heart } from 'lucide-react';
import { motion } from 'motion/react';
import Markdown from 'react-markdown';

interface Message {
  role: 'user' | 'model';
  text: string;
}

export function KidsMode() {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: 'Hello! I am your friendly mentor. We can read a story, learn about time, or just chat! What would you like to do today?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [chatSession, setChatSession] = useState<any>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const initChat = () => {
    if (!chatSession) {
      const ai = getGeminiClient();
      const newChat = ai.chats.create({
        model: 'gemini-3-flash-preview',
        config: {
          systemInstruction: SYSTEM_INSTRUCTION_KIDS,
        }
      });
      setChatSession(newChat);
      return newChat;
    }
    return chatSession;
  };

  const handleSend = async (text: string = input) => {
    if (!text.trim()) return;
    
    const userMsg = text.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsLoading(true);

    try {
      const chat = initChat();
      const response = await chat.sendMessage({ message: userMsg });
      
      setMessages(prev => [...prev, { role: 'model', text: response.text || '' }]);
    } catch (error) {
      console.error("Chat error:", error);
      setMessages(prev => [...prev, { role: 'model', text: "Oops! Something went wrong. Let's try again!" }]);
    } finally {
      setIsLoading(false);
    }
  };

  const quickActions = [
    { icon: BookOpen, label: "Tell a story", prompt: "Tell me a short, fun story set in a Bangladeshi village about sharing." },
    { icon: Clock, label: "Daily Routine", prompt: "Help me make a fun daily routine for after school." },
    { icon: Heart, label: "Good Habits", prompt: "What are some good habits I should practice every day?" },
  ];

  return (
    <div className="max-w-3xl mx-auto h-[calc(100vh-8rem)] flex flex-col bg-amber-50 rounded-3xl overflow-hidden shadow-lg border-4 border-amber-200">
      {/* Header */}
      <div className="bg-amber-400 p-4 flex items-center gap-3 text-amber-900">
        <div className="bg-white p-2 rounded-full shadow-sm">
          <Baby className="w-6 h-6 text-amber-600" />
        </div>
        <div>
          <h2 className="font-bold text-xl">Shishu AI Mentor</h2>
          <p className="text-xs font-medium opacity-80">Learn, play, and grow!</p>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg, idx) => (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            key={idx}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`max-w-[80%] p-4 rounded-2xl ${
              msg.role === 'user' 
                ? 'bg-amber-500 text-white rounded-tr-none' 
                : 'bg-white text-gray-800 rounded-tl-none shadow-sm border border-amber-100'
            }`}>
              <div className="prose prose-sm max-w-none prose-p:leading-relaxed">
                <Markdown>{msg.text}</Markdown>
              </div>
            </div>
          </motion.div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-white p-4 rounded-2xl rounded-tl-none shadow-sm border border-amber-100 flex items-center gap-2 text-amber-600">
              <Loader2 className="w-4 h-4 animate-spin" />
              <span className="text-sm font-medium">Thinking...</span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Quick Actions */}
      {messages.length === 1 && (
        <div className="p-4 flex flex-wrap gap-2 justify-center bg-amber-100/50">
          {quickActions.map((action, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(action.prompt)}
              className="flex items-center gap-2 px-4 py-2 bg-white rounded-full text-sm font-medium text-amber-800 shadow-sm hover:bg-amber-50 transition-colors border border-amber-200"
            >
              <action.icon className="w-4 h-4 text-amber-500" />
              {action.label}
            </button>
          ))}
        </div>
      )}

      {/* Input Area */}
      <div className="p-4 bg-white border-t border-amber-100">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask me anything..."
            className="flex-1 p-4 bg-amber-50 border-2 border-amber-100 rounded-2xl focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-200 transition-all"
          />
          <button
            onClick={() => handleSend()}
            disabled={isLoading || !input.trim()}
            className="p-4 bg-amber-500 hover:bg-amber-600 text-white rounded-2xl transition-colors disabled:opacity-50 flex items-center justify-center"
          >
            <Send className="w-6 h-6" />
          </button>
        </div>
      </div>
    </div>
  );
}
