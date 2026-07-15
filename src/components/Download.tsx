import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Download, Monitor, Gamepad, Smartphone, Check, Cpu, HardDrive, Cpu as GpuIcon, HelpCircle, X, ShieldCheck } from 'lucide-react';
import { SystemRequirement } from '../types';

export default function DownloadSection({ gameMode = 'online', graphicQuality = 'high' }: { gameMode?: 'online' | 'single'; graphicQuality?: 'low' | 'high' | 'max' }) {
  const [reqTab, setReqTab] = useState<'minimum' | 'recommended'>('recommended');
  const [downloadProgress, setDownloadProgress] = useState<number | null>(null);
  const [downloadComplete, setDownloadComplete] = useState<boolean>(false);

  // System requirements config
  const requirements: Record<'minimum' | 'recommended', SystemRequirement> = {
    minimum: {
      os: 'Windows 10 64-bit (Version 21H1 or later)',
      cpu: 'Intel Core i5-8400 2.8GHz or AMD Ryzen 5 2600',
      ram: '12 GB DDR4 RAM',
      gpu: 'NVIDIA GeForce GTX 1060 6GB or AMD Radeon RX 590',
      storage: '80 GB HDD / SSD (Required)',
      directX: 'Version 12 compatible system'
    },
    recommended: {
      os: 'Windows 10/11 64-bit (Latest update)',
      cpu: 'Intel Core i7-10700K 3.8GHz or AMD Ryzen 7 5800X',
      ram: '16 GB Dual-Channel DDR4/DDR5 RAM',
      gpu: 'NVIDIA GeForce RTX 3060 Ti 8GB or AMD Radeon RX 6700 XT',
      storage: '80 GB NVMe PCIe SSD (Highly Recommended)',
      directX: 'Version 12 with Ray Tracing support'
    }
  };

  const activeReq = requirements[reqTab];
  const [downloadPlatform, setDownloadPlatform] = useState<'PC' | 'iOS' | 'Android' | null>(null);

  // Simulating the Game Launcher Setup download
  useEffect(() => {
    if (downloadProgress === null) return;
    if (downloadProgress >= 100) {
      setDownloadComplete(true);
      return;
    }

    const timer = setTimeout(() => {
      // Simulate random download speeds
      setDownloadProgress((prev) => (prev !== null ? Math.min(100, prev + Math.floor(Math.random() * 8) + 3) : 0));
    }, 180);

    return () => clearTimeout(timer);
  }, [downloadProgress]);

  const handleStartPCSetup = () => {
    setDownloadPlatform('PC');
    setDownloadProgress(0);
    setDownloadComplete(false);
  };

  const handleStartMobileSetup = (platform: 'iOS' | 'Android') => {
    setDownloadPlatform(platform);
    setDownloadProgress(0);
    setDownloadComplete(false);
  };

  const handleCloseProgress = () => {
    setDownloadProgress(null);
    setDownloadComplete(false);
    setDownloadPlatform(null);
  };

  return (
    <section className="relative py-24 bg-game-darker overflow-hidden font-sans" id="download-section">
      {/* Background circles */}
      <div className="absolute top-1/3 left-1/3 w-96 h-96 bg-orange-500/5 rounded-full filter blur-[150px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/3 w-96 h-96 bg-sky-500/5 rounded-full filter blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10" id="download-content-wrapper">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16" id="download-header">
          <h2 className="font-display font-extrabold text-xs tracking-widest text-orange-500 uppercase flex items-center justify-center gap-2 mb-3">
            <Download className="w-4 h-4 text-orange-400 animate-bounce" />
            Launch Terminal
          </h2>
          <h3 className="font-display font-bold text-3xl sm:text-5xl text-white uppercase tracking-tight">
            Deploy Game Client Now
          </h3>
          <p className="mt-4 font-sans text-slate-400">
            Join millions of empire builders worldwide. Select your platform below to download the game client or add to your catalog.
          </p>
        </div>

        {/* Platform selection row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16" id="platform-grid">
          
          {/* Windows PC */}
          <div className="group rounded-2xl border border-white/10 glass-panel p-6 flex flex-col justify-between hover:border-orange-500/40 transition-all duration-300" id="platform-pc-card">
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-orange-500/10 text-orange-400 border border-orange-500/20 inline-block">
                <Monitor className="w-8 h-8" />
              </div>
              <div>
                <h4 className="font-display font-bold text-xl text-white uppercase">WINDOWS PC</h4>
                <p className="text-xs text-slate-400 mt-1 font-sans">Deploy the bespoke high-speed OWA Client Launcher.</p>
              </div>
              <ul className="space-y-1.5 font-mono text-[10px] text-slate-500 uppercase">
                <li>● Launcher version: v1.42</li>
                <li>● Download size: ~124MB</li>
                <li>● Anti-Cheat: Fortified active</li>
              </ul>
            </div>
            <div className="pt-6">
              <button
                onClick={handleStartPCSetup}
                className="w-full py-3 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-display font-bold text-xs uppercase tracking-wider rounded-xl shadow-lg shadow-orange-500/10 flex items-center justify-center gap-2 cursor-pointer focus:outline-none"
                id="pc-client-download-btn"
              >
                <Download className="w-4 h-4" />
                <span>DOWNLOAD INSTALLER</span>
              </button>
            </div>
          </div>

          {/* PlayStation 5 */}
          <div className="group rounded-2xl border border-white/5 bg-slate-900/40 p-6 flex flex-col justify-between hover:border-sky-500/40 transition-all duration-300" id="platform-ps5-card">
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-sky-500/10 text-sky-400 border border-sky-500/20 inline-block">
                <Gamepad className="w-8 h-8" />
              </div>
              <div>
                <h4 className="font-display font-bold text-xl text-white uppercase">PLAYSTATION 5</h4>
                <p className="text-xs text-slate-400 mt-1 font-sans">Claim from the official PlayStation Store network catalog.</p>
              </div>
              <ul className="space-y-1.5 font-mono text-[10px] text-slate-500 uppercase">
                <li>● Catalog ID: OWA-PS5-IND</li>
                <li>● Haptic triggers supported</li>
                <li>● HDR10 & 3D audio active</li>
              </ul>
            </div>
            <div className="pt-6">
              <button className="w-full py-3 bg-slate-950 hover:bg-slate-900 text-sky-400 font-display font-bold text-xs uppercase tracking-wider rounded-xl border border-sky-500/25 hover:text-white transition-all cursor-pointer">
                <span>ADD TO LIBRARY</span>
              </button>
            </div>
          </div>

          {/* Xbox Series */}
          <div className="group rounded-2xl border border-white/5 bg-slate-900/40 p-6 flex flex-col justify-between hover:border-sky-500/40 transition-all duration-300" id="platform-xbox-card">
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-sky-500/10 text-sky-400 border border-sky-500/20 inline-block">
                <Gamepad className="w-8 h-8" />
              </div>
              <div>
                <h4 className="font-display font-bold text-xl text-white uppercase">XBOX SERIES X|S</h4>
                <p className="text-xs text-slate-400 mt-1 font-sans">Secure directly from the Microsoft store dashboard hub.</p>
              </div>
              <ul className="space-y-1.5 font-mono text-[10px] text-slate-500 uppercase">
                <li>● Catalog ID: OWA-XBX-922</li>
                <li>● Quick Resume optimized</li>
                <li>● Variable Refresh rate active</li>
              </ul>
            </div>
            <div className="pt-6">
              <button className="w-full py-3 bg-slate-950 hover:bg-slate-900 text-sky-400 font-display font-bold text-xs uppercase tracking-wider rounded-xl border border-sky-500/25 hover:text-white transition-all cursor-pointer">
                <span>REDEEM GAMEPASS</span>
              </button>
            </div>
          </div>

          {/* Mobile */}
          <div className="group rounded-2xl border border-white/10 glass-panel p-6 flex flex-col justify-between hover:border-orange-500/40 transition-all duration-300 relative" id="platform-mobile-card">
            <div className="absolute top-4 right-4 bg-orange-500/10 text-orange-400 border border-orange-500/30 px-2.5 py-0.5 rounded font-mono text-[8px] font-bold tracking-widest uppercase">
              BETA LIVE
            </div>

            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-orange-500/10 text-orange-400 border border-orange-500/20 inline-block">
                <Smartphone className="w-8 h-8" />
              </div>
              <div>
                <h4 className="font-display font-bold text-xl text-white uppercase">iOS & ANDROID</h4>
                <p className="text-xs text-slate-400 mt-1 font-sans">Full companion application with interactive live maps, chat & garages.</p>
              </div>
              <ul className="space-y-1.5 font-mono text-[10px] text-slate-500 uppercase">
                <li>● Version: v1.0.4-Beta</li>
                <li>● Interactive GPS Live Map</li>
                <li>● Real-time Gang & Stock Chat</li>
              </ul>
            </div>
            <div className="pt-6 flex flex-col gap-2">
              <button
                onClick={() => handleStartMobileSetup('iOS')}
                className="w-full py-2.5 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-display font-bold text-[10px] uppercase tracking-wider rounded-xl shadow-lg shadow-orange-500/10 flex items-center justify-center gap-1.5 cursor-pointer focus:outline-none"
                id="ios-client-download-btn"
              >
                <Download className="w-3.5 h-3.5" />
                <span>INSTALL iOS COMPANION</span>
              </button>
              <button
                onClick={() => handleStartMobileSetup('Android')}
                className="w-full py-2.5 bg-slate-950 hover:bg-slate-900 text-sky-400 font-display font-bold text-[10px] uppercase tracking-wider rounded-xl border border-sky-500/25 hover:text-white transition-all flex items-center justify-center gap-1.5 cursor-pointer focus:outline-none"
                id="android-client-download-btn"
              >
                <Download className="w-3.5 h-3.5" />
                <span>INSTALL ANDROID APK</span>
              </button>
            </div>
          </div>

        </div>

        {/* System Requirements widget (Requested: PC minimum & recommended) */}
        <div className="max-w-4xl mx-auto rounded-2xl border border-white/10 glass-panel p-8" id="system-requirements-panel">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-white/5 pb-6 mb-8">
            <div>
              <h4 className="font-display font-bold text-lg text-white uppercase tracking-wide">
                PC Hardware Requirements
              </h4>
              <p className="text-xs text-slate-400 mt-0.5 font-sans">
                Confirm your rig possesses appropriate specifications to drive 60FPS high fidelity.
              </p>
              {/* Dynamic GFX Spec Compatibility Alert Badge */}
              <div className="mt-3 flex flex-wrap gap-2">
                {graphicQuality === 'low' ? (
                  <div className="inline-flex items-center gap-1.5 text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-xl font-mono text-[9px] uppercase tracking-wider font-bold">
                    <span className="flex h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span>PERFORMANCE GFX ACTIVE (MINIMUM SPECS ADVISE)</span>
                  </div>
                ) : graphicQuality === 'high' ? (
                  <div className="inline-flex items-center gap-1.5 text-sky-400 bg-sky-500/10 border border-sky-500/20 px-2.5 py-1 rounded-xl font-mono text-[9px] uppercase tracking-wider font-bold">
                    <span className="flex h-1.5 w-1.5 rounded-full bg-sky-400" />
                    <span>HIGH QUALITY GFX ACTIVE (RECOMMENDED SPECS RECOMMENDED)</span>
                  </div>
                ) : (
                  <div className="inline-flex items-center gap-1.5 text-orange-400 bg-orange-500/10 border border-orange-500/20 px-2.5 py-1 rounded-xl font-mono text-[9px] uppercase tracking-wider font-bold">
                    <span className="flex h-1.5 w-1.5 rounded-full bg-orange-500 animate-pulse" />
                    <span>OVERDRIVE GFX ACTIVE (RTX RAYTRACING GPU RECOMMENDED)</span>
                  </div>
                )}
              </div>
            </div>

            {/* Toggle tabs */}
            <div className="flex bg-slate-950 p-1 rounded-xl border border-white/5" id="req-tabs">
              <button
                onClick={() => setReqTab('minimum')}
                className={`px-4 py-2 rounded-lg font-display font-bold text-xs uppercase tracking-wide transition-all cursor-pointer ${
                  reqTab === 'minimum'
                    ? 'bg-gradient-to-r from-orange-500/20 to-transparent border border-orange-500/40 text-orange-400'
                    : 'text-slate-500 hover:text-slate-300'
                }`}
                id="req-tab-min"
              >
                Minimum Specs
              </button>
              <button
                onClick={() => setReqTab('recommended')}
                className={`px-4 py-2 rounded-lg font-display font-bold text-xs uppercase tracking-wide transition-all cursor-pointer ${
                  reqTab === 'recommended'
                    ? 'bg-gradient-to-r from-orange-500/20 to-transparent border border-orange-500/40 text-orange-400'
                    : 'text-slate-500 hover:text-slate-300'
                }`}
                id="req-tab-rec"
              >
                Recommended Specs
              </button>
            </div>
          </div>

          {/* Requirements Grid Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6" id="req-grid-specs">
            
            <div className="flex items-start gap-4 p-4 rounded-xl bg-slate-900/30 border border-white/5">
              <div className="p-2.5 rounded-lg bg-sky-500/10 text-sky-400">
                <Cpu className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <span className="font-mono text-[9px] text-slate-500 uppercase font-bold block">PROCESSOR CPU</span>
                <p className="font-sans text-xs text-slate-200 font-semibold">{activeReq.cpu}</p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 rounded-xl bg-slate-900/30 border border-white/5">
              <div className="p-2.5 rounded-lg bg-sky-500/10 text-sky-400">
                <GpuIcon className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <span className="font-mono text-[9px] text-slate-500 uppercase font-bold block">GRAPHICS CARD GPU</span>
                <p className="font-sans text-xs text-slate-200 font-semibold">{activeReq.gpu}</p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 rounded-xl bg-slate-900/30 border border-white/5">
              <div className="p-2.5 rounded-lg bg-sky-500/10 text-sky-400">
                <HardDrive className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <span className="font-mono text-[9px] text-slate-500 uppercase font-bold block">STORAGE NVMe SSD</span>
                <p className="font-sans text-xs text-slate-200 font-semibold">{activeReq.storage}</p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 rounded-xl bg-slate-900/30 border border-white/5">
              <div className="p-2.5 rounded-lg bg-sky-500/10 text-sky-400">
                <Monitor className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <span className="font-mono text-[9px] text-slate-500 uppercase font-bold block">OPERATING SYSTEM / DIRECTX</span>
                <p className="font-sans text-xs text-slate-200 font-semibold">{activeReq.os} / {activeReq.directX}</p>
              </div>
            </div>

          </div>

          {/* Memory footer */}
          <div className="mt-6 pt-6 border-t border-white/5 flex items-center justify-between font-mono text-[9px] text-slate-500">
            <span>RAM INDEX REQUIRED: {activeReq.ram}</span>
            <span>SYSTEM GRAPHICS PROTOCOL: DIRECTX_12_HARDWARE_INDEX</span>
          </div>
        </div>

      </div>

      {/* Download Simulator Dialog */}
      <AnimatePresence>
        {downloadProgress !== null && (() => {
          const activePlatform = downloadPlatform || 'PC';
          const sizeMap = { PC: 124, iOS: 85, Android: 72 };
          const size = sizeMap[activePlatform];

          let modalIcon = <Monitor className="w-8 h-8" />;
          if (activePlatform === 'iOS' || activePlatform === 'Android') {
            modalIcon = <Smartphone className="w-8 h-8" />;
          }

          let title = '';
          let description = '';
          if (activePlatform === 'PC') {
            title = downloadComplete ? 'LAUNCHER SETUP READY' : 'DEPLOYING OWA INSTALLER';
            description = downloadComplete
              ? 'The cryptographic secure game launcher setup completed downloading successfully.'
              : 'Establishing secure connections to high-speed CDN. Streaming compressed client headers.';
          } else if (activePlatform === 'iOS') {
            title = downloadComplete ? 'iOS COMPANION READY' : 'DOWNLOADING iOS COMPANION';
            description = downloadComplete
              ? 'The official OWA iOS mobile companion app compiled successfully on your simulator.'
              : 'Downloading the official OWA companion application from TestFlight cloud nodes.';
          } else if (activePlatform === 'Android') {
            title = downloadComplete ? 'ANDROID APK READY' : 'DOWNLOADING ANDROID APK';
            description = downloadComplete
              ? 'The verified Android APK package has been downloaded successfully.'
              : 'Streaming Android package installer (APK) file from high-speed storage bucket.';
          }

          let shieldText = 'SETUP VERIFIED: SAFE & VIRUS-FREE';
          if (activePlatform === 'iOS') {
            shieldText = 'TESTFLIGHT SIGNATURE: VERIFIED SECURE';
          } else if (activePlatform === 'Android') {
            shieldText = 'PLAY PROTECT STATUS: VERIFIED CLEAN';
          }

          let actionText = 'RUN INSTALLER CLIENT';
          if (activePlatform === 'iOS') {
            actionText = 'LAUNCH iOS COMPANION';
          } else if (activePlatform === 'Android') {
            actionText = 'INSTALL ANDROID APK';
          }

          return (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-md"
              id="download-simulator-modal"
            >
              <motion.div
                initial={{ scale: 0.95, y: 15 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: -15 }}
                className="relative w-full max-w-md bg-slate-950 border border-white/10 rounded-2xl p-8 glass-panel-heavy shadow-2xl space-y-6 text-center"
                id="download-simulator-viewport"
              >
                {/* Close button */}
                <button
                  onClick={handleCloseProgress}
                  className="absolute top-4 right-4 p-1.5 rounded-full bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white border border-white/5 transition-all focus:outline-none cursor-pointer"
                  id="simulator-close-btn"
                >
                  <X className="w-4 h-4" />
                </button>

                <div className="w-16 h-16 rounded-2xl bg-orange-500/10 text-orange-400 border border-orange-500/25 flex items-center justify-center mx-auto shadow-lg shadow-orange-500/5 animate-pulse">
                  {modalIcon}
                </div>

                <div className="space-y-2">
                  <h4 className="font-display font-extrabold text-white text-lg uppercase tracking-wide">
                    {title}
                  </h4>
                  <p className="font-sans text-xs text-slate-400 max-w-xs mx-auto">
                    {description}
                  </p>
                </div>

                {/* Progress Slider block */}
                <div className="space-y-2">
                  <div className="flex justify-between font-mono text-[10px] text-slate-500">
                    <span className="uppercase text-orange-400 font-bold">
                      {downloadComplete ? 'VERIFIED' : 'STREAMING FILE'}
                    </span>
                    <span>{downloadProgress}%</span>
                  </div>

                  <div className="h-2 bg-slate-900 rounded-full overflow-hidden border border-white/5">
                    <motion.div
                      className="h-full bg-gradient-to-r from-orange-500 to-amber-400"
                      style={{ width: `${downloadProgress}%` }}
                    />
                  </div>

                  <div className="flex justify-between font-mono text-[9px] text-slate-500">
                    <span>RATE: {downloadComplete ? '0.0 Mb/s' : '45.8 Mb/s'}</span>
                    <span>SIZE: {downloadComplete ? `${size} MB / ${size} MB` : `${Math.floor((size * downloadProgress) / 100)} MB / ${size} MB`}</span>
                  </div>
                </div>

                {/* Success Shield */}
                {downloadComplete && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 font-mono text-[10px] flex items-center justify-center gap-2"
                  >
                    <ShieldCheck className="w-4 h-4" />
                    <span className="font-bold">{shieldText}</span>
                  </motion.div>
                )}

                {/* Actions */}
                <div className="pt-2">
                  {downloadComplete ? (
                    <button
                      onClick={handleCloseProgress}
                      className="w-full py-3 bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-700 hover:to-teal-600 text-white font-display font-bold text-xs uppercase tracking-wider rounded-xl shadow-lg shadow-emerald-500/10 cursor-pointer focus:outline-none"
                    >
                      {actionText}
                    </button>
                  ) : (
                    <button
                      onClick={handleCloseProgress}
                      className="w-full py-3 bg-slate-900 hover:bg-slate-800 text-slate-400 font-display font-semibold text-xs uppercase tracking-wider rounded-xl border border-white/10 hover:border-white/20 transition-all cursor-pointer focus:outline-none"
                    >
                      CANCEL DOWNLOAD
                    </button>
                  )}
                </div>
              </motion.div>
            </motion.div>
          );
        })()}
      </AnimatePresence>
    </section>
  );
}
