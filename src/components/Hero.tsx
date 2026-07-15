import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Download, X, Volume2, VolumeX, Shield, Users, Compass, Globe, Sparkles, Trophy } from 'lucide-react';
import { PageType } from '../types';

interface HeroProps {
  setActiveTab: (tab: PageType) => void;
  gameMode: 'online' | 'single';
  setGameMode: (mode: 'online' | 'single') => void;
  graphicQuality?: 'low' | 'high' | 'max';
}

export default function Hero({ setActiveTab, gameMode, setGameMode, graphicQuality = 'high' }: HeroProps) {
  const [showTrailer, setShowTrailer] = useState(false);
  const [soundOn, setSoundOn] = useState(true);
  const [currentSubtitle, setCurrentSubtitle] = useState('');

  // Subtitle sequences for the simulated trailer
  const subtitleScript = [
    { time: 500, text: "[Tire screeching] In this city, power isn't given..." },
    { time: 3500, text: "...it's taken by force." },
    { time: 6000, text: "From the luxury villas on the cliffs..." },
    { time: 9000, text: "...to the high-speed chases down the neon strip." },
    { time: 12000, text: "Assemble your crew. Build your syndicate." },
    { time: 15500, text: "This is YOUR Empire. Are you ready?" },
  ];

  useEffect(() => {
    if (!showTrailer) {
      setCurrentSubtitle('');
      return;
    }

    const timers = subtitleScript.map((sub) => {
      return setTimeout(() => {
        setCurrentSubtitle(sub.text);
      }, sub.time);
    });

    return () => {
      timers.forEach((t) => clearTimeout(t));
    };
  }, [showTrailer]);

  const handlePlayNow = () => {
    setActiveTab('download');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20" id="hero-section">
      {/* Background Image with Rich Overlays */}
      <div className="absolute inset-0 z-0">
        <img
          src="/src/assets/images/gta_hero_bg_1783938595995.jpg"
          alt="Open World Adventure City Skyline"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center scale-105 filter brightness-[0.75] contrast-[1.05]"
          id="hero-bg-img"
        />
        {/* Cinematic gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-game-darker via-game-darker/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-game-darker/80 via-transparent to-game-darker/50" />
        {/* Subtle scanning lines or grid */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0)_0%,rgba(5,7,12,0.6)_100%)] pointer-events-none" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center" id="hero-content-wrapper">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="space-y-6"
        >
          {/* Tagline Badge & Graphic State Status */}
          <div className="flex flex-wrap items-center justify-center gap-3" id="hero-badges-wrapper">
            <div className="inline-flex items-center gap-2.5 px-4.5 py-2 rounded-full glass-panel border border-white/10 text-xs font-mono uppercase tracking-widest text-sky-400 font-bold shadow-lg" id="hero-badge">
              <span className={`flex h-2.5 w-2.5 rounded-full ${gameMode === 'online' ? 'bg-orange-500 animate-pulse' : 'bg-sky-400 animate-pulse'}`} />
              {gameMode === 'online' ? (
                <span className="text-orange-400">ONLINE LOBBY: CREW SYNDICATE LIVE</span>
              ) : (
                <span className="text-sky-400">SINGLE WORLD: OFFLINE STORY MODE</span>
              )}
            </div>

            <div className="inline-flex items-center gap-2.5 px-4.5 py-2 rounded-full bg-slate-950/80 border border-white/10 text-xs font-mono uppercase tracking-widest font-bold shadow-lg" id="hero-graphics-badge">
              {graphicQuality === 'max' ? (
                <>
                  <span className="flex h-2.5 w-2.5 rounded-full bg-orange-500 animate-pulse" />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-300">UE5 OVERDRIVE (RAYTRACING)</span>
                </>
              ) : graphicQuality === 'high' ? (
                <>
                  <span className="flex h-2.5 w-2.5 rounded-full bg-sky-400" />
                  <span className="text-sky-400">HIGH QUALITY (1440P SHADERS)</span>
                </>
              ) : (
                <>
                  <span className="flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  <span className="text-emerald-400">PERFORMANCE MODE (120+ FPS)</span>
                </>
              )}
            </div>
          </div>

          {/* Huge Cinematic Title */}
          <h1 className="font-display font-extrabold text-5xl sm:text-7xl lg:text-8xl tracking-tight text-white uppercase select-none leading-none filter drop-shadow-[0_10px_10px_rgba(0,0,0,0.8)]" id="hero-title">
            <span className="block bg-gradient-to-b from-white to-slate-200 bg-clip-text text-transparent">
              {gameMode === 'online' ? 'CREW ALLIANCE' : 'SINGLE PLAYER'}
            </span>
            <span className={`block bg-gradient-to-r bg-clip-text text-transparent ${gameMode === 'online' ? 'from-orange-500 via-amber-400 to-red-500 glow-orange' : 'from-sky-400 via-teal-300 to-indigo-500 shadow-sky-500/20'}`}>
              {gameMode === 'online' ? 'MULTIPLAYER' : 'SANDBOX WORLD'}
            </span>
          </h1>

          {/* Elegant Subtitle */}
          <p className="max-w-2xl mx-auto font-sans font-medium text-lg sm:text-xl text-slate-300 tracking-wide leading-relaxed filter drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]" id="hero-subtitle">
            {gameMode === 'online' ? (
              "Assemble your ultimate crew. Dominate persistent turf wars, complete co-op heist contracts with proximity voice chat, trade premium vehicle models, and run the server's stock exchange."
            ) : (
              "Dive into the deep cinematic solo story campaign. Advance through 45 high-stakes missions, purchase real estate, build a local drug and garage cartel, and rule the city entirely at your own pace."
            )}
          </p>

          {/* Quick toggle directly in the Hero */}
          <div className="flex justify-center pt-2">
            <div className="flex bg-slate-950/90 rounded-2xl p-1 border border-white/10" id="hero-mode-toggle-bar">
              <button
                onClick={() => setGameMode('online')}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-display font-black tracking-wider uppercase transition-all duration-300 focus:outline-none cursor-pointer ${
                  gameMode === 'online'
                    ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-lg shadow-orange-500/10'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Users className="w-4 h-4" />
                <span>MULTIPLE PLAYERS</span>
              </button>
              <button
                onClick={() => setGameMode('single')}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-display font-black tracking-wider uppercase transition-all duration-300 focus:outline-none cursor-pointer ${
                  gameMode === 'single'
                    ? 'bg-gradient-to-r from-sky-500 to-indigo-500 text-white shadow-lg shadow-sky-500/10'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Globe className="w-4 h-4" />
                <span>SOLO SANDBOX</span>
              </button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4" id="hero-actions">
            <button
              onClick={handlePlayNow}
              className={`w-full sm:w-auto flex items-center justify-center gap-3 px-8 py-4 text-white font-sans font-bold tracking-wider uppercase rounded-lg shadow-xl transform hover:-translate-y-1 transition-all duration-300 focus:outline-none cursor-pointer ${
                gameMode === 'online'
                  ? 'bg-gradient-to-r from-orange-500 to-red-500 shadow-orange-500/30'
                  : 'bg-gradient-to-r from-sky-500 to-indigo-500 shadow-sky-500/30'
              }`}
              id="hero-play-now-btn"
            >
              <Download className="w-5 h-5" />
              <span>
                {gameMode === 'online' ? 'JOIN ONLINE SERVER' : 'LAUNCH STORY MODE'}
              </span>
            </button>

            <button
              onClick={() => setShowTrailer(true)}
              className="w-full sm:w-auto flex items-center justify-center gap-3 px-8 py-4 bg-slate-900/80 hover:bg-slate-800 text-white font-sans font-semibold tracking-wider uppercase rounded-lg border border-white/20 hover:border-white/40 shadow-xl backdrop-blur-md transform hover:-translate-y-1 transition-all duration-300 focus:outline-none cursor-pointer"
              id="hero-watch-trailer-btn"
            >
              <Play className="w-5 h-5 text-orange-400 fill-orange-400" />
              <span>Watch Trailer</span>
            </button>
          </div>

          {/* Interactive Server/Story status bar */}
          <div className="flex items-center justify-center gap-4 font-mono text-[10px] text-slate-400 uppercase">
            {gameMode === 'online' ? (
              <>
                <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" /> CLOUD NODES: ACTIVE</span>
                <span>●</span>
                <span>PING: 24MS</span>
                <span>●</span>
                <span className="text-orange-400 font-bold">42,912 PLAYERS ONLINE</span>
              </>
            ) : (
              <>
                <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-sky-400 animate-pulse" /> OFFLINE ENGINE: LOADED</span>
                <span>●</span>
                <span>STORY MISSIONS: 12 / 45</span>
                <span>●</span>
                <span className="text-sky-400 font-bold">EMPIRE LEVEL: 24 (DON)</span>
              </>
            )}
          </div>
        </motion.div>

        {/* Feature Highlights Panel */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-20 max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-6"
          id="hero-mini-features"
        >
          <div className="flex items-center gap-4 p-4 rounded-xl glass-panel border-white/5 hover:border-sky-500/20 transition-all duration-300 text-left">
            <div className="p-3 rounded-lg bg-sky-500/10 text-sky-400">
              <Compass className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-display font-semibold text-sm tracking-wide text-white">Massive Realm</h3>
              <p className="text-xs text-slate-400">Cities, beaches, castles & farms</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 rounded-xl glass-panel border-white/5 hover:border-orange-500/20 transition-all duration-300 text-left">
            <div className="p-3 rounded-lg bg-orange-500/10 text-orange-400">
              <Shield className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-display font-semibold text-sm tracking-wide text-white">Wanted System</h3>
              <p className="text-xs text-slate-400">Military bases & police pursuits</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 rounded-xl glass-panel border-white/5 hover:border-sky-500/20 transition-all duration-300 text-left">
            <div className="p-3 rounded-lg bg-sky-500/10 text-sky-400">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-display font-semibold text-sm tracking-wide text-white">Live Multiplayer</h3>
              <p className="text-xs text-slate-400">Clans, voice chat & active leaderboards</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Trailer Cinematic Modal */}
      <AnimatePresence>
        {showTrailer && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-md"
            id="trailer-modal"
          >
            <div className="relative w-full max-w-5xl aspect-video rounded-2xl overflow-hidden glass-panel-heavy shadow-2xl border border-white/10" id="trailer-viewport">
              {/* Animated Trailer Video Simulator */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/40 z-10 pointer-events-none" />

              {/* simulated moving gameplay clips via beautiful parallax scaling */}
              <div className="absolute inset-0 bg-slate-900 flex items-center justify-center overflow-hidden">
                <motion.img
                  initial={{ scale: 1.2, x: -20 }}
                  animate={{ scale: 1.0, x: 20 }}
                  transition={{ duration: 18, repeat: Infinity, repeatType: 'reverse' }}
                  src="/src/assets/images/gta_hero_bg_1783938595995.jpg"
                  className="w-full h-full object-cover filter brightness-[0.85]"
                  referrerPolicy="no-referrer"
                  alt="Gameplay Trailer Clip"
                />

                {/* Tactical Scanning HUD Overlay */}
                <div className="absolute inset-0 p-6 flex flex-col justify-between z-10 font-mono text-[10px] text-sky-400 select-none">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-bold tracking-widest text-white text-xs">OWA_ENGINE_ALPHA_2026</p>
                      <p>FPS: 60 / RAY_TRACING: DIRECTX12</p>
                      <p>VRAM TEMP: 62°C</p>
                    </div>
                    <div className="text-right">
                      <p className="text-orange-500 font-bold uppercase animate-pulse">● RECORDING GAMEPLAY</p>
                      <p>MAP ZONE: DOWNTOWN SYNDICATE</p>
                    </div>
                  </div>

                  {/* Subtitle Display */}
                  <div className="self-center text-center max-w-xl pb-10" id="trailer-subtitles">
                    <AnimatePresence mode="wait">
                      {currentSubtitle && (
                        <motion.p
                          key={currentSubtitle}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          className="font-display font-bold text-lg sm:text-2xl text-amber-300 tracking-wide filter drop-shadow-[0_2px_4px_rgba(0,0,0,1)] uppercase"
                        >
                          {currentSubtitle}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>

                  <div className="flex justify-between items-end">
                    <p>REPRESENTATIVE GAMEPLAY INTERACTIVE SEQUENCE</p>
                    <p className="text-white bg-red-600 px-2 py-0.5 rounded font-sans font-bold text-xs">M-RATED</p>
                  </div>
                </div>
              </div>

              {/* Close Button & Soundtrack Controllers */}
              <div className="absolute top-4 right-4 z-20 flex items-center gap-3">
                <button
                  onClick={() => setSoundOn(!soundOn)}
                  className="p-2.5 rounded-full bg-slate-900/85 hover:bg-slate-800 text-slate-300 hover:text-white border border-white/10 transition-all focus:outline-none cursor-pointer"
                  title="Toggle Soundtrack Sound"
                  id="trailer-toggle-sound-btn"
                >
                  {soundOn ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5 text-orange-500" />}
                </button>

                <button
                  onClick={() => setShowTrailer(false)}
                  className="p-2.5 rounded-full bg-orange-500 hover:bg-orange-600 text-white shadow-lg transition-all focus:outline-none cursor-pointer"
                  id="trailer-close-btn"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
