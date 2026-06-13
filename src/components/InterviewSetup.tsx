import { useState } from "react";
import { InterviewConfig } from "../lib/gemini";
import { Briefcase, Building2, Cpu, GraduationCap, ChevronRight } from "lucide-react";
import { cn } from "../lib/utils";

interface Props {
  onStart: (config: InterviewConfig) => void;
}

export function InterviewSetup({ onStart }: Props) {
  const [config, setConfig] = useState<InterviewConfig>({
    role: "Software Engineer",
    company: "Google",
    difficulty: "intermediate",
    type: "mixed",
  });

  const roles = [
    "Software Engineer",
    "Product Manager",
    "Data Scientist",
    "UX Designer",
    "Marketing Manager",
    "Sales Representative",
  ];

  const difficulties = [
    { id: "beginner", label: "Junior / Entry Level" },
    { id: "intermediate", label: "Mid-Level" },
    { id: "expert", label: "Senior / Lead" },
  ];

  const types = [
    { id: "behavioral", label: "Behavioral" },
    { id: "technical", label: "Technical" },
    { id: "mixed", label: "Mixed" },
  ];

  return (
    <div className="space-y-12">
      <div className="space-y-4">
        <h2 className="text-4xl font-serif italic tracking-tight">Initialize Interview Parameters</h2>
        <p className="text-sm text-[#141414]/60 font-mono">Configure the agent for your specific target role and company.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Role & Company */}
        <div className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] uppercase font-mono opacity-50 flex items-center gap-2">
              <Briefcase className="w-3 h-3" /> Target Role
            </label>
            <div className="relative">
              <input
                type="text"
                value={config.role}
                onChange={(e) => setConfig({ ...config, role: e.target.value })}
                className="w-full bg-transparent border-b border-[#141414] py-2 focus:outline-none focus:border-b-2 transition-all font-medium"
                placeholder="e.g. Senior Frontend Engineer"
              />
              <div className="mt-2 flex flex-wrap gap-2">
                {roles.slice(0, 3).map((r) => (
                  <button
                    key={r}
                    onClick={() => setConfig({ ...config, role: r })}
                    className="text-[9px] border border-[#141414]/20 px-2 py-1 hover:bg-[#141414] hover:text-[#E4E3E0] transition-colors"
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] uppercase font-mono opacity-50 flex items-center gap-2">
              <Building2 className="w-3 h-3" /> Target Company
            </label>
            <input
              type="text"
              value={config.company}
              onChange={(e) => setConfig({ ...config, company: e.target.value })}
              className="w-full bg-transparent border-b border-[#141414] py-2 focus:outline-none focus:border-b-2 transition-all font-medium"
              placeholder="e.g. Google, Meta, Startup"
            />
          </div>
        </div>

        {/* Difficulty & Type */}
        <div className="space-y-6">
          <div className="space-y-3">
            <label className="text-[10px] uppercase font-mono opacity-50 flex items-center gap-2">
              <GraduationCap className="w-3 h-3" /> Experience Level
            </label>
            <div className="grid grid-cols-1 gap-2">
              {difficulties.map((d) => (
                <button
                  key={d.id}
                  onClick={() => setConfig({ ...config, difficulty: d.id as any })}
                  className={cn(
                    "text-left px-4 py-3 border border-[#141414] transition-all flex justify-between items-center group",
                    config.difficulty === d.id ? "bg-[#141414] text-[#E4E3E0]" : "hover:bg-[#141414]/5"
                  )}
                >
                  <span className="text-sm font-medium">{d.label}</span>
                  <ChevronRight className={cn("w-4 h-4 transition-transform", config.difficulty === d.id ? "translate-x-1" : "opacity-0 group-hover:opacity-100")} />
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <label className="text-[10px] uppercase font-mono opacity-50 flex items-center gap-2">
              <Cpu className="w-3 h-3" /> Interview Focus
            </label>
            <div className="flex gap-2">
              {types.map((t) => (
                <button
                  key={t.id}
                  onClick={() => setConfig({ ...config, type: t.id as any })}
                  className={cn(
                    "flex-1 py-2 text-[10px] uppercase font-mono border border-[#141414] transition-all",
                    config.type === t.id ? "bg-[#141414] text-[#E4E3E0]" : "hover:bg-[#141414]/5"
                  )}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="pt-8 border-t border-[#141414]/10">
        <button
          onClick={() => onStart(config)}
          className="w-full bg-[#141414] text-[#E4E3E0] py-6 flex items-center justify-center gap-4 group hover:bg-[#141414]/90 transition-all"
        >
          <span className="text-xl font-serif italic">Begin Simulation</span>
          <ChevronRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
        </button>
        <p className="text-center mt-4 text-[9px] font-mono opacity-40 uppercase tracking-widest">
          Warning: AI simulation may be challenging. Maintain professional decorum.
        </p>
      </div>
    </div>
  );
}
