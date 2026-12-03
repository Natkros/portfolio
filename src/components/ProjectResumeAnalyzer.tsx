import React, { useState } from 'react';
import { FileCheck, Sparkles, Target, CheckCircle2, TrendingUp, Cpu, Award } from 'lucide-react';
import { sound } from '../utils/audio';

export const ProjectResumeAnalyzer: React.FC = () => {
  const [selectedRole, setSelectedRole] = useState<'ai-engineer' | 'cv-specialist' | 'backend-ml'>('ai-engineer');

  const roleScores = {
    'ai-engineer': {
      score: 96,
      matchGrade: 'TIER-1 EXCEPTIONAL',
      skills: ['PyTorch (Advanced)', 'RAG Pipelines', 'Vector DBs (FAISS)', 'Transformer NLP', 'FastAPI Microservices', 'Docker CI/CD'],
      atsVerdict: 'Full semantic alignment with Staff/Senior AI Systems specifications.',
    },
    'cv-specialist': {
      score: 93,
      matchGrade: 'STRONG MATCH',
      skills: ['CARLA Simulator', 'OpenCV & SLAM', 'YOLOv8 Object Detection', 'LiDAR Sensor Fusion', 'Edge GPU Inference'],
      atsVerdict: 'High spatial perception & autonomous robotics competency recognized.',
    },
    'backend-ml': {
      score: 91,
      matchGrade: 'STRONG MATCH',
      skills: ['Flask & FastAPI', 'C++ Low-level Runtimes', 'REST/gRPC Design', 'Async Architecture', 'Cloud Deployment'],
      atsVerdict: 'Robust systems engineering & high-throughput serving background.',
    },
  };

  const currentData = roleScores[selectedRole];

  const handleRoleSelect = (role: 'ai-engineer' | 'cv-specialist' | 'backend-ml') => {
    sound.playClick(800, 0.03);
    setSelectedRole(role);
  };

  return (
    <div className="bg-[#0A0A0C] border border-white/10 rounded-2xl p-6 sm:p-8 shadow-2xl font-mono">
      {/* Top Header */}
      <div className="flex flex-wrap justify-between items-center border-b border-white/10 pb-4 mb-6 gap-4">
        <div className="flex items-center space-x-3">
          <FileCheck className="w-5 h-5 text-[#E50914]" />
          <span className="text-xs text-white font-bold tracking-widest">
            RESUME_NLP_PARSER // ATS_SEMANTIC_MATCHER
          </span>
        </div>

        {/* Target Role Selector */}
        <div className="flex items-center space-x-1.5 bg-black/80 p-1 rounded-lg border border-white/10">
          <button
            onClick={() => handleRoleSelect('ai-engineer')}
            className={`text-[10px] px-3 py-1 rounded transition-colors cursor-pointer ${
              selectedRole === 'ai-engineer'
                ? 'bg-[#E50914] text-white font-bold'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            AI / ML ENGINEER
          </button>
          <button
            onClick={() => handleRoleSelect('cv-specialist')}
            className={`text-[10px] px-3 py-1 rounded transition-colors cursor-pointer ${
              selectedRole === 'cv-specialist'
                ? 'bg-[#E50914] text-white font-bold'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            COMPUTER VISION
          </button>
          <button
            onClick={() => handleRoleSelect('backend-ml')}
            className={`text-[10px] px-3 py-1 rounded transition-colors cursor-pointer ${
              selectedRole === 'backend-ml'
                ? 'bg-[#E50914] text-white font-bold'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            BACKEND & SYSTEMS
          </button>
        </div>
      </div>

      {/* Main Grid Visualizer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        
        {/* Left Column: Match Score Radar & Gauge (5 cols) */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center p-6 bg-black/80 rounded-xl border border-white/10 text-center">
          <span className="text-[10px] text-gray-500 uppercase tracking-widest mb-2">
            ATS REQUISITION COMPATIBILITY
          </span>

          {/* Large Circular Metric Score */}
          <div className="relative w-36 h-36 flex items-center justify-center my-4">
            <svg className="w-full h-full -rotate-90">
              <circle
                cx="72"
                cy="72"
                r="60"
                stroke="#1A1A1E"
                strokeWidth="10"
                fill="none"
              />
              <circle
                cx="72"
                cy="72"
                r="60"
                stroke="#E50914"
                strokeWidth="10"
                fill="none"
                strokeDasharray="377"
                strokeDashoffset={377 - (377 * currentData.score) / 100}
                strokeLinecap="round"
                className="transition-all duration-700 ease-out"
              />
            </svg>
            <div className="absolute flex flex-col items-center">
              <span className="font-bebas text-5xl text-white leading-none">
                {currentData.score}%
              </span>
              <span className="text-[9px] text-[#E50914] font-bold">MATCH</span>
            </div>
          </div>

          <div className="text-xs text-green-400 font-bold bg-green-950/40 border border-green-500/30 px-3 py-1 rounded-full mb-3">
            {currentData.matchGrade}
          </div>

          <p className="text-[11px] text-gray-400 leading-snug font-sans">
            {currentData.atsVerdict}
          </p>
        </div>

        {/* Right Column: Semantic Extraction Breakdown (7 cols) */}
        <div className="lg:col-span-7 flex flex-col space-y-4">
          <div className="text-[10px] text-gray-500 uppercase flex justify-between">
            <span>EXTRACTED SKILL ONTOLOGIES</span>
            <span className="text-[#E50914]">TF-IDF & BERT SIMILARITY</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {currentData.skills.map((skill) => (
              <div
                key={skill}
                className="flex items-center space-x-2 bg-[#121216] border border-white/10 p-2.5 rounded-lg text-xs text-gray-200"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-green-400 shrink-0" />
                <span className="font-semibold text-white">{skill}</span>
              </div>
            ))}
          </div>

          {/* Granular Pipeline Scores */}
          <div className="space-y-2 pt-2">
            <div className="text-[10px] text-gray-500">SAMPLE SCORES — ILLUSTRATIVE DEMO</div>
            <div>
              <div className="flex justify-between text-xs text-gray-300 mb-1">
                <span>Technical Keyword Density</span>
                <span className="text-[#E50914]">98%</span>
              </div>
              <div className="w-full h-1.5 bg-black rounded-full overflow-hidden">
                <div className="h-full bg-[#E50914] w-[98%]" />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs text-gray-300 mb-1">
                <span>Quantifiable Impact Metrics (STAR)</span>
                <span className="text-[#E50914]">94%</span>
              </div>
              <div className="w-full h-1.5 bg-black rounded-full overflow-hidden">
                <div className="h-full bg-[#E50914] w-[94%]" />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs text-gray-300 mb-1">
                <span>Formatting & Parser Readability</span>
                <span className="text-green-400">100%</span>
              </div>
              <div className="w-full h-1.5 bg-black rounded-full overflow-hidden">
                <div className="h-full bg-green-400 w-[100%]" />
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
