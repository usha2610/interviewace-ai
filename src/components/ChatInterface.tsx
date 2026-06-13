import { useState, useEffect, useRef } from "react";
import { InterviewConfig, startInterview } from "../lib/gemini";
import { Send, User, Bot, Loader2, StopCircle, Terminal } from "lucide-react";
import { cn } from "../lib/utils";
import ReactMarkdown from "react-markdown";

interface Props {
  config: InterviewConfig;
  onFinish: (history: { role: string; text: string }[]) => void;
}

export function ChatInterface({ config, onFinish }: Props) {
  const [messages, setMessages] = useState<{ role: "user" | "model"; text: string }[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [chat, setChat] = useState<any>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    async function init() {
      setIsLoading(true);
      try {
        const newChat = await startInterview(config);
        setChat(newChat);
        const response = await newChat.sendMessage({ message: "Hello, I'm ready to start the interview." });
        setMessages([{ role: "model", text: response.text || "" }]);
      } catch (error) {
        console.error("Failed to start interview:", error);
      } finally {
        setIsLoading(false);
      }
    }
    init();
  }, [config]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || !chat || isLoading) return;

    const userMessage = input.trim();
    setInput("");
    setMessages((prev) => [...prev, { role: "user", text: userMessage }]);
    setIsLoading(true);

    try {
      const response = await chat.sendMessage({ message: userMessage });
      const botText = response.text || "";
      setMessages((prev) => [...prev, { role: "model", text: botText }]);

      // Check if interview concluded
      if (botText.toLowerCase().includes("get back to you") || botText.toLowerCase().includes("thank you for your time")) {
        setTimeout(() => onFinish([...messages, { role: "user", text: userMessage }, { role: "model", text: botText }]), 2000);
      }
    } catch (error) {
      console.error("Failed to send message:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[70vh] border border-[#141414] bg-white shadow-[8px_8px_0px_0px_rgba(20,20,20,1)]">
      {/* Chat Header */}
      <div className="border-b border-[#141414] p-3 flex justify-between items-center bg-[#141414] text-[#E4E3E0]">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
          <span className="text-[10px] font-mono uppercase tracking-widest">Live Simulation: {config.role} @ {config.company}</span>
        </div>
        <button
          onClick={() => onFinish(messages)}
          className="text-[10px] font-mono uppercase border border-[#E4E3E0]/30 px-2 py-1 hover:bg-[#E4E3E0] hover:text-[#141414] transition-colors flex items-center gap-1"
        >
          <StopCircle className="w-3 h-3" /> End Session
        </button>
      </div>

      {/* Messages Area */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-6 space-y-6 scroll-smooth bg-[#F9F9F7]"
      >
        {messages.map((m, i) => (
          <div
            key={i}
            className={cn(
              "flex gap-4 max-w-[85%]",
              m.role === "user" ? "ml-auto flex-row-reverse" : "mr-auto"
            )}
          >
            <div className={cn(
              "w-8 h-8 shrink-0 flex items-center justify-center border border-[#141414]",
              m.role === "user" ? "bg-[#141414] text-[#E4E3E0]" : "bg-white text-[#141414]"
            )}>
              {m.role === "user" ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
            </div>
            <div className={cn(
              "p-4 text-sm leading-relaxed",
              m.role === "user" ? "bg-[#141414] text-[#E4E3E0]" : "bg-white border border-[#141414]/10"
            )}>
              <div className="whitespace-pre-wrap">
                <ReactMarkdown>
                  {m.text}
                </ReactMarkdown>
              </div>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex gap-4 mr-auto">
            <div className="w-8 h-8 shrink-0 flex items-center justify-center border border-[#141414] bg-white text-[#141414]">
              <Loader2 className="w-4 h-4 animate-spin" />
            </div>
            <div className="p-4 bg-white border border-[#141414]/10 flex items-center gap-2">
              <span className="text-[10px] font-mono uppercase opacity-50">Interviewer is thinking...</span>
            </div>
          </div>
        )}
      </div>

      {/* Input Area */}
      <div className="border-t border-[#141414] p-4 bg-white">
        <div className="flex gap-2">
          <div className="flex-1 relative">
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-[#141414]/30">
              <Terminal className="w-4 h-4" />
            </div>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              placeholder="Type your response..."
              className="w-full pl-10 pr-4 py-3 bg-transparent border border-[#141414]/20 focus:border-[#141414] focus:outline-none transition-all font-medium"
            />
          </div>
          <button
            onClick={handleSend}
            disabled={isLoading || !input.trim()}
            className="bg-[#141414] text-[#E4E3E0] px-6 py-3 hover:bg-[#141414]/90 disabled:opacity-50 transition-all flex items-center gap-2"
          >
            <Send className="w-4 h-4" />
            <span className="text-[10px] font-mono uppercase font-bold">Send</span>
          </button>
        </div>
        <div className="mt-2 flex justify-between items-center text-[8px] font-mono opacity-40 uppercase">
          <span>Press Enter to send</span>
          <span>Interview Progress: {messages.length / 2} / 7 Questions</span>
        </div>
      </div>
    </div>
  );
}
