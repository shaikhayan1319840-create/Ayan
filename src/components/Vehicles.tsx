import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sliders, Wrench, Flame, ShieldAlert, Cpu, Sparkles, Plus, Check } from 'lucide-react';
import { Vehicle } from '../types';

export default function Vehicles() {
  const vehicles: Vehicle[] = [
    {
      id: 'venom',
      name: 'Aegis Venom X',
      category: 'Supercar',
      speed: 98,
      handling: 92,
      armor: 40,
      drift: 95,
      description: 'The absolute pinnacle of next-gen street racing. Powered by a twin-charged V12 with adaptive active aero stabilizers.',
      basePrice: '$2,450,000',
      image: '🏎️',
      engineSound: 'ROOOAAARRR'
    },
    {
      id: 'suzuki',
      name: 'Kuryakyn Redline 1100',
      category: 'Motorcycle',
      speed: 94,
      handling: 96,
      armor: 15,
      drift: 88,
      description: 'Ultra-lightweight superbike built for slicing through high-speed highway traffic and scaling steep mountain hairpins.',
      basePrice: '$65,000',
      image: '🏍️',
      engineSound: 'WWWWHRRRYYYYY'
    },
    {
      id: 'titan',
      name: 'Behemoth Cargo Hauler',
      category: 'Utility/Truck',
      speed: 52,
      handling: 58,
      armor: 85,
      drift: 15,
      description: 'Fully reinforced heavy tactical truck. Immune to minor ramming blocks, perfect for heavy delivery jobs and escaping police spikes.',
      basePrice: '$480,000',
      image: '🚚',
      engineSound: 'CHUG-CHUG-RUMBLE'
    },
    {
      id: 'falcon',
      name: 'Apex Falcon Gunship',
      category: 'Aviation',
      speed: 82,
      handling: 85,
      armor: 72,
      drift: 10,
      description: 'Advanced military-grade twin-rotor attack helicopter. Equipped with dual heat-seeking missile lockons and high-intensity spotlights.',
      basePrice: '$5,200,000',
      image: '🚁',
      engineSound: 'WOP-WOP-WOP-WOP'
    },
    {
      id: 'concord-lux',
      name: 'Stratosphere VIP CruiseJet',
      category: 'Aviation',
      speed: 97,
      handling: 78,
      armor: 30,
      drift: 5,
      description: 'Custom luxury twin-engine business jet. Features gold-plated flight controls, an executive meeting lounge, and soundproof cockpit insulation.',
      basePrice: '$18,500,000',
      image: '🛩️',
      engineSound: 'WHOOOOOOOSSSHH-ROAR'
    },
    {
      id: 'f22-raptor',
      name: 'Phantom Strike Fighter F-22',
      category: 'Aviation',
      speed: 100,
      handling: 94,
      armor: 65,
      drift: 12,
      description: 'Supersonic multi-role radar-evading stealth interceptor jet. Configured with super-cruise turbofans, digital thrust vectoring, and weapon bays.',
      basePrice: '$45,000,000',
      image: '✈️',
      engineSound: 'SCREEEEEEAAAAAM-BOOM'
    },
    {
      id: 'poseidon',
      name: 'Poseidon Interceptor V2',
      category: 'Marine',
      speed: 76,
      handling: 80,
      armor: 45,
      drift: 50,
      description: 'Hydrofoil speedboat featuring carbon-fiber hulls. Absolute ruler of ocean channels, rivers, and high-speed smuggling docks.',
      basePrice: '$1,150,000',
      image: '🛥️',
      engineSound: 'VVRRRRR-SPLASH'
    }
  ];

  // Selected vehicle state
  const [selectedId, setSelectedId] = useState<string>('venom');
  
  // Customizer state
  const [paintColor, setPaintColor] = useState<{ name: string; hex: string }>({ name: 'Metallic Orange', hex: '#f97316' });
  const [neonActive, setNeonActive] = useState<boolean>(true);
  const [neonColor, setNeonColor] = useState<{ name: string; hex: string }>({ name: 'Sapphire Blue', hex: '#0ea5e9' });
  const [upgradeStage, setUpgradeStage] = useState<number>(1); // Stage 1, 2, 3
  const [revving, setRevving] = useState<boolean>(false);
  const [exhaustFlame, setExhaustFlame] = useState<boolean>(false);

  const colorsList = [
    { name: 'Metallic Orange', hex: '#f97316' },
    { name: 'Sapphire Blue', hex: '#0ea5e9' },
    { name: 'Acid Green', hex: '#22c55e' },
    { name: 'Carbon Black', hex: '#1e293b' },
    { name: 'Hot Pink', hex: '#ec4899' },
    { name: 'Gloss Gold', hex: '#eab308' }
  ];

  const neonsList = [
    { name: 'Amber Orange', hex: '#f97316' },
    { name: 'Sapphire Blue', hex: '#0ea5e9' },
    { name: 'Laser Purple', hex: '#a855f7' },
    { name: 'Acid Lime', hex: '#84cc16' }
  ];

  const activeVehicle = vehicles.find((v) => v.id === selectedId) || vehicles[0];

  // Calculate dynamic stats based on upgrade stage
  const currentSpeed = Math.min(100, activeVehicle.speed + (upgradeStage - 1) * 6);
  const currentHandling = Math.min(100, activeVehicle.handling + (upgradeStage - 1) * 4);
  const currentArmor = Math.min(100, activeVehicle.armor + (upgradeStage - 1) * 5);
  const currentDrift = Math.min(100, activeVehicle.drift + (upgradeStage - 1) * 7);

  // Trigger Rev Action
  const handleRevEngine = () => {
    setRevving(true);
    setExhaustFlame(true);
    setTimeout(() => setRevving(false), 800);
    setTimeout(() => setExhaustFlame(false), 1400);
  };

  return (
    <section className="relative py-24 bg-game-darker overflow-hidden" id="vehicles-section">
      {/* Background radial effects */}
      <div className="absolute inset-y-0 right-0 w-1/2 bg-sky-500/5 filter blur-[150px] pointer-events-none" />
      <div className="absolute inset-y-0 left-0 w-1/3 bg-orange-500/3s filter blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10" id="vehicles-content-wrapper">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16" id="vehicles-header">
          <h2 className="font-display font-extrabold text-xs tracking-widest text-orange-500 uppercase flex items-center justify-center gap-2 mb-3">
            <Wrench className="w-4 h-4 text-orange-400 animate-spin" />
            VeloCity Garages
          </h2>
          <h3 className="font-display font-bold text-3xl sm:text-5xl text-white uppercase tracking-tight">
            Interactive Garage Customizer
          </h3>
          <p className="mt-4 font-sans text-slate-400">
            Tweak engine parts, paint carbon fiber composite body kits, and activate underglow neons on hundreds of vehicles, including bikes, airplanes, and speedboats.
          </p>
        </div>

        {/* Customizer Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start" id="customizer-grid">
          
          {/* Left Column: Vehicle Selection */}
          <div className="lg:col-span-4 space-y-3" id="vehicle-selector-panel">
            <h4 className="font-display font-bold text-xs text-slate-400 uppercase tracking-widest font-mono mb-4">
              CHOOSE BASE VEHICLE CLASS
            </h4>
            {vehicles.map((v) => (
              <button
                key={v.id}
                onClick={() => setSelectedId(v.id)}
                className={`w-full p-4 rounded-xl border flex items-center gap-4 text-left transition-all cursor-pointer ${
                  selectedId === v.id
                    ? 'bg-gradient-to-r from-orange-500/10 to-transparent border-orange-500 text-white glow-orange'
                    : 'bg-slate-900/40 border-white/5 text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
                }`}
                id={`vehicle-select-btn-${v.id}`}
              >
                <div className="text-3xl p-2 rounded-lg bg-slate-950 border border-white/10">
                  {v.image}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <span className="font-display font-bold text-sm tracking-wide text-white block truncate">
                      {v.name}
                    </span>
                    <span className="text-[9px] font-mono font-bold px-2 py-0.5 bg-sky-500/10 text-sky-400 rounded-md uppercase">
                      {v.category}
                    </span>
                  </div>
                  <p className="text-[10px] text-slate-500 mt-1 truncate font-sans">
                    {v.description}
                  </p>
                </div>
              </button>
            ))}

            <div className="pt-4 p-4 rounded-xl bg-slate-950/60 border border-white/5 text-[10px] text-slate-500 font-mono text-center">
              ● SHOWCASE OF 5 OF 128 VEHICLES CURRENTLY CONFIGURED ●
            </div>
          </div>

          {/* Right Column: Visual Stage and Customizer Controls */}
          <div className="lg:col-span-8 space-y-6" id="visual-customizer-stage">
            <div className="rounded-2xl border border-white/10 glass-panel overflow-hidden">
              
              {/* Stage Visual representation area */}
              <div
                className="relative h-[320px] sm:h-[380px] bg-slate-950 flex flex-col justify-between p-6 transition-all duration-300"
                style={{
                  boxShadow: neonActive ? `inset 0 -30px 60px -10px ${neonColor.hex}30` : 'none'
                }}
                id="customizer-stage-viewport"
              >
                {/* Visual garage floor grids */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none z-0" />

                {/* Left/Right glow ambient highlights */}
                <div className="absolute top-10 right-10 w-24 h-24 rounded-full filter blur-3xl opacity-20 pointer-events-none" style={{ backgroundColor: paintColor.hex }} />
                <div className="absolute bottom-10 left-10 w-36 h-36 rounded-full filter blur-3xl opacity-25 pointer-events-none" style={{ backgroundColor: neonColor.hex }} />

                {/* HUD Overlay */}
                <div className="flex justify-between items-start z-10 font-mono text-[9px] text-slate-500 select-none">
                  <div>
                    <p className="text-white font-bold tracking-wider uppercase text-xs">OWA TUNING GARAGE v2</p>
                    <p className="text-sky-400 font-semibold mt-1">BODY: {paintColor.name.toUpperCase()} | UNDERGLOW: {neonActive ? neonColor.name.toUpperCase() : 'OFF'}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-orange-500 font-bold uppercase animate-pulse">● STAGE PREVIEW ACTIVE</p>
                    <p>ENGINE STATUS: READY</p>
                  </div>
                </div>

                {/* Big Vehicle Avatar Animation */}
                <div className="relative flex items-center justify-center py-6 z-10 select-none" id="vehicle-avatar-container">
                  
                  {/* Neon Underglow light shadow */}
                  {neonActive && (
                    <motion.div
                      layoutId="neonShadow"
                      className="absolute bottom-2 w-32 h-6 rounded-full filter blur-2xl opacity-80"
                      style={{ backgroundColor: neonColor.hex }}
                      animate={{ scale: revving ? 1.4 : 1.1 }}
                      transition={{ duration: 0.3 }}
                    />
                  )}

                  {/* Engine Exhaust Nitro Flare */}
                  <AnimatePresence>
                    {exhaustFlame && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.5, x: -30 }}
                        animate={{ opacity: 1, scale: 1.2, x: -70 }}
                        exit={{ opacity: 0, scale: 0.2 }}
                        className="absolute left-1/4 bottom-1/3 text-4xl pointer-events-none text-orange-500 filter drop-shadow-[0_0_12px_rgba(249,115,22,1)]"
                      >
                        🔥
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Main Vehicle graphic scaling on active rev */}
                  <motion.div
                    animate={{
                      y: revving ? [0, -12, 4, -4, 0] : [0, -3, 0],
                      scale: revving ? 1.05 : 1
                    }}
                    transition={{
                      y: { duration: revving ? 0.6 : 3, repeat: revving ? 0 : Infinity, ease: 'easeInOut' },
                      scale: { duration: 0.3 }
                    }}
                    className="text-9xl filter drop-shadow-[0_15px_15px_rgba(0,0,0,0.8)] relative"
                  >
                    {activeVehicle.image}

                    {/* Paint color highlight indicators */}
                    <div
                      className="absolute -top-1 -right-1 w-6 h-6 rounded-full border-2 border-white flex items-center justify-center text-[10px] shadow-lg"
                      style={{ backgroundColor: paintColor.hex }}
                      title={`Painted in ${paintColor.name}`}
                    >
                      🎨
                    </div>
                  </motion.div>
                </div>

                {/* Stage controls & price HUD */}
                <div className="flex justify-between items-end z-10" id="customizer-price-rev">
                  <div>
                    <span className="font-mono text-[9px] text-slate-500 uppercase block">Acquisition Value</span>
                    <span className="font-display font-extrabold text-xl text-white tracking-wide">{activeVehicle.basePrice}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={handleRevEngine}
                      className="px-5 py-2.5 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-sans font-bold text-xs tracking-wider uppercase rounded-lg shadow-lg shadow-orange-500/20 flex items-center gap-2 transition-all cursor-pointer"
                      id="rev-engine-btn"
                    >
                      <Flame className={`w-4 h-4 ${revving ? 'animate-bounce text-amber-300' : ''}`} />
                      <span>REV ENGINE</span>
                    </button>
                  </div>
                </div>

              </div>

              {/* Control Panel Area */}
              <div className="p-8 bg-slate-950/90 border-t border-white/5 grid grid-cols-1 md:grid-cols-2 gap-8" id="customizer-options-panel">
                
                {/* Left customization column */}
                <div className="space-y-6">
                  {/* Paint Color selector */}
                  <div className="space-y-2">
                    <label className="font-mono text-xs text-slate-400 block uppercase">Body Paint Finishes</label>
                    <div className="flex flex-wrap gap-2" id="paint-color-swatches">
                      {colorsList.map((col) => (
                        <button
                          key={col.name}
                          onClick={() => setPaintColor(col)}
                          className={`w-8 h-8 rounded-full transition-all border-2 relative flex items-center justify-center cursor-pointer ${
                            paintColor.name === col.name ? 'border-white scale-110' : 'border-transparent opacity-70 hover:opacity-100'
                          }`}
                          style={{ backgroundColor: col.hex }}
                          title={col.name}
                          id={`paint-swatch-${col.name.replace(' ', '-').toLowerCase()}`}
                        >
                          {paintColor.name === col.name && <Check className="w-4 h-4 text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]" />}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Underglow Neon selector */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <label className="font-mono text-xs text-slate-400 uppercase">Underglow Neon</label>
                      <button
                        onClick={() => setNeonActive(!neonActive)}
                        className={`px-3 py-1 rounded font-mono text-[10px] uppercase font-bold border ${
                          neonActive
                            ? 'bg-sky-500/10 border-sky-500 text-sky-400'
                            : 'bg-slate-900 border-white/5 text-slate-500'
                        }`}
                        id="toggle-neon-btn"
                      >
                        {neonActive ? 'ON' : 'OFF'}
                      </button>
                    </div>

                    <div className={`flex flex-wrap gap-2 transition-all ${neonActive ? 'opacity-100' : 'opacity-40 pointer-events-none'}`} id="neon-color-swatches">
                      {neonsList.map((neon) => (
                        <button
                          key={neon.name}
                          onClick={() => setNeonColor(neon)}
                          className={`px-3 py-1.5 rounded-lg border text-[10px] font-mono transition-all cursor-pointer ${
                            neonColor.name === neon.name && neonActive
                              ? 'border-white text-white font-bold'
                              : 'border-white/10 text-slate-400 hover:text-slate-200'
                          }`}
                          style={{ borderColor: neonColor.name === neon.name && neonActive ? neon.hex : 'rgba(255,255,255,0.08)' }}
                          id={`neon-swatch-${neon.name.replace(' ', '-').toLowerCase()}`}
                        >
                          {neon.name.split(' ')[0]}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right tuning/upgrade column with Stats */}
                <div className="space-y-6">
                  {/* Engine Performance Upgrade Stage Slider */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-xs font-mono">
                      <span className="text-slate-400">ENGINE TUNING LEVEL</span>
                      <span className="text-orange-400 font-bold">STAGE {upgradeStage}</span>
                    </div>
                    <div className="grid grid-cols-3 gap-2" id="upgrade-stage-buttons">
                      {[1, 2, 3].map((stg) => (
                        <button
                          key={stg}
                          onClick={() => setUpgradeStage(stg)}
                          className={`py-2 px-3 rounded-lg font-mono text-[10px] uppercase border transition-all cursor-pointer ${
                            upgradeStage === stg
                              ? 'bg-orange-500/10 border-orange-500 text-orange-400 font-bold'
                              : 'bg-slate-900 border-white/5 text-slate-400 hover:text-slate-200'
                          }`}
                          id={`upgrade-stage-btn-${stg}`}
                        >
                          Stage {stg === 1 ? 'I (OEM)' : stg === 2 ? 'II (Pro)' : 'III (Race)'}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Real-time Stat Progress Bars */}
                  <div className="space-y-2.5 font-mono text-[11px]" id="customizer-stats-bars">
                    {/* Speed bar */}
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-slate-500">ENGINE TOP SPEED</span>
                        <span className="text-white font-bold">{currentSpeed}%</span>
                      </div>
                      <div className="h-1 bg-slate-900 rounded-full overflow-hidden">
                        <motion.div
                          className="h-full bg-orange-500"
                          initial={{ width: 0 }}
                          animate={{ width: `${currentSpeed}%` }}
                          transition={{ duration: 0.4 }}
                        />
                      </div>
                    </div>

                    {/* Handling bar */}
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-slate-500">CORNERING & HANDLING</span>
                        <span className="text-white font-bold">{currentHandling}%</span>
                      </div>
                      <div className="h-1 bg-slate-900 rounded-full overflow-hidden">
                        <motion.div
                          className="h-full bg-sky-500"
                          initial={{ width: 0 }}
                          animate={{ width: `${currentHandling}%` }}
                          transition={{ duration: 0.4 }}
                        />
                      </div>
                    </div>

                    {/* Armor bar */}
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-slate-500">BODY REINFORCED ARMOR</span>
                        <span className="text-white font-bold">{currentArmor}%</span>
                      </div>
                      <div className="h-1 bg-slate-900 rounded-full overflow-hidden">
                        <motion.div
                          className="h-full bg-amber-500"
                          initial={{ width: 0 }}
                          animate={{ width: `${currentArmor}%` }}
                          transition={{ duration: 0.4 }}
                        />
                      </div>
                    </div>

                    {/* Drift bar */}
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-slate-500">DRIFT & NITRO RECOVERY</span>
                        <span className="text-white font-bold">{currentDrift}%</span>
                      </div>
                      <div className="h-1 bg-slate-900 rounded-full overflow-hidden">
                        <motion.div
                          className="h-full bg-lime-500"
                          initial={{ width: 0 }}
                          animate={{ width: `${currentDrift}%` }}
                          transition={{ duration: 0.4 }}
                        />
                      </div>
                    </div>
                  </div>
                </div>

              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
