import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, ChevronDown, Terminal, HelpCircle, Shield, Check, Sparkles, MessageSquare } from 'lucide-react';
import { FAQItem } from '../types';

export default function ContactHub() {
  const [activeFAQCategory, setActiveFAQCategory] = useState<'All' | 'General' | 'Gameplay' | 'Technical' | 'Multiplayer'>('All');
  const [expandedFAQId, setExpandedFAQId] = useState<string | null>('faq-1');

  // Contact Form State
  const [formData, setFormData] = useState({ name: '', email: '', role: 'Street Racer', topic: 'Beta Key Inquiry', message: '' });
  const [formSubmitted, setFormSubmitted] = useState<boolean>(false);

  // Dispatch Support Terminal State
  const [terminalInput, setTerminalInput] = useState<string>('');
  const [terminalHistory, setTerminalHistory] = useState<{ type: 'user' | 'dispatcher'; text: string }[]>([
    { type: 'dispatcher', text: 'DISPATCH RETICLE ALPHA ONLINE. IDENTIFY YOUR INQUIRY TOPIC.' },
    { type: 'dispatcher', text: 'KEYWORDS DETECTED: [wanted], [heist], [garage], [beta], [clans]' }
  ]);

  const faqItems: FAQItem[] = [
    {
      id: 'faq-1',
      question: 'Is the game free-to-play, or will it require a purchase?',
      answer: 'The core multiplayer sandbox realm of Open World Adventure will be entirely Free-to-Play, supported by premium cosmetic character outfits and custom garage vehicle paint blueprints. There will be absolutely no pay-to-win progression gates.',
      category: 'General'
    },
    {
      id: 'faq-2',
      question: 'When does the official Closed Beta phase launch?',
      answer: 'Our official Closed Beta is scheduled to deploy in Q4 2026. PC launchers will receive early access, followed by PlayStation 5 and Xbox Series X/S registers shortly after.',
      category: 'General'
    },
    {
      id: 'faq-3',
      question: 'Does the game support cross-play and cross-progression?',
      answer: 'Yes! Players can form multiplayer crew clans and voice chat across PC, PS5, and Xbox Series X/S seamlessly. Your progression, property purchases, and garage customizations will synchronize automatically across all platforms using your OWA Syndicate profile.',
      category: 'Multiplayer'
    },
    {
      id: 'faq-4',
      question: 'How large are player-led clans and crew syndicates?',
      answer: 'Crew syndicates can hold up to 100 players. They feature specialized hierarchy roles (Leaders, Lieutenants, Enforcers, Runners), dedicated shared warehouses to pool delivery funds, and private text/voice channels.',
      category: 'Multiplayer'
    },
    {
      id: 'faq-5',
      question: 'What happens when I reach the 5-Star Wanted Level?',
      answer: 'At 5 stars, surrounding police divisions yield control to the local Army Base. Fort Sentinel will authorize armored APC tanks, SWAT blockades, and armed helicopter sweeps. Escaping successfully rewards huge cartel experience and double payout multipliers.',
      category: 'Gameplay'
    },
    {
      id: 'faq-6',
      question: 'Are properties, luxury villas, and castles fully customizable?',
      answer: 'Absolutely. Buying a penthouse, farmhouse, or castle unlocks a deep interior editor. Modify furniture layouts, display your customized hypercars on hydraulic turntables, and mount defense turrets to secure property vaults.',
      category: 'Gameplay'
    }
  ];

  const filteredFAQs = activeFAQCategory === 'All'
    ? faqItems
    : faqItems.filter((faq) => faq.category === activeFAQCategory);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.message) {
      setFormSubmitted(true);
      setTimeout(() => {
        setFormData({ name: '', email: '', role: 'Street Racer', topic: 'Beta Key Inquiry', message: '' });
      }, 3000);
    }
  };

  const handleTerminalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!terminalInput.trim()) return;

    const query = terminalInput.toLowerCase().trim();
    const newHistory = [...terminalHistory, { type: 'user' as const, text: terminalInput }];

    setTerminalHistory(newHistory);
    setTerminalInput('');

    // Dispatcher reactions based on query keyword
    setTimeout(() => {
      let response = 'QUERY NOT IN SYSTEM RECORDS. ENTER [wanted], [heist], [garage], [beta], [clans] FOR ENCRYPTED DOSSIERS.';

      if (query.includes('wanted')) {
        response = 'DISPATCH ADVISORY: POLICE WANTED LEVEL ACTIVE FROM 1-5 STARS. LEVEL 3 ENGAGES SWAT. LEVEL 5 DEPLOYS FORT SENTINEL TANKS. ESCAPE OR BRIBE POLITICIANS TO PURGE CODES.';
      } else if (query.includes('heist') || query.includes('mission')) {
        response = 'HEIST PROTOCOLS: ORGANIZE CREWS OF 4 PLAYERS. RETRIEVE TACTICAL CHOPPERS FROM THE AIRPORT. LOCATE THE VAULT IN DOWNTOWN BANK. DIVIDE THE PASSIVE SPLITS FAIRLY.';
      } else if (query.includes('garage') || query.includes('custom')) {
        response = 'GARAGE ACCESS: DDeep customization active. Slide engine tuning to STAGE III for maximum nitro flare rates. Paint swatches are candy metallic with full neon underglow options.';
      } else if (query.includes('beta') || query.includes('play')) {
        response = 'BETA DISPATCH: CLOSED BETA ACCESS REGISTERING FOR Q4 2026. COMPLETE THE WINDOWS LAUNCHER SETUP NOW TO BE PLACED IN THE INITIAL 10,000 DEPLOYMENT SLOTS.';
      } else if (query.includes('clan') || query.includes('multiplayer')) {
        response = 'MULTI_CLAN_SYS: CREW SYNDICATE CAP LIMITS SET TO 100 PLAYERS. ACTIVE LEADERBOARDS COMPILING DAILY TURF INFLUENCE POINTS. CLAN REWARDS RESET SEC_INDIA SEASONALLY.';
      }

      setTerminalHistory((prev) => [...prev, { type: 'dispatcher' as const, text: response }]);
    }, 450);
  };

  return (
    <section className="relative py-24 bg-game-dark font-sans" id="contact-hub-section">
      <div className="absolute top-1/4 right-1/4 w-[400px] h-[400px] bg-orange-500/5 rounded-full filter blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10" id="contact-hub-content">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16" id="contact-header">
          <h2 className="font-display font-extrabold text-xs tracking-widest text-orange-500 uppercase flex items-center justify-center gap-2 mb-3">
            <Shield className="w-4 h-4 text-orange-400" />
            Communications & Support
          </h2>
          <h3 className="font-display font-bold text-3xl sm:text-5xl text-white uppercase tracking-tight">
            OWA Transmission Hub
          </h3>
          <p className="mt-4 font-sans text-slate-400">
            Submit credentials to developer archives, browse localized FAQ manuals, or interact with the simulated live dispatcher support console.
          </p>
        </div>

        {/* Support Grid: Left Form, Right Terminal/FAQs */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start" id="support-grid">
          
          {/* Left Column: Contact Form (Col 5) */}
          <div className="lg:col-span-5" id="contact-form-card">
            <div className="rounded-2xl border border-white/10 glass-panel p-8 relative overflow-hidden" id="contact-form-wrapper">
              <div className="absolute top-0 right-0 w-24 h-24 bg-orange-500/5 rounded-full filter blur-2xl" />

              <div className="flex items-center gap-3 mb-6">
                <div className="p-2.5 rounded-lg bg-orange-500/10 border border-orange-500/25 text-orange-400">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-lg text-white uppercase tracking-wide">SECURE DISPATCH</h4>
                  <p className="text-[11px] text-slate-500 font-mono">ENCRYPTED SHIELDS ACTIVE</p>
                </div>
              </div>

              {formSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-12 px-6 rounded-xl bg-orange-500/10 border border-orange-500 text-center space-y-4"
                  id="form-success-alert"
                >
                  <Check className="w-12 h-12 text-orange-500 animate-bounce mx-auto" />
                  <h5 className="font-display font-bold text-white uppercase text-base">TRANSMISSION SECURED!</h5>
                  <p className="text-xs text-slate-400 leading-relaxed font-sans max-w-xs mx-auto">
                    Your credentials and dossier inquiry have been archived into our development databases. A representative enforcer will correspond via your email shortly.
                  </p>
                  <div className="font-mono text-[9px] text-slate-500">
                    STATUS_ID: TRANSACTION_DUSK_OK
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-4 font-mono text-xs text-slate-300" id="support-contact-form">
                  {/* Name */}
                  <div className="space-y-1">
                    <label className="text-slate-500 uppercase tracking-wider block">Agent Alias (Name)</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Leo Russo"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-slate-950 border border-white/10 focus:border-orange-500/60 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:ring-1 focus:ring-orange-500/30 transition-all font-sans"
                    />
                  </div>

                  {/* Email */}
                  <div className="space-y-1">
                    <label className="text-slate-500 uppercase tracking-wider block">Return Comms Email</label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. leo@velocity.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-slate-950 border border-white/10 focus:border-orange-500/60 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:ring-1 focus:ring-orange-500/30 transition-all font-sans"
                    />
                  </div>

                  {/* Faction Select */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="text-slate-500 uppercase tracking-wider block">Active Faction</label>
                      <select
                        value={formData.role}
                        onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                        className="w-full bg-slate-950 border border-white/10 focus:border-orange-500/60 rounded-xl px-3 py-3 text-[11px] text-white focus:outline-none transition-all font-sans"
                      >
                        <option>Street Racer</option>
                        <option>Cartel Runner</option>
                        <option>Corporate Elite</option>
                        <option>Police SWAT</option>
                        <option>Civilian Explorer</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="text-slate-500 uppercase tracking-wider block">Topic of Comms</label>
                      <select
                        value={formData.topic}
                        onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                        className="w-full bg-slate-950 border border-white/10 focus:border-orange-500/60 rounded-xl px-3 py-3 text-[11px] text-white focus:outline-none transition-all font-sans"
                      >
                        <option>Beta Key Inquiry</option>
                        <option>Technical Support</option>
                        <option>Clan Partnership</option>
                        <option>Media & PR</option>
                      </select>
                    </div>
                  </div>

                  {/* Message */}
                  <div className="space-y-1">
                    <label className="text-slate-500 uppercase tracking-wider block">Secure Message Dossier</label>
                    <textarea
                      required
                      rows={4}
                      placeholder="Type details of your inquiry here..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full bg-slate-950 border border-white/10 focus:border-orange-500/60 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:ring-1 focus:ring-orange-500/30 transition-all font-sans leading-relaxed"
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full py-3.5 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-display font-bold text-xs uppercase tracking-wider rounded-xl shadow-lg shadow-orange-500/20 flex items-center justify-center gap-2 cursor-pointer focus:outline-none"
                      id="contact-submit-btn"
                    >
                      <Send className="w-4 h-4" />
                      <span>TRANSMIT DOSSIER SECURE</span>
                    </button>
                  </div>
                </form>
              )}

            </div>
          </div>

          {/* Right Column: Support Terminal & FAQs (Col 7) */}
          <div className="lg:col-span-7 space-y-6" id="support-faqs-terminal-panel">
            
            {/* Live Dispatch terminal simulator */}
            <div className="rounded-2xl border border-white/10 bg-slate-950 p-6 relative overflow-hidden" id="dispatch-terminal">
              <div className="absolute top-2 right-4 text-[8px] font-mono text-slate-500 uppercase tracking-widest">CONSOLE_SEC_SYS</div>
              
              <div className="flex items-center gap-2 border-b border-white/5 pb-3 mb-4 select-none">
                <Terminal className="w-4 h-4 text-orange-500 animate-pulse" />
                <span className="font-mono text-xs text-white font-bold tracking-wider">LIVE SUPPORT DISPATCH PROTOCOL</span>
              </div>

              {/* Terminal Logs Viewport */}
              <div className="h-[140px] overflow-y-auto mb-4 font-mono text-[10px] space-y-2 text-slate-300 pr-2" id="terminal-body-scroller">
                {terminalHistory.map((log, idx) => (
                  <div
                    key={idx}
                    className={`p-2 rounded leading-normal ${
                      log.type === 'user'
                        ? 'bg-white/5 border-l-2 border-sky-500 text-slate-300 ml-4'
                        : 'bg-orange-500/5 border-l-2 border-orange-500 text-orange-400'
                    }`}
                  >
                    <p className="font-bold text-[8px] text-slate-500 uppercase mb-0.5">
                      {log.type === 'user' ? 'AGENT QUERY' : 'DISPATCH DISPATCHER'}
                    </p>
                    <p>{log.text}</p>
                  </div>
                ))}
              </div>

              {/* Terminal input bar */}
              <form onSubmit={handleTerminalSubmit} className="flex gap-2 border-t border-white/5 pt-3" id="terminal-form">
                <span className="font-mono text-orange-500 self-center text-xs font-bold font-mono">SYS_PROG_&gt;</span>
                <input
                  type="text"
                  placeholder="Ask dispatcher: wanted, heist, clans, garage..."
                  value={terminalInput}
                  onChange={(e) => setTerminalInput(e.target.value)}
                  className="bg-transparent text-xs font-mono text-white placeholder-slate-600 focus:outline-none flex-1 font-mono uppercase"
                  id="terminal-text-input"
                />
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-orange-500/10 hover:bg-orange-500 text-orange-400 hover:text-white border border-orange-500/25 rounded font-mono text-[9px] font-bold uppercase transition-all"
                >
                  QUERY
                </button>
              </form>
            </div>

            {/* Interactive FAQs Accordion */}
            <div className="rounded-2xl border border-white/10 glass-panel p-6 sm:p-8" id="faq-accordion-panel">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-white/5 pb-4 mb-6 gap-3">
                <h4 className="font-display font-bold text-base text-white uppercase tracking-wide">FAQ Database manuals</h4>
                {/* Categories */}
                <div className="flex gap-1.5 bg-slate-950 p-1 rounded-lg border border-white/5 overflow-x-auto" id="faq-categories">
                  {(['All', 'General', 'Gameplay', 'Multiplayer'] as const).map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setActiveFAQCategory(cat)}
                      className={`px-3 py-1.5 rounded-md font-display font-bold text-[10px] uppercase tracking-wide transition-all cursor-pointer ${
                        activeFAQCategory === cat
                          ? 'bg-orange-500/15 text-orange-400 font-bold border border-orange-500/30'
                          : 'text-slate-500 hover:text-slate-300'
                      }`}
                      id={`faq-cat-btn-${cat.toLowerCase()}`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Accordion list */}
              <div className="space-y-3" id="faqs-accordion-list">
                {filteredFAQs.map((faq) => {
                  const isExpanded = expandedFAQId === faq.id;
                  return (
                    <div
                      key={faq.id}
                      className="rounded-xl border border-white/5 bg-slate-900/30 overflow-hidden transition-all duration-300"
                      id={`faq-accordion-item-${faq.id}`}
                    >
                      {/* Accordion trigger */}
                      <button
                        onClick={() => setExpandedFAQId(isExpanded ? null : faq.id)}
                        className="w-full p-4 flex items-center justify-between text-left text-xs font-sans font-semibold text-slate-200 hover:text-white transition-colors cursor-pointer select-none"
                      >
                        <span className="flex items-center gap-2.5">
                          <HelpCircle className="w-4 h-4 text-orange-400 flex-shrink-0" />
                          <span>{faq.question}</span>
                        </span>
                        <ChevronDown className={`w-4 h-4 text-slate-500 transition-transform duration-300 ${isExpanded ? 'rotate-180 text-orange-500' : ''}`} />
                      </button>

                      {/* Accordion answer content */}
                      <AnimatePresence initial={false}>
                        {isExpanded && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25 }}
                          >
                            <div className="p-4 pt-0 border-t border-white/5 text-xs text-slate-400 leading-relaxed font-sans">
                              {faq.answer}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
