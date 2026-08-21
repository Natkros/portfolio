import React, { useState } from 'react';
import { Play, Check, AlertCircle, Sparkles, Terminal, Code2, ShieldAlert, Cpu } from 'lucide-react';
import { sound } from '../utils/audio';

export const ProjectBugAnalyzer: React.FC = () => {
  const [analyzing, setAnalyzing] = useState(false);
  const [fixApplied, setFixApplied] = useState(false);
  const [selectedSnippet, setSelectedSnippet] = useState<'gradient' | 'tensor' | 'async'>('gradient');

  const snippets = {
    gradient: {
      title: 'PyTorch Gradient Zeroing Defect',
      badCode: `def train_step(model, optimizer, batch):
    loss = model(batch.inputs, batch.targets)
    loss.backward()
    # CRITICAL BUG: Missing optimizer.zero_grad()
    # Results in compounding stale gradient accumulation
    optimizer.step()
    return loss.item()`,
      fixedCode: `def train_step(model, optimizer, batch):
    optimizer.zero_grad() # FIXED: Cleared stale gradients
    loss = model(batch.inputs, batch.targets)
    loss.backward()
    torch.nn.utils.clip_grad_norm_(model.parameters(), max_norm=1.0)
    optimizer.step()
    return loss.item()`,
      analysis: 'Compound gradient contamination detected in PyTorch training loop. Gradients accumulate across batches, causing NaN explosion.',
      confidence: 99.4,
    },
    tensor: {
      title: 'CUDA Tensor Dimension Mismatch',
      badCode: `def compute_attention(Q, K, V):
    # BUG: Transpose dimension mismatch on multi-head batch
    scores = torch.matmul(Q, K) / math.sqrt(d_k)
    return torch.matmul(F.softmax(scores, dim=-1), V)`,
      fixedCode: `def compute_attention(Q, K, V):
    # FIXED: Transposed last two dimensions for correct matrix product
    scores = torch.matmul(Q, K.transpose(-2, -1)) / math.sqrt(d_k)
    return torch.matmul(F.softmax(scores, dim=-1), V)`,
      analysis: 'Incompatible matrix inner dimension in scaled dot-product attention calculation. Expected (B, H, S, d_k) x (B, H, d_k, S).',
      confidence: 98.7,
    },
    async: {
      title: 'FastAPI Concurrency Lock Contention',
      badCode: `@app.post("/predict")
def predict_sync(payload: RequestPayload):
    # BUG: Blocking inference inside main event loop
    result = heavy_ml_inference(payload.data)
    return {"pred": result}`,
      fixedCode: `@app.post("/predict")
async def predict_async(payload: RequestPayload):
    # FIXED: Offloaded heavy inference to non-blocking worker threadpool
    result = await asyncio.to_thread(heavy_ml_inference, payload.data)
    return {"pred": result}`,
      analysis: 'Blocking synchronous CPU/GPU call halts the asynchronous event loop, increasing P99 latency by 850%.',
      confidence: 97.9,
    },
  };

  const currentSnippet = snippets[selectedSnippet];

  const handleAnalyze = () => {
    sound.playTerminalBeep();
    setAnalyzing(true);
    setFixApplied(false);
    setTimeout(() => {
      sound.playClick(1000, 0.04);
      setAnalyzing(false);
    }, 700);
  };

  const handleApplyFix = () => {
    sound.playPulseSound();
    setFixApplied(true);
  };

  const handleSnippetChange = (key: 'gradient' | 'tensor' | 'async') => {
    sound.playClick(800, 0.02);
    setSelectedSnippet(key);
    setFixApplied(false);
  };

  return (
    <div className="bg-[#0A0A0C] border border-white/10 rounded-2xl p-6 sm:p-8 shadow-2xl font-mono">
      {/* Top Header */}
      <div className="flex flex-wrap justify-between items-center border-b border-white/10 pb-4 mb-6 gap-4">
        <div className="flex items-center space-x-3">
          <Terminal className="w-5 h-5 text-[#E50914]" />
          <span className="text-xs text-white font-bold tracking-widest">
            AI_BUG_ANALYZER // AST_PARSER_V2
          </span>
          <span className="text-[10px] bg-white/5 border border-white/10 text-gray-400 px-2 py-0.5 rounded">
            99.4% FIX SYNTHESIS ACCURACY
          </span>
        </div>

        {/* Snippet Selector */}
        <div className="flex items-center space-x-1.5 bg-black/80 p-1 rounded-lg border border-white/10">
          {(['gradient', 'tensor', 'async'] as const).map((key) => (
            <button
              key={key}
              onClick={() => handleSnippetChange(key)}
              className={`text-[10px] uppercase px-3 py-1 rounded transition-colors cursor-pointer ${
                selectedSnippet === key
                  ? 'bg-[#E50914] text-white font-bold'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              {key}
            </button>
          ))}
        </div>
      </div>

      {/* Code Inspection Windows */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
        {/* Left: Input Code */}
        <div className="bg-black rounded-xl p-4 border border-white/10 relative">
          <div className="flex justify-between items-center text-[10px] text-gray-500 pb-2 border-b border-white/10 mb-3">
            <span>INPUT_CODE_BUFFER</span>
            <span className="text-red-400 flex items-center">
              <ShieldAlert className="w-3 h-3 mr-1" /> DEFECT DETECTED
            </span>
          </div>
          <pre className="text-xs text-gray-300 leading-relaxed overflow-x-auto min-h-[160px]">
            <code>{currentSnippet.badCode}</code>
          </pre>
          <button
            onClick={handleAnalyze}
            disabled={analyzing}
            className="w-full mt-4 flex items-center justify-center space-x-2 bg-[#E50914] hover:bg-[#FF2E36] text-white py-2.5 rounded-lg text-xs font-bold transition-all shadow-[0_0_15px_rgba(229,9,20,0.4)] cursor-pointer disabled:opacity-50"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>{analyzing ? 'PARSING AST GRAPH...' : 'EXECUTE AST REASONING'}</span>
          </button>
        </div>

        {/* Right: AI Synthesized Patch */}
        <div className="bg-black rounded-xl p-4 border border-white/10 relative">
          <div className="flex justify-between items-center text-[10px] text-gray-500 pb-2 border-b border-white/10 mb-3">
            <span>SYNTHESIZED_PATCH_OUTPUT</span>
            <span className="text-green-400 font-bold">
              {currentSnippet.confidence}% CONFIDENCE
            </span>
          </div>

          <div className="min-h-[160px]">
            {fixApplied ? (
              <pre className="text-xs text-green-400 leading-relaxed overflow-x-auto">
                <code>{currentSnippet.fixedCode}</code>
              </pre>
            ) : (
              <div className="space-y-3">
                <div className="bg-red-950/30 border border-red-500/30 p-3 rounded-lg text-xs text-red-200">
                  <span className="font-bold text-[#E50914] block text-[10px] uppercase mb-1">
                    DEFECT ROOT CAUSE:
                  </span>
                  {currentSnippet.analysis}
                </div>
                <p className="text-xs text-gray-400">
                  Click 'Apply Synthesized Patch' to replace the defective AST node with the deterministic fix.
                </p>
              </div>
            )}
          </div>

          <button
            onClick={handleApplyFix}
            disabled={fixApplied}
            className="w-full mt-4 flex items-center justify-center space-x-2 bg-white/10 hover:bg-white/20 text-white py-2.5 rounded-lg text-xs font-bold border border-white/20 transition-all cursor-pointer disabled:opacity-50"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#E50914]" />
            <span>{fixApplied ? 'PATCH APPLIED TO REPO' : 'APPLY SYNTHESIZED PATCH'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
