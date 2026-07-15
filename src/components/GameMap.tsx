import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Compass, Filter, Shield, Eye, MapPin, Sparkles, Building, Landmark, TreePine, Flame, Users, Globe } from 'lucide-react';
import { MapLocation } from '../types';

interface GameMapProps {
  gameMode: 'online' | 'single';
  setGameMode: (mode: 'online' | 'single') => void;
  graphicQuality?: 'low' | 'high' | 'max';
}

export default function GameMap({ gameMode, setGameMode, graphicQuality = 'high' }: GameMapProps) {
  const mapLocations: MapLocation[] = [
    {
      id: 'city',
      name: 'Downtown Metropolis',
      category: 'Infrastructure',
      x: 55,
      y: 65,
      description: 'The glowing urban heart of the island. Dense skyscrapers, corporate plazas, luxury shopping malls, high-end restaurants, fuel stations, and central car wash complexes.',
      keyFeature: 'Central Banks, Luxury Penthouses',
      threatLevel: 'Medium',
      imagePlaceholder: '🌆'
    },
    {
      id: 'villages',
      name: 'Dharmapuri Village',
      category: 'Natural',
      x: 22,
      y: 35,
      description: 'Traditional neighborhoods and quiet local markets. A network of narrow, winding streets that offer perfect alleys to evade vehicle pursuits.',
      keyFeature: 'Covert safehouses, fishing river access',
      threatLevel: 'Low',
      imagePlaceholder: '🏡'
    },
    {
      id: 'highways',
      name: 'Interstate Expressway',
      category: 'Infrastructure',
      x: 48,
      y: 48,
      description: 'Massive multi-lane asphalt highway circuit wrapping around the entire province, designed for high-speed supercar testing, drift runs, and cargo shipping routes.',
      keyFeature: 'Fuel Stations, Speed Camera Radars',
      threatLevel: 'Low',
      imagePlaceholder: '🛣️'
    },
    {
      id: 'mountains',
      name: 'Kanchenjunga Crest',
      category: 'Natural',
      x: 76,
      y: 20,
      description: 'Rugged mountain peaks capped in perpetual snow. Dangerous hairpin bends, dirt pathways, and extreme weather hazards for seasoned drivers.',
      keyFeature: 'Snowy drift corners, deep canyons',
      threatLevel: 'Medium',
      imagePlaceholder: '🏔️'
    },
    {
      id: 'forests',
      name: 'Dusk Redwood Forest',
      category: 'Natural',
      x: 74,
      y: 42,
      description: 'Enormous redwood woodland reserves. Perfect for off-road quad biking, treasure hunting, and establishing concealed cartel operations.',
      keyFeature: 'Dirt rally loops, smuggling depots',
      threatLevel: 'Medium',
      imagePlaceholder: '🌲'
    },
    {
      id: 'rivers',
      name: 'Yamuna Smugglers River',
      category: 'Natural',
      x: 35,
      y: 40,
      description: 'A deep, raging river feeding into the ocean channels. Features extensive underground water concrete tunnels connecting rural villages to urban canals.',
      keyFeature: 'Jet-ski escape channels, sewer gates',
      threatLevel: 'Low',
      imagePlaceholder: '🌊'
    },
    {
      id: 'beaches',
      name: 'Marina Sands Beach',
      category: 'Natural',
      x: 25,
      y: 80,
      description: 'Pristine coastal beaches lined with palm trees, coastal yacht ports, and luxurious open-air bars. Home to illegal street racing starting grids.',
      keyFeature: 'Yacht clubs, luxury beach houses',
      threatLevel: 'Low',
      imagePlaceholder: '🏖️'
    },
    {
      id: 'airport',
      name: 'Indira International Airport',
      category: 'Infrastructure',
      x: 82,
      y: 72,
      description: 'Massive international aviation transportation port. Features multiple flight runways, hangar bays, and private jets that players can hijack or legally buy.',
      keyFeature: 'Hangar customization, private jets',
      threatLevel: 'High',
      imagePlaceholder: '✈️'
    },
    {
      id: 'railway',
      name: 'Central Terminus',
      category: 'Infrastructure',
      x: 48,
      y: 58,
      description: 'The central heavy railway terminal connecting urban grids to northern mining districts. High-speed passenger trains can be used for fast-travel.',
      keyFeature: 'Subway underground bypass networks',
      threatLevel: 'Low',
      imagePlaceholder: '🚉'
    },
    {
      id: 'army',
      name: 'Fort Sentinel (Army Base)',
      category: 'Security',
      x: 86,
      y: 46,
      description: 'An extreme-security military outpost. Fortified with anti-aircraft batteries, heavy APC divisions, and military helicopters. Incursions trigger instant 5 Wanted Stars.',
      keyFeature: 'Fighter Jets, Tank APC spawns',
      threatLevel: 'Extreme',
      imagePlaceholder: '🎖️'
    },
    {
      id: 'police',
      name: 'VeloCity Central Precinct',
      category: 'Security',
      x: 40,
      y: 70,
      description: 'The command dispatch center for the police wanted system. Fast interceptor cars, SWAT trucks, and booking garages are organized here.',
      keyFeature: 'SWAT weapon vaults, impound lots',
      threatLevel: 'High',
      imagePlaceholder: '🚓'
    },
    {
      id: 'villas',
      name: 'Sunset Cliff Manors',
      category: 'Residences',
      x: 14,
      y: 70,
      description: 'High-end oceanfront luxury estates with custom glass interiors, infinity pools, helipads, and massive secure multi-car garages.',
      keyFeature: 'Purchasable luxury properties',
      threatLevel: 'Low',
      imagePlaceholder: '🏡'
    },
    {
      id: 'castles',
      name: 'Vanguard Citadel (Castles)',
      category: 'Residences',
      x: 65,
      y: 18,
      description: 'Ancient fortressed stone castles standing on northern ridges. Restored as private luxury castles for the billionaire crime lords of the province.',
      keyFeature: 'Concealed security turrets, helipads',
      threatLevel: 'Medium',
      imagePlaceholder: '🏰'
    },
    {
      id: 'farms',
      name: 'Highland Cattle Farms',
      category: 'Residences',
      x: 38,
      y: 26,
      description: 'Wide, open crop fields and rustic ranches. Offers space for illegal manufacturing warehouses, crop storage, and off-road motocross trials.',
      keyFeature: 'Passive farm product yields',
      threatLevel: 'Low',
      imagePlaceholder: '🌾'
    }
  ];

  const [activeLocId, setActiveLocId] = useState<string>('city');
  const [filterCat, setFilterCat] = useState<'All' | 'Infrastructure' | 'Natural' | 'Residences' | 'Security'>('All');

  const activeLoc = mapLocations.find((loc) => loc.id === activeLocId) || mapLocations[0];

  const filteredLocations = filterCat === 'All'
    ? mapLocations
    : mapLocations.filter((loc) => loc.category === filterCat);

  // Helper colors for classification
  const getCategoryColor = (cat: string) => {
    switch (cat) {
      case 'Infrastructure': return 'text-sky-400 bg-sky-500/10 border-sky-500/30';
      case 'Security': return 'text-red-400 bg-red-500/10 border-red-500/30';
      case 'Residences': return 'text-amber-400 bg-amber-500/10 border-amber-500/30';
      default: return 'text-lime-400 bg-lime-500/10 border-lime-500/30';
    }
  };

  const getThreatColor = (threat: string) => {
    switch (threat) {
      case 'Extreme': return 'text-red-500 font-extrabold';
      case 'High': return 'text-orange-500 font-bold';
      case 'Medium': return 'text-amber-400 font-semibold';
      default: return 'text-sky-400';
    }
  };

  return (
    <section className="relative py-24 bg-game-dark" id="map-section">
      {/* Background glowing gradients */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-sky-500/5 rounded-full filter blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" id="map-content-wrapper">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16" id="map-header">
          <h2 className="font-display font-extrabold text-xs tracking-widest text-orange-500 uppercase flex items-center justify-center gap-2 mb-3">
            <Compass className="w-4 h-4 text-orange-400 animate-spin" />
            Tactical Navigation
          </h2>
          <h3 className="font-display font-bold text-3xl sm:text-5xl text-white uppercase tracking-tight">
            {gameMode === 'online' ? 'Multiplayer Crew Territories' : 'Single Player Campaign Map'}
          </h3>
          <p className="mt-4 font-sans text-slate-400">
            {gameMode === 'online' ? (
              "Live real-time server tracking. Pulse coordinates to review faction-controlled boundaries, heat maps of gang violence, and safehouse trade zones owned by active online crews."
            ) : (
              "Offline story hub. Explore your empire progression, track hidden packages, unlock safehouses, and plan heist starting points throughout the cities and valleys."
            )}
          </p>
        </div>

        {/* Filter categories pills */}
        <div className="flex justify-center flex-wrap gap-2 mb-8" id="map-filters">
          {(['All', 'Infrastructure', 'Natural', 'Residences', 'Security'] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => setFilterCat(cat)}
              className={`px-4 py-2 rounded-xl font-display font-bold text-xs uppercase tracking-wider border transition-all cursor-pointer ${
                filterCat === cat
                  ? 'bg-orange-500/15 border-orange-500 text-orange-400 glow-orange'
                  : 'bg-slate-950/60 border-white/5 text-slate-400 hover:text-slate-200 hover:border-white/10'
              }`}
              id={`map-filter-btn-${cat.toLowerCase()}`}
            >
              <span>{cat}</span>
            </button>
          ))}
        </div>

        {/* Map Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start" id="map-layout-grid">
          
          {/* Map Grid Visual (Col 8) */}
          <div className="lg:col-span-8 bg-slate-950 p-4 sm:p-6 rounded-2xl border border-white/10 relative overflow-hidden aspect-video shadow-2xl" id="interactive-map-canvas-container">
            {/* Holographic grid and coordinate indicators */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0)_0%,rgba(5,7,12,0.95)_100%)] pointer-events-none z-10" />
            <div className="absolute inset-0 bg-[linear-gradient(rgba(14,165,233,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(14,165,233,0.01)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none z-0" />

            {/* Custom Interactive SVG/Illustration representing the island map */}
            <div className="absolute inset-4 sm:inset-6 z-0 rounded-xl overflow-hidden border border-white/5 flex items-center justify-center bg-slate-900/60">
              
              {/* Beautiful Abstract Island shape vector */}
              <svg className="w-full h-full opacity-35" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Winding Rivers and Highways */}
                <path d="M 10,70 Q 25,60 48,48 T 84,72" stroke="#0ea5e9" strokeWidth="1.5" strokeDasharray="2,2" />
                <path d="M 35,40 Q 40,55 55,65" stroke="#f97316" strokeWidth="1" strokeDasharray="4,4" />
                
                {/* Island mass shapes */}
                <path d="M30 15 C 50 10, 80 15, 90 35 C 95 55, 85 85, 65 90 C 45 92, 15 80, 10 50 C 8 25, 15 18, 30 15 Z" fill="#090d16" stroke="rgba(255,255,255,0.08)" strokeWidth="0.5" />
                <path d="M35 25 C 45 22, 65 24, 75 35 C 78 45, 75 65, 65 75 C 50 82, 28 75, 22 55 C 18 35, 25 28, 35 25 Z" fill="#111827" opacity="0.4" />
              </svg>

              {/* Grid axes overlay labels */}
              <div className="absolute top-2 left-2 text-[8px] font-mono text-sky-500/50">GRID: SEC_INDIA_01</div>
              <div className="absolute bottom-2 right-2 text-[8px] font-mono text-sky-500/50">SCALE: 1 : 25,000</div>
            </div>

            {/* Pulsing Coordinate Nodes */}
            <div className="absolute inset-0 z-20" id="map-radar-nodes">
              {filteredLocations.map((loc) => {
                const isActive = activeLocId === loc.id;
                return (
                  <button
                    key={loc.id}
                    onClick={() => setActiveLocId(loc.id)}
                    className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer focus:outline-none"
                    style={{ left: `${loc.x}%`, top: `${loc.y}%` }}
                    id={`map-node-btn-${loc.id}`}
                  >
                    <span className="relative flex h-5 w-5 items-center justify-center">
                      {/* Pulsing active radar ring */}
                      <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                        isActive ? 'bg-orange-500' : 'bg-sky-400'
                      }`} />
                      
                      {/* Inner dot core */}
                      <span className={`relative inline-flex rounded-full h-2.5 w-2.5 shadow-md ${
                        isActive ? 'bg-orange-500' : 'bg-sky-400'
                      }`} />

                      {/* Floating tooltip label */}
                      {isActive && (
                        <span className="absolute bottom-6 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded bg-orange-500 text-white font-mono text-[9px] font-bold tracking-wider uppercase whitespace-nowrap shadow-xl z-30">
                          {loc.name.split(' ')[0]}
                        </span>
                      )}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Selected node HUD coordinate crosshair tracking */}
            <div className="absolute bottom-4 left-4 z-20 font-mono text-[10px] text-sky-400 select-none bg-slate-950/80 px-4 py-2 rounded-lg border border-white/10" id="map-coordinates-tracking">
              <p>RADAR RETICLE SCANNING...</p>
              <p className="text-white font-bold mt-0.5">X: {(activeLoc.x * 24.3).toFixed(1)}m | Y: {(activeLoc.y * 18.9).toFixed(1)}m</p>
            </div>
          </div>

          {/* Details Holographic Dossier (Col 4) */}
          <div className="lg:col-span-4" id="map-dossier-panel">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeLoc.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="rounded-2xl border border-white/10 glass-panel-heavy p-6 space-y-6"
                id="location-dossier-card"
              >
                {/* Category Header */}
                <div className="flex justify-between items-center border-b border-white/5 pb-4">
                  <div className="flex items-center gap-2">
                    <span className="text-xl">{activeLoc.imagePlaceholder}</span>
                    <div>
                      <h4 className="font-display font-extrabold text-white text-base uppercase tracking-wide">
                        {activeLoc.name}
                      </h4>
                      <span className={`inline-block px-2 py-0.5 rounded text-[9px] font-mono uppercase mt-1 border ${getCategoryColor(activeLoc.category)}`}>
                        {activeLoc.category}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Main coordinates, security details */}
                <div className="grid grid-cols-2 gap-4 bg-slate-900/50 p-4 rounded-xl border border-white/5 font-mono text-xs">
                  <div>
                    <span className="text-slate-500 uppercase font-bold tracking-wider block">THREAT LEVEL</span>
                    <span className={`text-sm mt-1 block uppercase ${getThreatColor(activeLoc.threatLevel)}`}>
                      {activeLoc.threatLevel}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-500 uppercase font-bold tracking-wider block">SYS SECTOR ID</span>
                    <span className="text-white text-sm mt-1 block">SEC_0{activeLoc.x % 9}</span>
                  </div>
                </div>

                {/* Description */}
                <div className="space-y-2">
                  <span className="font-mono text-[9px] text-slate-500 uppercase block tracking-widest">TERRITORIAL PROFILE</span>
                  <p className="font-sans text-xs text-slate-300 leading-relaxed">
                    {activeLoc.description}
                  </p>
                </div>

                {/* Key feature */}
                <div className="space-y-1">
                  <span className="font-mono text-[9px] text-slate-500 uppercase block tracking-widest">KEY LANDMARKS & HUBS</span>
                  <p className="font-sans text-xs text-white font-semibold">
                    {activeLoc.keyFeature}
                  </p>
                </div>

                {/* Game Mode specific territory stats card */}
                <div className="p-3 bg-black/40 rounded-xl border border-white/5 space-y-2">
                  <span className="font-mono text-[8px] text-slate-400 uppercase tracking-widest block">
                    {gameMode === 'online' ? '🌐 Live Online Faction Dossier' : '🏆 Story Mode Empire Stat'}
                  </span>
                  {gameMode === 'online' ? (
                    <div className="space-y-1 text-xs">
                      <div className="flex justify-between">
                        <span className="text-slate-400">Controlling Clan:</span>
                        <span className="text-orange-400 font-mono font-bold uppercase">SYNDICATE_X</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">Active Players Here:</span>
                        <span className="text-white font-mono">{(activeLoc.x * 3 + 12).toFixed(0)} Agents</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">Tax Yield Bonus:</span>
                        <span className="text-emerald-400 font-mono font-bold">+12% Cash Per Sale</span>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-1 text-xs">
                      <div className="flex justify-between">
                        <span className="text-slate-400">Your Faction Control:</span>
                        <span className="text-sky-400 font-mono font-bold">{(100 - activeLoc.y).toFixed(0)}% SECURED</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">Local Hideouts:</span>
                        <span className="text-white font-mono">Level {((activeLoc.x % 4) + 1).toFixed(0)} / 5</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">Available Safehouses:</span>
                        <span className="text-sky-400 font-mono font-bold">2 Properties Available</span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Infiltrate Button Action */}
                <div className="pt-2">
                  <button className={`w-full py-3 text-white font-display font-bold text-xs uppercase tracking-wider rounded-xl shadow-lg flex items-center justify-center gap-2 transition-all ${
                    gameMode === 'online'
                      ? 'bg-gradient-to-r from-orange-500 to-red-500 shadow-orange-500/20'
                      : 'bg-gradient-to-r from-sky-500 to-indigo-500 shadow-sky-500/20'
                  }`}>
                    <Eye className="w-4 h-4" />
                    <span>{gameMode === 'online' ? 'JOIN SECTOR INSTANCE LOBBY' : 'SET GPS WAYPOINT'}</span>
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
