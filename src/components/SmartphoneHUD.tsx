import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Smartphone, Phone, MapPin, Compass, Search, Navigation, Plane,
  Volume2, VolumeX, PhoneCall, PhoneOff, User, Map, Sparkles, Check,
  AlertTriangle, Battery, Wifi, Clock, ChevronLeft, Send, Radio,
  FolderOpen, ShieldAlert, Sliders, Play, Award, HelpCircle
} from 'lucide-react';
import { GraphicQuality } from '../types';

interface SmartphoneHUDProps {
  gameMode: 'online' | 'single';
  graphicQuality: GraphicQuality;
}

interface CallOption {
  label: string;
  action: () => void;
  price: string;
}

interface Contact {
  id: string;
  name: string;
  role: string;
  number: string;
  avatar: string;
  color: string;
  description: string;
  options: CallOption[];
}

export default function SmartphoneHUD({ gameMode, graphicQuality }: SmartphoneHUDProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeApp, setActiveApp] = useState<'home' | 'dialer' | 'gps' | 'hangar' | 'settings'>('home');
  const [timeStr, setTimeStr] = useState('12:00 PM');
  const [battery, setBattery] = useState(94);
  const [wallpaper, setWallpaper] = useState<'cyberpunk' | 'midnight' | 'matrix' | 'sunset'>('cyberpunk');
  const [soundEnabled, setSoundEnabled] = useState(true);

  // Dialer states
  const [typedNumber, setTypedNumber] = useState('');
  const [callState, setCallState] = useState<'idle' | 'calling' | 'connected' | 'ended'>('idle');
  const [activeCallContact, setActiveCallContact] = useState<Contact | null>(null);
  const [dialerFeedback, setDialerFeedback] = useState<string>('');
  const [customCallDialogue, setCustomCallDialogue] = useState<string>('');

  // GPS Map states
  const [gpsZoom, setGpsZoom] = useState(1);
  const [waypoint, setWaypoint] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [mapCenter, setMapCenter] = useState({ x: 50, y: 50 });
  const [lastNotification, setLastNotification] = useState<string | null>(null);

  // Flight states
  const [activeFlight, setActiveFlight] = useState<{
    planeId: string;
    planeName: string;
    progress: number;
    path: { x: number; y: number }[];
  } | null>(null);

  // Airport flight board departures
  const [departures, setDepartures] = useState([
    { flight: 'PE-772', destination: 'Tokyo Haneda', status: 'ON TIME', gate: 'B12' },
    { flight: 'VIP-99', destination: 'Dubai Executive', status: 'BOARDING', gate: 'A01' },
    { flight: 'G5-104', destination: 'London Heathrow', status: 'DELAYED', gate: 'C05' },
    { flight: 'ST-201', destination: 'New York JFK', status: 'DEPARTED', gate: 'B08' },
    { flight: 'F22-MIL', destination: 'Classified Sector', status: 'ACTIVE SCRAMBLE', gate: 'HANGAR 5' }
  ]);

  // Audio simulation
  const playClickSound = () => {
    if (!soundEnabled) return;
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(1200, audioCtx.currentTime);
      gain.gain.setValueAtTime(0.02, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.1);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.1);
    } catch (e) {
      // Audio context block handled gracefully
    }
  };

  const playCallTone = (frequency = 440, duration = 0.2) => {
    if (!soundEnabled) return;
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(frequency, audioCtx.currentTime);
      gain.gain.setValueAtTime(0.05, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + duration);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + duration);
    } catch (e) {}
  };

  // Clock tick simulation
  useEffect(() => {
    const tick = () => {
      const now = new Date();
      let hours = now.getHours();
      const minutes = now.getMinutes().toString().padStart(2, '0');
      const ampm = hours >= 12 ? 'PM' : 'AM';
      hours = hours % 12;
      hours = hours ? hours : 12; // the hour '0' should be '12'
      setTimeStr(`${hours}:${minutes} ${ampm}`);
    };
    tick();
    const interval = setInterval(tick, 30000);
    return () => clearInterval(interval);
  }, []);

  // Plane flight visual simulation across HUD
  useEffect(() => {
    if (!activeFlight) return;

    const interval = setInterval(() => {
      setActiveFlight((prev) => {
        if (!prev) return null;
        if (prev.progress >= 100) {
          triggerHudNotification(`🛬 Flight ${prev.planeName} has safely landed at Indira Intl Airport.`);
          return null;
        }
        return {
          ...prev,
          progress: prev.progress + 1.5
        };
      });
    }, 150);

    return () => clearInterval(interval);
  }, [activeFlight]);

  // Trigger notification HUD banners
  const triggerHudNotification = (text: string) => {
    setLastNotification(text);
    setTimeout(() => {
      setLastNotification((prev) => prev === text ? null : prev);
    }, 6000);
  };

  // Custom Faction Contacts for Dialer
  const contacts: Contact[] = [
    {
      id: 'airport',
      name: 'Indira Intl Hangar',
      role: 'Aviation Control',
      number: '555-0199',
      avatar: '🛫',
      color: 'border-orange-500 text-orange-400',
      description: 'Request charter flight paths, customized private jets, and hangar services.',
      options: [
        {
          label: 'Request VIP Private Jet',
          price: '$18,500,000',
          action: () => {
            setActiveFlight({
              planeId: 'concord',
              planeName: 'VIP Jet CruiseJet',
              progress: 0,
              path: [{ x: 10, y: 80 }, { x: 50, y: 50 }, { x: 82, y: 72 }]
            });
            triggerHudNotification('✈️ STRATOSPHERE VIP JET DELIVERED: Flying in from North Runway.');
            setCallState('ended');
          }
        },
        {
          label: 'Deploy F-22 Stealth fighter',
          price: '$45,000,000',
          action: () => {
            setActiveFlight({
              planeId: 'f22',
              planeName: 'Phantom F-22',
              progress: 0,
              path: [{ x: 86, y: 46 }, { x: 45, y: 30 }, { x: 82, y: 72 }]
            });
            triggerHudNotification('🚀 F-22 STEALTH FIGHTER CLEARED FOR FLYBY: Supersonic vector active.');
            setCallState('ended');
          }
        },
        {
          label: 'Charter Fast-Travel Flight',
          price: '$15,000',
          action: () => {
            triggerHudNotification('🎫 FAST-TRAVEL TICKET PURCHASED: Next Flight departing soon.');
            setCallState('ended');
          }
        }
      ]
    },
    {
      id: 'lester',
      name: 'Lester (Tech Lead)',
      role: 'Heist Architect',
      number: '555-0100',
      avatar: '💻',
      color: 'border-sky-500 text-sky-400',
      description: 'Slices communications networks, reduces wanted level ratings, and bribes guards.',
      options: [
        {
          label: 'Erase Police Heat Level',
          price: '$50,000',
          action: () => {
            triggerHudNotification('👮 COVERT BRIBE COMPLETED: All Wanted Stars successfully removed.');
            setCallState('ended');
          }
        },
        {
          label: 'Scramble Airbase Radar',
          price: '$25,000',
          action: () => {
            triggerHudNotification('📡 RADAR SCRAPED: Airspace opened. You can now fly military jets undetected.');
            setCallState('ended');
          }
        }
      ]
    },
    {
      id: 'mechanic',
      name: 'Elite Mechanic',
      role: 'Vehicle Support',
      number: '555-0800',
      avatar: '🔧',
      color: 'border-emerald-500 text-emerald-400',
      description: 'Summons customized supercars, hyper-bikes, or speedboats right next to your position.',
      options: [
        {
          label: 'Spawn Aegis Venom X Supercar',
          price: 'FREE (Garage Owned)',
          action: () => {
            triggerHudNotification('🏎️ VEHICLE ARRIVED: Aegis Venom X has been spawned on the adjacent highway!');
            setCallState('ended');
          }
        },
        {
          label: 'Refuel and Repair Vehicle',
          price: '$2,500',
          action: () => {
            triggerHudNotification('🛠️ CAR SERVICED: Nitro booster tanks full and bodywork repaired.');
            setCallState('ended');
          }
        }
      ]
    }
  ];

  // Locations to plot on GPS Map
  const mapHotspots = [
    { id: 'airport', name: 'Indira Intl Airport', icon: '✈️', x: 82, y: 72, desc: 'Flight runways & hangar customizers.' },
    { id: 'hangar', name: 'Elite Jet Hangar', icon: '🛫', x: 92, y: 65, desc: 'Private aviation parking depot.' },
    { id: 'military', name: 'Fort Sentinel Base', icon: '🎖️', x: 86, y: 46, desc: 'Fighter jet launchpads (Classified).' },
    { id: 'city', name: 'Downtown Metropolis', icon: '🌆', x: 55, y: 65, desc: 'High-rise garages & urban networks.' },
    { id: 'harbor', name: 'Marina Syndicate Docks', icon: '🏖️', x: 25, y: 80, desc: 'Boat slips and illegal boat shipments.' },
    { id: 'villa', name: 'Sunset Cliff Estate', icon: '🏡', x: 14, y: 70, desc: 'Billionaire luxury safehouse.' }
  ];

  // Handle dial button click
  const handleDialNumber = (num: string) => {
    playCallTone(440 + num.charCodeAt(0) * 10, 0.08);
    setTypedNumber((prev) => {
      const next = prev + num;
      if (next.length > 10) return prev;
      return next;
    });
  };

  const handleBackspaceDial = () => {
    playClickSound();
    setTypedNumber((prev) => prev.slice(0, -1));
  };

  // Initiate call
  const handleInitiateCall = (contactOverride?: Contact) => {
    let targetContact = contactOverride || null;

    if (!targetContact) {
      // Find matching contact by number
      targetContact = contacts.find((c) => c.number === typedNumber) || null;
    }

    if (!targetContact && typedNumber.trim().length > 0) {
      // Handle Cheat Codes!
      if (typedNumber === '55575263' || typedNumber.toUpperCase() === '555PLANE') {
        playCallTone(880, 0.5);
        setActiveFlight({
          planeId: 'stunt',
          planeName: 'Red Bull Stuntplane',
          progress: 0,
          path: [{ x: 10, y: 10 }, { x: 50, y: 50 }, { x: 90, y: 90 }]
        });
        triggerHudNotification('✈️ CHEAT ACTIVE: Spawned a Red Bull Stuntplane overhead!');
        setTypedNumber('');
        return;
      } else if (typedNumber === '911') {
        triggerHudNotification('🚓 911 SIMULATOR: Calling dispatch... "Wanted Rating Locked!"');
        setTypedNumber('');
        return;
      } else {
        // Unknown custom caller
        targetContact = {
          id: 'unknown',
          name: 'Anonymous Line',
          role: 'Unknown Signal',
          number: typedNumber,
          avatar: '👤',
          color: 'border-slate-500 text-slate-400',
          description: 'No directory record for this satellite transmission.',
          options: [
            {
              label: 'Scramble Signal Location',
              price: 'FREE',
              action: () => {
                triggerHudNotification('📡 SATELLITE DISGUISE: Coordinates masked.');
                setCallState('ended');
              }
            }
          ]
        };
      }
    }

    if (!targetContact) {
      setDialerFeedback('ENTER A VALID SATELLITE FREQUENCY OR SELECT A CONTACT');
      setTimeout(() => setDialerFeedback(''), 3000);
      return;
    }

    playClickSound();
    setActiveCallContact(targetContact);
    setCallState('calling');

    // Simulate ringing delay
    setTimeout(() => {
      setCallState('connected');
      playCallTone(660, 0.3);
    }, 2000);
  };

  const handleEndCall = () => {
    playClickSound();
    setCallState('ended');
    setTimeout(() => {
      setCallState('idle');
      setActiveCallContact(null);
    }, 1000);
  };

  // Map searches
  const handleMapSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const query = searchQuery.toLowerCase().trim();
    const found = mapHotspots.find((hot) => hot.name.toLowerCase().includes(query));
    if (found) {
      setMapCenter({ x: found.x, y: found.y });
      setWaypoint(found.name);
      triggerHudNotification(`🧭 GPS TARGET LOCKED: Waypoint aligned to ${found.name}`);
    } else {
      triggerHudNotification('❌ GPS ERROR: Location not indexed in province data.');
    }
  };

  // Wallpapers paths
  const getWallpaperClass = () => {
    switch (wallpaper) {
      case 'midnight':
        return 'bg-gradient-to-b from-slate-950 via-zinc-950 to-neutral-950';
      case 'matrix':
        return 'bg-gradient-to-b from-slate-950 via-emerald-950/20 to-slate-950';
      case 'sunset':
        return 'bg-gradient-to-b from-orange-950/40 via-purple-950/40 to-slate-950';
      default: // cyberpunk
        return 'bg-gradient-to-b from-slate-950 via-sky-950/30 to-slate-950';
    }
  };

  return (
    <>
      {/* Floating Interactive Mobile Phone Trigger */}
      <div className="fixed bottom-6 right-24 z-40" id="smartphone-hud-trigger-wrapper">
        <motion.button
          onClick={() => {
            playClickSound();
            setIsOpen(!isOpen);
          }}
          className={`relative overflow-hidden group p-4 rounded-full shadow-2xl flex items-center justify-center border transition-all duration-300 focus:outline-none cursor-pointer ${
            isOpen
              ? 'bg-slate-950 border-sky-500 text-sky-400 glow-sky'
              : 'bg-gradient-to-r from-sky-500 to-indigo-500 border-sky-500/40 text-white hover:scale-105 shadow-sky-500/20'
          }`}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          id="smartphone-hud-trigger-btn"
          title="Toggle In-Game HUD Smartphone"
        >
          {graphicQuality !== 'low' && !isOpen && (
            <span className="absolute inset-0 bg-sky-400/20 rounded-full animate-pulse pointer-events-none scale-125" />
          )}
          <Smartphone className="w-6 h-6" />
          
          {/* Active Plane Flight Indicator Dot */}
          {activeFlight && (
            <span className="absolute top-1.5 right-1.5 h-2.5 w-2.5 rounded-full bg-orange-500 animate-ping" />
          )}
        </motion.button>
      </div>

      {/* Global Interactive Notification Banner overlayed in top-right */}
      <AnimatePresence>
        {lastNotification && (
          <motion.div
            initial={{ opacity: 0, y: -50, x: 50 }}
            animate={{ opacity: 1, y: 0, x: 0 }}
            exit={{ opacity: 0, y: -30, x: 50 }}
            className="fixed top-24 right-6 w-96 rounded-2xl border border-sky-500/20 bg-slate-950/95 p-4 shadow-2xl backdrop-blur-xl z-50 text-left space-y-2.5 flex items-start gap-3.5"
            id="global-smartphone-notification-card"
          >
            <div className="w-10 h-10 rounded-xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-lg flex-shrink-0">
              📲
            </div>
            <div className="flex-grow space-y-1">
              <span className="block font-mono text-[9px] text-sky-400 font-bold uppercase tracking-widest">SMARTPHONE ALERT</span>
              <p className="font-sans text-xs text-slate-200 leading-relaxed font-medium">
                {lastNotification}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* SmartPhone Body Chassis Layout */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 120, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 150, scale: 0.9 }}
            className="fixed bottom-24 right-24 w-88 h-[540px] rounded-[40px] border-8 border-slate-900 bg-slate-950 shadow-2xl z-40 overflow-hidden flex flex-col"
            id="virtual-smartphone-chassis"
            style={{
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.7), 0 0 40px rgba(14, 165, 233, 0.15)',
            }}
          >
            {/* Curved Camera Dynamic Island / Notch */}
            <div className="absolute top-0 inset-x-0 h-7 flex items-center justify-center z-50 pointer-events-none">
              <div className="w-28 h-4.5 bg-black rounded-full flex items-center justify-between px-2.5">
                <div className="w-2 h-2 rounded-full bg-slate-900" />
                <div className="w-1.5 h-1.5 rounded-full bg-blue-900/40 animate-pulse" />
              </div>
            </div>

            {/* StatusBar Block */}
            <div className="h-8 bg-black/40 border-b border-white/5 flex items-center justify-between px-6 z-40 font-mono text-[9px] text-slate-300 font-bold">
              <span>{timeStr}</span>
              <div className="flex items-center gap-1.5">
                <Wifi className="w-3.5 h-3.5 text-sky-400" />
                <span className="tracking-wide">LTE</span>
                <div className="flex items-center gap-1 bg-white/10 px-1 py-0.5 rounded-sm">
                  <Battery className="w-3.5 h-3.5 text-emerald-400" />
                  <span>{battery}%</span>
                </div>
              </div>
            </div>

            {/* Virtual Screen Content Area */}
            <div className={`flex-grow relative flex flex-col overflow-hidden ${getWallpaperClass()}`}>
              
              {/* Wallpaper Grid Background Accents */}
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0)_0%,rgba(0,0,0,0.8)_100%)] pointer-events-none" />
              <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none opacity-30" />

              {/* ACTIVE APP ROUTER SWITCH */}
              
              {/* APP 1: HOME SCREEN APP GRID */}
              {activeApp === 'home' && (
                <div className="flex-grow flex flex-col p-6 justify-between text-left h-full z-10">
                  {/* Greeting Block */}
                  <div className="space-y-1 pt-4">
                    <span className="block font-mono text-[9px] text-sky-400 tracking-widest uppercase font-black">MOBILE INTERFACE V3.1</span>
                    <h4 className="font-display font-black text-white text-lg tracking-wide uppercase">PROJECT EMPIRE OS</h4>
                    <p className="text-[10px] text-slate-400 font-sans">Toggle systems and aviation channels below.</p>
                  </div>

                  {/* Active Flight Tracker Widget on Home Screen if plane is flying */}
                  {activeFlight && (
                    <motion.div
                      initial={{ scale: 0.95, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="bg-orange-500/10 border border-orange-500/30 rounded-2xl p-3.5 space-y-2 relative overflow-hidden"
                      onClick={() => { playClickSound(); setActiveApp('hangar'); }}
                    >
                      <div className="absolute -right-4 -bottom-4 opacity-15">
                        <Plane className="w-16 h-16 text-orange-500 rotate-45" />
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="font-mono text-[9px] text-orange-400 font-bold uppercase tracking-wider">LIVE AIRSPACE FEED</span>
                        <span className="text-[8px] font-mono text-white bg-orange-600 px-1.5 py-0.5 rounded animate-pulse font-semibold">IN FLIGHT</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm">🛩️</span>
                        <div>
                          <p className="font-sans font-bold text-xs text-white uppercase">{activeFlight.planeName}</p>
                          <p className="font-mono text-[8px] text-slate-400">En route to Runway 3 • {activeFlight.progress.toFixed(0)}%</p>
                        </div>
                      </div>
                      {/* Progress bar */}
                      <div className="h-1 bg-slate-900 rounded-full overflow-hidden border border-white/5">
                        <div className="h-full bg-orange-500 transition-all duration-300" style={{ width: `${activeFlight.progress}%` }} />
                      </div>
                    </motion.div>
                  )}

                  {/* App Shortcut Icons Grid */}
                  <div className="grid grid-cols-3 gap-x-4 gap-y-6 my-auto pt-6" id="app-shortcuts-grid">
                    
                    {/* APP ID: DIALER */}
                    <button
                      onClick={() => { playClickSound(); setActiveApp('dialer'); }}
                      className="flex flex-col items-center gap-1.5 cursor-pointer focus:outline-none"
                    >
                      <div className="w-12 h-12 rounded-2xl bg-emerald-500 hover:bg-emerald-400 transition-all shadow-lg flex items-center justify-center border border-emerald-400/20 group hover:scale-105 duration-200">
                        <Phone className="w-6 h-6 text-white group-hover:rotate-12 transition-transform" />
                      </div>
                      <span className="font-mono text-[9px] font-black uppercase text-slate-300 tracking-wider">Phone Calls</span>
                    </button>

                    {/* APP ID: GPS MAP */}
                    <button
                      onClick={() => { playClickSound(); setActiveApp('gps'); }}
                      className="flex flex-col items-center gap-1.5 cursor-pointer focus:outline-none"
                    >
                      <div className="w-12 h-12 rounded-2xl bg-sky-500 hover:bg-sky-400 transition-all shadow-lg flex items-center justify-center border border-sky-400/20 group hover:scale-105 duration-200">
                        <Map className="w-6 h-6 text-white group-hover:-translate-y-0.5 transition-transform" />
                      </div>
                      <span className="font-mono text-[9px] font-black uppercase text-slate-300 tracking-wider">GPS Map</span>
                    </button>

                    {/* APP ID: HANGAR PORTAL */}
                    <button
                      onClick={() => { playClickSound(); setActiveApp('hangar'); }}
                      className="flex flex-col items-center gap-1.5 cursor-pointer focus:outline-none"
                    >
                      <div className="w-12 h-12 rounded-2xl bg-orange-500 hover:bg-orange-400 transition-all shadow-lg flex items-center justify-center border border-orange-400/20 group hover:scale-105 duration-200">
                        <Plane className="w-6 h-6 text-white group-hover:rotate-45 transition-transform" />
                      </div>
                      <span className="font-mono text-[9px] font-black uppercase text-slate-300 tracking-wider">Aero Hangar</span>
                    </button>

                    {/* APP ID: SETTINGS/WALLPAPER */}
                    <button
                      onClick={() => { playClickSound(); setActiveApp('settings'); }}
                      className="flex flex-col items-center gap-1.5 cursor-pointer focus:outline-none"
                    >
                      <div className="w-12 h-12 rounded-2xl bg-purple-600 hover:bg-purple-500 transition-all shadow-lg flex items-center justify-center border border-purple-400/20 group hover:scale-105 duration-200">
                        <Sliders className="w-6 h-6 text-white group-hover:rotate-90 transition-transform" />
                      </div>
                      <span className="font-mono text-[9px] font-black uppercase text-slate-300 tracking-wider">Settings</span>
                    </button>

                  </div>

                  {/* App Footprint notice */}
                  <div className="bg-black/35 rounded-xl border border-white/5 p-2 text-center">
                    <span className="font-mono text-[8px] text-slate-500 tracking-widest uppercase">ENCRYPTED TELEMETRY HUB</span>
                  </div>
                </div>
              )}

              {/* APP 2: PHONE & DIALER APP */}
              {activeApp === 'dialer' && (
                <div className="flex-grow flex flex-col p-4 z-10 h-full overflow-hidden text-left" id="phone-app-screen">
                  {/* App Header */}
                  <div className="flex items-center gap-2 mb-3">
                    <button
                      onClick={() => { playClickSound(); setActiveApp('home'); }}
                      className="p-1.5 hover:bg-white/10 rounded-lg text-slate-300 hover:text-white transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <span className="font-display font-black text-xs text-white uppercase tracking-wider">TACTICAL COMMUNICATOR</span>
                  </div>

                  {/* Dialing State / Normal Dialer Switch */}
                  {callState === 'idle' ? (
                    <div className="flex-grow flex flex-col justify-between h-full">
                      {/* Phone screen input */}
                      <div className="space-y-1 px-2.5">
                        <div className="h-10 border-b border-white/10 flex items-center justify-between text-white">
                          <span className="font-mono text-lg font-black tracking-widest text-emerald-400">
                            {typedNumber || 'DIAL NUMBER'}
                          </span>
                          {typedNumber.length > 0 && (
                            <button
                              onClick={handleBackspaceDial}
                              className="text-red-400 hover:text-red-300 font-mono text-[10px] uppercase font-bold tracking-widest cursor-pointer px-2"
                            >
                              CLEAR
                            </button>
                          )}
                        </div>
                        {dialerFeedback && (
                          <span className="block font-mono text-[8px] text-red-400 font-bold uppercase animate-pulse">{dialerFeedback}</span>
                        )}
                      </div>

                      {/* Quick Contacts lists */}
                      <div className="flex-grow overflow-y-auto my-3 px-1 space-y-2 border-y border-white/5 py-3 max-h-40">
                        <span className="block font-mono text-[8px] text-slate-500 uppercase tracking-widest pl-1 mb-1">SECURE CREW NETWORK</span>
                        {contacts.map((c) => (
                          <div
                            key={c.id}
                            onClick={() => { playClickSound(); handleInitiateCall(c); }}
                            className="p-2.5 rounded-xl bg-black/40 border border-white/5 hover:border-white/10 cursor-pointer flex items-center justify-between transition-colors group"
                          >
                            <div className="flex items-center gap-2.5">
                              <span className="text-xl">{c.avatar}</span>
                              <div>
                                <h5 className="font-sans font-bold text-xs text-white group-hover:text-emerald-400 transition-colors uppercase leading-tight">{c.name}</h5>
                                <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">{c.role} • {c.number}</span>
                              </div>
                            </div>
                            <Phone className="w-3.5 h-3.5 text-slate-500 group-hover:text-emerald-400 transition-colors" />
                          </div>
                        ))}
                      </div>

                      {/* Working Keyboard Pad */}
                      <div className="grid grid-cols-3 gap-2.5 px-3 mb-1.5" id="dialer-keypad-grid">
                        {['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0', '#'].map((digit) => (
                          <button
                            key={digit}
                            onClick={() => handleDialNumber(digit)}
                            className="py-2.5 bg-black/50 border border-white/5 hover:border-white/10 text-white font-mono text-sm font-bold rounded-xl transition-all cursor-pointer hover:bg-slate-900 active:scale-90 focus:outline-none"
                          >
                            {digit}
                          </button>
                        ))}
                      </div>

                      {/* Main green dial trigger */}
                      <div className="px-3 pb-1">
                        <button
                          onClick={() => handleInitiateCall()}
                          className="w-full py-3 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white font-sans font-bold text-xs uppercase tracking-widest rounded-xl shadow-lg shadow-emerald-500/20 transition-all flex items-center justify-center gap-2 cursor-pointer focus:outline-none"
                        >
                          <PhoneCall className="w-4 h-4" />
                          <span>CONNECT SATELLITE</span>
                        </button>
                      </div>
                    </div>
                  ) : (
                    /* ACTIVE CALL INTERFACE SCREEN */
                    <div className="flex-grow flex flex-col justify-between items-center py-6 h-full text-center">
                      <div className="space-y-4 pt-4">
                        {/* Call Avatar */}
                        <div className="relative">
                          <div className={`w-20 h-20 rounded-full border-2 bg-black/60 flex items-center justify-center text-3xl mx-auto shadow-2xl ${
                            callState === 'calling' ? 'animate-pulse border-amber-500' : 'border-emerald-500'
                          }`}>
                            {activeCallContact?.avatar || '👤'}
                          </div>
                          {callState === 'calling' && (
                            <span className="absolute inset-0 rounded-full border-2 border-amber-400 animate-ping opacity-30" />
                          )}
                        </div>

                        <div>
                          <h4 className="font-display font-black text-white text-lg tracking-wide uppercase leading-tight">
                            {activeCallContact?.name || 'Anonymous Signal'}
                          </h4>
                          <span className="font-mono text-[9px] text-sky-400 font-bold uppercase tracking-widest">
                            {activeCallContact?.role || 'Classified Connection'}
                          </span>
                        </div>

                        {/* Ringing/Connected Text Status */}
                        <div className="font-mono text-[10px] tracking-widest uppercase">
                          {callState === 'calling' ? (
                            <span className="text-amber-400 animate-pulse">CONNECTING SECURE UPLINK...</span>
                          ) : (
                            <span className="text-emerald-400 animate-pulse flex items-center justify-center gap-1.5">
                              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-ping" />
                              SIGNAL SECURED (ENCRYPTED)
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Interactive dialogue menu options if connected */}
                      {callState === 'connected' && activeCallContact && (
                        <div className="w-full px-2.5 space-y-2.5 max-h-48 overflow-y-auto">
                          <span className="block font-mono text-[8px] text-slate-500 uppercase tracking-widest">SELECT DIRECTIVE TO TRANSMIT</span>
                          {activeCallContact.options.map((opt, idx) => (
                            <button
                              key={idx}
                              onClick={() => {
                                playClickSound();
                                opt.action();
                              }}
                              className="w-full text-left p-3 rounded-xl bg-slate-900/80 hover:bg-slate-850 border border-white/5 hover:border-white/10 transition-all flex items-center justify-between cursor-pointer focus:outline-none group"
                            >
                              <div className="space-y-0.5">
                                <span className="block font-sans text-[11px] font-bold text-white group-hover:text-orange-400 transition-colors uppercase">{opt.label}</span>
                                <span className="block font-mono text-[8px] text-slate-500 uppercase">Cost: {opt.price}</span>
                              </div>
                              <span className="text-[10px] font-mono font-black text-sky-400 bg-sky-500/10 px-1.5 py-0.5 rounded uppercase">TRANSMIT</span>
                            </button>
                          ))}
                        </div>
                      )}

                      {/* Hang up red button */}
                      <button
                        onClick={handleEndCall}
                        className="w-14 h-14 bg-red-600 hover:bg-red-500 text-white rounded-full flex items-center justify-center shadow-lg shadow-red-500/20 active:scale-90 transition-all cursor-pointer focus:outline-none"
                        title="End Secure Comms"
                      >
                        <PhoneOff className="w-6 h-6" />
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* APP 3: GPS LOCATOR & MAP */}
              {activeApp === 'gps' && (
                <div className="flex-grow flex flex-col p-4 z-10 h-full overflow-hidden text-left" id="gps-app-screen">
                  {/* App Header */}
                  <div className="flex items-center gap-2 mb-2">
                    <button
                      onClick={() => { playClickSound(); setActiveApp('home'); }}
                      className="p-1.5 hover:bg-white/10 rounded-lg text-slate-300 hover:text-white transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <span className="font-display font-black text-xs text-white uppercase tracking-wider">TACTICAL GPS NAVIGATOR</span>
                  </div>

                  {/* Search Map Bar */}
                  <form onSubmit={handleMapSearchSubmit} className="relative mb-2.5">
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search sectors (e.g. Airport, Hangar)"
                      className="w-full bg-black/60 border border-white/10 rounded-xl py-2 pl-3 pr-9 text-[10px] font-sans text-white focus:outline-none focus:border-sky-500 transition-all leading-normal"
                    />
                    <button type="submit" className="absolute right-2.5 top-2 cursor-pointer text-slate-400 hover:text-white">
                      <Search className="w-3.5 h-3.5" />
                    </button>
                  </form>

                  {/* MINI INTERACTIVE MAP CONTAINER */}
                  <div className="flex-grow bg-slate-900 border border-white/10 rounded-2xl relative overflow-hidden flex flex-col">
                    {/* Map Graphic Canvas */}
                    <div className="flex-grow relative bg-slate-950 overflow-hidden" id="phone-map-canvas">
                      {/* Holographic lines */}
                      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0)_0%,rgba(5,7,12,0.95)_100%)] pointer-events-none z-10" />
                      <div className="absolute inset-0 bg-[linear-gradient(rgba(14,165,233,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(14,165,233,0.03)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />

                      {/* Abstract Island outline drawn as SVG inside the phone */}
                      <svg className="absolute inset-2 w-[90%] h-[90%] opacity-20 pointer-events-none" viewBox="0 0 100 100">
                        <path d="M30 15 C 50 10, 80 15, 90 35 C 95 55, 85 85, 65 90 C 45 92, 15 80, 10 50 C 8 25, 15 18, 30 15 Z" fill="#0c4a6e" stroke="rgba(14,165,233,0.4)" strokeWidth="1" />
                        {/* Runway line representation */}
                        <line x1="72" y1="72" x2="90" y2="72" stroke="#f97316" strokeWidth="1.5" strokeDasharray="2,2" />
                        <line x1="72" y1="74" x2="90" y2="74" stroke="#ffffff" strokeWidth="0.5" />
                      </svg>

                      {/* Active Waypoint Line tracker if selected */}
                      {waypoint && (
                        <svg className="absolute inset-0 w-full h-full pointer-events-none z-10">
                          {/* Draw a flashing connector laser line from City core to the target */}
                          <line
                            x1="55%"
                            y1="65%"
                            x2={`${mapCenter.x}%`}
                            y2={`${mapCenter.y}%`}
                            stroke="#0ea5e9"
                            strokeWidth="1"
                            strokeDasharray="4,3"
                            className="animate-pulse"
                          />
                        </svg>
                      )}

                      {/* Pins Plotting */}
                      {mapHotspots.map((hot) => {
                        const isTarget = mapCenter.x === hot.x && mapCenter.y === hot.y;
                        return (
                          <button
                            key={hot.id}
                            onClick={() => {
                              playClickSound();
                              setMapCenter({ x: hot.x, y: hot.y });
                              setWaypoint(hot.name);
                              triggerHudNotification(`🧭 TARGET ACQUIRED: GPS adjusted to ${hot.name}`);
                            }}
                            className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer focus:outline-none z-20 group"
                            style={{ left: `${hot.x}%`, top: `${hot.y}%` }}
                            title={hot.name}
                          >
                            <span className="relative flex h-5.5 w-5.5 items-center justify-center">
                              {/* Glowing pulsator */}
                              {isTarget && (
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-500 opacity-60" />
                              )}
                              <span className={`relative text-xs bg-slate-950/90 border rounded-full p-0.5 flex items-center justify-center h-5 w-5 ${
                                isTarget ? 'border-sky-400 scale-110 shadow-lg shadow-sky-500/25' : 'border-white/10 opacity-70 group-hover:opacity-100'
                              }`}>
                                {hot.icon}
                              </span>
                            </span>
                          </button>
                        );
                      })}

                      {/* Floating plane symbol if flight is in progress! */}
                      {activeFlight && (
                        <motion.div
                          className="absolute z-30 text-base origin-center pointer-events-none"
                          style={{
                            left: `${activeFlight.path[0].x + (activeFlight.path[activeFlight.path.length - 1].x - activeFlight.path[0].x) * (activeFlight.progress / 100)}%`,
                            top: `${activeFlight.path[0].y + (activeFlight.path[activeFlight.path.length - 1].y - activeFlight.path[0].y) * (activeFlight.progress / 100)}%`,
                            transform: 'translate(-50%, -50%) rotate(45deg)',
                          }}
                        >
                          ✈️
                        </motion.div>
                      )}

                      {/* HUD Crosshairs overlay center */}
                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-sky-500/25 pointer-events-none select-none text-[12px] font-mono font-light z-0">
                        ✖️
                      </div>
                    </div>

                    {/* Footer HUD coordinate stats read-out */}
                    <div className="p-3 bg-black/85 border-t border-white/10 font-mono text-[9px] text-slate-300 space-y-1 select-none">
                      <div className="flex justify-between font-bold text-sky-400 uppercase">
                        <span>SYS COMPASS RADAR</span>
                        <span className="animate-pulse">LOCK ACTIVE</span>
                      </div>
                      <div className="flex justify-between">
                        <span>LAT / LONG:</span>
                        <span className="text-white">X: {(mapCenter.x * 12.8).toFixed(1)} | Y: {(mapCenter.y * 14.2).toFixed(1)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>WAYPOINT ATTACHED:</span>
                        <span className="text-orange-400 font-bold uppercase truncate max-w-28">{waypoint || 'NONE SELECTED'}</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* APP 4: AIRPORT HANGAR FLIGHT BOARD */}
              {activeApp === 'hangar' && (
                <div className="flex-grow flex flex-col p-4 z-10 h-full overflow-hidden text-left" id="hangar-app-screen">
                  {/* App Header */}
                  <div className="flex items-center gap-2 mb-2">
                    <button
                      onClick={() => { playClickSound(); setActiveApp('home'); }}
                      className="p-1.5 hover:bg-white/10 rounded-lg text-slate-300 hover:text-white transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <span className="font-display font-black text-xs text-white uppercase tracking-wider">INDIRA AIRPORT COCKPIT</span>
                  </div>

                  {/* Airport runway live feed summary */}
                  <div className="bg-black/40 border border-white/5 rounded-2xl p-3 mb-3 space-y-2">
                    <div className="flex justify-between items-center border-b border-white/5 pb-1.5">
                      <div className="flex items-center gap-1.5">
                        <Radio className="w-3.5 h-3.5 text-orange-500 animate-pulse" />
                        <span className="font-mono text-[8px] text-slate-400 uppercase tracking-widest">RUNWAY WEATHER FEED</span>
                      </div>
                      <span className="font-mono text-[8px] bg-emerald-500/15 text-emerald-400 px-1 py-0.2 rounded font-bold">CLEAR FOR TO</span>
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-[9px] font-mono">
                      <div>
                        <span className="text-slate-500">WIND DIRECTION</span>
                        <p className="text-white font-bold">240° AT 12 KNOTS</p>
                      </div>
                      <div>
                        <span className="text-slate-500">ACTIVE FLIGHTS</span>
                        <p className="text-white font-bold">{activeFlight ? '1 IN FLIGHT' : '0 IN PATTERN'}</p>
                      </div>
                    </div>
                  </div>

                  {/* Departures Board list */}
                  <div className="flex-grow overflow-y-auto space-y-2 max-h-56 pr-1">
                    <span className="block font-mono text-[8px] text-slate-500 uppercase tracking-widest pl-1">TERMINAL DEPARTURES</span>
                    
                    {departures.map((dep, idx) => (
                      <div
                        key={idx}
                        className="p-2.5 rounded-xl bg-black/30 border border-white/5 flex items-center justify-between"
                      >
                        <div className="space-y-0.5">
                          <div className="flex items-center gap-1.5">
                            <span className="font-mono font-bold text-xs text-orange-400">{dep.flight}</span>
                            <span className="text-[8px] font-mono text-slate-400 font-bold uppercase tracking-wider">GATE {dep.gate}</span>
                          </div>
                          <span className="block font-sans text-[10px] text-slate-300 font-semibold">{dep.destination}</span>
                        </div>
                        
                        <span className={`font-mono text-[8px] px-1.5 py-0.5 rounded font-black tracking-wider uppercase border ${
                          dep.status === 'BOARDING' ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' :
                          dep.status === 'DELAYED' ? 'bg-red-500/10 text-red-400 border-red-500/20' :
                          dep.status === 'DEPARTED' ? 'bg-slate-500/10 text-slate-400 border-slate-500/20' :
                          'bg-sky-500/15 text-sky-400 border-sky-500/20'
                        }`}>
                          {dep.status}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Manual Hangar Quick Launch Trigger */}
                  <div className="pt-3">
                    <button
                      onClick={() => {
                        playClickSound();
                        setActiveFlight({
                          planeId: 'concord-vip',
                          planeName: 'VIP Supersonic Jet',
                          progress: 0,
                          path: [{ x: 10, y: 90 }, { x: 50, y: 50 }, { x: 82, y: 72 }]
                        });
                        triggerHudNotification('✈️ PILOT DEPLOYED: Launching custom VIP supersonic jet from airport runway! Waypoint set.');
                        setActiveApp('gps');
                      }}
                      className="w-full py-2.5 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-sans font-bold text-[10px] tracking-widest uppercase rounded-xl flex items-center justify-center gap-1.5 cursor-pointer focus:outline-none"
                    >
                      <Plane className="w-3.5 h-3.5" />
                      <span>LAUNCH FLIGHT TEST</span>
                    </button>
                  </div>
                </div>
              )}

              {/* APP 5: SETTINGS / INTERFACE ENGINE */}
              {activeApp === 'settings' && (
                <div className="flex-grow flex flex-col p-4 z-10 h-full overflow-hidden text-left" id="settings-app-screen">
                  {/* App Header */}
                  <div className="flex items-center gap-2 mb-3">
                    <button
                      onClick={() => { playClickSound(); setActiveApp('home'); }}
                      className="p-1.5 hover:bg-white/10 rounded-lg text-slate-300 hover:text-white transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <span className="font-display font-black text-xs text-white uppercase tracking-wider">INTERFACE SETTINGS</span>
                  </div>

                  <div className="space-y-4">
                    {/* Choose Wallpaper preset */}
                    <div className="space-y-2">
                      <span className="block font-mono text-[9px] text-slate-500 uppercase tracking-widest">CHOOSE OS WALLPAPER</span>
                      <div className="grid grid-cols-2 gap-2">
                        {[
                          { id: 'cyberpunk', name: 'Cyber Blue', style: 'bg-gradient-to-r from-sky-950/60 to-slate-900 text-sky-400' },
                          { id: 'midnight', name: 'Carbon Dark', style: 'bg-zinc-900 text-slate-300' },
                          { id: 'matrix', name: 'Bio Matrix', style: 'bg-emerald-950/30 text-emerald-400' },
                          { id: 'sunset', name: 'Neon Amber', style: 'bg-gradient-to-r from-orange-950/40 to-slate-900 text-orange-400' }
                        ].map((wp) => (
                          <button
                            key={wp.id}
                            onClick={() => { playClickSound(); setWallpaper(wp.id as any); }}
                            className={`p-2.5 rounded-xl border text-[10px] font-mono tracking-wide uppercase transition-all text-center cursor-pointer focus:outline-none ${wp.style} ${
                              wallpaper === wp.id ? 'border-sky-500 scale-102 ring-1 ring-sky-500' : 'border-white/5 opacity-70 hover:opacity-100'
                            }`}
                          >
                            {wp.name}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Audio Controls settings */}
                    <div className="space-y-2 bg-black/40 rounded-xl p-3 border border-white/5">
                      <span className="block font-mono text-[8px] text-slate-400 uppercase tracking-widest">HAPTIC & AUDIO ENGINE</span>
                      <div className="flex items-center justify-between">
                        <span className="font-sans text-[11px] text-slate-300">Communicator Ringtone Tones</span>
                        <button
                          onClick={() => setSoundEnabled(!soundEnabled)}
                          className={`p-1.5 rounded-lg border transition-all cursor-pointer focus:outline-none ${
                            soundEnabled
                              ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-400'
                              : 'bg-black/30 border-white/5 text-slate-500'
                          }`}
                        >
                          {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>

                    {/* Phone diagnostics status */}
                    <div className="p-3.5 bg-slate-950 rounded-xl border border-white/5 space-y-1.5">
                      <span className="block font-mono text-[8px] text-slate-500 uppercase tracking-widest">OS SYSTEM INFORMATION</span>
                      
                      <div className="flex justify-between font-mono text-[9px] text-slate-400">
                        <span>OPERATING STATE:</span>
                        <span className="text-white font-bold uppercase">SECURED</span>
                      </div>
                      <div className="flex justify-between font-mono text-[9px] text-slate-400">
                        <span>UPLINK SIGNAL ENCRYPTION:</span>
                        <span className="text-sky-400 font-bold uppercase">256-BIT AES SHA</span>
                      </div>
                      <div className="flex justify-between font-mono text-[9px] text-slate-400">
                        <span>IP CONNECTION MASK:</span>
                        <span className="text-white">Classified (Proxy)</span>
                      </div>
                    </div>

                  </div>
                </div>
              )}

              {/* END OF ACTIVE APP ROUTER SWITCH */}

            </div>

            {/* Curvaceous physical Home Button Indicator */}
            <div className="h-10 bg-slate-950 flex items-center justify-center border-t border-white/5 z-40">
              <button
                onClick={() => { playClickSound(); setActiveApp('home'); }}
                className="w-16 h-1.5 bg-slate-700 hover:bg-slate-500 rounded-full cursor-pointer focus:outline-none transition-colors"
                title="Return to Home OS Grid"
              />
            </div>

          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
