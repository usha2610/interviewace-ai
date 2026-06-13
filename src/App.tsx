/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { InterviewSetup } from "./components/InterviewSetup";
import { ChatInterface } from "./components/ChatInterface";
import { FeedbackDashboard } from "./components/FeedbackDashboard";
import { InterviewConfig } from "./lib/gemini";
import { motion, AnimatePresence } from "motion/react";
import { Brain, Sparkles, Terminal } from "lucide-react";

type AppState = "setup" | "interviewing" | "feedback";

export default function App() {
  const [state, setState] = useState<AppState>("setup");
  const [config, setConfig] = useState<InterviewConfig | null>(null);
  const [history, setHistory] = useState<{ role: string; text: string }[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Check if API key is missing in local environment or AI Studio
    const key = process.env.GEMINI_API_KEY || import.meta.env.VITE_GEMINI_API_KEY;
    if (!key) {
      setError("GEMINI_API_KEY_MISSING");
    }
  }, []);

  const handleStart = (newConfig: InterviewConfig) => {
    setConfig(newConfig);
    setState("interviewing");
  };

  const handleFinish = (finalHistory: { role: string; text: string }[]) => {
    setHistory(finalHistory);
    setState("feedback");
  };

  const handleRestart = () => {
    setState("setup");
    setConfig(null);
    setHistory([]);
  };

  return (
    <div className="min-h-screen bg-[#E4E3E0] text-[#141414] font-sans selection:bg-[#141414] selection:text-[#E4E3E0]">
      {/* Header */}
      <header className="border-b border-[#141414] p-4 flex justify-between items-center sticky top-0 bg-[#E4E3E0] z-50">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-[#141414] rounded-sm flex items-center justify-center">
            <Terminal className="text-[#E4E3E0] w-5 h-5" />
          </div>
          <h1 className="font-mono font-bold tracking-tighter text-xl uppercase">InterviewAce.v1</h1>
        </div>
        <div className="flex items-center gap-4 text-[10px] font-mono uppercase opacity-50 hidden sm:flex">
          <span>Status: Ready</span>
          <span>Engine: Gemini-3-Flash</span>
          <span>Region: Global</span>
        </div>
      </header>

      <main className="max-w-4xl mx-auto p-4 sm:p-8">
        {error === "GEMINI_API_KEY_MISSING" && (
          <div className="bg-red-50 border border-red-500 p-8 space-y-4 mb-8">
            <h2 className="text-2xl font-serif italic text-red-700">API Key Missing</h2>
            <p className="text-sm">The application cannot run locally without a Gemini API Key.</p>
            <div className="bg-white p-4 border border-red-200 font-mono text-xs space-y-2">
              <p>1. Create a <span className="font-bold">.env</span> file in your project root.</p>
              <p>2. Add: <span className="font-bold">VITE_GEMINI_API_KEY=your_key_here</span></p>
              <p>3. Restart your dev server (<span className="font-bold">npm run dev</span>).</p>
            </div>
            <a href="https://aistudio.google.com/app/apikey" target="_blank" className="inline-block text-xs underline uppercase font-bold">Get a key from AI Studio</a>
          </div>
        )}

        <AnimatePresence mode="wait">
          {!error && state === "setup" && (
            <motion.div
              key="setup"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <InterviewSetup onStart={handleStart} />
            </motion.div>
          )}

          {state === "interviewing" && config && (
            <motion.div
              key="interviewing"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              transition={{ duration: 0.4 }}
            >
              <ChatInterface config={config} onFinish={handleFinish} />
            </motion.div>
          )}

          {state === "feedback" && (
            <motion.div
              key="feedback"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <FeedbackDashboard history={history} onRestart={handleRestart} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer Decoration */}
      <footer className="fixed bottom-0 left-0 right-0 p-2 border-t border-[#141414] bg-[#E4E3E0] flex justify-between items-center text-[9px] font-mono opacity-30 pointer-events-none">
        <span>© 2026 INTERVIEWACE_SYSTEMS</span>
        <div className="flex gap-4">
          <span>LATENCY: 42MS</span>
          <span>UPTIME: 99.9%</span>
        </div>
      </footer>
    </div>
  );
}
