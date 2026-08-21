import React, { useState } from 'react';
import { Terminal, Binary, GitBranch, Cpu, Database, Play, CheckCircle } from 'lucide-react';
import { sound } from '../utils/audio';

export const ProjectCompiler: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'tokens' | 'ast' | 'symbol' | 'ir'>('ast');
  const [isCompiling, setIsCompiling] = useState(false);

  const sampleSource = `int compute_gradient(int x, int lr) {
    int delta = x * 2;
    int step = delta / lr;
    return x - step;
}`;

  const triggerCompile = () => {
    sound.playTerminalBeep();
    setIsCompiling(true);
    setTimeout(() => {
      sound.playClick(1000, 0.04);
      setIsCompiling(false);
    }, 500);
  };

  const handleTabChange = (tab: 'tokens' | 'ast' | 'symbol' | 'ir') => {
    sound.playClick(850, 0.03);
    setActiveTab(tab);
  };

  return (
    <div className="bg-[#0A0A0C] border border-white/10 rounded-2xl p-6 sm:p-8 shadow-2xl font-mono">
      {/* Top Header */}
      <div className="flex flex-wrap justify-between items-center border-b border-white/10 pb-4 mb-6 gap-4">
        <div className="flex items-center space-x-3">
          <Terminal className="w-5 h-5 text-[#E50914]" />
          <span className="text-xs text-white font-bold tracking-widest">
            C_COMPILER_VM // LOW_LEVEL_ENGINEERING
          </span>
          <span className="text-[10px] text-gray-400 bg-white/5 px-2 py-0.5 rounded border border-white/10">
            DFA_LEXER • RECURSIVE_DESCENT_AST
          </span>
        </div>

        <button
          onClick={triggerCompile}
          disabled={isCompiling}
          className="flex items-center space-x-2 text-xs bg-white/10 hover:bg-white/20 text-white px-3.5 py-1.5 rounded-lg border border-white/20 transition-all cursor-pointer disabled:opacity-50"
        >
          <Play className="w-3.5 h-3.5 fill-current" />
          <span>{isCompiling ? 'PARSING GRAMMAR...' : 'RE-COMPILE GRAMMAR'}</span>
        </button>
      </div>

      {/* Compiler Stages Nav Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-6 text-xs">
        <button
          onClick={() => handleTabChange('tokens')}
          className={`py-2 px-3 rounded-lg border text-left transition-all cursor-pointer ${
            activeTab === 'tokens'
              ? 'bg-[#E50914]/20 border-[#E50914] text-white font-bold'
              : 'bg-black/40 border-white/10 text-gray-400 hover:text-white'
          }`}
        >
          <div className="text-[9px] text-gray-500">STAGE 01</div>
          <div className="font-semibold">TOKEN STREAM</div>
        </button>

        <button
          onClick={() => handleTabChange('ast')}
          className={`py-2 px-3 rounded-lg border text-left transition-all cursor-pointer ${
            activeTab === 'ast'
              ? 'bg-[#E50914]/20 border-[#E50914] text-white font-bold'
              : 'bg-black/40 border-white/10 text-gray-400 hover:text-white'
          }`}
        >
          <div className="text-[9px] text-gray-500">STAGE 02</div>
          <div className="font-semibold">SYNTAX TREE (AST)</div>
        </button>

        <button
          onClick={() => handleTabChange('symbol')}
          className={`py-2 px-3 rounded-lg border text-left transition-all cursor-pointer ${
            activeTab === 'symbol'
              ? 'bg-[#E50914]/20 border-[#E50914] text-white font-bold'
              : 'bg-black/40 border-white/10 text-gray-400 hover:text-white'
          }`}
        >
          <div className="text-[9px] text-gray-500">STAGE 03</div>
          <div className="font-semibold">SYMBOL TABLE</div>
        </button>

        <button
          onClick={() => handleTabChange('ir')}
          className={`py-2 px-3 rounded-lg border text-left transition-all cursor-pointer ${
            activeTab === 'ir'
              ? 'bg-[#E50914]/20 border-[#E50914] text-white font-bold'
              : 'bg-black/40 border-white/10 text-gray-400 hover:text-white'
          }`}
        >
          <div className="text-[9px] text-gray-500">STAGE 04</div>
          <div className="font-semibold">INTERMEDIATE CODE</div>
        </button>
      </div>

      {/* Compiler Inspection Window */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left: Input C Source Code (5 cols) */}
        <div className="lg:col-span-5 bg-black rounded-xl p-4 border border-white/10">
          <div className="flex justify-between items-center text-gray-500 text-[10px] pb-2 border-b border-white/10 mb-3">
            <span>INPUT_SOURCE.c</span>
            <span className="text-green-400">● SYNTAX VALID</span>
          </div>
          <pre className="text-xs text-gray-300 leading-relaxed overflow-x-auto">
            <code>{sampleSource}</code>
          </pre>
          <div className="mt-4 pt-3 border-t border-white/10 text-[10px] text-gray-500">
            Grammar: Context-Free LL(1) with operator precedence parsing.
          </div>
        </div>

        {/* Right: Compiled Representation Output (7 cols) */}
        <div className="lg:col-span-7 bg-black rounded-xl p-4 border border-white/10 min-h-[220px]">
          {activeTab === 'tokens' && (
            <div>
              <div className="text-[10px] text-gray-500 pb-2 border-b border-white/10 mb-3 flex justify-between">
                <span>DFA TOKENIZER OUTPUT</span>
                <span>18 TOKENS</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
                {[
                  ['KEYWORD', 'int'],
                  ['IDENTIFIER', 'compute_gradient'],
                  ['LPAREN', '('],
                  ['KEYWORD', 'int'],
                  ['IDENTIFIER', 'x'],
                  ['COMMA', ','],
                  ['KEYWORD', 'int'],
                  ['IDENTIFIER', 'lr'],
                  ['RPAREN', ')'],
                  ['LBRACE', '{'],
                  ['IDENTIFIER', 'delta'],
                  ['ASSIGN', '='],
                  ['OP_MUL', '*'],
                  ['NUMBER', '2'],
                  ['SEMICOLON', ';'],
                ].map(([type, val], i) => (
                  <div key={i} className="bg-[#141418] p-2 rounded border border-white/5 text-[11px]">
                    <span className="text-[#E50914] block text-[9px]">{type}</span>
                    <span className="text-white font-mono">{val}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'ast' && (
            <div>
              <div className="text-[10px] text-gray-500 pb-2 border-b border-white/10 mb-3 flex justify-between">
                <span>ABSTRACT SYNTAX TREE (AST HIERARCHY)</span>
                <span className="text-green-400">PARSED 0 ERRORS</span>
              </div>
              <pre className="text-xs text-[#E50914] leading-relaxed">
{`FunctionDecl: compute_gradient (returnType: int)
├── Params: [x: int, lr: int]
└── CompoundStmt:
    ├── VarDecl: delta = BinaryOp(*)
    │   ├── Identifier: x
    │   └── Literal: 2
    ├── VarDecl: step = BinaryOp(/)
    │   ├── Identifier: delta
    │   └── Identifier: lr
    └── ReturnStmt: BinaryOp(-)
        ├── Identifier: x
        └── Identifier: step`}
              </pre>
            </div>
          )}

          {activeTab === 'symbol' && (
            <div>
              <div className="text-[10px] text-gray-500 pb-2 border-b border-white/10 mb-3 flex justify-between">
                <span>SCOPED SYMBOL TABLE & MEMORY OFFSETS</span>
                <span>SCOPE_ID: LOCAL_0</span>
              </div>
              <table className="w-full text-xs text-left">
                <thead>
                  <tr className="text-gray-500 border-b border-white/10 text-[10px]">
                    <th className="pb-2">IDENTIFIER</th>
                    <th className="pb-2">TYPE</th>
                    <th className="pb-2">SCOPE</th>
                    <th className="pb-2">OFFSET</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-gray-300">
                  <tr>
                    <td className="py-1.5 text-white font-bold">x</td>
                    <td className="py-1.5 text-[#E50914]">int (4 bytes)</td>
                    <td className="py-1.5">PARAM</td>
                    <td className="py-1.5 text-green-400">[ebp + 8]</td>
                  </tr>
                  <tr>
                    <td className="py-1.5 text-white font-bold">lr</td>
                    <td className="py-1.5 text-[#E50914]">int (4 bytes)</td>
                    <td className="py-1.5">PARAM</td>
                    <td className="py-1.5 text-green-400">[ebp + 12]</td>
                  </tr>
                  <tr>
                    <td className="py-1.5 text-white font-bold">delta</td>
                    <td className="py-1.5 text-[#E50914]">int (4 bytes)</td>
                    <td className="py-1.5">LOCAL</td>
                    <td className="py-1.5 text-green-400">[ebp - 4]</td>
                  </tr>
                  <tr>
                    <td className="py-1.5 text-white font-bold">step</td>
                    <td className="py-1.5 text-[#E50914]">int (4 bytes)</td>
                    <td className="py-1.5">LOCAL</td>
                    <td className="py-1.5 text-green-400">[ebp - 8]</td>
                  </tr>
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 'ir' && (
            <div>
              <div className="text-[10px] text-gray-500 pb-2 border-b border-white/10 mb-3 flex justify-between">
                <span>THREE-ADDRESS INTERMEDIATE CODE (3AC)</span>
                <span className="text-white">OPTIMIZED</span>
              </div>
              <pre className="text-xs text-green-400 leading-relaxed">
{`FUNC @compute_gradient:
  t0 = x * 2
  delta = t0
  t1 = delta / lr
  step = t1
  t2 = x - step
  RET t2
END FUNC`}
              </pre>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
