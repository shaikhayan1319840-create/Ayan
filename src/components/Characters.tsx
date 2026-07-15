import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Zap, Shield, Sparkles, User, Crosshair, HelpCircle, Star } from 'lucide-react';
import { Character } from '../types';

export default function Characters() {
  const characters: Character[] = [
    {
      id: 'aria',
      name: 'Aria "Spade" Patel',
      gender: 'Female',
      specialAbility: 'Hack-and-Run',
      abilityDescription: 'Jams police tracking radars, disables surrounding city traffic lights, and forces nearby NPC vehicles to crash to create getaway barriers.',
      age: 26,
      homeDistrict: 'Dharmapuri Tech Hub & South Beaches',
      voiceLine: '"In this city, data is cheaper than bullets, but twice as deadly."',
      bio: 'A former cyber-security consultant turned master infiltrator. Aria moved to the province after wiping her entire federal record. She handles heavy high-tech supply line hacks and cartel intelligence.',
      attributes: {
        stamina: 80,
        shooting: 75,
        driving: 92,
        stealth: 98
      },
      outfits: [
        {
          name: 'Tech Streetwear',
          description: 'Acid-washed oversized tech hoodie, digital wrist-pads, and custom high-grip runners.',
          icon: '🧥',
          previewStyle: 'from-orange-500/20 to-transparent'
        },
        {
          name: 'Tactical Covert',
          description: 'Anti-radar charcoal combat suit, lockpick harness, and thermal imaging headwear.',
          icon: '🥷',
          previewStyle: 'from-purple-500/20 to-transparent'
        },
        {
          name: 'Corporate Heist',
          description: 'Bespoke tailored dark formal blazer, leather cyber-gloves, and high-tensile body armor vest.',
          icon: '💼',
          previewStyle: 'from-sky-500/20 to-transparent'
        }
      ]
    },
    {
      id: 'leo',
      name: 'Leo "Redline" Russo',
      gender: 'Male',
      specialAbility: 'Adrenaline Focus',
      abilityDescription: 'Slows down time perception by 50% during intense chases, maximizing tire grip coefficients and enabling surgical handgun accuracy.',
      age: 29,
      homeDistrict: 'Downtown Industrial & West Highway Outpost',
      voiceLine: '"Speed never killed anyone. It is the sudden stop that gets you."',
      bio: 'A former military getaway driver and underground circuit racer. Leo is the muscle behind high-stakes bank delivery jobs, vehicle smuggles, and defense maneuvers during wanted level incursions.',
      attributes: {
        stamina: 95,
        shooting: 90,
        driving: 99,
        stealth: 60
      },
      outfits: [
        {
          name: 'Dusk Racer Jacket',
          description: 'Heavy protective leather racing jacket, carbon knuckles, and fire-resistant racing boots.',
          icon: '🧥',
          previewStyle: 'from-orange-500/20 to-transparent'
        },
        {
          name: 'Heavy Assault Combat',
          description: 'Steel-plate ballistic body armor, sand-desert camo trousers, and tactical ammo bandoliers.',
          icon: '🪖',
          previewStyle: 'from-red-500/20 to-transparent'
        },
        {
          name: 'VIP Syndicate Suit',
          description: 'Satin silk orange-lined black tuxedo, dark sunglasses, and gold pinky seals.',
          icon: '🤵',
          previewStyle: 'from-amber-500/20 to-transparent'
        }
      ]
    }
  ];

  const [activeCharId, setActiveCharId] = useState<'aria' | 'leo'>('aria');
  const [selectedOutfitIndex, setSelectedOutfitIndex] = useState<number>(0);

  const activeChar = characters.find((c) => c.id === activeCharId) || characters[0];
  const activeOutfit = activeChar.outfits[selectedOutfitIndex] || activeChar.outfits[0];

  // Dynamic state attributes modifier based on active outfit
  const getModifiedStats = (statName: 'stamina' | 'shooting' | 'driving' | 'stealth', baseVal: number) => {
    // Streetwear is baseline. Covert buffs stealth, assault/heist buffs shooting, racer/tech buffs driving.
    if (selectedOutfitIndex === 1) { // Tactical / Assault
      if (statName === 'stealth') return Math.min(100, baseVal + 12);
      if (statName === 'shooting') return Math.min(100, baseVal + 8);
      if (statName === 'driving') return Math.max(10, baseVal - 5);
    }
    if (selectedOutfitIndex === 2) { // Heist / Suit
      if (statName === 'stamina') return Math.min(100, baseVal + 5);
      if (statName === 'shooting') return Math.min(100, baseVal + 10);
      if (statName === 'stealth') return Math.max(10, baseVal - 8);
    }
    return baseVal;
  };

  const handleCharToggle = (id: 'aria' | 'leo') => {
    setActiveCharId(id);
    setSelectedOutfitIndex(0); // Reset to first outfit
  };

  return (
    <section className="relative py-24 bg-game-dark overflow-hidden" id="characters-section">
      {/* Background Ambience */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-orange-500/5 rounded-full filter blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10" id="characters-content-wrapper">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16" id="characters-header">
          <h2 className="font-display font-extrabold text-xs tracking-widest text-orange-500 uppercase flex items-center justify-center gap-2 mb-3">
            <Sparkles className="w-4 h-4 animate-spin text-orange-400" />
            Playable Protagonists
          </h2>
          <h3 className="font-display font-bold text-3xl sm:text-5xl text-white uppercase tracking-tight">
            Dual Playable Characters
          </h3>
          <p className="mt-4 font-sans text-slate-400">
            Swap seamlessly between Leo and Aria at any time in-game. Each holds distinct background story missions, specialized abilities, and unique career progression paths.
          </p>
        </div>

        {/* Dual character selection bar */}
        <div className="flex justify-center gap-4 mb-12" id="character-selectors">
          <button
            onClick={() => handleCharToggle('aria')}
            className={`px-6 py-4 rounded-xl font-display font-bold text-xs uppercase tracking-widest border transition-all duration-300 flex items-center gap-3 cursor-pointer ${
              activeCharId === 'aria'
                ? 'bg-gradient-to-r from-orange-500/25 to-sky-500/25 border-orange-500 text-white shadow-lg glow-orange'
                : 'bg-slate-950/50 border-white/5 text-slate-400 hover:text-slate-200'
            }`}
            id="char-toggle-aria-btn"
          >
            <span className="text-lg">👩‍💻</span>
            <span>ARIA "SPADE" PATEL</span>
          </button>

          <button
            onClick={() => handleCharToggle('leo')}
            className={`px-6 py-4 rounded-xl font-display font-bold text-xs uppercase tracking-widest border transition-all duration-300 flex items-center gap-3 cursor-pointer ${
              activeCharId === 'leo'
                ? 'bg-gradient-to-r from-orange-500/25 to-sky-500/25 border-orange-500 text-white shadow-lg glow-orange'
                : 'bg-slate-950/50 border-white/5 text-slate-400 hover:text-slate-200'
            }`}
            id="char-toggle-leo-btn"
          >
            <span className="text-lg">🏎️</span>
            <span>LEO "REDLINE" RUSSO</span>
          </button>
        </div>

        {/* Customizer Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start" id="character-customizer-grid">
          
          {/* Left Column: Big visual character card */}
          <div className="lg:col-span-5" id="character-visual-stage">
            <div className="relative rounded-2xl border border-white/10 overflow-hidden bg-slate-950 flex flex-col justify-between aspect-[3/4] p-8" id="character-stage-viewport">
              {/* Grid Background */}
              <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none z-0" />
              
              {/* Dynamic light gradient behind avatar */}
              <div className={`absolute inset-0 bg-gradient-to-t ${activeOutfit.previewStyle} to-transparent transition-all duration-500 pointer-events-none`} />

              {/* Character Details badge */}
              <div className="flex justify-between items-start z-10 font-mono text-[9px] text-slate-400 select-none">
                <div>
                  <p className="text-white font-bold tracking-wider text-xs">PROTAGONIST_DOSSIER_v1</p>
                  <p className="mt-1">INDEX: {activeChar.id.toUpperCase()}_SYS_992</p>
                </div>
                <div className="text-right">
                  <p className="text-sky-400 font-bold uppercase">AGE: {activeChar.age}</p>
                  <p>HOME: DISTRICT {activeChar.id === 'aria' ? '02' : '05'}</p>
                </div>
              </div>

              {/* Huge Custom Character Avatar */}
              <div className="relative flex-1 flex items-center justify-center z-10 select-none my-6">
                {/* Visual shadow aura ring */}
                <div className="absolute w-40 h-40 bg-orange-500/10 rounded-full filter blur-3xl animate-pulse" />
                
                {/* Giant custom emoji representing the character dressed in outfit */}
                <motion.div
                  key={`${activeChar.id}-${selectedOutfitIndex}`}
                  initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  transition={{ type: 'spring', stiffness: 200, damping: 18 }}
                  className="text-[144px] filter drop-shadow-[0_25px_20px_rgba(0,0,0,0.95)]"
                >
                  {activeOutfit.icon}
                </motion.div>
              </div>

              {/* Outfits selector horizontal capsules */}
              <div className="space-y-3 z-10" id="character-outfits-carousel">
                <p className="font-mono text-[10px] text-slate-400 uppercase tracking-widest text-center">Customize Wardrobe style</p>
                <div className="flex gap-2 justify-center">
                  {activeChar.outfits.map((out, idx) => (
                    <button
                      key={out.name}
                      onClick={() => setSelectedOutfitIndex(idx)}
                      className={`px-3 py-2 rounded-xl text-xs font-display font-semibold border transition-all cursor-pointer ${
                        selectedOutfitIndex === idx
                          ? 'bg-gradient-to-r from-orange-500 to-amber-500 border-orange-500 text-white shadow-md'
                          : 'bg-slate-900/60 border-white/5 text-slate-400 hover:text-slate-200'
                      }`}
                      id={`outfit-btn-${idx}`}
                    >
                      {out.name.split(' ')[1] || out.name}
                    </button>
                  ))}
                </div>
              </div>

            </div>
          </div>

          {/* Right Column: Bio and deep stats */}
          <div className="lg:col-span-7 space-y-6" id="character-metadata-panel">
            
            {/* Biography Card */}
            <div className="p-8 rounded-2xl border border-white/10 glass-panel space-y-4">
              <div>
                <h4 className="font-display font-extrabold text-2xl sm:text-3xl text-white uppercase tracking-wide">
                  {activeChar.name}
                </h4>
                <p className="font-mono text-xs text-orange-400 mt-1 italic uppercase">
                  {activeChar.voiceLine}
                </p>
              </div>

              <p className="font-sans text-sm text-slate-300 leading-relaxed">
                {activeChar.bio}
              </p>

              <div className="pt-2 border-t border-white/5">
                <span className="font-mono text-[9px] text-slate-500 uppercase block">Starting safehouse district</span>
                <span className="font-sans font-semibold text-xs text-slate-300">{activeChar.homeDistrict}</span>
              </div>
            </div>

            {/* Special Ability Card */}
            <div className="p-6 rounded-2xl border border-white/10 bg-gradient-to-r from-slate-950 via-slate-950 to-slate-900 relative overflow-hidden flex flex-col sm:flex-row gap-6 items-start">
              <div className="absolute top-0 right-0 w-24 h-24 bg-sky-500/5 rounded-full filter blur-2xl" />
              
              <div className="p-4 rounded-xl bg-sky-500/10 border border-sky-500/20 text-sky-400 flex-shrink-0">
                <Zap className="w-8 h-8 text-sky-400 animate-pulse" />
              </div>

              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[10px] text-sky-400 font-bold uppercase tracking-widest">[SPECIAL ABILITY]</span>
                  <span className="flex h-1.5 w-1.5 rounded-full bg-sky-400 animate-ping" />
                </div>
                <h5 className="font-display font-bold text-lg text-white uppercase tracking-wide">
                  {activeChar.specialAbility}
                </h5>
                <p className="font-sans text-xs text-slate-400 leading-relaxed mt-1">
                  {activeChar.abilityDescription}
                </p>
              </div>
            </div>

            {/* Attributes Bars Card */}
            <div className="p-8 rounded-2xl border border-white/10 glass-panel space-y-4">
              <h5 className="font-display font-bold text-xs text-slate-400 uppercase tracking-widest font-mono">
                [DYNAMIC CHARACTER ATTRIBUTES]
              </h5>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6" id="character-stats-grid">
                
                {/* Stamina */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-slate-400">PHYSICAL STAMINA</span>
                    <span className="text-white font-bold">{getModifiedStats('stamina', activeChar.attributes.stamina)}%</span>
                  </div>
                  <div className="h-1.5 bg-slate-950 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-orange-500 to-amber-400"
                      initial={{ width: 0 }}
                      animate={{ width: `${getModifiedStats('stamina', activeChar.attributes.stamina)}%` }}
                      transition={{ duration: 0.3 }}
                    />
                  </div>
                </div>

                {/* Shooting */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-slate-400">SHOOTING & WEAPONS</span>
                    <span className="text-white font-bold">{getModifiedStats('shooting', activeChar.attributes.shooting)}%</span>
                  </div>
                  <div className="h-1.5 bg-slate-950 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-orange-500 to-amber-400"
                      initial={{ width: 0 }}
                      animate={{ width: `${getModifiedStats('shooting', activeChar.attributes.shooting)}%` }}
                      transition={{ duration: 0.3 }}
                    />
                  </div>
                </div>

                {/* Driving */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-slate-400">VEHICLE HANDLING & DRIFT</span>
                    <span className="text-white font-bold">{getModifiedStats('driving', activeChar.attributes.driving)}%</span>
                  </div>
                  <div className="h-1.5 bg-slate-950 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-orange-500 to-amber-400"
                      initial={{ width: 0 }}
                      animate={{ width: `${getModifiedStats('driving', activeChar.attributes.driving)}%` }}
                      transition={{ duration: 0.3 }}
                    />
                  </div>
                </div>

                {/* Stealth */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-slate-400">STEALTH & SECURITY HUDS</span>
                    <span className="text-white font-bold">{getModifiedStats('stealth', activeChar.attributes.stealth)}%</span>
                  </div>
                  <div className="h-1.5 bg-slate-950 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-orange-500 to-amber-400"
                      initial={{ width: 0 }}
                      animate={{ width: `${getModifiedStats('stealth', activeChar.attributes.stealth)}%` }}
                      transition={{ duration: 0.3 }}
                    />
                  </div>
                </div>

              </div>

              <div className="pt-2 font-mono text-[9px] text-slate-500 text-center uppercase" id="character-outfit-modifiers-explanation">
                * Note: Costumes grant passive stat offsets: <span className="text-orange-400 font-bold">Stealth (+12)</span> or <span className="text-orange-400 font-bold">Shooting (+10)</span>.
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
