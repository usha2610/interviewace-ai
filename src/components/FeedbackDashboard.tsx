import { useState, useEffect } from "react";
import { getFeedback } from "../lib/gemini";
import { CheckCircle2, AlertCircle, Sparkles, RotateCcw, Award, LayoutGrid, ListTodo } from "lucide-react";
import { cn } from "../lib/utils";
import { motion } from "motion/react";

interface Props {
  history: { role: string; text: string }[];
  onRestart: () => void;
}

export function FeedbackDashboard({ history, onRestart }: Props) {
  const [feedback, setFeedback] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function init() {
      setIsLoading(true);
      try {
        const data = await getFeedback(history);
        setFeedback(data);
      } catch (error) {
        console.error("Failed to get feedback:", error);
      } finally {
        setIsLoading(false);
      }
    }
    init();
  }, [history]);

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-24 space-y-8">
        <div className="relative">
          <div className="w-24 h-24 border-4 border-[#141414]/10 rounded-full animate-spin border-t-[#141414]" />
          <div className="absolute inset-0 flex items-center justify-center">
            <Sparkles className="w-8 h-8 text-[#141414] animate-pulse" />
          </div>
        </div>
        <div className="text-center space-y-2">
          <h3 className="text-2xl font-serif italic tracking-tight">Analyzing Performance</h3>
          <p className="text-[10px] font-mono uppercase opacity-50">Gemini-3-Flash is reviewing your responses...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-12">
      {/* Score Header */}
      <div className="flex flex-col md:flex-row gap-8 items-center border-b border-[#141414] pb-12">
        <div className="relative w-48 h-48 flex items-center justify-center">
          <svg className="w-full h-full transform -rotate-90">
            <circle
              cx="96"
              cy="96"
              r="88"
              stroke="currentColor"
              strokeWidth="12"
              fill="transparent"
              className="text-[#141414]/10"
            />
            <circle
              cx="96"
              cy="96"
              r="88"
              stroke="currentColor"
              strokeWidth="12"
              fill="transparent"
              strokeDasharray={552.9}
              strokeDashoffset={552.9 - (552.9 * feedback.overallScore) / 100}
              className="text-[#141414] transition-all duration-1000 ease-out"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-5xl font-mono font-bold tracking-tighter">{feedback.overallScore}</span>
            <span className="text-[10px] font-mono uppercase opacity-50">Score</span>
          </div>
        </div>
        <div className="flex-1 space-y-4 text-center md:text-left">
          <h2 className="text-4xl font-serif italic tracking-tight">Simulation Complete</h2>
          <p className="text-sm leading-relaxed text-[#141414]/80">{feedback.summary}</p>
          <div className="flex flex-wrap gap-2 justify-center md:justify-start">
            <div className="flex items-center gap-2 px-3 py-1 bg-[#141414] text-[#E4E3E0] text-[10px] font-mono uppercase">
              <Award className="w-3 h-3" /> {feedback.overallScore > 80 ? "Elite" : feedback.overallScore > 60 ? "Proficient" : "Developing"}
            </div>
          </div>
        </div>
      </div>

      {/* Strengths & Weaknesses */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <h3 className="text-[10px] font-mono uppercase opacity-50 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-green-600" /> Key Strengths
          </h3>
          <div className="space-y-3">
            {feedback.strengths.map((s: string, i: number) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="p-4 border border-[#141414]/10 bg-white flex gap-4 items-start"
              >
                <div className="w-1 h-full bg-green-600 shrink-0" />
                <span className="text-sm font-medium">{s}</span>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <h3 className="text-[10px] font-mono uppercase opacity-50 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-amber-600" /> Areas for Improvement
          </h3>
          <div className="space-y-3">
            {feedback.areasForImprovement.map((a: string, i: number) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="p-4 border border-[#141414]/10 bg-white flex gap-4 items-start"
              >
                <div className="w-1 h-full bg-amber-600 shrink-0" />
                <span className="text-sm font-medium">{a}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Better Responses */}
      <div className="space-y-8">
        <h3 className="text-[10px] font-mono uppercase opacity-50 flex items-center gap-2">
          <ListTodo className="w-4 h-4" /> Recommended Refinements
        </h3>
        <div className="space-y-4">
          {feedback.sampleBetterResponses.map((r: any, i: number) => (
            <div key={i} className="border border-[#141414] bg-white overflow-hidden">
              <div className="p-4 bg-[#141414] text-[#E4E3E0] text-[10px] font-mono uppercase">
                Question: {r.question}
              </div>
              <div className="p-6 text-sm leading-relaxed italic text-[#141414]/70">
                "{r.suggestion}"
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Restart */}
      <div className="pt-12 border-t border-[#141414]/10 flex justify-center">
        <button
          onClick={onRestart}
          className="flex items-center gap-3 px-8 py-4 bg-[#141414] text-[#E4E3E0] hover:bg-[#141414]/90 transition-all group"
        >
          <RotateCcw className="w-5 h-5 group-hover:rotate-180 transition-transform duration-500" />
          <span className="font-mono text-[10px] uppercase font-bold">New Simulation</span>
        </button>
      </div>
    </div>
  );
}
