import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Shield, Sparkles, Trophy, Landmark, Eye, ChevronRight, Crown } from 'lucide-react';
import { Faction } from '../types';

export default function About() {
  const [activeFaction, setActiveFaction] = useState<string>('cartel');

  const factions: Faction[] = [
    {
      id: 'police',
      name: 'VeloCity PD & Army Force',
      description: 'Enforce order or abuse supreme authority. Access specialized armored military response trucks, high-tech tracking gear, and lead SWAT raids across the major metropolitan police zones.',
      perks: ['Authorized Police Armory Access', 'Immunity to low Wanted stars', 'Heavy Armored SWAT support summons'],
      vehicle: 'Rhino Armored APC & Falcon Helicopter',
      territory: 'Downtown Precinct & Sector 9 Military Outpost',
      image: '🚓'
    },
    {
      id: 'racers',
      name: 'Redline Syndicate Racers',
      description: 'Dominate the street circuits and highway speed runs. Access custom drift tuning, prototype vehicle parts, and hideouts scattered along mountain highways and beachfront alleys.',
      perks: ['Free vehicle customization discounts', 'Nitrous efficiency boosted by 30%', 'Unique drift handling kit blueprints'],
      vehicle: 'custom tuned twin-turbo supercar',
      territory: 'Southside Port Garages & West Highway loops',
      image: '🏁'
    },
    {
      id: 'cartel',
      name: 'Dusk Smuggling Cartel',
      description: 'Build an offshore shipping and localized crop farming empire. Manage large warehouses, run high-stakes ocean deliveries, and fortify luxury countryside farmhouses.',
      perks: ['Passive product manufacturing income', 'Covert transport storage upgrades', 'Off-radar ocean and mountain paths'],
      vehicle: 'Interceptor Speedboat & Dune Raider Truck',
      territory: 'North-East Villages & Riverbed Docks',
      image: '💰'
    },
    {
      id: 'corporate',
      name: 'Apex Megacorp Board',
      description: 'Acquire commercial landmarks, central malls, and luxury castles. Leverage corporate wealth, buy political favors to reset your wanted level, and own high-rise office towers.',
      perks: ['Real-estate purchase cost reduced by 15%', 'Instant wanted-level corruption bribes', 'Luxury Penthouse spawn points'],
      vehicle: 'Royal Executive Bulletproof Sedan & Jet-Plane',
      territory: 'Downtown Financial Plaza & North Cliff Castle',
      image: '🏢'
    }
  ];

  const currentFactionData = factions.find((f) => f.id === activeFaction) || factions[0];

  return (
    <section className="relative py-24 bg-game-darker overflow-hidden" id="about-section">
      {/* Background Ambience */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-orange-500/5 rounded-full filter blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-sky-500/5 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10" id="about-content-wrapper">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20" id="about-header">
          <h2 className="font-display font-extrabold text-xs tracking-widest text-orange-500 uppercase flex items-center justify-center gap-2 mb-3">
            <Sparkles className="w-4 h-4 animate-spin text-orange-400" />
            Game Overview
          </h2>
          <h3 className="font-display font-bold text-3xl sm:text-5xl text-white uppercase tracking-tight">
            Build Your Dynasty From Scratch
          </h3>
          <p className="mt-4 font-sans text-slate-400 text-lg">
            Experience absolute playground freedom. Our world is not just a stage for racing and action, but a breathing economic simulation where every player can rise from a small-time courier to a corporate legend.
          </p>
        </div>

        {/* Narrative Split Block */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-24" id="narrative-grid">
          {/* Visual card */}
          <div className="relative group rounded-2xl overflow-hidden shadow-2xl border border-white/10 bg-white/5 backdrop-blur-md p-8 flex flex-col justify-between aspect-video" id="lore-cinematic-card">
            {/* Ambient image background */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(234,88,12,0.15)_0%,rgba(0,0,0,0)_70%)] pointer-events-none" />
            
            <div className="flex justify-between items-start z-10">
              <span className="font-mono text-xs text-sky-400 font-bold bg-sky-500/10 px-3 py-1 rounded-md border border-sky-500/20">
                LORE METADATA_01
              </span>
              <Crown className="w-8 h-8 text-orange-500 animate-pulse" />
            </div>

            <div className="space-y-4 z-10">
              <h4 className="font-display font-bold text-2xl text-white tracking-wide uppercase">
                THE EMPIRE SYSTEM
              </h4>
              <p className="text-sm text-slate-300 leading-relaxed font-sans">
                Every neighborhood, skyscraper, and warehouse is up for grabs. Purchase properties, establish legal fronts, run illegal supply lines, and manage a team of hired enforcers to defend your territory from rival players.
              </p>
              <div className="flex gap-4 pt-2">
                <span className="text-xs font-mono text-slate-400">● Real Estate</span>
                <span className="text-xs font-mono text-slate-400">● Stock Markets</span>
                <span className="text-xs font-mono text-slate-400">● Supply Chains</span>
              </div>
            </div>
          </div>

          {/* Quick stats / Core game details */}
          <div className="space-y-6" id="lore-stats-details">
            <h4 className="font-display font-bold text-lg text-orange-400 uppercase tracking-widest font-mono">
              [THE SANDBOX FORMULA]
            </h4>
            <p className="font-sans text-slate-300 leading-relaxed">
              Step into an immersive simulation. Unlike conventional sandboxes, our economy is hyper-reactive. Supply and demand dictate fuel station prices, custom parts availability, and real-time bank robbery payouts.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <div className="p-5 rounded-xl bg-white/5 backdrop-blur-md border border-white/10 hover:border-orange-500/30 transition-all duration-300">
                <Trophy className="w-6 h-6 text-orange-500 mb-2" />
                <h5 className="font-display font-bold text-sm text-white tracking-wide uppercase">DYNAMIC RANKING</h5>
                <p className="text-xs text-slate-400 mt-1 font-sans">Daily global leaderboards and clan wars with premium cosmetic prizes.</p>
              </div>

              <div className="p-5 rounded-xl bg-white/5 backdrop-blur-md border border-white/10 hover:border-sky-500/30 transition-all duration-300">
                <Landmark className="w-6 h-6 text-sky-400 mb-2" />
                <h5 className="font-display font-bold text-sm text-white tracking-wide uppercase">BUY THE CITY</h5>
                <p className="text-xs text-slate-400 mt-1 font-sans">Invest in local fast-food chains, fuel stations, malls, or luxury ports.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Factions Block */}
        <div className="rounded-2xl glass-panel p-8 lg:p-12 border border-white/10" id="faction-showcase">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-10 gap-4 border-b border-white/5 pb-6">
            <div>
              <h4 className="font-display font-bold text-2xl text-white uppercase tracking-wide">
                CHOOSE YOUR SYNDICATE
              </h4>
              <p className="text-sm text-slate-400 mt-1 font-sans">
                Align with a crew. Each unlocks unique game routes, specialty safehouses, and starting vehicles.
              </p>
            </div>
            {/* Mini HUD state */}
            <div className="font-mono text-xs text-sky-400 flex items-center gap-2 bg-sky-500/5 px-4 py-2 rounded-lg border border-sky-500/20">
              <Eye className="w-4 h-4 text-sky-400" />
              STATUS: FACTION OVERVIEW READY
            </div>
          </div>

          {/* Faction selection tab list */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-8" id="faction-buttons-tabs">
            {factions.map((fac) => (
              <button
                key={fac.id}
                onClick={() => setActiveFaction(fac.id)}
                className={`py-3 px-4 rounded-xl font-display font-bold text-xs uppercase tracking-wider transition-all duration-300 border flex items-center justify-center gap-3 cursor-pointer ${
                  activeFaction === fac.id
                    ? 'bg-gradient-to-r from-orange-500/25 to-sky-500/25 border-orange-500 text-orange-400 shadow-md shadow-orange-500/5'
                    : 'bg-slate-950/40 border-white/5 text-slate-400 hover:text-slate-200 hover:border-white/15'
                }`}
                id={`faction-btn-${fac.id}`}
              >
                <span className="text-lg">{fac.image}</span>
                <span>{fac.name.split(' ')[0]}</span>
              </button>
            ))}
          </div>

          {/* Animated selected Faction pane */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeFaction}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start bg-slate-950/60 p-6 sm:p-8 rounded-2xl border border-white/5"
              id="faction-details-panel"
            >
              {/* Left description */}
              <div className="lg:col-span-7 space-y-6">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{currentFactionData.image}</span>
                  <h5 className="font-display font-extrabold text-xl sm:text-2xl text-white tracking-wide uppercase">
                    {currentFactionData.name}
                  </h5>
                </div>
                <p className="font-sans text-slate-300 leading-relaxed text-sm">
                  {currentFactionData.description}
                </p>

                <div className="space-y-3">
                  <h6 className="font-display font-bold text-xs text-orange-400 uppercase tracking-widest font-mono">
                    EXCLUSIVE PERKS
                  </h6>
                  <ul className="space-y-2">
                    {currentFactionData.perks.map((perk, idx) => (
                      <li key={idx} className="flex items-center gap-3 text-sm text-slate-300 font-sans">
                        <ChevronRight className="w-4 h-4 text-sky-400 flex-shrink-0" />
                        <span>{perk}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Right metadata and gear */}
              <div className="lg:col-span-5 space-y-4 bg-slate-900/50 p-6 rounded-xl border border-white/5 font-mono text-xs">
                <div className="border-b border-white/5 pb-3">
                  <p className="text-slate-500 uppercase tracking-wider font-bold">REPRESENTATIVE VEHICLES</p>
                  <p className="text-white text-sm font-sans font-semibold uppercase mt-1">{currentFactionData.vehicle}</p>
                </div>

                <div className="border-b border-white/5 pb-3">
                  <p className="text-slate-500 uppercase tracking-wider font-bold">TERRITORIAL INFLUENCE</p>
                  <p className="text-white text-sm font-sans font-semibold uppercase mt-1">{currentFactionData.territory}</p>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <span className="text-slate-500 font-bold">DIFFICULTY RATING</span>
                  <span className="text-orange-400 font-bold">★★★★☆</span>
                </div>
                
                <div className="pt-2">
                  <button className="w-full py-3 bg-gradient-to-r from-sky-600/30 to-sky-500/10 hover:from-sky-500/30 text-sky-400 font-display font-bold text-xs uppercase tracking-wider rounded-lg border border-sky-500/30 hover:text-white transition-all">
                    LOCK IN SYNDICATE CHOICE
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
