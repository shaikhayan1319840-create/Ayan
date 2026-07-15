import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Volume2, VolumeX, Shield, Play, ArrowRight, Sparkles, Navigation } from 'lucide-react';
import { PageType, GraphicQuality } from './types';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Features from './components/Features';
import Vehicles from './components/Vehicles';
import Characters from './components/Characters';
import GameMap from './components/GameMap';
import Gallery from './components/Gallery';
import News from './components/News';
import DownloadSection from './components/Download';
import ContactHub from './components/Contact';
import Footer from './components/Footer';
import GlobalChat from './components/GlobalChat';
import SmartphoneHUD from './components/SmartphoneHUD';

export default function App() {
  const [activeTab, setActiveTab] = useState<PageType>('home');
  const [gameMode, setGameMode] = useState<'online' | 'single'>('online');
  const [graphicQuality, setGraphicQuality] = useState<GraphicQuality>('high');
  const [showGraphicNotice, setShowGraphicNotice] = useState<string | null>(null);
  const [musicActive, setMusicActive] = useState<boolean>(false);
  const [audioCtx, setAudioCtx] = useState<AudioContext | null>(null);
  const [synthNodes, setSynthNodes] = useState<{ osc1: OscillatorNode; osc2: OscillatorNode; gainNode: GainNode } | null>(null);

  const handleSetGraphicQuality = (quality: GraphicQuality) => {
    setGraphicQuality(quality);
    let msg = '';
    if (quality === 'low') {
      msg = 'RENDER PIPELINE: PERFORMANCE PRESET ACTIVATED (120+ FPS TARGET)';
    } else if (quality === 'high') {
      msg = 'RENDER PIPELINE: BALANCED QUALITY ENGAGED (90 FPS TARGET)';
    } else {
      msg = 'RENDER PIPELINE: UNREAL ENGINE 5 OVERDRIVE ENGAGED (4K RAYTRACING)';
    }
    setShowGraphicNotice(msg);
    setTimeout(() => {
      setShowGraphicNotice((curr) => (curr === msg ? null : curr));
    }, 4000);
  };

  // Procedural Synth Soundtrack using Web Audio API (No files needed!)
  const toggleSoundtrack = () => {
    if (musicActive) {
      // Pause
      if (synthNodes) {
        try {
          synthNodes.gainNode.gain.setValueAtTime(0, audioCtx?.currentTime || 0);
        } catch (e) {}
      }
      setMusicActive(false);
    } else {
      // Play
      let ctx = audioCtx;
      if (!ctx) {
        ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
        setAudioCtx(ctx);
      }

      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      // Create dual ambient oscillators for cinematic game hum
      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const gainNode = ctx.createGain();

      osc1.type = 'sawtooth';
      osc2.type = 'triangle';

      // Low bass tones (e.g., C2 = 65.4Hz and Eb2 = 77.8Hz)
      osc1.frequency.setValueAtTime(65.41, ctx.currentTime);
      osc2.frequency.setValueAtTime(77.78, ctx.currentTime);

      // Connect filters for warm synth feel
      const lowpass = ctx.createBiquadFilter();
      lowpass.type = 'lowpass';
      lowpass.frequency.setValueAtTime(150, ctx.currentTime);
      lowpass.Q.setValueAtTime(1, ctx.currentTime);

      osc1.connect(lowpass);
      osc2.connect(lowpass);
      lowpass.connect(gainNode);
      gainNode.connect(ctx.destination);

      // Low ambient volume
      gainNode.gain.setValueAtTime(0, ctx.currentTime);
      gainNode.gain.linearRampToValueAtTime(0.04, ctx.currentTime + 2.5); // Warm fade-in

      // LFO modulation to simulate a shifting game engine/synthesizer pad
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.frequency.setValueAtTime(0.15, ctx.currentTime); // very slow pitch shift
      lfoGain.gain.setValueAtTime(1.5, ctx.currentTime);
      lfo.connect(lfoGain);
      lfoGain.connect(osc1.frequency);

      osc1.start();
      osc2.start();
      lfo.start();

      setSynthNodes({ osc1, osc2, gainNode });
      setMusicActive(true);
    }
  };

  // Clean up audio context on dismount
  useEffect(() => {
    return () => {
      if (synthNodes) {
        try {
          synthNodes.osc1.stop();
          synthNodes.osc2.stop();
        } catch (e) {}
      }
    };
  }, [synthNodes]);

  const renderActivePage = () => {
    switch (activeTab) {
      case 'home':
        return (
          <div className="space-y-0" id="home-stacked-feed">
            <Hero setActiveTab={setActiveTab} gameMode={gameMode} setGameMode={setGameMode} graphicQuality={graphicQuality} />
            <About />
            <Features />
            <Vehicles />
            <Characters />
            <GameMap gameMode={gameMode} setGameMode={setGameMode} graphicQuality={graphicQuality} />
            <Gallery />
            <News />
            <DownloadSection gameMode={gameMode} graphicQuality={graphicQuality} />
            <ContactHub />
          </div>
        );
      case 'about':
        return <About />;
      case 'features':
        return <Features />;
      case 'vehicles':
        return <Vehicles />;
      case 'characters':
        return <Characters />;
      case 'map':
        return <GameMap gameMode={gameMode} setGameMode={setGameMode} graphicQuality={graphicQuality} />;
      case 'gallery':
        return <Gallery />;
      case 'news':
        return <News />;
      case 'download':
        return <DownloadSection gameMode={gameMode} graphicQuality={graphicQuality} />;
      case 'contact':
        return <ContactHub />;
      default:
        return <Hero setActiveTab={setActiveTab} gameMode={gameMode} setGameMode={setGameMode} graphicQuality={graphicQuality} />;
    }
  };

  return (
    <div className="relative min-h-screen flex flex-col justify-between bg-game-darker text-white overflow-hidden" id="app-viewport-root">
      {/* Background radial glow spots from Sophisticated Dark theme */}
      <div className={`absolute top-0 right-0 w-[600px] h-[600px] rounded-full blur-[150px] -mr-48 -mt-48 pointer-events-none z-0 transition-all duration-1000 ${
        graphicQuality === 'max' ? 'bg-orange-600/25' : graphicQuality === 'high' ? 'bg-orange-600/10' : 'bg-orange-600/5'
      }`} />
      <div className={`absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full blur-[150px] -ml-48 -mb-48 pointer-events-none z-0 transition-all duration-1000 ${
        graphicQuality === 'max' ? 'bg-blue-600/25' : graphicQuality === 'high' ? 'bg-blue-600/10' : 'bg-blue-600/5'
      }`} />

      {/* Raytracing Sim Ambient Lighting Spot only in MAX Quality */}
      {graphicQuality === 'max' && (
        <div className="absolute top-1/2 left-1/4 w-[800px] h-[800px] bg-sky-500/5 rounded-full blur-[220px] -translate-x-1/2 -translate-y-1/2 pointer-events-none z-0 animate-pulse duration-[8000ms]" />
      )}

      {/* Dynamic Ambient Particles / Sparks only in MAX Graphics Mode */}
      {graphicQuality === 'max' && (
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
          {[...Array(20)].map((_, i) => {
            const leftVal = (i * 7.3) % 100;
            const duration = 9 + (i % 7);
            const delay = (i % 4) * 1.8;
            return (
              <motion.div
                key={i}
                className="absolute w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full bg-gradient-to-t from-orange-500/40 to-amber-400/5 blur-[0.5px]"
                style={{ left: `${leftVal}%`, bottom: '-10px' }}
                animate={{
                  y: [-10, -900],
                  x: [0, Math.sin(i) * 35],
                  opacity: [0, 0.75, 0],
                }}
                transition={{
                  duration: duration,
                  repeat: Infinity,
                  ease: 'linear',
                  delay: delay,
                }}
              />
            );
          })}
        </div>
      )}

      {/* Floating system-status HUD overlay for graphics pipe changes */}
      <AnimatePresence>
        {showGraphicNotice && (
          <motion.div
            initial={{ opacity: 0, y: -50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="fixed top-24 left-1/2 -translate-x-1/2 z-50 pointer-events-none"
            id="graphic-toast-notification"
          >
            <div className="px-6 py-3 rounded-xl bg-slate-950/95 border border-orange-500/40 text-orange-400 font-mono text-[10px] sm:text-xs font-bold tracking-widest uppercase shadow-2xl flex items-center gap-3 shadow-orange-500/20">
              <Sparkles className="w-4 h-4 animate-spin text-orange-400" />
              <span>{showGraphicNotice}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Fixed top navigation bar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        gameMode={gameMode}
        setGameMode={setGameMode}
        graphicQuality={graphicQuality}
        setGraphicQuality={handleSetGraphicQuality}
      />

      {/* Main page content area with animated page exits/enters */}
      <main className="flex-grow pt-20 relative z-10" id="main-content-viewport">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35, ease: 'easeInOut' }}
          >
            {renderActivePage()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Persistent global footer */}
      <Footer setActiveTab={setActiveTab} />

      {/* Immersive Sound Toggle Button in the bottom corner */}
      <div className="fixed bottom-6 left-6 z-40" id="soundtrack-global-toggle">
        <button
          onClick={toggleSoundtrack}
          className={`p-3.5 rounded-full border shadow-2xl transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer group focus:outline-none ${
            musicActive
              ? 'bg-orange-500 border-orange-500 text-white glow-orange'
              : 'bg-slate-950/85 hover:bg-slate-900 border-white/10 text-slate-400 hover:text-white'
          }`}
          title="Toggle Procedural Soundtrack"
          id="soundtrack-toggle-btn"
        >
          {musicActive ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5 text-orange-400" />}
          <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 font-mono text-[10px] font-bold uppercase tracking-wider block">
            {musicActive ? 'Soundtrack: Active' : 'Soundtrack: OFF'}
          </span>
        </button>
      </div>

      {/* Global Multiplayer Chat Panel */}
      <GlobalChat gameMode={gameMode} graphicQuality={graphicQuality} />

      {/* Global Smartphone HUD System */}
      <SmartphoneHUD gameMode={gameMode} graphicQuality={graphicQuality} />
    </div>
  );
}
