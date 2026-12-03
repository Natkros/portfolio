import React from 'react';
import { ArrowUpRight, Github, ExternalLink } from 'lucide-react';
import { MORE_PROJECTS } from '../data/portfolioData';

export const MoreProjects: React.FC = () => (
  <section className="relative w-full bg-[#050505] text-white py-20 sm:py-24 px-4 sm:px-8 md:px-12 border-b border-white/10">
    <div className="flex flex-wrap justify-between items-end border-b border-white/10 pb-6 mb-10 gap-4">
      <h2 className="font-bebas text-5xl sm:text-7xl leading-none">
        MORE ON <span className="text-[#E50914]">GITHUB</span>
      </h2>
      <a href="https://github.com/Natkros" target="_blank" rel="noreferrer" className="flex items-center gap-2 font-mono text-xs text-gray-300 hover:text-[#E50914] transition-colors">
        ALL REPOSITORIES <ArrowUpRight className="w-4 h-4" />
      </a>
    </div>

    <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:pr-16">
      {MORE_PROJECTS.map((p) => (
        <li key={p.repo} className="flex flex-col bg-[#0A0A0C] border border-white/10 hover:border-[#E50914] rounded-2xl p-6 transition-colors">
          <h3 className="font-syne font-bold text-lg mb-2">{p.title}</h3>
          <p className="font-sans text-sm text-gray-300 leading-relaxed flex-1">{p.blurb}</p>
          <div className="flex flex-wrap gap-2 mt-4">
            {p.tech.map((t) => (
              <span key={t} className="font-mono text-[10px] bg-white/5 border border-white/10 text-gray-300 px-2.5 py-1 rounded-full">{t}</span>
            ))}
          </div>
          <div className="flex gap-5 mt-5 font-mono text-xs">
            <a href={`https://github.com/Natkros/${p.repo}`} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 hover:text-[#E50914] transition-colors">
              <Github className="w-4 h-4" /> CODE
            </a>
            {p.demo && (
              <a href={p.demo} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-[#E50914] hover:text-white transition-colors">
                <ExternalLink className="w-4 h-4" /> LIVE DEMO
              </a>
            )}
          </div>
        </li>
      ))}
    </ul>
  </section>
);
