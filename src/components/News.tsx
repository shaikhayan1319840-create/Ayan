import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Calendar, Clock, ArrowUpRight, Mail, Sparkles, User, X, Check } from 'lucide-react';
import { NewsItem } from '../types';

export default function News() {
  const newsItems: NewsItem[] = [
    {
      id: 'news-1',
      title: 'Dev Blog #14: Implementing the Wanted System and Army Incursions',
      date: 'July 11, 2026',
      category: 'Dev Blog',
      excerpt: 'Learn how our physical AI dispatchers route interceptor vehicles, erect SWAT blockades, and coordinate army base air raids on high wanted stars.',
      content: 'In our fourteenth developer breakdown, we are excited to showcase the inner workings of the complex Wanted System. Unlike conventional action sandboxes, the police AI operates on an active multi-tiered threat calculation. As you compile infractions, surrounding squad cruisers communicate via coordinate relays, setting up tactical spikes on roadways, employing armored RAM trucks, and ultimately authorizing Fort Sentinel divisions to deploy fighter planes and attack choppers on 5-Star levels. We have also refined the tire-friction models, so handling feels weighted and rewarding.',
      image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=600&auto=format&fit=crop',
      readTime: '6 min read',
      author: 'Vikram Singh (Lead Systems AI)'
    },
    {
      id: 'news-2',
      title: 'Dusk Smuggling Season Event: Global Clan Turf Wars Live Now',
      date: 'July 05, 2026',
      category: 'Event',
      excerpt: 'Assemble your crews and fortify your luxury countryside farmhouses. The global season ranking charts are ticking down with cosmetic rewards.',
      content: 'Dusk Smuggling season is officially live! Over the next 30 days, clans will compete in passive business management matches and high-stakes speed delivery jobs. Earning cartel influence allows your syndicate to buy exclusive property locks, customized neon underglow colors, and redline turbochargers. The top 5 global clans at the end of the season will have their team logos projected on the downtown billboards inside the live server for all players to witness.',
      image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=600&auto=format&fit=crop',
      readTime: '4 min read',
      author: 'Clara Russo (Live Ops Manager)'
    },
    {
      id: 'news-3',
      title: 'Patch Notes v0.98: Vehicle customizer, paint colors & garages updated',
      date: 'June 28, 2026',
      category: 'Update',
      excerpt: 'Adding 12 new customizable metallic color formulas, carbon fiber spoilers, and fully interactive custom garage spaces.',
      content: 'Today we are rolling out Patch v0.98 centering entirely on player-owned Garages and Car Customs. Players can now purchase up to six distinct garages across the map, each boasting fully customizable neon-illuminated interiors. We have also integrated custom wheel rim categories, underglow kits, carbon composite splitters, and tweaked the engine sound models of all V12 hypercars to rev with satisfying bass reverberation.',
      image: 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?q=80&w=600&auto=format&fit=crop',
      readTime: '8 min read',
      author: 'Leo "Redline" Russo (Technical Lead)'
    },
    {
      id: 'news-4',
      title: 'Community Highlight: Top customized luxury villas and castles showcase',
      date: 'June 15, 2026',
      category: 'Community',
      excerpt: 'We explore some of the most jaw-dropping castle restorations and luxury modern villa infinity pools custom built by players.',
      content: 'Property customisation has truly exceeded our wildest expectations. This week we spotlighted "X-Syndicate" for their fortified castle rebuild in the Vanguard Citadel hills, boasting private helipads, fully organized heist planning tables, and a fleet of golden supercars. We also take a tour of an architectural modern villa at Sunset Cliff which was built utilizing purely the farming business revenues of a solo player.',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=600&auto=format&fit=crop',
      readTime: '3 min read',
      author: 'Aria Spade (Community Specialist)'
    }
  ];

  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeCategory, setActiveCategory] = useState<'All' | 'Update' | 'Event' | 'Dev Blog' | 'Community'>('All');
  const [activeArticleId, setActiveArticleId] = useState<string | null>(null);

  // Newsletter form state
  const [email, setEmail] = useState<string>('');
  const [newsletterSubmitted, setNewsletterSubmitted] = useState<boolean>(false);

  // Filter logic
  const filteredNews = newsItems.filter((item) => {
    const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const activeArticle = newsItems.find((n) => n.id === activeArticleId);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim().includes('@')) {
      setNewsletterSubmitted(true);
      setTimeout(() => {
        setEmail('');
      }, 2000);
    }
  };

  return (
    <section className="relative py-24 bg-game-dark font-sans" id="news-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" id="news-content-wrapper">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16" id="news-header">
          <h2 className="font-display font-extrabold text-xs tracking-widest text-orange-500 uppercase flex items-center justify-center gap-2 mb-3">
            <Sparkles className="w-4 h-4 text-orange-400 animate-pulse" />
            Media & Intel
          </h2>
          <h3 className="font-display font-bold text-3xl sm:text-5xl text-white uppercase tracking-tight">
            Latest Dispatch News
          </h3>
          <p className="mt-4 font-sans text-slate-400">
            Keep up with development progress, in-game turf event notes, seasonal syndicate contracts, and official engine balancing updates.
          </p>
        </div>

        {/* Filter controls + Search bar */}
        <div className="flex flex-col lg:flex-row gap-4 items-center justify-between mb-10 border-b border-white/5 pb-8" id="news-controls">
          {/* Categories */}
          <div className="flex flex-wrap gap-2" id="news-categories">
            {(['All', 'Update', 'Event', 'Dev Blog', 'Community'] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-xl font-display font-bold text-xs uppercase tracking-wider border transition-all cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-orange-500/15 border-orange-500 text-orange-400 glow-orange'
                    : 'bg-slate-950/60 border-white/5 text-slate-400 hover:text-slate-200 hover:border-white/10'
                }`}
                id={`news-cat-${cat.toLowerCase()}`}
              >
                <span>{cat}</span>
              </button>
            ))}
          </div>

          {/* Search */}
          <div className="relative w-full lg:max-w-xs" id="news-search-container">
            <input
              type="text"
              placeholder="Search news & devlogs..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-950 border border-white/10 focus:border-orange-500/60 rounded-xl px-10 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none transition-all"
              id="news-search-input"
            />
            <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-500" />
          </div>
        </div>

        {/* News Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16" id="news-cards-grid">
          <AnimatePresence mode="popLayout">
            {filteredNews.map((news) => (
              <motion.div
                key={news.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="group p-6 rounded-2xl border border-white/5 bg-slate-900/40 hover:border-orange-500/30 transition-all duration-300 flex flex-col justify-between"
                id={`news-card-${news.id}`}
              >
                <div>
                  {/* Thumbnail / Meta info */}
                  <div className="flex justify-between items-center mb-4 font-mono text-[10px] text-slate-500">
                    <span className="bg-sky-500/10 text-sky-400 border border-sky-500/20 px-2.5 py-1 rounded uppercase font-bold">
                      {news.category}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5" />
                      {news.date}
                    </span>
                  </div>

                  {/* Title & Excerpt */}
                  <h4 className="font-display font-bold text-lg sm:text-xl text-white uppercase group-hover:text-orange-400 transition-colors tracking-wide leading-snug line-clamp-2">
                    {news.title}
                  </h4>
                  <p className="font-sans text-xs text-slate-400 mt-3 leading-relaxed line-clamp-3">
                    {news.excerpt}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between font-mono text-[10px]">
                  <span className="flex items-center gap-1.5 text-slate-500">
                    <Clock className="w-3.5 h-3.5" />
                    {news.readTime}
                  </span>
                  
                  <button
                    onClick={() => setActiveArticleId(news.id)}
                    className="flex items-center gap-1 text-orange-400 group-hover:text-orange-300 font-bold tracking-widest uppercase transition-colors focus:outline-none cursor-pointer"
                  >
                    <span>READ ARTICLE</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {filteredNews.length === 0 && (
            <div className="col-span-2 text-center py-12 glass-panel rounded-2xl border-white/5 text-slate-500 font-mono text-xs">
              NO DISPATCH INTELLIGENCE MATCHES YOUR ACTIVE SEARCH FILTER.
            </div>
          )}
        </div>

        {/* Newsletter Registration Banner */}
        <div className="rounded-2xl border border-white/10 bg-gradient-to-r from-slate-950 via-slate-950 to-slate-900 p-8 sm:p-12 relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-8 items-center" id="newsletter-banner">
          <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/5 rounded-full filter blur-3xl pointer-events-none" />
          
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-orange-500/10 border border-orange-500/25 font-mono text-[9px] uppercase font-bold text-orange-400 tracking-wider">
              <Mail className="w-3.5 h-3.5" />
              Syndicate Newsletter
            </div>
            <h4 className="font-display font-extrabold text-2xl sm:text-3xl text-white uppercase tracking-tight">
              Get Dispatch Briefings In Your Inbox
            </h4>
            <p className="font-sans text-slate-400 text-sm leading-relaxed max-w-xl">
              Subscribe to the dispatch channel. Receive beta keys, unique garage vehicle paint blueprints, and developer update schedules before anyone else.
            </p>
          </div>

          <div className="lg:col-span-5" id="newsletter-form-container">
            {newsletterSubmitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-5 rounded-xl bg-orange-500/10 border border-orange-500 text-center font-mono text-xs text-orange-400 flex flex-col items-center gap-2"
              >
                <Check className="w-8 h-8 text-orange-500 animate-bounce" />
                <p className="font-bold uppercase tracking-widest">DISPATCH REGISTERED!</p>
                <p className="text-[10px] text-slate-400 font-sans">Check your inbox for active verification links.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleNewsletterSubmit} className="flex gap-2" id="newsletter-form">
                <input
                  type="email"
                  required
                  placeholder="Enter your email address..."
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-slate-900 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-orange-500/60 flex-1 transition-all"
                  id="newsletter-email-input"
                />
                <button
                  type="submit"
                  className="px-6 py-3 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-sans font-bold text-xs uppercase tracking-wider rounded-xl shadow-lg transition-all focus:outline-none cursor-pointer"
                  id="newsletter-submit-btn"
                >
                  SUBSCRIBE
                </button>
              </form>
            )}
          </div>
        </div>

      </div>

      {/* Article Read Modal */}
      <AnimatePresence>
        {activeArticleId && activeArticle && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-md"
            id="article-read-modal"
          >
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: -15 }}
              className="relative w-full max-w-2xl bg-slate-950 border border-white/10 rounded-2xl overflow-hidden glass-panel-heavy max-h-[85vh] flex flex-col"
              id="article-viewport"
            >
              {/* Header metadata bar */}
              <div className="p-6 border-b border-white/5 flex justify-between items-start select-none">
                <div className="space-y-1.5">
                  <span className="font-mono text-[9px] font-bold text-sky-400 bg-sky-500/10 px-2.5 py-1 rounded border border-sky-500/25 uppercase">
                    {activeArticle.category} BRIEF
                  </span>
                  <p className="text-[10px] text-slate-500 font-mono">DISPATCH // AUTH_ID_{activeArticle.id.toUpperCase()}</p>
                </div>
                <button
                  onClick={() => setActiveArticleId(null)}
                  className="p-1.5 rounded-full bg-slate-900 hover:bg-orange-500 text-slate-400 hover:text-white transition-all focus:outline-none cursor-pointer"
                  id="article-close-btn"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Scrollable Contents */}
              <div className="p-8 overflow-y-auto space-y-6 flex-1 text-slate-300 font-sans text-sm leading-relaxed" id="article-scrollable-body">
                <div>
                  <span className="text-xs font-mono text-slate-500">{activeArticle.date} | {activeArticle.readTime}</span>
                  <h3 className="font-display font-extrabold text-xl sm:text-2xl text-white uppercase tracking-wide mt-1">
                    {activeArticle.title}
                  </h3>
                </div>

                {/* Sub-excerpt info block */}
                <div className="border-l-2 border-orange-500 pl-4 py-1 italic text-slate-400 text-xs bg-orange-500/5 rounded-r">
                  {activeArticle.excerpt}
                </div>

                <p className="text-slate-300">
                  {activeArticle.content}
                </p>

                <p className="text-slate-300">
                  We look forward to sharing more updates as we approach our official closed beta phase in Q4 2026. Keep customizable setups polished, and coordinate with your clans!
                </p>

                {/* Signature */}
                <div className="pt-6 border-t border-white/5 flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-sky-500/10 text-sky-400 text-xs">✍️</div>
                  <div>
                    <p className="font-display font-bold text-xs text-white uppercase">{activeArticle.author}</p>
                    <p className="text-[10px] font-mono text-slate-500">OWA INTEL DIVISION</p>
                  </div>
                </div>
              </div>

              {/* Footer action */}
              <div className="p-4 bg-slate-900/40 border-t border-white/5 flex justify-end">
                <button
                  onClick={() => setActiveArticleId(null)}
                  className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-display font-semibold text-xs tracking-wider uppercase rounded-xl border border-white/10 hover:border-white/20 transition-all cursor-pointer"
                >
                  CLOSE INTEL TRANSMISSION
                </button>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
