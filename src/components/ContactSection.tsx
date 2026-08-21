import React, { useState } from 'react';
import { Mail, Github, Linkedin, FileText, Check, Copy, ArrowUpRight, Send, Sparkles, ShieldCheck } from 'lucide-react';
import { sound } from '../utils/audio';
import { CircularDiagonalItem } from './CircularDiagonalMotion';
import kritarthPhoto from '../assets/images/kritarth_photo.png';

interface ContactSectionProps {
  scrollAngle?: number;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ scrollAngle = 0 }) => {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const emailAddress = 'saxenakritarth0205@gmail.com';

  const copyEmail = () => {
    sound.playClick(1000, 0.04);
    navigator.clipboard.writeText(emailAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;
    sound.playPulseSound();
    setSubmitted(true);
    setTimeout(() => {
      setName('');
      setEmail('');
      setMessage('');
      setSubmitted(false);
    }, 4000);
  };

  return (
    <section
      id="contact-section"
      className="relative min-h-screen w-full bg-[#FFFFFF] text-[#050505] py-24 sm:py-32 px-4 sm:px-8 md:px-12 border-b border-black/15 flex flex-col justify-between overflow-hidden"
    >
      {/* Top Metadata */}
      <CircularDiagonalItem speed={0.7} curveStrength={0.8}>
        <div className="flex flex-wrap justify-between items-center border-b border-black/10 pb-4 mb-16 gap-4">
          <div className="flex items-center space-x-3">
            <span className="font-mono text-xs font-bold px-2 py-0.5 bg-[#050505] text-white rounded">
              EPILOGUE
            </span>
            <span className="font-mono text-xs tracking-[0.25em] uppercase font-semibold text-[#050505]">
              INITIATE COLLABORATION
            </span>
          </div>
          <div className="font-mono text-xs tracking-widest text-[#E50914] font-bold">
            DIRECT_INBOX // 2026
          </div>
        </div>
      </CircularDiagonalItem>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start my-auto">
        
        {/* Left Column: Huge Editorial Headlines & Channels (7 cols) scrolling diagonally */}
        <div className="lg:col-span-7 space-y-8">
          <CircularDiagonalItem speed={1.3} curveStrength={1.4}>
            <div>
              {/* Profile Chip */}
              <div className="inline-flex items-center space-x-3 bg-black text-white px-3.5 py-1.5 rounded-full mb-6 border border-black/10 shadow-md">
                <div className="w-6 h-6 rounded-full border border-[#E50914] overflow-hidden">
                  <img
                    src={kritarthPhoto}
                    alt="Kritarth"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <span className="font-mono text-xs font-bold tracking-wider">
                  KRITARTH SAXENA // DIRECT ACCESS
                </span>
                <span className="w-2 h-2 rounded-full bg-green-400 animate-ping" />
              </div>

              <h2 className="font-bebas text-6xl sm:text-8xl md:text-9xl leading-[0.88] tracking-tight uppercase text-[#050505]">
                LET'S BUILD <br />
                <span className="text-[#E50914]">SOMETHING</span> <br />
                INTELLIGENT.
              </h2>
              <p className="font-sans text-base sm:text-xl text-neutral-800 leading-relaxed mt-6 max-w-xl">
                Have an ambitious AI problem, research concept, autonomous vision requirement, or production system to engineer? Let's build the architecture around it.
              </p>
            </div>
          </CircularDiagonalItem>

          {/* Action Outlined Buttons scrolling diagonally */}
          <CircularDiagonalItem speed={1.2} curveStrength={1.3}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 font-mono text-xs">
              {/* Copy Email Button */}
              <button
                onClick={copyEmail}
                className="flex items-center justify-between p-4 bg-neutral-50 border border-black/15 rounded-xl hover:border-[#E50914] hover:shadow-lg transition-all cursor-pointer group text-left"
              >
                <div>
                  <span className="text-[10px] text-neutral-500 block uppercase">DIRECT EMAIL</span>
                  <span className="font-bold text-black group-hover:text-[#E50914]">
                    {emailAddress}
                  </span>
                </div>
                {copied ? (
                  <Check className="w-5 h-5 text-green-600 shrink-0" />
                ) : (
                  <Copy className="w-4 h-4 text-neutral-400 group-hover:text-[#E50914] shrink-0" />
                )}
              </button>

              {/* GitHub */}
              <a
                href="https://github.com/saxenakritarth0205"
                target="_blank"
                rel="noreferrer"
                onClick={() => sound.playClick(800, 0.02)}
                className="flex items-center justify-between p-4 bg-neutral-50 border border-black/15 rounded-xl hover:border-[#E50914] hover:shadow-lg transition-all cursor-pointer group"
              >
                <div>
                  <span className="text-[10px] text-neutral-500 block uppercase">CODE REPOSITORIES</span>
                  <span className="font-bold text-black group-hover:text-[#E50914]">
                    GITHUB / SAXENAKRITARTH
                  </span>
                </div>
                <ArrowUpRight className="w-4 h-4 text-neutral-400 group-hover:text-[#E50914] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0" />
              </a>

              {/* LinkedIn */}
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                onClick={() => sound.playClick(800, 0.02)}
                className="flex items-center justify-between p-4 bg-neutral-50 border border-black/15 rounded-xl hover:border-[#E50914] hover:shadow-lg transition-all cursor-pointer group"
              >
                <div>
                  <span className="text-[10px] text-neutral-500 block uppercase">PROFESSIONAL NETWORK</span>
                  <span className="font-bold text-black group-hover:text-[#E50914]">
                    LINKEDIN PROFILE
                  </span>
                </div>
                <ArrowUpRight className="w-4 h-4 text-neutral-400 group-hover:text-[#E50914] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0" />
              </a>

              {/* Resume */}
              <a
                href="#terminal-section"
                onClick={() => {
                  sound.playClick(800, 0.02);
                  const el = document.getElementById('terminal-section');
                  el?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="flex items-center justify-between p-4 bg-neutral-50 border border-black/15 rounded-xl hover:border-[#E50914] hover:shadow-lg transition-all cursor-pointer group"
              >
                <div>
                  <span className="text-[10px] text-neutral-500 block uppercase">CURRICULUM VITAE</span>
                  <span className="font-bold text-black group-hover:text-[#E50914]">
                    SYSTEMS DOSSIER / CLI
                  </span>
                </div>
                <FileText className="w-4 h-4 text-neutral-400 group-hover:text-[#E50914] shrink-0" />
              </a>
            </div>
          </CircularDiagonalItem>
        </div>

        {/* Right Column: Direct Transmission Form (5 cols) scrolling diagonally */}
        <div className="lg:col-span-5">
          <CircularDiagonalItem speed={1.3} curveStrength={1.4}>
            <div className="bg-[#050505] text-white p-6 sm:p-8 rounded-2xl shadow-2xl border border-black/20">
              <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
                <span className="font-mono text-xs text-[#E50914] font-bold">
                  SEND TRANSMISSION
                </span>
                <span className="font-mono text-[10px] text-gray-400">
                  RESPONSE: &lt; 24 HOURS
                </span>
              </div>

              {submitted ? (
                <div className="py-12 text-center space-y-3 font-mono">
                  <Sparkles className="w-8 h-8 text-[#E50914] mx-auto animate-bounce" />
                  <h4 className="font-syne font-bold text-xl text-white">
                    TRANSMISSION DISPATCHED
                  </h4>
                  <p className="text-xs text-gray-300">
                    Your message has been encoded and forwarded to Kritarth Saxena.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 font-mono text-xs">
                  <div>
                    <label className="block text-gray-400 mb-1 uppercase text-[10px]">
                      YOUR NAME / ORGANIZATION
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Elena Rostova / Autonomous Labs"
                      className="w-full bg-[#121216] border border-white/15 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#E50914] transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-400 mb-1 uppercase text-[10px]">
                      CONTACT EMAIL
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g. elena@research.ai"
                      className="w-full bg-[#121216] border border-white/15 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#E50914] transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-400 mb-1 uppercase text-[10px]">
                      SYSTEM SPECIFICATIONS / MESSAGE
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Describe your engineering challenge or collaboration opportunity..."
                      className="w-full bg-[#121216] border border-white/15 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#E50914] transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full flex items-center justify-center space-x-2 bg-[#E50914] hover:bg-[#FF2E36] text-white font-bold py-3.5 rounded-xl transition-all shadow-lg cursor-pointer"
                  >
                    <span>TRANSMIT MESSAGE</span>
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </form>
              )}
            </div>
          </CircularDiagonalItem>
        </div>

      </div>

      {/* Bottom Footer */}
      <div className="mt-16 pt-4 border-t border-black/10 flex flex-col sm:flex-row justify-between items-center font-mono text-xs text-neutral-500 gap-2">
        <span>KRITARTH SAXENA • AI / ML SYSTEMS</span>
        <span className="text-[#E50914]">GLOBAL AVAILABILITY // IMMEDIATE START</span>
      </div>
    </section>
  );
};
