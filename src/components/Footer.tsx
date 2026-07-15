import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Gamepad2, X, ArrowUpRight, ShieldCheck, HelpCircle } from 'lucide-react';
import { PageType } from '../types';

interface FooterProps {
  setActiveTab: (tab: PageType) => void;
}

export default function Footer({ setActiveTab }: FooterProps) {
  const [activeLegalModal, setActiveLegalModal] = useState<'privacy' | 'terms' | null>(null);

  const handleLinkClick = (tabId: PageType) => {
    setActiveTab(tabId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const socialLinks = [
    { name: 'Discord', icon: '💬', href: '#' },
    { name: 'Twitter/X', icon: '𝕏', href: '#' },
    { name: 'YouTube', icon: '📺', href: '#' },
    { name: 'Instagram', icon: '📸', href: '#' },
    { name: 'Twitch', icon: '🎮', href: '#' }
  ];

  return (
    <footer className="relative bg-game-darker border-t border-white/10 py-16 font-sans text-xs text-slate-400 select-none overflow-hidden" id="footer-section">
      {/* Background flare */}
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-orange-500/5 rounded-full filter blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10" id="footer-content-wrapper">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start mb-12 border-b border-white/5 pb-12" id="footer-links-grid">
          
          {/* Col 4: Logo and Description */}
          <div className="md:col-span-4 space-y-4" id="footer-branding">
            <div className="flex items-center gap-3 cursor-pointer" onClick={() => handleLinkClick('home')}>
              <div className="w-9 h-9 rounded bg-gradient-to-br from-orange-500 to-sky-500 flex items-center justify-center text-white font-bold">
                🎮
              </div>
              <span className="font-display font-extrabold text-lg tracking-wider text-white">PROJECT EMPIRE</span>
            </div>
            <p className="text-slate-500 leading-relaxed max-w-sm">
              The next-generation open world action simulator. Explore sprawling cities, buy properties, custom-tune rides, form crew clans, and establish your dynasty.
            </p>
            {/* Socials */}
            <div className="flex gap-2" id="footer-social-icons">
              {socialLinks.map((soc) => (
                <a
                  key={soc.name}
                  href={soc.href}
                  className="w-8 h-8 rounded-lg bg-slate-900 hover:bg-orange-500 text-slate-300 hover:text-white border border-white/5 flex items-center justify-center text-xs transition-all duration-300"
                  title={`Join OWA on ${soc.name}`}
                >
                  {soc.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Col 4: Sitemap Links */}
          <div className="md:col-span-4 grid grid-cols-2 gap-4" id="footer-navigation">
            <div className="space-y-3">
              <p className="font-mono text-[9px] font-bold text-slate-500 uppercase tracking-widest">SITEMAP DIRECTORY</p>
              <ul className="space-y-2">
                <li>
                  <button onClick={() => handleLinkClick('home')} className="hover:text-orange-400 transition-colors cursor-pointer">
                    Game Home
                  </button>
                </li>
                <li>
                  <button onClick={() => handleLinkClick('about')} className="hover:text-orange-400 transition-colors cursor-pointer">
                    About Game
                  </button>
                </li>
                <li>
                  <button onClick={() => handleLinkClick('features')} className="hover:text-orange-400 transition-colors cursor-pointer">
                    Features List
                  </button>
                </li>
                <li>
                  <button onClick={() => handleLinkClick('vehicles')} className="hover:text-orange-400 transition-colors cursor-pointer">
                    Garage Customizer
                  </button>
                </li>
                <li>
                  <button onClick={() => handleLinkClick('characters')} className="hover:text-orange-400 transition-colors cursor-pointer">
                    Characters dossier
                  </button>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <p className="font-mono text-[9px] font-bold text-slate-500 uppercase tracking-widest">MEDIA & DEPLOY</p>
              <ul className="space-y-2">
                <li>
                  <button onClick={() => handleLinkClick('map')} className="hover:text-orange-400 transition-colors cursor-pointer">
                    Interactive Map
                  </button>
                </li>
                <li>
                  <button onClick={() => handleLinkClick('gallery')} className="hover:text-orange-400 transition-colors cursor-pointer">
                    Media Screenshots
                  </button>
                </li>
                <li>
                  <button onClick={() => handleLinkClick('news')} className="hover:text-orange-400 transition-colors cursor-pointer">
                    Latest news
                  </button>
                </li>
                <li>
                  <button onClick={() => handleLinkClick('download')} className="hover:text-orange-400 transition-colors cursor-pointer">
                    Launch download
                  </button>
                </li>
                <li>
                  <button onClick={() => handleLinkClick('contact')} className="hover:text-orange-400 transition-colors cursor-pointer">
                    Support Contact
                  </button>
                </li>
              </ul>
            </div>
          </div>

          {/* Col 4: ESRB & Legal Seals */}
          <div className="md:col-span-4 space-y-4 md:text-right" id="footer-esrb-legal">
            <p className="font-mono text-[9px] font-bold text-slate-500 uppercase tracking-widest">CERTIFIED CLASSIFICATION</p>
            
            {/* Mock ESRB Rating Box */}
            <div className="inline-flex items-center gap-3 bg-black/40 border border-white/5 p-3 rounded-lg md:text-left text-left" id="esrb-rating-badge">
              <div className="border-2 border-white px-3 py-1 font-sans font-black text-2xl text-white select-none bg-zinc-900 tracking-tighter">
                M
              </div>
              <div className="font-sans text-[10px] space-y-0.5 text-slate-400 leading-snug">
                <p className="font-bold text-white uppercase text-xs tracking-wide">MATURE 17+</p>
                <p>Intense Violence, Blood & Gore</p>
                <p>Strong Language, Drug References</p>
              </div>
            </div>

            <div className="flex md:justify-end gap-3 text-[10px] font-mono text-slate-500">
              <button onClick={() => setActiveLegalModal('privacy')} className="hover:text-white transition-colors cursor-pointer">
                PRIVACY POLICY
              </button>
              <span>|</span>
              <button onClick={() => setActiveLegalModal('terms')} className="hover:text-white transition-colors cursor-pointer">
                TERMS & CONDITIONS
              </button>
            </div>
          </div>

        </div>

        {/* Copyright notice */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 border-t border-white/5 pt-8 text-[11px] text-slate-600 font-mono text-center md:text-left" id="footer-copyright-row">
          <p>
            © 2026 PROJECT EMPIRE: OPEN WORLD ADVENTURE. ALL TRADEMARKS REGISTERED TO OWA INTERACTIVE STUDIO LTD.
          </p>
          <div className="flex items-center gap-1.5 text-sky-500">
            <ShieldCheck className="w-4 h-4" />
            <span>UNREAL ENGINE 5 POWERED HIGH FIDELITY GEOMETRIES</span>
          </div>
        </div>

      </div>

      {/* Holographic Legal Document Modal */}
      <AnimatePresence>
        {activeLegalModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-md"
            id="legal-modal"
          >
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: -15 }}
              className="relative w-full max-w-lg bg-slate-950 border border-white/10 rounded-2xl p-8 glass-panel-heavy max-h-[80vh] flex flex-col space-y-6"
              id="legal-document-viewport"
            >
              {/* Close button */}
              <button
                onClick={() => setActiveLegalModal(null)}
                className="absolute top-4 right-4 p-1.5 rounded-full bg-slate-900 hover:bg-orange-500 text-slate-400 hover:text-white transition-all focus:outline-none cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-3 border-b border-white/5 pb-4 select-none">
                <ShieldCheck className="w-6 h-6 text-orange-500 animate-pulse" />
                <div>
                  <h4 className="font-display font-extrabold text-white uppercase text-base tracking-wide">
                    {activeLegalModal === 'privacy' ? 'PRIVACY COVENANTS' : 'END-USER LICENSING TERMS'}
                  </h4>
                  <p className="font-mono text-[9px] text-slate-500">CODE: SEC_OWA_LAW_0922</p>
                </div>
              </div>

              {/* Legal Text body scroller */}
              <div className="overflow-y-auto flex-1 font-sans text-xs text-slate-400 space-y-4 pr-2 text-left leading-relaxed">
                {activeLegalModal === 'privacy' ? (
                  <>
                    <p className="font-bold text-white uppercase font-mono">[1.0 DISPATCH PRIVACY COMPLIANCE]</p>
                    <p>
                      Your OWA profile credentials, vehicle customizations, and territorial telemetry are recorded securely inside synchronized cloud databases. We encrypt and guard transactional information with industrial cryptographic layers.
                    </p>
                    <p className="font-bold text-white uppercase font-mono">[2.0 TELEMETRY RECORDING]</p>
                    <p>
                      We monitor server logs and telemetry strictly to prevent third-party injection programs and client modifications. Real-time metrics are utilized to fine-tune weapon balancing coefficients and supercar tire parameters.
                    </p>
                    <p className="font-bold text-white uppercase font-mono">[3.0 THIRD-PARTY SHARES]</p>
                    <p>
                      Your credentials are never shared, leased, or distributed to advertising sectors. Your statistics and clan turf tags are displayed exclusively on public multiplayer leaderboards.
                    </p>
                  </>
                ) : (
                  <>
                    <p className="font-bold text-white uppercase font-mono">[1.0 ANTI-CHEAT COVENANT]</p>
                    <p>
                      By downloading and deploying the Windows PC launcher client, you accept active monitoring by our proprietary Fortified Anti-Cheat kernel software. Attempts to write memory hooks, memory injections, or modify vehicle handling files will cause automatic lifetime bans.
                    </p>
                    <p className="font-bold text-white uppercase font-mono">[2.0 PROPRIETARY ASSETS LICENSE]</p>
                    <p>
                      All customized paint finishes, castle geometries, character assets, and in-game currency coordinates are proprietary elements owned by OWA Interactive Studio. Real-world trading of blue or orange blueprints is strictly prohibited.
                    </p>
                    <p className="font-bold text-white uppercase font-mono">[3.0 ETHICAL GAMEPLAY RULE]</p>
                    <p>
                      Exploiting system glitches, coordinate glitches, or map clip zones to secure unwanted leverage in competitive clan turf matches is illegal. Play with honor and respect your syndicate partners.
                    </p>
                  </>
                )}
              </div>

              {/* Close Action button */}
              <div className="pt-2 border-t border-white/5 flex justify-end">
                <button
                  onClick={() => setActiveLegalModal(null)}
                  className="px-5 py-2 bg-slate-900 hover:bg-slate-800 text-white font-display font-semibold text-xs tracking-wider uppercase rounded-xl border border-white/10 hover:border-white/20 transition-all cursor-pointer"
                >
                  I ACCEPT COVENANT DETAILS
                </button>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  );
}
