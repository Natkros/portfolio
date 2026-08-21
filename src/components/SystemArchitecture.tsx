import React, { useState, useEffect } from 'react';
import {
  Layers,
  CheckCircle2,
  ChevronRight,
  Cpu,
  Zap,
  ArrowRight,
  Sparkles,
  Play,
  Pause,
  RotateCcw,
  Code2,
  Database,
  Activity,
  Terminal,
  Server,
  Cloud,
  Eye,
  Sliders,
  ShieldCheck,
} from 'lucide-react';
import { SYSTEM_PIPELINE } from '../data/portfolioData';
import { PipelineStage } from '../types';
import { sound } from '../utils/audio';

// Rich architectural workflow data with live code, I/O schemas, and telemetry benchmarks
const STAGE_EXTENDED_DATA: Record<
  string,
  {
    icon: React.ElementType;
    badge: string;
    latency: string;
    throughput: string;
    memory: string;
    inputSchema: string;
    outputSchema: string;
    codeSnippet: string;
    codeLang: string;
  }
> = {
  data: {
    icon: Database,
    badge: 'INGESTION ENGINE',
    latency: '< 4.2 ms',
    throughput: '12,500 records/sec',
    memory: '1.2 GB Buffer',
    inputSchema: 'Raw Multi-modal Stream: [RTSP Camera 1080p, JSON Telemetry, Markdown Docs]',
    outputSchema: 'Immutable Parquet & MinIO S3 Object Storage (Validated Schemas)',
    codeLang: 'python',
    codeSnippet: `@app.post("/api/v1/stream/ingest")
async def ingest_telemetry_batch(batch: TelemetryBatch):
    # Enforce strict pydantic schema validation & checksums
    validated = await schema_validator.verify(batch)
    await kafka_producer.send_and_wait(
        topic="telemetry.raw.v1",
        key=validated.sensor_id,
        value=validated.to_avro_bytes()
    )
    return {"status": "INGESTED", "packet_id": validated.id}`,
  },
  processing: {
    icon: Sliders,
    badge: 'PARALLEL ETL',
    latency: '8.5 ms',
    throughput: '8,200 tensors/sec',
    memory: '4.8 GB RAM',
    inputSchema: 'Raw Byte Buffers & Unaligned Token Streams',
    outputSchema: 'Clean Normalized PyTorch Tensors [Batch, Channels, 640, 640]',
    codeLang: 'python',
    codeSnippet: `def preprocess_sensor_feed(raw_frame: np.ndarray) -> torch.Tensor:
    # Noise reduction + Color space normalization
    denoised = cv2.bilateralFilter(raw_frame, d=9, sigmaColor=75, sigmaSpace=75)
    normalized = (denoised.astype(np.float32) / 255.0) - MEAN_NORM
    tensor = torch.from_numpy(normalized).permute(2, 0, 1).unsqueeze(0)
    return tensor.pin_memory().to(device="cuda", non_blocking=True)`,
  },
  features: {
    icon: Activity,
    badge: 'VECTOR SPACE',
    latency: '3.1 ms',
    throughput: '15,000 vectors/sec',
    memory: '2.4 GB VRAM',
    inputSchema: 'Chunked Text / Normalized Sensor Tensor',
    outputSchema: '768-D L2-Normalized Dense Float32 Embeddings Vector',
    codeLang: 'python',
    codeSnippet: `class VectorIndexPipeline:
    def __init__(self, dim=768):
        self.index = faiss.IndexHNSWFlat(dim, 32)
        self.index.hnsw.efSearch = 64

    def search_top_k(self, query_vector: np.ndarray, k: int = 5):
        # Microsecond dense cosine similarity retrieval
        faiss.normalize_L2(query_vector)
        distances, indices = self.index.search(query_vector, k)
        return [{"id": idx, "score": float(score)} for idx, score in zip(indices[0], distances[0])]`,
  },
  model: {
    icon: Cpu,
    badge: 'INFERENCE RUNTIME',
    latency: '11.8 ms',
    throughput: '4,500 req/sec (Batch=16)',
    memory: '6.2 GB VRAM',
    inputSchema: 'Pinned GPU Tensor [16, 3, 640, 640] / 768-D Context Vector',
    outputSchema: 'Bounding Boxes [N, 6] (x1, y1, x2, y2, conf, cls) / Generated Tokens',
    codeLang: 'python',
    codeSnippet: `@torch.inference_mode()
def execute_forward_pass(batched_tensors: torch.Tensor) -> ModelOutput:
    # CUDA Graph accelerated execution
    with torch.autocast(device_type="cuda", dtype=torch.float16):
        preds = compiled_model(batched_tensors)
        filtered_boxes = non_max_suppression(preds, conf_thres=0.35, iou_thres=0.45)
    return ModelOutput(detections=filtered_boxes, latency_ms=11.8)`,
  },
  evaluation: {
    icon: ShieldCheck,
    badge: 'BENCHMARK GATE',
    latency: 'Continuous',
    throughput: '100% Coverage Gate',
    memory: 'N/A',
    inputSchema: 'Model Predictions vs Ground-Truth Annotated Test Harness',
    outputSchema: 'Metric Suite: [mAP@0.5: 0.892, RAG Faithfulness: 0.984, p99 Latency: 14ms]',
    codeLang: 'python',
    codeSnippet: `def evaluate_model_promotion_gate(eval_dataset) -> bool:
    rag_score = evaluate_groundedness(eval_dataset, metric="faithfulness")
    latency_p99 = profile_latency(eval_dataset, percentile=99)
    
    # Strict automated CI/CD staging gate
    assert rag_score >= 0.95, f"RAG Groundedness failed: {rag_score}"
    assert latency_p99 <= 20.0, f"Latency SLA exceeded: {latency_p99}ms"
    return True`,
  },
  api: {
    icon: Server,
    badge: 'ASYNC MICROSERVICE',
    latency: '1.4 ms Overhead',
    throughput: '22,000 req/sec',
    memory: '380 MB / Worker',
    inputSchema: 'HTTP/2 REST / gRPC Protobuf Payload with JWT Authentication',
    outputSchema: 'JSON Stream / Server-Sent Events (SSE) Token Stream',
    codeLang: 'python',
    codeSnippet: `@router.post("/v1/predict", response_model=PredictionResponse)
async def predict_endpoint(req: PredictionRequest, user: Auth = Depends(get_user)):
    # Async non-blocking request queueing
    future = await inference_queue.enqueue(req.features)
    result = await asyncio.wait_for(future, timeout=0.15)
    return PredictionResponse(data=result, audit_id=req.id)`,
  },
  deployment: {
    icon: Cloud,
    badge: 'CLOUD CONTAINER',
    latency: '< 1.2s Cold Start',
    throughput: 'Auto-scaled 1-50 nodes',
    memory: 'Immutable Container',
    inputSchema: 'Multi-stage Container Definition & Kubernetes / Cloud Run Manifest',
    outputSchema: 'Production SSL Endpoint with Zero-Downtime Rolling Updates',
    codeLang: 'dockerfile',
    codeSnippet: `FROM nvidia/cuda:12.2.0-runtime-ubuntu22.04 AS runtime
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY ./src ./src
HEALTHCHECK --interval=5s --timeout=3s \\
  CMD curl -f http://localhost:8000/healthz || exit 1
ENTRYPOINT ["uvicorn", "src.main:app", "--host", "0.0.0.0", "--port", "8000", "--workers", "4"]`,
  },
  monitoring: {
    icon: Eye,
    badge: 'CLOSED-LOOP OBSERVABILITY',
    latency: 'Real-time (1s resolution)',
    throughput: '100% Sampling',
    memory: 'Prometheus TSDB',
    inputSchema: 'Live Production Metrics, Error Telemetry, KS Drift Statistics',
    outputSchema: 'Grafana Telemetry Dashboard + PagerDuty Drift Alert Triggers',
    codeLang: 'python',
    codeSnippet: `def audit_data_drift(live_embeddings: np.ndarray, reference_dist: np.ndarray):
    # Kolmogorov-Smirnov test for feature distribution drift
    statistic, p_value = stats.ks_2samp(live_embeddings.flatten(), reference_dist.flatten())
    if p_value < 0.01:
        metrics.increment("model.drift_alert_triggered")
        trigger_automated_retraining_pipeline(drift_stat=statistic)`,
  },
};

interface SystemArchitectureProps {
  scrollAngle?: number;
}

export const SystemArchitecture: React.FC<SystemArchitectureProps> = ({ scrollAngle = 0 }) => {
  const [selectedStageId, setSelectedStageId] = useState<string>(SYSTEM_PIPELINE[0].id);
  const [activeTab, setActiveTab] = useState<'blueprint' | 'code' | 'io' | 'telemetry'>('blueprint');
  
  // Interactive Simulation State
  const [isSimulating, setIsSimulating] = useState<boolean>(false);
  const [simulationIndex, setSimulationIndex] = useState<number>(0);
  const [simulationLog, setSimulationLog] = useState<string[]>([
    'SYSTEM READY // ARCHITECTURAL WORKFLOW ENGINE INITIALIZED.',
  ]);

  // Stage simulation loop
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isSimulating) {
      interval = setInterval(() => {
        setSimulationIndex((prev) => {
          const next = (prev + 1) % SYSTEM_PIPELINE.length;
          const currentStage = SYSTEM_PIPELINE[next];
          setSelectedStageId(currentStage.id);
          
          setSimulationLog((logs) => [
            `[${new Date().toLocaleTimeString()}] EXECUTING STAGE 0${next + 1}: ${currentStage.name.replace(/^\d+\s*\/\s*/, '')} -> STATUS: OK`,
            ...logs.slice(0, 4),
          ]);
          
          sound.playClick(800 + next * 80, 0.02);

          if (next === SYSTEM_PIPELINE.length - 1) {
            setIsSimulating(false);
            setSimulationLog((logs) => [
              `[${new Date().toLocaleTimeString()}] PIPELINE COMPLETE: 100% VERIFIED THROUGH TELEMETRY GATE.`,
              ...logs,
            ]);
          }
          return next;
        });
      }, 1200);
    }
    return () => clearInterval(interval);
  }, [isSimulating]);

  const activeStage: PipelineStage =
    SYSTEM_PIPELINE.find((s) => s.id === selectedStageId) || SYSTEM_PIPELINE[0];
  const extended = STAGE_EXTENDED_DATA[activeStage.id] || STAGE_EXTENDED_DATA['data'];
  const StageIcon = extended.icon;

  const handleStageSelect = (id: string, idx: number) => {
    sound.playPulseSound();
    setSelectedStageId(id);
    setSimulationIndex(idx);
  };

  const handleStartSimulation = () => {
    sound.playPulseSound();
    setIsSimulating(true);
    setSimulationIndex(0);
    setSelectedStageId(SYSTEM_PIPELINE[0].id);
    setSimulationLog([
      `[${new Date().toLocaleTimeString()}] INITIATING LIVE ARCHITECTURAL WORKFLOW SIMULATION...`,
    ]);
  };

  const handlePauseSimulation = () => {
    setIsSimulating(false);
    setSimulationLog((logs) => [
      `[${new Date().toLocaleTimeString()}] SIMULATION PAUSED AT STAGE: ${activeStage.name}`,
      ...logs,
    ]);
  };

  const handleResetSimulation = () => {
    setIsSimulating(false);
    setSimulationIndex(0);
    setSelectedStageId(SYSTEM_PIPELINE[0].id);
    setSimulationLog([
      `[${new Date().toLocaleTimeString()}] WORKFLOW RESET TO STAGE 01 (DATA INGESTION)`,
    ]);
  };

  return (
    <section
      id="system-architecture"
      className="relative min-h-screen w-full bg-[#050505] text-white py-24 sm:py-32 px-4 sm:px-8 md:px-12 border-b border-white/10 overflow-hidden"
    >
      {/* Background technical matrix lines */}
      <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#E50914_1px,transparent_1px)] [background-size:24px_24px]" />

      {/* Top Section Metadata */}
      <div className="flex flex-wrap justify-between items-center border-b border-white/10 pb-4 mb-12 gap-4 relative z-10">
        <div className="flex items-center space-x-3">
          <span className="font-mono text-xs font-bold px-2 py-0.5 bg-[#E50914] text-white rounded">
            ACT IV
          </span>
          <span className="font-mono text-xs tracking-[0.25em] uppercase font-semibold text-gray-400">
            SYSTEMS ARCHITECTURE & LIFECYCLE
          </span>
        </div>
        <div className="font-mono text-xs tracking-widest text-[#E50914] flex items-center space-x-2">
          <span className="w-2 h-2 rounded-full bg-[#E50914] animate-pulse" />
          <span>END_TO_END_DISCIPLINE</span>
        </div>
      </div>

      {/* Header & Simulation Controller */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 relative z-10 gap-6">
        <div>
          <h2 className="font-bebas text-6xl sm:text-8xl md:text-9xl leading-[0.85] tracking-tighter text-white uppercase">
            HOW I <br />
            <span className="text-[#E50914] text-glow-red">BUILD.</span>
          </h2>
          <p className="font-mono text-xs sm:text-sm text-gray-300 max-w-2xl mt-4">
            Every intelligent system follows an uncompromising lifecycle—from raw sensor ingestion to live telemetry monitoring. Click any stage or run the simulation below.
          </p>
        </div>

        {/* Live Simulation Controls */}
        <div className="bg-[#0A0A0C] border border-white/15 p-4 rounded-2xl flex flex-col space-y-3 shrink-0 lg:w-96 shadow-xl">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-gray-400">PIPELINE SIMULATOR</span>
            <span className={`font-bold ${isSimulating ? 'text-[#E50914] animate-pulse' : 'text-green-400'}`}>
              {isSimulating ? 'SIMULATING...' : 'READY'}
            </span>
          </div>

          <div className="flex items-center space-x-2">
            {!isSimulating ? (
              <button
                onClick={handleStartSimulation}
                data-cursor="button"
                className="flex-1 flex items-center justify-center space-x-2 bg-[#E50914] hover:bg-[#FF2E36] text-white font-mono text-xs font-bold py-2.5 px-4 rounded-xl transition-all shadow-[0_0_20px_rgba(229,9,20,0.4)] cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>SIMULATE WORKFLOW</span>
              </button>
            ) : (
              <button
                onClick={handlePauseSimulation}
                data-cursor="button"
                className="flex-1 flex items-center justify-center space-x-2 bg-yellow-500 hover:bg-yellow-400 text-black font-mono text-xs font-bold py-2.5 px-4 rounded-xl transition-all cursor-pointer"
              >
                <Pause className="w-3.5 h-3.5 fill-current" />
                <span>PAUSE FLOW</span>
              </button>
            )}

            <button
              onClick={handleResetSimulation}
              data-cursor="button"
              className="bg-white/10 hover:bg-white/20 text-white p-2.5 rounded-xl border border-white/10 transition-all cursor-pointer"
              title="Reset Simulation"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>

          {/* Mini progress bar */}
          <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
            <div
              className="bg-[#E50914] h-full transition-all duration-300 shadow-[0_0_10px_#E50914]"
              style={{
                width: `${((simulationIndex + 1) / SYSTEM_PIPELINE.length) * 100}%`,
              }}
            />
          </div>
        </div>
      </div>

      {/* 
        01. INTERACTIVE WORKFLOW CARDS GRID (All 8 Lifecycle Stages)
      */}
      <div className="relative z-10 mb-10">
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5">
          {SYSTEM_PIPELINE.map((stage, idx) => {
            const isActive = stage.id === selectedStageId;
            const ext = STAGE_EXTENDED_DATA[stage.id] || STAGE_EXTENDED_DATA['data'];
            const Icon = ext.icon;

            return (
              <button
                key={stage.id}
                onClick={() => handleStageSelect(stage.id, idx)}
                data-cursor="button"
                className={`relative p-3.5 rounded-xl border text-left transition-all duration-300 flex flex-col justify-between min-h-[110px] cursor-pointer group ${
                  isActive
                    ? 'bg-[#E50914] border-[#FF2E36] text-white shadow-[0_0_30px_rgba(229,9,20,0.5)] scale-[1.03] z-20'
                    : 'bg-[#0A0A0C]/90 border-white/10 text-gray-400 hover:text-white hover:border-white/30 hover:bg-white/5'
                }`}
              >
                {/* Active Indicator Pin */}
                {isActive && (
                  <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-white animate-ping" />
                )}

                <div className="flex items-center justify-between w-full">
                  <span
                    className={`font-mono text-[9px] font-bold px-1.5 py-0.5 rounded ${
                      isActive ? 'bg-black/40 text-white' : 'bg-white/5 text-[#E50914]'
                    }`}
                  >
                    0{idx + 1}
                  </span>
                  <Icon
                    className={`w-4 h-4 ${
                      isActive ? 'text-white' : 'text-gray-500 group-hover:text-white'
                    }`}
                  />
                </div>

                <div>
                  <div className="font-mono text-[9px] uppercase tracking-wider opacity-80 mt-2 truncate">
                    {ext.badge}
                  </div>
                  <div className="font-syne font-bold text-xs sm:text-[13px] leading-tight text-white line-clamp-2 mt-0.5">
                    {stage.name.replace(/^\d+\s*\/\s*/, '')}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 
        02. ACTIVE STAGE DEEP INSPECTOR WORKBENCH
      */}
      <div className="relative z-10 bg-[#0A0A0C] border border-[#E50914]/40 rounded-2xl p-6 sm:p-8 md:p-10 shadow-2xl backdrop-blur-xl">
        
        {/* Workbench Header & Interactive View Mode Tabs */}
        <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-white/10 pb-6 mb-8 gap-4">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-xl bg-[#E50914]/20 border border-[#E50914] flex items-center justify-center text-[#E50914]">
              <StageIcon className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center space-x-2 text-[#E50914] font-mono text-[10px] font-bold">
                <Sparkles className="w-3.5 h-3.5" />
                <span>STAGE 0{simulationIndex + 1} // {extended.badge}</span>
              </div>
              <h3 className="font-syne font-extrabold text-2xl sm:text-3xl text-white">
                {activeStage.name}
              </h3>
            </div>
          </div>

          {/* Interactive Inspection Mode Tabs */}
          <div className="flex items-center bg-black/60 border border-white/10 p-1 rounded-xl self-start md:self-auto">
            <button
              onClick={() => {
                sound.playClick(900, 0.02);
                setActiveTab('blueprint');
              }}
              className={`px-3.5 py-1.5 rounded-lg font-mono text-xs transition-all cursor-pointer ${
                activeTab === 'blueprint'
                  ? 'bg-[#E50914] text-white font-bold shadow-[0_0_15px_rgba(229,9,20,0.5)]'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              BLUEPRINT
            </button>
            <button
              onClick={() => {
                sound.playClick(950, 0.02);
                setActiveTab('code');
              }}
              className={`px-3.5 py-1.5 rounded-lg font-mono text-xs transition-all cursor-pointer flex items-center space-x-1.5 ${
                activeTab === 'code'
                  ? 'bg-[#E50914] text-white font-bold shadow-[0_0_15px_rgba(229,9,20,0.5)]'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <Code2 className="w-3.5 h-3.5" />
              <span>CODE / CONFIG</span>
            </button>
            <button
              onClick={() => {
                sound.playClick(1000, 0.02);
                setActiveTab('io');
              }}
              className={`px-3.5 py-1.5 rounded-lg font-mono text-xs transition-all cursor-pointer ${
                activeTab === 'io'
                  ? 'bg-[#E50914] text-white font-bold shadow-[0_0_15px_rgba(229,9,20,0.5)]'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              I/O PIPELINE
            </button>
            <button
              onClick={() => {
                sound.playClick(1050, 0.02);
                setActiveTab('telemetry');
              }}
              className={`px-3.5 py-1.5 rounded-lg font-mono text-xs transition-all cursor-pointer ${
                activeTab === 'telemetry'
                  ? 'bg-[#E50914] text-white font-bold shadow-[0_0_15px_rgba(229,9,20,0.5)]'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              TELEMETRY
            </button>
          </div>
        </div>

        {/* Tab 1: BLUEPRINT VIEW */}
        {activeTab === 'blueprint' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-fadeIn">
            <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
              <div>
                <p className="font-sans text-sm sm:text-base text-gray-200 leading-relaxed">
                  {activeStage.description}
                </p>
              </div>

              {/* Core Engineering Decision Callout */}
              <div className="bg-black/70 border border-white/10 p-4 rounded-xl">
                <span className="font-mono text-[10px] text-[#E50914] uppercase block font-bold mb-1">
                  // FIRST-PRINCIPLES ARCHITECTURAL RATIONALE
                </span>
                <p className="font-mono text-xs text-gray-300 leading-relaxed">
                  "{activeStage.decisions}"
                </p>
              </div>

              {/* Quick Metrics Badges */}
              <div className="grid grid-cols-3 gap-3 font-mono text-xs">
                <div className="bg-white/5 p-3 rounded-xl border border-white/5">
                  <span className="text-gray-500 block text-[9px]">LATENCY SLA</span>
                  <span className="text-white font-bold">{extended.latency}</span>
                </div>
                <div className="bg-white/5 p-3 rounded-xl border border-white/5">
                  <span className="text-gray-500 block text-[9px]">THROUGHPUT</span>
                  <span className="text-[#E50914] font-bold">{extended.throughput}</span>
                </div>
                <div className="bg-white/5 p-3 rounded-xl border border-white/5">
                  <span className="text-gray-500 block text-[9px]">MEMORY FOOTPRINT</span>
                  <span className="text-white font-bold">{extended.memory}</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col space-y-6">
              {/* Technologies */}
              <div>
                <span className="font-mono text-xs text-gray-400 uppercase tracking-wider block mb-3">
                  DEPLOYED TECHNOLOGIES & TOOLS
                </span>
                <div className="flex flex-wrap gap-2">
                  {activeStage.technologies.map((t) => (
                    <span
                      key={t}
                      className="font-mono text-xs bg-white/5 border border-white/15 px-3 py-1.5 rounded-lg text-white font-semibold hover:border-[#E50914] transition-colors"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Methods */}
              <div>
                <span className="font-mono text-xs text-gray-400 uppercase tracking-wider block mb-3">
                  APPLIED ALGORITHMS & METHODS
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {activeStage.methods.map((m) => (
                    <div
                      key={m}
                      className="flex items-center space-x-2 bg-black/40 border border-white/5 p-2.5 rounded-lg font-mono text-xs text-gray-300"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#E50914] shrink-0" />
                      <span>{m}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: CODE & CONFIG VIEW */}
        {activeTab === 'code' && (
          <div className="space-y-4 animate-fadeIn">
            <div className="flex items-center justify-between font-mono text-xs text-gray-400">
              <span className="text-white font-bold flex items-center space-x-2">
                <Terminal className="w-4 h-4 text-[#E50914]" />
                <span>PRODUCTION PIPELINE IMPLEMENTATION ({extended.codeLang.toUpperCase()})</span>
              </span>
              <span className="text-gray-500">STAGE // 0{simulationIndex + 1}</span>
            </div>

            <div className="bg-black/90 border border-white/10 rounded-xl p-4 sm:p-6 overflow-x-auto font-mono text-xs leading-relaxed text-gray-200 shadow-inner">
              <pre className="text-[#E50914]/90 font-mono text-xs">
                <code>{extended.codeSnippet}</code>
              </pre>
            </div>
          </div>
        )}

        {/* Tab 3: I/O PIPELINE VIEW */}
        {activeTab === 'io' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fadeIn">
            <div className="bg-black/60 border border-white/10 p-5 rounded-xl">
              <div className="flex items-center space-x-2 text-gray-400 font-mono text-xs font-bold mb-3 pb-2 border-b border-white/10">
                <span className="w-2 h-2 rounded-full bg-yellow-400" />
                <span>INPUT ARTIFACT SCHEMA</span>
              </div>
              <p className="font-mono text-xs text-gray-300 leading-relaxed bg-white/5 p-3 rounded-lg border border-white/5">
                {extended.inputSchema}
              </p>
            </div>

            <div className="bg-black/60 border border-white/10 p-5 rounded-xl">
              <div className="flex items-center space-x-2 text-[#E50914] font-mono text-xs font-bold mb-3 pb-2 border-b border-white/10">
                <span className="w-2 h-2 rounded-full bg-green-400" />
                <span>OUTPUT ARTIFACT SCHEMA</span>
              </div>
              <p className="font-mono text-xs text-gray-300 leading-relaxed bg-white/5 p-3 rounded-lg border border-white/5">
                {extended.outputSchema}
              </p>
            </div>
          </div>
        )}

        {/* Tab 4: TELEMETRY VIEW */}
        {activeTab === 'telemetry' && (
          <div className="space-y-6 animate-fadeIn font-mono">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
              <div className="bg-black/60 border border-white/10 p-4 rounded-xl">
                <span className="text-gray-500 block text-[10px] uppercase">P99 LATENCY BENCHMARK</span>
                <span className="text-2xl font-bold text-white block mt-1">{extended.latency}</span>
                <span className="text-[10px] text-green-400 block mt-1">PASSED STRICT SLA</span>
              </div>
              <div className="bg-black/60 border border-white/10 p-4 rounded-xl">
                <span className="text-gray-500 block text-[10px] uppercase">SUSTAINED THROUGHPUT</span>
                <span className="text-2xl font-bold text-[#E50914] block mt-1">{extended.throughput}</span>
                <span className="text-[10px] text-gray-400 block mt-1">LOAD TESTED ON DISTRIBUTED CLUSTER</span>
              </div>
              <div className="bg-black/60 border border-white/10 p-4 rounded-xl">
                <span className="text-gray-500 block text-[10px] uppercase">RUNTIME MEMORY</span>
                <span className="text-2xl font-bold text-white block mt-1">{extended.memory}</span>
                <span className="text-[10px] text-blue-400 block mt-1">ZERO LEAK AUDITED</span>
              </div>
            </div>

            {/* Live Pipeline Telemetry Stream */}
            <div className="bg-black/80 border border-white/10 p-4 rounded-xl">
              <span className="text-[10px] text-gray-400 uppercase font-bold block mb-2">
                LIVE OBSERVABILITY TELEMETRY CONSOLE
              </span>
              <div className="space-y-1 text-[11px] text-gray-400">
                {simulationLog.map((log, lIdx) => (
                  <div key={lIdx} className="flex items-center space-x-2">
                    <span className="text-[#E50914] font-bold">›</span>
                    <span className={lIdx === 0 ? 'text-white font-bold' : 'text-gray-400'}>
                      {log}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
