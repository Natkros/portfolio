import React, { useState, useRef, useEffect } from 'react';
import { Search, Sparkles, Database, FileText, CheckCircle2, ChevronRight, Zap, ArrowRight, Layers, Cpu, Brain } from 'lucide-react';
import { sound } from '../utils/audio';
import { useScrollCamera, useSectionProgress } from '../context/ScrollCameraContext';

export const ProjectRagDemo: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { progress } = useSectionProgress(containerRef);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [query, setQuery] = useState('How does Kritarth optimize autonomous perception for edge GPUs?');
  const [retrieving, setRetrieving] = useState(false);
  const [retrieved, setRetrieved] = useState(true);

  // Section 15: "RAG" moves LEFT, "INTELLIGENCE" moves RIGHT, then split
  const ragShiftX = (0.5 - progress) * -80;
  const intelShiftX = (0.5 - progress) * 80;

  // 3D Physical Particle Pipeline Canvas (Section 16)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let time = 0;

    const nodes = [
      { label: 'QUERY', x: 0.1, y: 0.5 },
      { label: '768-D EMBED', x: 0.25, y: 0.5 },
      { label: 'VECTOR DB', x: 0.45, y: 0.5 },
      { label: 'TOP-K DOCS', x: 0.65, y: 0.5 },
      { label: 'GROUNDED LLM', x: 0.85, y: 0.5 },
    ];

    const render = () => {
      time += 0.03;
      const w = (canvas.width = canvas.parentElement?.clientWidth || 700);
      const h = (canvas.height = 140);

      ctx.clearRect(0, 0, w, h);

      // Connecting lines
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
      ctx.lineWidth = 2;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(w * nodes[0].x, h * nodes[0].y);
      for (let i = 1; i < nodes.length; i++) {
        ctx.lineTo(w * nodes[i].x, h * nodes[i].y);
      }
      ctx.stroke();
      ctx.setLineDash([]);

      // Particles travelling along pipeline
      const pCount = 5;
      for (let p = 0; p < pCount; p++) {
        const pProgress = (time * 0.4 + p / pCount) % 1;
        const totalSegs = nodes.length - 1;
        const segIdx = Math.floor(pProgress * totalSegs);
        const segFrac = (pProgress * totalSegs) % 1;

        if (segIdx < totalSegs) {
          const n1 = nodes[segIdx];
          const n2 = nodes[segIdx + 1];
          const px = w * (n1.x + (n2.x - n1.x) * segFrac);
          const py = h * (n1.y + (n2.y - n1.y) * segFrac);

          ctx.beginPath();
          ctx.arc(px, py, 4, 0, Math.PI * 2);
          ctx.fillStyle = '#E50914';
          ctx.shadowColor = '#E50914';
          ctx.shadowBlur = 12;
          ctx.fill();
        }
      }

      // Nodes
      nodes.forEach((n, idx) => {
        const nx = w * n.x;
        const ny = h * n.y;

        ctx.beginPath();
        ctx.arc(nx, ny, idx === 2 ? 14 : 10, 0, Math.PI * 2);
        ctx.fillStyle = idx === 2 ? '#E50914' : '#050505';
        ctx.strokeStyle = idx === 2 ? '#FFFFFF' : '#E50914';
        ctx.lineWidth = 2;
        ctx.fill();
        ctx.stroke();

        ctx.font = 'bold 9px monospace';
        ctx.fillStyle = '#FFFFFF';
        ctx.textAlign = 'center';
        ctx.fillText(n.label, nx, ny + 24);
      });

      animId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animId);
  }, []);

  const mockDocs = [
    { id: 'DOC 01', z: 30, title: 'CARLA_TensorRT_Optimization.pdf', score: '0.96' },
    { id: 'DOC 02', z: 15, title: 'Sensor_Fusion_LiDAR_Kinematics.docx', score: '0.92' },
    { id: 'DOC 03', z: 0, title: 'System_Latency_SLA_Benchmarks.md', score: '0.88' },
    { id: 'DOC 04', z: -15, title: 'Recursive_AST_Scoping_Grammars.c', score: '0.84' },
    { id: 'DOC 05', z: -30, title: 'Dense_Sparse_Hybrid_Rankings.py', score: '0.81' },
  ];

  const handleQuery = (e: React.FormEvent) => {
    e.preventDefault();
    sound.playTerminalBeep();
    setRetrieving(true);
    setRetrieved(false);
    setTimeout(() => {
      sound.playClick(1000, 0.04);
      setRetrieving(false);
      setRetrieved(true);
    }, 600);
  };

  return (
    <div
      ref={containerRef}
      className="bg-[#0A0A0C] border-2 border-[#E50914]/40 rounded-2xl p-6 sm:p-8 shadow-2xl font-mono overflow-hidden"
    >
      {/* 
        SECTION 15: RAG INTELLIGENCE MOTION SEQUENCE
        "RAG" moves left, "INTELLIGENCE" moves right, combining & splitting!
      */}
      <div className="flex flex-col sm:flex-row items-center justify-between border-b border-white/10 pb-4 mb-6 gap-4">
        <div className="flex items-center space-x-3 overflow-hidden">
          <Database className="w-5 h-5 text-[#E50914]" />
          <div className="flex items-baseline space-x-2">
            <span
              className="font-bebas text-2xl sm:text-3xl text-white inline-block will-change-transform transition-transform duration-200"
              style={{ transform: `translate3d(${ragShiftX}px, 0, 0)` }}
            >
              RAG
            </span>
            <span
              className="font-bebas text-2xl sm:text-3xl text-[#E50914] inline-block will-change-transform transition-transform duration-200"
              style={{ transform: `translate3d(${intelShiftX}px, 0, 0)` }}
            >
              INTELLIGENCE
            </span>
          </div>
          <span className="text-[10px] bg-red-950/60 text-[#E50914] border border-red-500/30 px-2 py-0.5 rounded font-bold ml-2">
            768-D FAISS HNSW
          </span>
        </div>
        <div className="text-[10px] text-gray-400">GROUNDEDNESS: 98.4% // 0 HALLUCINATION</div>
      </div>

      {/* 
        SECTION 16: PHYSICAL 3D PIPELINE CANVAS
      */}
      <div className="w-full h-[140px] bg-black/60 rounded-xl mb-6 border border-white/5 relative overflow-hidden flex items-center justify-center">
        <canvas ref={canvasRef} className="w-full h-full" />
      </div>

      {/* Query Search Form */}
      <form onSubmit={handleQuery} className="mb-6">
        <div className="relative flex items-center">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Ask a technical question across Kritarth's engineering database..."
            className="w-full bg-black border border-white/15 rounded-xl pl-11 pr-32 py-3 text-xs sm:text-sm text-white focus:outline-none focus:border-[#E50914] transition-colors"
          />
          <Search className="w-4 h-4 text-gray-400 absolute left-4" />
          <button
            type="submit"
            disabled={retrieving}
            data-cursor="button"
            className="absolute right-2 bg-[#E50914] hover:bg-[#FF2E36] text-white px-4 py-1.5 rounded-lg text-xs font-bold transition-all shadow-[0_0_15px_rgba(229,9,20,0.4)] cursor-pointer disabled:opacity-50"
          >
            {retrieving ? 'QUERYING...' : 'RETRIEVE'}
          </button>
        </div>
      </form>

      {/* Dynamic 3D Document Layers & Grounded Output */}
      {retrieved && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: 5 Document Cards emerging from different depths (Section 15) */}
          <div className="lg:col-span-7 space-y-2.5 perspective-2000 preserve-3d">
            <div className="text-[10px] text-gray-500 uppercase tracking-widest flex justify-between mb-1">
              <span>5 DOCUMENTS CONVERGING ON VECTOR INDEX</span>
              <span className="text-[#E50914]">COSINE SIMILARITY</span>
            </div>

            {mockDocs.map((doc, i) => (
              <div
                key={doc.id}
                className="bg-black/70 border border-white/10 p-3 rounded-xl flex items-center justify-between hover:border-[#E50914] transition-all hover:translate-x-1"
                style={{
                  transform: `translate3d(0, 0, ${doc.z}px)`,
                }}
              >
                <div className="flex items-center space-x-3">
                  <span className="font-bebas text-lg text-[#E50914]">{doc.id}</span>
                  <FileText className="w-4 h-4 text-gray-400" />
                  <span className="text-xs text-gray-200">{doc.title}</span>
                </div>
                <span className="text-green-400 text-xs font-bold font-mono">
                  SCORE: {doc.score}
                </span>
              </div>
            ))}
          </div>

          {/* Right: Grounded Synthesis Box */}
          <div className="lg:col-span-5 bg-black/90 border border-white/15 p-5 rounded-xl space-y-4">
            <div className="flex items-center space-x-2 text-[#E50914] text-xs font-bold border-b border-white/10 pb-2">
              <Sparkles className="w-4 h-4" />
              <span>GROUNDED SYNTHESIS (NO HALLUCINATION)</span>
            </div>
            <p className="text-xs text-gray-300 font-sans leading-relaxed">
              Kritarth achieves <strong>60 FPS edge inference</strong> on NVIDIA Jetson by quantizing YOLOv8 backbones to INT8 precision with TensorRT, paired with asynchronous shared-memory queues and voxel clustering on 128-beam LiDAR point clouds.
            </p>
            <div className="font-mono text-[9px] text-gray-500 pt-2 border-t border-white/10 flex justify-between">
              <span>LATENCY: 1.2 MS</span>
              <span className="text-green-400">VERIFIED CONTEXT MATCH</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
