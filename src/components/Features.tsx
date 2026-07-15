import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Sun,
  Moon,
  CloudRain,
  CloudFog,
  CloudLightning,
  Sparkles,
  Shield,
  Car,
  Home,
  Users,
  Briefcase,
  Wrench,
  Navigation,
  Globe,
  Plane,
  Smartphone
} from 'lucide-react';
import { GameFeature } from '../types';

export default function Features() {
  // Day/Night and Weather Interactive Simulator State
  const [hour, setHour] = useState<number>(18); // 24hr format
  const [weather, setWeather] = useState<'sunny' | 'rainy' | 'foggy' | 'thunderstorm'>('sunny');
  const [activeCategory, setActiveCategory] = useState<'all' | 'world' | 'customization' | 'gameplay' | 'multiplayer'>('all');

  const coreFeatures: GameFeature[] = [
    {
      id: 'open-world',
      title: 'Massive Seamless Map',
      description: 'A colossal environment showcasing modern neon skylines, highways, coastal beaches, mountain peaks, thick pine forests, castles, and traditional villages.',
      category: 'world',
      iconName: 'Navigation',
      highlight: true,
    },
    {
      id: 'day-night',
      title: 'Day & Night Cycle',
      description: 'Fully simulated 24-hour cycle where city lights activate, shadows morph, and unique underworld businesses spawn exclusively under the cover of darkness.',
      category: 'world',
      iconName: 'Moon',
      highlight: false,
    },
    {
      id: 'dynamic-weather',
      title: 'Dynamic Weather System',
      description: 'Navigate treacherous mountain curves during downpours, thick coastal fog banks, or enjoy radiant sunshine reflecting off your chrome supercar hood.',
      category: 'world',
      iconName: 'CloudRain',
      highlight: false,
    },
    {
      id: 'wanted-system',
      title: 'Wanted Levels & SWAT Chase',
      description: 'Commit major crimes to trigger local police alerts. Reach high wanted stars to deploy SWAT tactical blockades and heavy-armored army military divisions.',
      category: 'gameplay',
      iconName: 'Shield',
      highlight: true,
    },
    {
      id: 'vehicle-custom',
      title: 'Deep Vehicle Garages',
      description: 'Tweak, paint, and customize underglow neon, turbo manifolds, custom tires, and spoilers across hundreds of cars, bikes, trucks, and helicopters.',
      category: 'customization',
      iconName: 'Wrench',
      highlight: true,
    },
    {
      id: 'house-purchase',
      title: 'Villas, Castles & Farmhouses',
      description: 'Buy properties with full interior customization. Host parties in your ocean-facing modern villa, or store heist gear in your fortified farmhouses.',
      category: 'customization',
      iconName: 'Home',
      highlight: false,
    },
    {
      id: 'career-jobs',
      title: 'Jobs & Business Empires',
      description: 'Earn honest coin doing courier, taxi, and cargo shipping, or purchase night clubs, car washes, and drug labs for huge passive income.',
      category: 'gameplay',
      iconName: 'Briefcase',
      highlight: false,
    },
    {
      id: 'live-clans',
      title: 'Clans, Trading & Chat',
      description: 'Form crew syndicates with friends. Trade customized vehicle blueprints, wage turf wars, and voice chat seamlessly with built-in proximity audio.',
      category: 'multiplayer',
      iconName: 'Users',
      highlight: true,
    },
    {
      id: 'aviation-airport',
      title: 'Airport & Supersonic Jets',
      description: 'Fly private VIP jets or stealth fighter F-22 interceptor planes from Indira International Airport runways. Play active flight tracks across the province grid.',
      category: 'world',
      iconName: 'Plane',
      highlight: true,
    },
    {
      id: 'smart-hud-phone',
      title: 'Satellite Smart Phone HUD',
      description: 'Carry an in-game smartphone HUD. Dial custom emergency frequencies, call delivery mechanics, set waypoint tracker GPS lines, and track air departures.',
      category: 'gameplay',
      iconName: 'Smartphone',
      highlight: true,
    },
  ];

  const filteredFeatures = activeCategory === 'all'
    ? coreFeatures
    : coreFeatures.filter((f) => f.category === activeCategory);

  // Helper to render icon by name
  const renderIcon = (name: string, colorClass: string) => {
    switch (name) {
      case 'Navigation': return <Navigation className={`w-6 h-6 ${colorClass}`} />;
      case 'Moon': return <Moon className={`w-6 h-6 ${colorClass}`} />;
      case 'CloudRain': return <CloudRain className={`w-6 h-6 ${colorClass}`} />;
      case 'Shield': return <Shield className={`w-6 h-6 ${colorClass}`} />;
      case 'Wrench': return <Wrench className={`w-6 h-6 ${colorClass}`} />;
      case 'Home': return <Home className={`w-6 h-6 ${colorClass}`} />;
      case 'Briefcase': return <Briefcase className={`w-6 h-6 ${colorClass}`} />;
      case 'Users': return <Users className={`w-6 h-6 ${colorClass}`} />;
      case 'Plane': return <Plane className={`w-6 h-6 ${colorClass}`} />;
      case 'Smartphone': return <Smartphone className={`w-6 h-6 ${colorClass}`} />;
      default: return <Globe className={`w-6 h-6 ${colorClass}`} />;
    }
  };

  // Sky color calculator for simulator background
  const getSkyColor = (hourVal: number) => {
    if (hourVal >= 5 && hourVal < 8) {
      // Sunrise: Orange / Purple blend
      return 'from-orange-600 via-purple-900 to-slate-950';
    } else if (hourVal >= 8 && hourVal < 17) {
      // Day: Light sky blue / Cyan
      return 'from-sky-700 via-slate-900 to-slate-950';
    } else if (hourVal >= 17 && hourVal < 20) {
      // Sunset: Hot pink / Amber
      return 'from-amber-600 via-rose-950 to-slate-950';
    } else {
      // Night: Dark blue / black
      return 'from-blue-950 via-slate-950 to-slate-950';
    }
  };

  return (
    <section className="relative py-24 bg-game-dark" id="features-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" id="features-content-wrapper">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16" id="features-header">
          <h2 className="font-display font-extrabold text-xs tracking-widest text-orange-500 uppercase flex items-center justify-center gap-2 mb-3">
            <Sparkles className="w-4 h-4 animate-bounce text-orange-400" />
            Core Capabilities
          </h2>
          <h3 className="font-display font-bold text-3xl sm:text-5xl text-white uppercase tracking-tight">
            Infinite Freedom. Zero Compromise.
          </h3>
          <p className="mt-4 font-sans text-slate-400">
            A state-of-the-art physics engine meets deep roleplay simulation. Tackle high-speed military intercepts or relax in your custom farmhouse.
          </p>
        </div>

        {/* Dynamic Weather & Time Simulator (Requested: day/night, dynamic weather) */}
        <div className="mb-20 rounded-2xl border border-white/10 glass-panel overflow-hidden" id="weather-cycle-simulator">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            
            {/* Visual Screen */}
            <div className={`lg:col-span-8 p-8 relative flex flex-col justify-between min-h-[350px] bg-gradient-to-b ${getSkyColor(hour)} transition-all duration-1000 overflow-hidden`} id="simulator-viewport">
              {/* Stars Overlay (visible only at night) */}
              {(hour < 6 || hour > 19) && (
                <div className="absolute inset-0 bg-[radial-gradient(1px_1px_at_20px_30px,#fff,rgba(0,0,0,0)),radial-gradient(1.5px_1.5px_at_100px_80px,#fff,rgba(0,0,0,0))] opacity-50 z-0 pointer-events-none" />
              )}

              {/* Rain effects */}
              {(weather === 'rainy' || weather === 'thunderstorm') && (
                <div className="absolute inset-0 z-0 pointer-events-none bg-black/10">
                  <div className="w-full h-full animate-[pulse_2s_infinite] opacity-30 bg-repeat bg-[linear-gradient(105deg,rgba(14,165,233,0.15)_1px,transparent_1px)] bg-[size:16px_80px]" />
                </div>
              )}

              {/* Lightning Flashes */}
              {weather === 'thunderstorm' && (
                <div className="absolute inset-0 z-0 pointer-events-none bg-white animate-[ping_3s_infinite] opacity-5 mix-blend-overlay" />
              )}

              {/* Fog effects */}
              {weather === 'foggy' && (
                <div className="absolute inset-0 z-0 pointer-events-none bg-slate-400/10 backdrop-blur-[2px]" />
              )}

              {/* HUD Header */}
              <div className="flex justify-between items-start z-10 font-mono text-xs text-white/80" id="simulator-hud-header">
                <div>
                  <p className="text-orange-400 font-bold uppercase tracking-wider">ENVIRONMENT INTERACTIVE PROJECTION</p>
                  <p className="text-[10px] text-slate-400 mt-1">WEATHER_SIMULATOR_ACTIVE</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold flex items-center gap-1.5 justify-end">
                    {hour < 6 || hour > 18 ? <Moon className="w-4 h-4 text-blue-300" /> : <Sun className="w-4 h-4 text-amber-400" />}
                    {hour.toString().padStart(2, '0')}:00 {hour >= 12 ? 'PM' : 'AM'}
                  </p>
                  <p className="text-[10px] text-slate-400 mt-1 capitalize">{weather} MODE</p>
                </div>
              </div>

              {/* Middle Graphical representation */}
              <div className="z-10 text-center py-6" id="simulator-status-display">
                <motion.div
                  key={`${hour}-${weather}`}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="inline-block glass-panel px-6 py-3 rounded-xl border border-white/20 shadow-2xl"
                >
                  <p className="font-display font-extrabold text-sm text-white uppercase tracking-wider">
                    {hour >= 6 && hour < 12 && '🌅 Morning Dawn on the Highway'}
                    {hour >= 12 && hour < 17 && '☀️ Noon Heat over the Airport'}
                    {hour >= 17 && hour < 19 && '🌇 Evening Dusk at the Luxury Villa'}
                    {(hour >= 19 || hour < 6) && '🌃 Neon Lights Glowing in the City'}
                  </p>
                  <p className="text-[10px] text-slate-300 font-mono mt-1">
                    Ambient Wetness: {weather === 'sunny' ? '0%' : weather === 'foggy' ? '45%' : '100%'} | Visual range: {weather === 'foggy' ? '120m' : 'Unlimited'}
                  </p>
                </motion.div>
              </div>

              {/* HUD Footer */}
              <div className="z-10 flex justify-between items-end font-mono text-[9px] text-slate-400" id="simulator-hud-footer">
                <p>LAT: 28.7041° N | LONG: 77.1025° E (INDIAN SECTOR)</p>
                <p>REPRESENTATIVE SYSTEM PREVIEW</p>
              </div>
            </div>

            {/* Controllers Column */}
            <div className="lg:col-span-4 p-8 bg-slate-950/80 flex flex-col justify-between border-l border-white/5" id="simulator-controllers">
              <div className="space-y-6">
                <div>
                  <h4 className="font-display font-bold text-white text-base uppercase tracking-wide">CYCLE SIMULATOR</h4>
                  <p className="text-xs text-slate-400 mt-1 font-sans">Slide or toggle to experience the hyper-realistic environment mechanics.</p>
                </div>

                {/* Slider for hour */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-xs font-mono">
                    <span className="text-slate-400">TIME OF DAY</span>
                    <span className="text-orange-400 font-bold">{hour}:00</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="23"
                    value={hour}
                    onChange={(e) => setHour(parseInt(e.target.value))}
                    className="w-full accent-orange-500 bg-slate-800 rounded-lg appearance-none h-1.5 cursor-pointer"
                    id="simulator-time-slider"
                  />
                  <div className="flex justify-between text-[10px] font-mono text-slate-500">
                    <span>MIDNIGHT</span>
                    <span>NOON</span>
                    <span>MIDNIGHT</span>
                  </div>
                </div>

                {/* Weather select buttons */}
                <div className="space-y-3">
                  <p className="text-xs font-mono text-slate-400">WEATHER PHENOMENON</p>
                  <div className="grid grid-cols-2 gap-2" id="simulator-weather-buttons">
                    <button
                      onClick={() => setWeather('sunny')}
                      className={`flex items-center gap-2 px-3 py-2.5 rounded-lg font-mono text-[11px] uppercase border transition-all ${
                        weather === 'sunny'
                          ? 'bg-orange-500/10 border-orange-500 text-orange-400 font-bold'
                          : 'bg-slate-900 border-white/5 text-slate-400 hover:text-slate-200'
                      }`}
                      id="weather-btn-sunny"
                    >
                      <Sun className="w-3.5 h-3.5 text-amber-500" />
                      <span>SUNNY</span>
                    </button>

                    <button
                      onClick={() => setWeather('rainy')}
                      className={`flex items-center gap-2 px-3 py-2.5 rounded-lg font-mono text-[11px] uppercase border transition-all ${
                        weather === 'rainy'
                          ? 'bg-sky-500/10 border-sky-500 text-sky-400 font-bold'
                          : 'bg-slate-900 border-white/5 text-slate-400 hover:text-slate-200'
                      }`}
                      id="weather-btn-rainy"
                    >
                      <CloudRain className="w-3.5 h-3.5 text-sky-400" />
                      <span>RAINY</span>
                    </button>

                    <button
                      onClick={() => setWeather('foggy')}
                      className={`flex items-center gap-2 px-3 py-2.5 rounded-lg font-mono text-[11px] uppercase border transition-all ${
                        weather === 'foggy'
                          ? 'bg-slate-700/20 border-slate-500 text-slate-300 font-bold'
                          : 'bg-slate-900 border-white/5 text-slate-400 hover:text-slate-200'
                      }`}
                      id="weather-btn-foggy"
                    >
                      <CloudFog className="w-3.5 h-3.5 text-slate-300" />
                      <span>FOGGY</span>
                    </button>

                    <button
                      onClick={() => setWeather('thunderstorm')}
                      className={`flex items-center gap-2 px-3 py-2.5 rounded-lg font-mono text-[11px] uppercase border transition-all ${
                        weather === 'thunderstorm'
                          ? 'bg-amber-500/10 border-amber-500 text-amber-400 font-bold'
                          : 'bg-slate-900 border-white/5 text-slate-400 hover:text-slate-200'
                      }`}
                      id="weather-btn-storm"
                    >
                      <CloudLightning className="w-3.5 h-3.5 text-amber-500" />
                      <span>THUNDER</span>
                    </button>
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-white/5 text-[11px] text-slate-400 leading-relaxed font-sans" id="simulator-explanation">
                <span className="text-orange-400 font-bold font-mono">ENGINE UPDATE:</span> Overworld wetness modifies friction indexes by 25%. Car drifts are elongated and braking distances doubled. Drive safely!
              </div>
            </div>

          </div>
        </div>

        {/* Categories Tab Swapper */}
        <div className="flex justify-center mb-10 overflow-x-auto pb-2" id="feature-tabs-container">
          <div className="flex gap-1 bg-slate-950 p-1.5 rounded-xl border border-white/5" id="feature-tabs">
            {['all', 'world', 'customization', 'gameplay', 'multiplayer'].map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat as any)}
                className={`px-5 py-2.5 rounded-lg font-display font-semibold text-xs tracking-wider uppercase transition-all duration-300 cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-lg'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
                id={`feature-cat-${cat}`}
              >
                {cat === 'all' ? 'All Features' : cat}
              </button>
            ))}
          </div>
        </div>

        {/* Features Catalog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6" id="features-grid">
          <AnimatePresence mode="popLayout">
            {filteredFeatures.map((feat) => (
              <motion.div
                key={feat.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className={`p-6 rounded-2xl border transition-all duration-300 flex flex-col justify-between ${
                  feat.highlight
                    ? 'bg-white/[0.07] backdrop-blur-md border-orange-500/30 shadow-lg hover:border-orange-500/50 shadow-orange-500/5'
                    : 'bg-white/5 backdrop-blur-md border-white/10 hover:border-white/20'
                }`}
                id={`feature-card-${feat.id}`}
              >
                <div>
                  <div className={`p-3 rounded-lg inline-block mb-4 ${
                    feat.highlight ? 'bg-orange-500/10 text-orange-400' : 'bg-sky-500/10 text-sky-400'
                  }`}>
                    {renderIcon(feat.iconName, feat.highlight ? 'text-orange-400' : 'text-sky-400')}
                  </div>
                  <h4 className="font-display font-bold text-lg text-white uppercase tracking-wide">
                    {feat.title}
                  </h4>
                  <p className="font-sans text-xs text-slate-400 mt-2 leading-relaxed">
                    {feat.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between font-mono text-[9px] text-slate-500">
                  <span className="uppercase">{feat.category} CAPABILITY</span>
                  <span>[OK_STATUS]</span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
