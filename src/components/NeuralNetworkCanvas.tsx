import React, { useEffect, useRef } from 'react';
import { animateWhileVisible } from '../utils/animate';
import * as THREE from 'three';

interface NeuralNetworkCanvasProps {
  scrollAngle?: number;
}

export const NeuralNetworkCanvas: React.FC<NeuralNetworkCanvasProps> = ({ scrollAngle = 0 }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    const width = container.clientWidth;
    const height = container.clientHeight;

    // Scene, Camera, Renderer
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x050505, 0.002);

    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 1000);
    camera.position.z = 240;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    container.appendChild(renderer.domElement);

    // Group for entire neural structure
    const neuralGroup = new THREE.Group();
    scene.add(neuralGroup);

    // 1. Create Node Vertices
    const nodeCount = 140;
    const positions: THREE.Vector3[] = [];
    const geometry = new THREE.SphereGeometry(1.4, 8, 8);
    const redMaterial = new THREE.MeshBasicMaterial({ color: 0xE50914 });
    const whiteMaterial = new THREE.MeshBasicMaterial({ color: 0xFFFFFF });

    const redSpots: THREE.Vector3[] = [];
    const whiteSpots: THREE.Vector3[] = [];

    for (let i = 0; i < nodeCount; i++) {
      // Golden spiral sphere distribution
      const phi = Math.acos(-1 + (2 * i) / nodeCount);
      const theta = Math.sqrt(nodeCount * Math.PI) * phi;
      const radius = 65 + Math.random() * 45;

      const x = radius * Math.cos(theta) * Math.sin(phi);
      const y = radius * Math.sin(theta) * Math.sin(phi);
      const z = radius * Math.cos(phi);

      const pos = new THREE.Vector3(x, y, z);
      positions.push(pos);
      (Math.random() > 0.6 ? redSpots : whiteSpots).push(pos);
    }

    // All dots of one colour are drawn together, which is far cheaper than one at a time.
    const matrix = new THREE.Matrix4();
    ([[redSpots, redMaterial], [whiteSpots, whiteMaterial]] as const).forEach(([spots, material]) => {
      const mesh = new THREE.InstancedMesh(geometry, material, spots.length);
      spots.forEach((spot, i) => mesh.setMatrixAt(i, matrix.setPosition(spot)));
      neuralGroup.add(mesh);
    });

    // 2. Create Synaptic Connections (Lines between close nodes)
    const lineMaterial = new THREE.LineBasicMaterial({
      color: 0xE50914,
      transparent: true,
      opacity: 0.35,
    });

    const lineGeo = new THREE.BufferGeometry();
    const linePositions: number[] = [];

    for (let i = 0; i < nodeCount; i++) {
      for (let j = i + 1; j < nodeCount; j++) {
        const dist = positions[i].distanceTo(positions[j]);
        if (dist < 34) {
          linePositions.push(positions[i].x, positions[i].y, positions[i].z);
          linePositions.push(positions[j].x, positions[j].y, positions[j].z);
        }
      }
    }

    lineGeo.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3));
    const lines = new THREE.LineSegments(lineGeo, lineMaterial);
    neuralGroup.add(lines);

    // 3. Central Core Glowing Sphere (Wireframe Icosahedron)
    const coreGeo = new THREE.IcosahedronGeometry(16, 2);
    const coreWireMat = new THREE.MeshBasicMaterial({
      color: 0xE50914,
      wireframe: true,
      transparent: true,
      opacity: 0.5,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreWireMat);
    neuralGroup.add(coreMesh);

    // Mouse Interaction
    let targetRotationX = 0;
    let targetRotationY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const mouseX = ((e.clientX - rect.left) / width - 0.5) * 2;
      const mouseY = ((e.clientY - rect.top) / height - 0.5) * 2;
      targetRotationY = mouseX * 0.8;
      targetRotationX = mouseY * 0.8;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Resize handler
    const handleResize = () => {
      if (!container) return;
      const newWidth = container.clientWidth;
      const newHeight = container.clientHeight;
      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(newWidth, newHeight);
    };

    window.addEventListener('resize', handleResize);

    // Animation Loop
    const clock = new THREE.Clock();

    const animate = () => {
      const delta = Math.min(clock.getDelta(), 0.05);

      // Continuous rotation + mouse dampening + scroll angle integration
      neuralGroup.rotation.y += 0.2 * delta;
      neuralGroup.rotation.x += 0.1 * delta;

      neuralGroup.rotation.y += (targetRotationY - neuralGroup.rotation.y) * 0.05;
      neuralGroup.rotation.x += (targetRotationX - neuralGroup.rotation.x) * 0.05;

      coreMesh.rotation.y -= 0.35 * delta;
      coreMesh.rotation.z += 0.25 * delta;

      renderer.render(scene, camera);
    };

    renderer.render(scene, camera);
    const stop = animateWhileVisible(container, animate);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      stop();
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      geometry.dispose();
      redMaterial.dispose();
      whiteMaterial.dispose();
      lineGeo.dispose();
      lineMaterial.dispose();
      coreGeo.dispose();
      coreWireMat.dispose();
      renderer.dispose();
    };
  }, []);

  const satelliteNodes = [
    { name: 'DATA', angle: 'top-8 left-1/4' },
    { name: 'VISION', angle: 'top-12 right-1/4' },
    { name: 'LANGUAGE', angle: 'bottom-12 left-1/4' },
    { name: 'LEARNING', angle: 'bottom-8 right-1/4' },
    { name: 'DECISION', angle: 'top-1/2 left-8' },
    { name: 'SYSTEMS', angle: 'top-1/2 right-8' },
  ];

  return (
    <section
      id="neural-core"
      className="relative min-h-screen w-full bg-[#050505] text-white py-24 sm:py-32 px-4 sm:px-8 md:px-12 flex flex-col justify-between overflow-hidden border-b border-white/10 select-none"
    >
      {/* Top Metadata */}
      <div className="flex justify-between items-center border-b border-white/10 pb-4 relative z-10">
        <div className="flex items-center space-x-3">
          <span className="font-mono text-xs font-bold px-2 py-0.5 bg-[#E50914] text-white rounded">
            NEURAL CORE
          </span>
          <span className="font-mono text-xs tracking-[0.25em] uppercase font-semibold text-gray-400">
            3D COMPUTATIONAL TOPOLOGY
          </span>
        </div>
        <div className="font-mono text-xs tracking-widest text-[#E50914]">
          140_SYNAPTIC_NODES
        </div>
      </div>

      {/* Center 3D WebGL Canvas Layer */}
      <div className="relative flex-1 flex items-center justify-center my-6 min-h-[450px]">
        {/* Three.js Container */}
        <div ref={containerRef} className="absolute inset-0 w-full h-full cursor-grab active:cursor-grabbing" />

        {/* Central Overlay Title */}
        <div className="relative z-10 text-center pointer-events-none">
          <span className="font-mono text-[10px] sm:text-xs text-[#E50914] tracking-[0.3em] uppercase block mb-1 font-bold">
            LATENT REPRESENTATION MATRIX
          </span>
          <h2 className="font-bebas text-6xl sm:text-8xl md:text-9xl text-white tracking-tighter leading-none">
            INTELLIGENCE
          </h2>
          <p className="font-mono text-xs text-gray-300 mt-2">
            Interactive Synaptic Space • Drag / Move Cursor
          </p>
        </div>

        {/* Floating Satellite Domain Markers */}
        {satelliteNodes.map((sat) => (
          <div
            key={sat.name}
            className={`hidden md:flex absolute ${sat.angle} z-10 bg-black/80 backdrop-blur-md border border-white/15 px-3 py-1.5 rounded-full font-mono text-[10px] tracking-widest text-gray-300 pointer-events-none`}
          >
            <span className="text-[#E50914] mr-1.5 font-bold">●</span>
            {sat.name}
          </div>
        ))}
      </div>

      {/* Bottom Telemetry Bar */}
      <div className="border-t border-white/10 pt-4 flex flex-col sm:flex-row justify-between items-center font-mono text-xs text-gray-400 gap-4 relative z-10">
        <div>TOPOLOGY: 768-D EMBEDDING LATTICE</div>
        <div className="text-[#E50914]">DECORATIVE VISUALISATION</div>
        <div>MOVE THE CURSOR TO ROTATE</div>
      </div>
    </section>
  );
};
