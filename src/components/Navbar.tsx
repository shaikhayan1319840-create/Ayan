import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Gamepad2, Download, Users, Globe, Settings, Sliders, Monitor, Cpu, Sparkles, ShieldCheck } from 'lucide-react';
import { PageType, GraphicQuality } from '../types';

interface NavbarProps {
  activeTab: PageType;
  setActiveTab: (tab: PageType) => void;
  gameMode: 'online' | 'single';
  setGameMode: (mode: 'online' | 'single') => void;
  graphicQuality: GraphicQuality;
  setGraphicQuality: (quality: GraphicQuality) => void;
}

export default function Navbar({ activeTab, setActiveTab, gameMode, setGameMode, graphicQuality, setGraphicQuality }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [showGraphicsPanel, setShowGraphicsPanel] = useState(false);

  const navItems: { id: PageType; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'features', label: 'Features' },
    { id: 'vehicles', label: 'Vehicles' },
    { id: 'characters', label: 'Characters' },
    { id: 'map', label: 'World Map' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'news', label: 'News' },
    { id: 'download', label: 'Download' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleTabClick = (tabId: PageType) => {
    setActiveTab(tabId);
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-panel-heavy border-b border-white/10" id="main-navigation-bar">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center gap-3 cursor-pointer" onClick={() => handleTabClick('home')} id="nav-logo-container">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-orange-500 to-sky-500 flex items-center justify-center shadow-lg shadow-sky-500/10">
              <Gamepad2 className="w-6 h-6 text-white" />
            </div>
            <div>
              <span className="font-display font-extrabold text-xl tracking-wider bg-gradient-to-r from-orange-500 to-sky-400 bg-clip-text text-transparent">
                PROJECT EMPIRE
              </span>
              <span className="block text-[8px] font-mono tracking-widest text-sky-400 font-bold uppercase">
                Open World Action
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1 xl:gap-2" id="nav-desktop-links">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-item-${item.id}`}
                  onClick={() => handleTabClick(item.id)}
                  className={`relative px-3 py-2 rounded-md font-sans text-sm font-medium tracking-wide transition-colors duration-300 focus:outline-none ${
                    isActive ? 'text-orange-400' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  <span className="relative z-10">{item.label}</span>
                  {isActive && (
                    <motion.div
                      layoutId="activeTabUnderline"
                      className="absolute bottom-0 left-1/4 right-1/4 h-0.5 bg-gradient-to-r from-orange-500 to-sky-400 rounded-full"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Mode Switcher, Graphics Config & Play CTA Button */}
          <div className="hidden lg:flex items-center gap-4" id="nav-desktop-cta">
            {/* Interactive Game Mode Selection Pill */}
            <div className="flex items-center bg-black/40 rounded-xl p-1 border border-white/10" id="global-mode-switcher" title="Choose Active World Mode">
              <button
                onClick={() => setGameMode('online')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[10px] font-display font-black tracking-wider uppercase transition-all duration-300 focus:outline-none cursor-pointer ${
                  gameMode === 'online'
                    ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-md shadow-orange-500/20'
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
                id="switcher-btn-online"
              >
                <Users className="w-3.5 h-3.5" />
                <span>ONLINE MULTIPLAYER</span>
              </button>
              <button
                onClick={() => setGameMode('single')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[10px] font-display font-black tracking-wider uppercase transition-all duration-300 focus:outline-none cursor-pointer ${
                  gameMode === 'single'
                    ? 'bg-gradient-to-r from-sky-500 to-indigo-500 text-white shadow-md shadow-sky-500/20'
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
                id="switcher-btn-single"
              >
                <Globe className="w-3.5 h-3.5" />
                <span>SINGLE WORLD</span>
              </button>
            </div>

            {/* Graphics Engine Quick Config Popover */}
            <div className="relative" id="global-graphics-config-popover">
              <button
                onClick={() => setShowGraphicsPanel(!showGraphicsPanel)}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-xl border font-mono text-[10px] font-bold tracking-widest uppercase transition-all duration-300 focus:outline-none cursor-pointer ${
                  showGraphicsPanel
                    ? 'bg-orange-500/20 border-orange-500 text-orange-400 glow-orange'
                    : 'bg-black/40 border-white/10 text-slate-300 hover:text-white hover:border-white/20'
                }`}
                title="Visual Graphics Configurator"
                id="graphics-trigger-btn"
              >
                <Sliders className={`w-3.5 h-3.5 ${showGraphicsPanel ? 'animate-pulse text-orange-500' : ''}`} />
                <span>GFX: {graphicQuality}</span>
              </button>

              <AnimatePresence>
                {showGraphicsPanel && (
                  <motion.div
                    initial={{ opacity: 0, y: 15, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute right-0 mt-3.5 w-80 rounded-2xl border border-white/10 bg-slate-950/95 p-5 shadow-2xl backdrop-blur-xl z-50 text-left space-y-4"
                    id="graphics-dropdown-card"
                  >
                    {/* Header */}
                    <div className="flex items-center justify-between border-b border-white/5 pb-2.5">
                      <div className="flex items-center gap-2">
                        <Monitor className="w-4 h-4 text-orange-500" />
                        <span className="font-display font-extrabold text-xs tracking-wider uppercase text-white">VISUAL RENDER ENGINE</span>
                      </div>
                      <span className="font-mono text-[8px] bg-sky-500/10 text-sky-400 border border-sky-500/20 px-1.5 py-0.5 rounded uppercase font-bold tracking-widest">UE5 NEXT-GEN</span>
                    </div>

                    {/* Quality presets */}
                    <div className="space-y-2">
                      <span className="block font-mono text-[9px] text-slate-500 uppercase tracking-widest">SELECT QUALITY PRESET</span>
                      <div className="grid grid-cols-3 gap-1.5">
                        {(['low', 'high', 'max'] as const).map((q) => {
                          const isActive = graphicQuality === q;
                          let bgActive = 'bg-white/10 border-white/20 text-white';
                          if (isActive) {
                            if (q === 'low') {
                              bgActive = 'bg-emerald-500/15 border-emerald-500/40 text-emerald-400';
                            } else if (q === 'high') {
                              bgActive = 'bg-sky-500/15 border-sky-500/40 text-sky-400';
                            } else {
                              bgActive = 'bg-orange-500/15 border-orange-500/40 text-orange-400';
                            }
                          }
                          return (
                            <button
                              key={q}
                              onClick={() => {
                                setGraphicQuality(q);
                              }}
                              className={`py-1.5 rounded-lg border font-mono text-[9px] font-black uppercase tracking-widest transition-all duration-200 cursor-pointer focus:outline-none text-center ${
                                isActive ? bgActive : 'bg-black/25 border-white/5 text-slate-500 hover:text-slate-300 hover:border-white/10'
                              }`}
                            >
                              {q}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Rendering Diagnostics */}
                    <div className="space-y-2.5 bg-black/40 rounded-xl p-3 border border-white/5">
                      <span className="block font-mono text-[8px] text-slate-400 uppercase tracking-widest">HARDWARE SIMULATION</span>
                      
                      {/* VRAM Meter */}
                      <div className="space-y-1">
                        <div className="flex justify-between font-mono text-[9px]">
                          <span className="text-slate-500 uppercase">GPU VRAM ALLOCATION</span>
                          <span className="text-white font-bold">
                            {graphicQuality === 'low' ? '2.4 GB / 12 GB' : graphicQuality === 'high' ? '5.8 GB / 12 GB' : '11.4 GB / 12 GB'}
                          </span>
                        </div>
                        <div className="h-1.5 bg-slate-900 rounded-full overflow-hidden border border-white/5">
                          <motion.div
                            className={`h-full ${
                              graphicQuality === 'low' ? 'bg-emerald-500' : graphicQuality === 'high' ? 'bg-sky-400' : 'bg-gradient-to-r from-orange-500 to-red-500'
                            }`}
                            initial={{ width: '0%' }}
                            animate={{
                              width: graphicQuality === 'low' ? '20%' : graphicQuality === 'high' ? '48%' : '95%'
                            }}
                            transition={{ type: 'spring', stiffness: 80 }}
                          />
                        </div>
                      </div>

                      {/* Performance Target & Features list */}
                      <div className="space-y-1.5 pt-1 text-[10px] font-sans border-t border-white/5">
                        <div className="flex justify-between">
                          <span className="text-slate-400">Target Framerate:</span>
                          <span className="font-mono text-white font-semibold">
                            {graphicQuality === 'low' ? '120-144 FPS' : graphicQuality === 'high' ? '75-90 FPS' : '60 FPS Cinematic'}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-400">Raytracing Shadows:</span>
                          <span className="font-mono text-white font-semibold">
                            {graphicQuality === 'low' ? 'OFF' : graphicQuality === 'high' ? 'Medium' : 'RTX Overdrive'}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-400">Atmospheric Density:</span>
                          <span className="font-mono text-white font-semibold">
                            {graphicQuality === 'low' ? 'Low (Saves VRAM)' : graphicQuality === 'high' ? 'High Res Fog' : 'Fluid Embers (Active)'}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 text-[9px] font-mono text-slate-500 justify-center uppercase">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                      <span>APPLIED DIRECTLY TO GRAPHIC DRIVER</span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button
              onClick={() => handleTabClick('download')}
              className="relative overflow-hidden group px-5 py-2.5 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-sans font-bold text-xs tracking-wider uppercase rounded-md shadow-lg shadow-orange-500/20 flex items-center gap-2 transition-all duration-300 transform hover:-translate-y-0.5 focus:outline-none"
              id="desktop-cta-download"
            >
              <Download className="w-4 h-4 transition-transform group-hover:translate-y-0.5" />
              <span>PLAY NOW</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden" id="nav-mobile-hamburger">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-slate-400 hover:text-white hover:bg-slate-800/50 focus:outline-none"
              id="mobile-menu-toggle-btn"
            >
              {isOpen ? <X className="h-6 h-6" /> : <Menu className="h-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden glass-panel-heavy border-t border-white/10 overflow-hidden"
            id="mobile-navigation-panel"
          >
            <div className="px-2 pt-2 pb-6 space-y-1">
              {navItems.map((item) => {
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    id={`mobile-nav-item-${item.id}`}
                    onClick={() => handleTabClick(item.id)}
                    className={`flex w-full items-center px-4 py-3 rounded-lg text-base font-medium tracking-wide transition-all ${
                      isActive
                        ? 'text-orange-400 bg-orange-500/10 border-l-4 border-orange-500 pl-3'
                        : 'text-slate-300 hover:text-white hover:bg-slate-800/40 pl-4'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
              {/* Mobile Game Mode Switcher */}
              <div className="px-4 py-3 border-t border-b border-white/5 my-2">
                <span className="block text-[9px] font-mono tracking-widest text-slate-500 uppercase mb-2">ACTIVE WORLD STATE</span>
                <div className="grid grid-cols-2 gap-2 bg-black/30 rounded-xl p-1 border border-white/10" id="mobile-mode-switcher">
                  <button
                    onClick={() => setGameMode('online')}
                    className={`flex items-center justify-center gap-1.5 py-2 rounded-lg text-[10px] font-display font-black tracking-wider uppercase transition-all focus:outline-none cursor-pointer ${
                      gameMode === 'online'
                        ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white'
                        : 'text-slate-400 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <Users className="w-3.5 h-3.5" />
                    <span>ONLINE MULTI</span>
                  </button>
                  <button
                    onClick={() => setGameMode('single')}
                    className={`flex items-center justify-center gap-1.5 py-2 rounded-lg text-[10px] font-display font-black tracking-wider uppercase transition-all focus:outline-none cursor-pointer ${
                      gameMode === 'single'
                        ? 'bg-gradient-to-r from-sky-500 to-indigo-500 text-white'
                        : 'text-slate-400 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <Globe className="w-3.5 h-3.5" />
                    <span>SINGLE WORLD</span>
                  </button>
                </div>
              </div>

              {/* Mobile Graphics Switcher */}
              <div className="px-4 py-3 border-b border-white/5 my-2">
                <span className="block text-[9px] font-mono tracking-widest text-slate-500 uppercase mb-2">GRAPHICS ENGINE QUALITY</span>
                <div className="grid grid-cols-3 gap-2 bg-black/30 rounded-xl p-1 border border-white/10" id="mobile-graphics-switcher">
                  {(['low', 'high', 'max'] as const).map((q) => {
                    const isActive = graphicQuality === q;
                    let btnStyle = 'text-slate-400 hover:text-white hover:bg-white/5';
                    if (isActive) {
                      if (q === 'low') btnStyle = 'bg-emerald-500 text-white';
                      else if (q === 'high') btnStyle = 'bg-sky-500 text-white';
                      else btnStyle = 'bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-md shadow-orange-500/20';
                    }
                    return (
                      <button
                        key={q}
                        onClick={() => setGraphicQuality(q)}
                        className={`flex items-center justify-center gap-1 py-2 rounded-lg text-[10px] font-display font-black tracking-wider uppercase transition-all focus:outline-none cursor-pointer ${btnStyle}`}
                      >
                        <Sliders className="w-3 h-3" />
                        <span>{q}</span>
                      </button>
                    );
                  })}
                </div>
                {/* Simulated frame performance tag for mobile */}
                <div className="mt-2 text-center text-[9px] font-mono text-slate-400">
                  {graphicQuality === 'low' ? (
                    <span className="text-emerald-400">FPS FOCUS: 144 FPS / STANDARD RENDER</span>
                  ) : graphicQuality === 'high' ? (
                    <span className="text-sky-400">BALANCED FOCUS: 90 FPS / SHADERS ENABLED</span>
                  ) : (
                    <span className="text-orange-400 animate-pulse">CINEMATIC FOCUS: 60 FPS / RAYTRACING ENGINE ACTIVE</span>
                  )}
                </div>
              </div>

              <div className="pt-4 px-4" id="mobile-nav-cta-container">
                <button
                  onClick={() => handleTabClick('download')}
                  className="w-full py-3 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-sans font-bold tracking-wider uppercase rounded-md shadow-lg shadow-orange-500/25 flex items-center justify-center gap-2"
                  id="mobile-cta-download"
                >
                  <Download className="w-5 h-5" />
                  <span>PLAY NOW</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
