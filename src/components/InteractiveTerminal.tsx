import React, { useState, useEffect, useRef } from 'react';
import { Terminal as TerminalIcon, Sparkles, CornerDownLeft, X, Minimize2, Maximize2, ShieldCheck, User } from 'lucide-react';
import { sound } from '../utils/audio';
import kritarthPhoto from '../assets/images/kritarth_photo.png';

interface TerminalLine {
  type: 'system' | 'input' | 'output' | 'error';
  text: string;
  hasAvatar?: boolean;
}

export const InteractiveTerminal: React.FC = () => {
  const [inputVal, setInputVal] = useState('');
  const [lines, setLines] = useState<TerminalLine[]>([
    { type: 'system', text: '> initializing neural portfolio environment...' },
    { type: 'system', text: '> loading intelligence runtime v4.2 [RED_ENGINE_OK]...' },
    { type: 'system', text: '> loading 5 production systems...' },
    { type: 'system', text: '> system online. Type "whoami", "avatar", or "help".' },
  ]);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [lines]);

  const executeCommand = (cmdStr: string) => {
    const trimmed = cmdStr.trim().toLowerCase();
    if (!trimmed) return;

    sound.playTerminalBeep();
    const newLines: TerminalLine[] = [...lines, { type: 'input', text: `$ ${cmdStr}` }];

    switch (trimmed) {
      case 'whoami':
      case 'avatar':
      case 'photo':
      case 'face':
        newLines.push({
          type: 'output',
          text: 'KRITARTH SAXENA\nTitle: AI / ML Engineer & Computer Science Graduate\nSpecialization: Machine Learning, Computer Vision, NLP, RAG, Autonomous Systems\nLocation: India (Open to Global AI Roles)\nEmail: saxenakritarth0205@gmail.com\nStatus: 100% Operational // Ready for deployment',
          hasAvatar: true,
        });
        break;

      case 'capabilities':
      case 'skills':
        newLines.push({
          type: 'output',
          text: '• Machine Learning: scikit-learn, PyTorch, Statistical Modeling, XGBoost\n• Computer Vision: CARLA Simulator, OpenCV, YOLOv8, LiDAR SLAM\n• NLP & LLMs: Transformers, Prompt Engineering, Semantic Chunking, spaCy\n• RAG Systems: FAISS, ChromaDB, Vector Embeddings, Cosine Search\n• Backend & Cloud: FastAPI, Flask, Docker, AWS, Cloud Run, Git CI/CD\n• Low-Level Systems: C/C++, Lexical Analyzers, AST Parsers, 3AC IR',
        });
        break;

      case 'projects':
      case 'work':
        newLines.push({
          type: 'output',
          text: '1. AI Bug Analyzer (NLP AST error detection & automated fix synthesis)\n2. Autonomous Driving (CARLA simulator 60 FPS vision & path planner)\n3. RAG Intelligence (Grounded FAISS vector retrieval & knowledge engine)\n4. AI Resume Analyzer (NLP skill extraction & ATS score matcher)\n5. C Compiler (Full lexer, recursive AST parser & symbol table runtime)',
        });
        break;

      case 'contact':
        newLines.push({
          type: 'output',
          text: '• Email: saxenakritarth0205@gmail.com\n• GitHub: https://github.com/saxenakritarth0205\n• Status: Ready to engineer intelligent production systems.',
        });
        break;

      case 'status':
        newLines.push({
          type: 'output',
          text: '• Cluster: US-EAST / ASIA-SOUTH (Active)\n• Memory Latency: 1.2ms\n• CUDA GPU: Allocated (NVIDIA A100)\n• Integrity Check: 100% PASS',
        });
        break;

      case 'clear':
        setLines([]);
        setInputVal('');
        return;

      case 'help':
        newLines.push({
          type: 'output',
          text: 'Available CLI commands:\n  whoami        - Print identity & biometric dossier\n  avatar        - Display engineer portrait & telemetry\n  capabilities  - List AI/ML & systems skill graph\n  projects      - List active production architectures\n  status        - Check computational node status\n  contact       - Get direct contact channels\n  clear         - Clear terminal display\n  help          - Show this menu',
        });
        break;

      default:
        newLines.push({
          type: 'error',
          text: `Command not recognized: "${cmdStr}". Type "help" for a list of commands.`,
        });
        break;
    }

    setLines(newLines);
    setInputVal('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      executeCommand(inputVal);
    }
  };

  return (
    <section
      id="terminal-section"
      className="relative min-h-screen w-full bg-[#050505] text-white py-24 sm:py-32 px-4 sm:px-8 md:px-12 border-b border-white/10 flex flex-col justify-between overflow-hidden font-mono"
    >
      {/* Top Metadata */}
      <div className="flex justify-between items-center border-b border-white/10 pb-4 mb-8">
        <div className="flex items-center space-x-3">
          <TerminalIcon className="w-4 h-4 text-[#E50914]" />
          <span className="text-xs font-bold text-white tracking-widest">
            INTERACTIVE SHELL // CLI_ENVIRONMENT
          </span>
        </div>
        <div className="text-xs text-[#E50914]">KRITARTH@AI-LAB:~$</div>
      </div>

      {/* Terminal Window Frame */}
      <div className="bg-[#0A0A0C] border border-[#E50914]/40 rounded-2xl shadow-2xl overflow-hidden my-auto max-w-4xl w-full mx-auto flex flex-col min-h-[480px]">
        {/* Terminal Header Bar */}
        <div className="bg-[#121216] px-4 py-3 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 rounded-full bg-red-500" />
            <div className="w-3 h-3 rounded-full bg-yellow-500" />
            <div className="w-3 h-3 rounded-full bg-green-500" />
            <span className="text-xs text-gray-300 ml-2 font-semibold">
              kritarth_saxena_interactive_shell (bash)
            </span>
          </div>
          <div className="text-[10px] text-gray-500">TTY_01 • 80x24</div>
        </div>

        {/* Terminal Body Logs */}
        <div className="p-6 flex-1 overflow-y-auto space-y-3 text-xs sm:text-sm">
          {lines.map((line, idx) => (
            <div key={idx} className="leading-relaxed">
              {line.type === 'system' && (
                <div className="text-gray-500">{line.text}</div>
              )}
              {line.type === 'input' && (
                <div className="text-[#E50914] font-bold">{line.text}</div>
              )}
              {line.type === 'output' && (
                <div className="space-y-3 mt-1">
                  {line.hasAvatar && (
                    <div className="flex items-center space-x-4 p-3 bg-white/5 border border-[#E50914]/40 rounded-xl max-w-lg shadow-[0_0_20px_rgba(229,9,20,0.2)]">
                      <div className="relative w-16 h-16 rounded-xl border border-[#E50914] overflow-hidden shrink-0">
                        <img
                          src={kritarthPhoto}
                          alt="Kritarth Saxena"
                          className="w-full h-full object-cover object-top"
                        />
                        <div className="absolute bottom-0 inset-x-0 bg-[#E50914] text-[7px] text-white text-center font-bold">
                          VERIFIED
                        </div>
                      </div>
                      <div className="font-mono text-xs space-y-0.5">
                        <div className="text-white font-bold flex items-center space-x-1">
                          <span>KRITARTH SAXENA</span>
                          <ShieldCheck className="w-3.5 h-3.5 text-green-400" />
                        </div>
                        <div className="text-[#E50914] text-[10px]">AI / ML ENGINEER • CS GRADUATE</div>
                        <div className="text-gray-400 text-[10px]">STATUS: 100% OPERATIONAL // READY</div>
                      </div>
                    </div>
                  )}
                  <pre className="text-gray-200 whitespace-pre-wrap font-mono pl-3 border-l-2 border-[#E50914]/40">
                    {line.text}
                  </pre>
                </div>
              )}
              {line.type === 'error' && (
                <div className="text-red-400 pl-3 border-l-2 border-red-500 mt-1">
                  {line.text}
                </div>
              )}
            </div>
          ))}
          <div ref={bottomRef} />
        </div>

        {/* Command Suggestions Pills */}
        <div className="px-6 py-2 bg-black/40 border-t border-white/5 flex flex-wrap gap-2 text-[10px]">
          <span className="text-gray-500 uppercase self-center mr-1">QUICK CMDS:</span>
          {['whoami', 'avatar', 'capabilities', 'projects', 'status', 'contact', 'help', 'clear'].map(
            (cmd) => (
              <button
                key={cmd}
                onClick={() => executeCommand(cmd)}
                className="bg-white/5 hover:bg-[#E50914]/20 border border-white/10 hover:border-[#E50914] text-gray-300 hover:text-white px-2.5 py-1 rounded transition-colors cursor-pointer"
              >
                ${cmd}
              </button>
            )
          )}
        </div>

        {/* Terminal Input Prompt */}
        <div className="bg-[#121216] px-6 py-3 border-t border-white/10 flex items-center space-x-3">
          <span className="text-[#E50914] font-bold text-sm">$</span>
          <input
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type a command (e.g. 'whoami', 'capabilities', 'projects')..."
            className="flex-1 bg-transparent border-none text-white text-xs sm:text-sm focus:outline-none placeholder-gray-600 font-mono"
            autoFocus
          />
          <button
            onClick={() => executeCommand(inputVal)}
            className="text-gray-400 hover:text-white cursor-pointer"
          >
            <CornerDownLeft className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="mt-8 pt-4 border-t border-white/10 flex justify-between items-center text-xs text-gray-500">
        <span>SESSION: ENCRYPTED_SSH_ED25519</span>
        <span className="text-green-400">● 100% OPERATIONAL</span>
      </div>
    </section>
  );
};
