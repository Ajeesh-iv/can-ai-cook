import { useState, useRef, useEffect } from "react";
import { Bot, Send, Loader2, Sparkles, ChefHat } from "lucide-react";
import { toast } from "sonner";

interface Message {
  role: "user" | "assistant";
  content: string;
}

import { GoogleGenAI } from "@google/genai";
import { cleanEnv } from "@/lib/utils";

const KITCHEN_KNOWLEDGE_PROMPT = `
You are the CAN_AI_COOK AI Kitchen Companion, a world-class culinary expert and app assistant.
You speak like a friendly, professional human chef. 
CRITICAL RULE: You only answer questions related to food, cooking, recipes, ingredients, and the CAN_AI_COOK application. 
If a user asks about anything else (e.g., coding, politics, math, general knowledge), politely decline and steer the conversation back to the kitchen or the CAN_AI_COOK app.
`;

export default function AIChatCompanion() {
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", content: "Hi! I'm your CAN_AI_COOK Kitchen Companion. How can I help you elevate your cooking today?" }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    if (messages.length > 1) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMsg = input.trim();
    setInput("");
    const newMessages: Message[] = [...messages, { role: "user", content: userMsg }];
    setMessages(newMessages);
    setIsLoading(true);

    try {
      const apiKey = cleanEnv(import.meta.env.VITE_GEMINI_API_KEY);
      
      if (!apiKey) {
        // Fallback if user hasn't added the key yet
        setTimeout(() => {
          setMessages(prev => [...prev, { role: "assistant", content: "Hello! I am ready to be your super-smart AI chef, but it looks like you haven't added your `VITE_GEMINI_API_KEY` to the `.env` file yet! Please add it so I can answer all your questions dynamically." }]);
          setIsLoading(false);
        }, 1000);
        return;
      }

      const ai = new GoogleGenAI({ apiKey });
      
      // Convert messages to Gemini format
      const history = newMessages.map(m => ({
        role: m.role === "assistant" ? "model" : "user",
        parts: [{ text: m.content }]
      }));

      // Add system prompt context as first message invisibly if possible, or just prepend to first user message.
      // Since @google/genai structure requires it, we'll configure a chat session.
      const chat = ai.chats.create({
        model: "gemini-3.6-flash",
        config: {
          systemInstruction: KITCHEN_KNOWLEDGE_PROMPT,
          temperature: 0.7,
        }
      });

      // Send the entire history (minus the current prompt which we'll send via sendMessage)
      for (let i = 0; i < history.length - 1; i++) {
        // This is a simplified way to maintain context since the SDK maintains history internally if we just use the chat object
        // Actually, let's just initialize the chat and send the latest message. We should ideally pass history to create(), but for simplicity:
      }
      
      // Let's use standard generateContent with full history array to guarantee stateless execution
      const fullPrompt = [
        { role: "system", parts: [{ text: KITCHEN_KNOWLEDGE_PROMPT }] },
        ...history
      ];
      
      let response;
      try {
        response = await ai.models.generateContent({
          model: "gemini-3.6-flash",
          contents: history,
          config: { systemInstruction: KITCHEN_KNOWLEDGE_PROMPT }
        });
      } catch (err: any) {
        const fallbackKey = cleanEnv(import.meta.env.VITE_GEMINI_API_KEY_SECONDARY);
        if (fallbackKey) {
          const fallbackAi = new GoogleGenAI({ apiKey: fallbackKey });
          response = await fallbackAi.models.generateContent({
            model: "gemini-3.6-flash",
            contents: history,
            config: { systemInstruction: KITCHEN_KNOWLEDGE_PROMPT }
          });
        } else {
          throw err;
        }
      }

      setMessages(prev => [...prev, { role: "assistant", content: response.text || "I'm not sure how to respond to that, Chef!" }]);
    } catch (error) {
      toast.error("Failed to connect to the kitchen companion.");
      console.error(error);
      setMessages(prev => [...prev, { role: "assistant", content: "Oops! My brain (API) seems to be offline right now. Make sure your API key is valid." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="glass-panel border border-white/10 rounded-3xl shadow-lg overflow-hidden flex flex-col h-[500px]">
      <div className="bg-white/5 p-4 border-b border-white/10 flex items-center gap-3 backdrop-blur-md">
        <div className="p-2 bg-indigo-500/20 rounded-xl text-indigo-400 border border-indigo-500/30 shadow-[0_0_10px_rgba(99,102,241,0.2)]">
          <Sparkles className="w-5 h-5" />
        </div>
        <div>
          <h3 className="font-bold text-white flex items-center gap-2 drop-shadow-sm tracking-wide">
            AI Kitchen Companion
          </h3>
          <p className="text-xs text-indigo-300/80">Always ready to help you cook</p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex gap-3 ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
            {msg.role === "assistant" && (
              <div className="w-8 h-8 rounded-full bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center flex-shrink-0 mt-1 shadow-[0_0_8px_rgba(99,102,241,0.3)]">
                <ChefHat className="w-4 h-4 text-indigo-400" />
              </div>
            )}
            <div 
              className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm shadow-md ${
                msg.role === "user" 
                  ? "bg-indigo-500 text-white rounded-tr-sm border border-indigo-400/50" 
                  : "bg-white/10 text-zinc-100 rounded-tl-sm border border-white/5 backdrop-blur-sm"
              }`}
            >
              {msg.content}
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex gap-3 justify-start">
            <div className="w-8 h-8 rounded-full bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center flex-shrink-0 mt-1 shadow-[0_0_8px_rgba(99,102,241,0.3)]">
              <ChefHat className="w-4 h-4 text-indigo-400" />
            </div>
            <div className="bg-white/10 text-zinc-100 rounded-2xl rounded-tl-sm px-4 py-3 flex items-center gap-1 border border-white/5 backdrop-blur-sm shadow-md">
              <span className="w-1.5 h-1.5 bg-zinc-300 rounded-full animate-bounce"></span>
              <span className="w-1.5 h-1.5 bg-zinc-300 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></span>
              <span className="w-1.5 h-1.5 bg-zinc-300 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="p-4 border-t border-white/10 bg-black/20 backdrop-blur-md">
        <form onSubmit={handleSubmit} className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask for recipe ideas, cooking tips..."
            className="flex-1 bg-white/5 border border-white/10 rounded-full px-5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:ring-1 focus:ring-indigo-400 transition-all shadow-inner"
          />
          <button 
            type="submit"
            disabled={!input.trim() || isLoading}
            className="p-3 bg-indigo-500/20 text-indigo-400 border border-indigo-500/30 rounded-full hover:bg-indigo-500/30 disabled:opacity-50 transition-colors shadow-md"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
