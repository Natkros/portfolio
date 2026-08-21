import React, { useState, useEffect, useRef } from 'react';
import { Eye, CloudRain, Sun, Moon, Gauge, Compass, ShieldAlert, Cpu, Sparkles } from 'lucide-react';
import { sound } from '../utils/audio';
import { useScrollCamera } from '../context/ScrollCameraContext';

export const ProjectCarlaVision: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { velocity } = useScrollCamera();
  const [weatherMode, setWeatherMode] = useState<'day' | 'rain' | 'night' | 'cyber'>('cyber');
  const [baseSpeed, setBaseSpeed] = useState(60);

  // Dynamic speed reacting to scroll velocity (Section 17)
  const currentSpeed = Math.max(20, Math.min(130, baseSpeed + Math.abs(velocity) * 8));

  // Procedural 3D Road Perspective & Moving Simulation Environment Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let offset = 0;

    const render = () => {
      offset += currentSpeed * 0.04;
      const w = (canvas.width = canvas.parentElement?.clientWidth || 700);
      const h = (canvas.height = canvas.parentElement?.clientHeight || 380);

      // Background Sky / Ambience
      const skyGrad = ctx.createLinearGradient(0, 0, 0, h);
      if (weatherMode === 'day') {
        skyGrad.addColorStop(0, '#111');
        skyGrad.addColorStop(1, '#050505');
      } else if (weatherMode === 'rain') {
        skyGrad.addColorStop(0, '#0a0d14');
        skyGrad.addColorStop(1, '#030407');
      } else if (weatherMode === 'night') {
        skyGrad.addColorStop(0, '#000000');
        skyGrad.addColorStop(1, '#050505');
      } else {
        skyGrad.addColorStop(0, '#1a0003');
        skyGrad.addColorStop(1, '#050505');
      }
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, w, h);

      const horizonY = h * 0.42;
      const horizonX = w / 2 + Math.sin(offset * 0.015) * 30;

      // 1. 3D Perspective Road Grid & Lanes
      const roadBottomLeft = w * 0.05;
      const roadBottomRight = w * 0.95;

      ctx.beginPath();
      ctx.moveTo(roadBottomLeft, h);
      ctx.lineTo(horizonX - 25, horizonY);
      ctx.lineTo(horizonX + 25, horizonY);
      ctx.lineTo(roadBottomRight, h);
      ctx.closePath();
      ctx.fillStyle = '#08080A';
      ctx.fill();
      ctx.strokeStyle = '#E50914';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Moving Dashed Center Lane
      const numDashes = 14;
      for (let i = 0; i < numDashes; i++) {
        const progress = ((i + (offset % 10) / 10) / numDashes);
        const y = horizonY + (h - horizonY) * Math.pow(progress, 2);
        const nextProgress = Math.min(1, progress + 0.05);
        const nextY = horizonY + (h - horizonY) * Math.pow(nextProgress, 2);
        const laneX = horizonX + (w / 2 - horizonX) * progress;

        ctx.beginPath();
        ctx.moveTo(laneX, y);
        ctx.lineTo(laneX, nextY);
        ctx.strokeStyle = weatherMode === 'cyber' ? '#E50914' : '#FFFFFF';
        ctx.lineWidth = 2 + progress * 5;
        ctx.stroke();
      }

      // 2. Simulated LiDAR Point Cloud Particles (128 beams)
      const pointCount = 120;
      for (let p = 0; p < pointCount; p++) {
        const pProgress = ((p * 9 + offset * 2.5) % 300) / 300;
        const px = horizonX + (Math.sin(p * 99) * w * 0.48 * pProgress);
        const py = horizonY + (h - horizonY) * Math.pow(pProgress, 1.5);

        ctx.beginPath();
        ctx.arc(px, py, 1.5 + pProgress * 2.5, 0, Math.PI * 2);
        ctx.fillStyle = p % 3 === 0 ? '#E50914' : 'rgba(255, 255, 255, 0.45)';
        ctx.fill();
      }

      // 3. Dynamic Bounding Box 1: Lead Vehicle (Car)
      const carProg = ((offset * 0.6) % 200) / 200;
      const carY = horizonY + (h - horizonY) * Math.pow(carProg, 1.4);
      const carX = horizonX + 70 * carProg;
      const carW = 60 * carProg + 25;
      const carH = 40 * carProg + 15;

      ctx.strokeStyle = '#00FF66';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(carX - carW / 2, carY - carH, carW, carH);
      ctx.font = 'bold 9px monospace';
      ctx.fillStyle = '#00FF66';
      ctx.fillText(`VEHICLE 0.98 [${Math.round(currentSpeed * 0.85)} KM/H]`, carX - carW / 2, carY - carH - 4);

      // 4. Dynamic Bounding Box 2: Pedestrian ROI
      const pedX = roadBottomLeft + (horizonX - roadBottomLeft) * 0.7;
      const pedY = horizonY + (h - horizonY) * 0.5;
      ctx.strokeStyle = '#E50914';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(pedX - 15, pedY - 35, 30, 45);
      ctx.fillStyle = '#E50914';
      ctx.fillText('PEDESTRIAN 0.95', pedX - 15, pedY - 39);

      // 5. Dynamic Bounding Box 3: Traffic Sign ROI
      const signX = roadBottomRight - (roadBottomRight - horizonX) * 0.8;
      const signY = horizonY + (h - horizonY) * 0.35;
      ctx.strokeStyle = '#FFCC00';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(signX - 12, signY - 25, 24, 30);
      ctx.fillStyle = '#FFCC00';
      ctx.fillText('SPEED_LIMIT_60', signX - 25, signY - 29);

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animId);
  }, [weatherMode, currentSpeed]);

  const handleWeatherChange = (mode: 'day' | 'rain' | 'night' | 'cyber') => {
    sound.playClick(900, 0.03);
    setWeatherMode(mode);
  };

  return (
    <div className="bg-[#0A0A0C] border-2 border-[#E50914]/40 rounded-2xl p-6 sm:p-8 shadow-2xl font-mono">
      {/* Top HUD Telemetry Bar */}
      <div className="flex flex-wrap justify-between items-center border-b border-white/10 pb-4 mb-6 gap-4">
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-1.5 text-[#E50914]">
            <Eye className="w-5 h-5 animate-pulse" />
            <span className="text-xs text-white font-bold tracking-widest">
              CARLA_AUTONOMOUS_PERCEPTION_HUD
            </span>
          </div>
          <span className="text-[10px] bg-green-950/60 text-green-400 border border-green-500/30 px-2 py-0.5 rounded font-bold">
            60 FPS INT8
          </span>
        </div>

        {/* Weather Simulator Buttons */}
        <div className="flex items-center space-x-2 bg-black/60 p-1 rounded-lg border border-white/10">
          <button
            onClick={() => handleWeatherChange('cyber')}
            data-cursor="button"
            className={`px-3 py-1 rounded text-[10px] font-bold transition-colors ${
              weatherMode === 'cyber' ? 'bg-[#E50914] text-white' : 'text-gray-400 hover:text-white'
            }`}
          >
            CYBER-RED
          </button>
          <button
            onClick={() => handleWeatherChange('rain')}
            data-cursor="button"
            className={`px-3 py-1 rounded text-[10px] font-bold transition-colors ${
              weatherMode === 'rain' ? 'bg-[#E50914] text-white' : 'text-gray-400 hover:text-white'
            }`}
          >
            RAIN
          </button>
          <button
            onClick={() => handleWeatherChange('night')}
            data-cursor="button"
            className={`px-3 py-1 rounded text-[10px] font-bold transition-colors ${
              weatherMode === 'night' ? 'bg-[#E50914] text-white' : 'text-gray-400 hover:text-white'
            }`}
          >
            NIGHT
          </button>
          <button
            onClick={() => handleWeatherChange('day')}
            data-cursor="button"
            className={`px-3 py-1 rounded text-[10px] font-bold transition-colors ${
              weatherMode === 'day' ? 'bg-[#E50914] text-white' : 'text-gray-400 hover:text-white'
            }`}
          >
            DAYLIGHT
          </button>
        </div>
      </div>

      {/* 3D Moving Perspective Camera Viewport (Reacts to Scroll Velocity) */}
      <div
        className="relative w-full h-[360px] sm:h-[400px] bg-black rounded-xl overflow-hidden border border-white/10 shadow-inner group"
        data-cursor="explore"
        data-cursor-label="CARLA 3D →"
      >
        <canvas ref={canvasRef} className="w-full h-full" />

        {/* Live HUD Overlays */}
        <div className="absolute top-4 left-4 flex flex-col space-y-2 pointer-events-none">
          <div className="bg-black/80 backdrop-blur-md border border-white/15 px-3 py-1.5 rounded-lg text-[10px] text-white">
            <span className="text-gray-500 block text-[8px]">SIMULATION SPEED (SCROLL VELOCITY)</span>
            <span className="font-bold text-[#E50914] text-sm">{Math.round(currentSpeed)} KM/H</span>
          </div>
          <div className="bg-black/80 backdrop-blur-md border border-white/15 px-3 py-1.5 rounded-lg text-[10px] text-white">
            <span className="text-gray-500 block text-[8px]">ACTIVE YOLOv8 MODEL</span>
            <span className="font-bold">INT8 TENSORRT OPTIMIZED</span>
          </div>
        </div>

        <div className="absolute top-4 right-4 bg-black/80 backdrop-blur-md border border-white/15 px-3 py-1.5 rounded-lg text-[10px] text-white text-right pointer-events-none">
          <span className="text-gray-500 block text-[8px]">COLLISION PROBABILITY</span>
          <span className="font-bold text-green-400">0.00% [SAFE TRAJECTORY]</span>
        </div>
      </div>

      {/* Bottom Telemetry Controls */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6 font-mono text-[10px]">
        <div className="bg-black/60 p-3 rounded-xl border border-white/10">
          <span className="text-gray-500 block">LIDAR BEAMS</span>
          <span className="text-white font-bold">128-CHANNEL POINT CLOUD</span>
        </div>
        <div className="bg-black/60 p-3 rounded-xl border border-white/10">
          <span className="text-gray-500 block">INFERENCE LATENCY</span>
          <span className="text-[#E50914] font-bold">1.2 MS EDGE CUDA</span>
        </div>
        <div className="bg-black/60 p-3 rounded-xl border border-white/10">
          <span className="text-gray-500 block">PATH PLANNING</span>
          <span className="text-white font-bold">POLYNOMIAL PID CONTROLLER</span>
        </div>
        <div className="bg-black/60 p-3 rounded-xl border border-white/10">
          <span className="text-gray-500 block">SIMULATION ENGINE</span>
          <span className="text-white font-bold">CARLA 0.9.15 UNREAL</span>
        </div>
      </div>
    </div>
  );
};
