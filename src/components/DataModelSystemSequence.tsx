import React, { useRef } from 'react';
import { useScrollCamera, useSectionProgress } from '../context/ScrollCameraContext';
import { Sparkles, Database, Brain, Cpu, Rocket } from 'lucide-react';

export const DataModelSystemSequence: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { progress } = useSectionProgress(containerRef);

  // Four layered stages passing through one another based on section progress (0 to 1)
  // Stage 1: DATA (0.0 to 0.35)
  // Stage 2: MODEL (0.25 to 0.60)
  // Stage 3: SYSTEM (0.50 to 0.85)
  // Stage 4: PRODUCT (0.75 to 1.0)

  const calcStage = (start: number, peak: number, end: number) => {
    if (progress < start) {
      const enter = Math.max(0, (progress - (start - 0.2)) / 0.2);
      return {
        scale: 0.3 + enter * 0.7,
        opacity: enter,
        z: -100 + enter * 100,
      };
    }
    if (progress <= peak) {
      const p = (progress - start) / (peak - start);
      return {
        scale: 1 + p * 0.4,
        opacity: 1,
        z: p * 50,
      };
    }
    if (progress <= end) {
      const p = (progress - peak) / (end - peak);
      return {
        scale: 1.4 + p * 1.5,
        opacity: Math.max(0, 1 - p * 1.2),
        z: 50 + p * 150,
      };
    }
    return { scale: 3, opacity: 0, z: 200 };
  };

  const dataProps = calcStage(0.05, 0.22, 0.40);
  const modelProps = calcStage(0.28, 0.45, 0.65);
  const systemProps = calcStage(0.52, 0.70, 0.88);
  const productProps = calcStage(0.75, 0.90, 1.10);

  return (
    <div
      ref={containerRef}
      className="relative min-h-[140vh] w-full bg-[#FFFFFF] text-[#050505] flex flex-col justify-center items-center overflow-hidden select-none border-b border-black/15"
    >
      {/* Sticky Frame inside tall section */}
      <div className="sticky top-24 w-full h-[80vh] flex flex-col items-center justify-center overflow-hidden perspective-2000 preserve-3d">
        
        {/* Section Header Stamp */}
        <div className="absolute top-4 left-6 sm:left-12 flex items-center space-x-3 font-mono text-xs text-neutral-500 z-30">
          <span className="w-2 h-2 rounded-full bg-[#E50914] animate-ping" />
          <span className="font-bold uppercase text-black">
            TRANSFORMATION SEQUENCE // PASS-THROUGH LAYERS
          </span>
        </div>

        <div className="absolute top-4 right-6 sm:right-12 font-mono text-xs text-[#E50914] font-bold z-30">
          SCROLL_PHYSICS: {Math.round(progress * 100)}%
        </div>

        {/* 01. LAYER 1: DATA */}
        <div
          className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none will-change-transform"
          style={{
            transform: `translate3d(0, 0, ${dataProps.z}px) scale(${dataProps.scale})`,
            opacity: dataProps.opacity,
          }}
        >
          <div className="flex items-center space-x-4 mb-2">
            <Database className="w-8 h-8 text-[#E50914]" />
            <span className="font-mono text-sm tracking-[0.4em] uppercase text-neutral-500 font-bold">
              PHASE 01 • INGESTION
            </span>
          </div>
          <h2 className="font-bebas text-[20vw] leading-[0.75] tracking-tighter text-[#050505]">
            DATA
          </h2>
          <p className="font-mono text-xs uppercase tracking-widest text-neutral-600 max-w-md text-center mt-2">
            RAW TENSOR DIMENSIONS • SENSOR STREAMS • CORPORA
          </p>
        </div>

        {/* 02. LAYER 2: MODEL */}
        <div
          className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none will-change-transform"
          style={{
            transform: `translate3d(0, 0, ${modelProps.z}px) scale(${modelProps.scale})`,
            opacity: modelProps.opacity,
          }}
        >
          <div className="flex items-center space-x-4 mb-2">
            <Brain className="w-8 h-8 text-[#E50914]" />
            <span className="font-mono text-sm tracking-[0.4em] uppercase text-neutral-500 font-bold">
              PHASE 02 • OPTIMIZATION
            </span>
          </div>
          <h2 className="font-bebas text-[20vw] leading-[0.75] tracking-tighter text-[#E50914] text-glow-red">
            MODEL
          </h2>
          <p className="font-mono text-xs uppercase tracking-widest text-neutral-600 max-w-md text-center mt-2">
            WEIGHTS & BIASES • LOSS CONVERGENCE • EMBEDDINGS
          </p>
        </div>

        {/* 03. LAYER 3: SYSTEM */}
        <div
          className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none will-change-transform"
          style={{
            transform: `translate3d(0, 0, ${systemProps.z}px) scale(${systemProps.scale})`,
            opacity: systemProps.opacity,
          }}
        >
          <div className="flex items-center space-x-4 mb-2">
            <Cpu className="w-8 h-8 text-[#E50914]" />
            <span className="font-mono text-sm tracking-[0.4em] uppercase text-neutral-500 font-bold">
              PHASE 03 • DETERMINISM
            </span>
          </div>
          <h2 className="font-bebas text-[20vw] leading-[0.75] tracking-tighter text-[#050505]">
            SYSTEM
          </h2>
          <p className="font-mono text-xs uppercase tracking-widest text-neutral-600 max-w-md text-center mt-2">
            CONTAINERS • ASYNC APIS • VECTOR RETRIEVAL RUNTIMES
          </p>
        </div>

        {/* 04. LAYER 4: PRODUCT */}
        <div
          className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none will-change-transform"
          style={{
            transform: `translate3d(0, 0, ${productProps.z}px) scale(${productProps.scale})`,
            opacity: productProps.opacity,
          }}
        >
          <div className="flex items-center space-x-4 mb-2">
            <Rocket className="w-8 h-8 text-[#E50914]" />
            <span className="font-mono text-sm tracking-[0.4em] uppercase text-neutral-500 font-bold">
              PHASE 04 • PRODUCTION IMPACT
            </span>
          </div>
          <h2 className="font-bebas text-[20vw] leading-[0.75] tracking-tighter text-[#E50914]">
            PRODUCT
          </h2>
          <p className="font-mono text-xs uppercase tracking-widest text-neutral-600 max-w-md text-center mt-2">
            USER VALUE • ZERO LATENCY • MEASURABLE OUTCOMES
          </p>
        </div>

      </div>
    </div>
  );
};
