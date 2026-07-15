import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Maximize2, X, ChevronLeft, ChevronRight, Sparkles, Filter, Camera } from 'lucide-react';
import { GalleryItem } from '../types';

export default function Gallery() {
  const galleryItems: GalleryItem[] = [
    {
      id: 'g1',
      title: 'Neon Downtown Speed-Racing',
      category: 'Action',
      image: '/src/assets/images/gta_hero_bg_1783938595995.jpg',
      description: 'Powering down the multi-lane expressway overlooking the vibrant downtown skyscrapers at twilight.'
    },
    {
      id: 'g2',
      title: 'Redline Customization Garages',
      category: 'Vehicles',
      image: '/src/assets/images/gta_gallery_garage_1783938610606.jpg',
      description: 'Detailing performance sports cars with custom neon underglow and candy metallic finishes.'
    },
    {
      id: 'g3',
      title: 'Vanguard Castle Cliffside Rivers',
      category: 'Environments',
      image: '/src/assets/images/gta_gallery_nature_1783938626279.jpg',
      description: 'A majestic dawn landscape showcasing the ancient stone castles, winding riverbeds, and rugged peaks.'
    },
    {
      id: 'g4',
      title: 'Sunset Cliff Infinity Pools',
      category: 'Environments',
      image: '/src/assets/images/gta_gallery_villa_1783938640314.jpg',
      description: 'A playable character admiring the glowing metropolis from a luxury architectural modern villa.'
    },
    {
      id: 'g5',
      title: 'High-Stakes Airport Smuggle',
      category: 'Missions',
      // High-quality relevant fallback
      image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=1200&auto=format&fit=crop',
      description: 'Leo planning a covert transport flight from Indira international airport runway hangars.'
    },
    {
      id: 'g6',
      title: 'Marina Sands Coastline Racing',
      category: 'Action',
      // High-quality relevant fallback
      image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=1200&auto=format&fit=crop',
      description: 'Smuggling crews escaping maritime police patrol units during coastal speed trials.'
    }
  ];

  const [activeCategory, setActiveCategory] = useState<'All' | 'Action' | 'Environments' | 'Vehicles' | 'Missions'>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems = activeCategory === 'All'
    ? galleryItems
    : galleryItems.filter((item) => item.category === activeCategory);

  const handleOpenLightbox = (indexInFiltered: number) => {
    // Find the original index in full list
    const selectedItem = filteredItems[indexInFiltered];
    const originalIndex = galleryItems.findIndex((item) => item.id === selectedItem.id);
    setLightboxIndex(originalIndex !== -1 ? originalIndex : 0);
  };

  const handlePrev = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => (prev !== null && prev > 0 ? prev - 1 : galleryItems.length - 1));
  };

  const handleNext = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => (prev !== null && prev < galleryItems.length - 1 ? prev + 1 : 0));
  };

  return (
    <section className="relative py-24 bg-game-darker overflow-hidden" id="gallery-section">
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-orange-500/5 rounded-full filter blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10" id="gallery-content-wrapper">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16" id="gallery-header">
          <h2 className="font-display font-extrabold text-xs tracking-widest text-orange-500 uppercase flex items-center justify-center gap-2 mb-3">
            <Camera className="w-4 h-4 text-orange-400" />
            Media Center
          </h2>
          <h3 className="font-display font-bold text-3xl sm:text-5xl text-white uppercase tracking-tight">
            In-Engine Gameplay Screenshots
          </h3>
          <p className="mt-4 font-sans text-slate-400">
            Take a visual tour through our seamless sandbox province. All captures are rendered in real-time utilizing Next-Gen Unreal Engine 5 nanite mesh rendering.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex justify-center flex-wrap gap-2 mb-10" id="gallery-filters">
          {(['All', 'Action', 'Environments', 'Vehicles', 'Missions'] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2.5 rounded-xl font-display font-bold text-xs uppercase tracking-wider border transition-all cursor-pointer ${
                activeCategory === cat
                  ? 'bg-gradient-to-r from-orange-500 to-amber-500 border-orange-500 text-white shadow-lg'
                  : 'bg-slate-900/60 border-white/5 text-slate-400 hover:text-slate-200 hover:border-white/10'
              }`}
              id={`gallery-filter-btn-${cat.toLowerCase()}`}
            >
              <span>{cat}</span>
            </button>
          ))}
        </div>

        {/* Screenshot grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" id="gallery-screenshots-grid">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="group relative aspect-video rounded-2xl overflow-hidden border border-white/5 bg-slate-900 cursor-pointer shadow-xl hover:border-orange-500/40 transition-all duration-300"
                onClick={() => handleOpenLightbox(idx)}
                id={`gallery-card-${item.id}`}
              >
                {/* Main Screenshot image */}
                <img
                  src={item.image}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 filter brightness-90 group-hover:brightness-100"
                />

                {/* Dark Vignette Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-60 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Hover Maximize details panel */}
                <div className="absolute inset-0 p-6 flex flex-col justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
                  <div className="self-end p-2 rounded-lg bg-black/85 text-orange-400 border border-white/10 shadow-lg">
                    <Maximize2 className="w-4 h-4" />
                  </div>

                  <div className="space-y-1">
                    <span className="font-mono text-[8px] font-bold text-sky-400 uppercase bg-sky-500/10 px-2 py-0.5 rounded border border-sky-500/20">
                      {item.category}
                    </span>
                    <h4 className="font-display font-bold text-base text-white tracking-wide uppercase mt-1">
                      {item.title}
                    </h4>
                    <p className="font-sans text-[11px] text-slate-300 leading-relaxed truncate">
                      {item.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Infinite Gallery Metadata HUD */}
        <div className="mt-10 p-5 rounded-2xl bg-slate-950/60 border border-white/5 font-mono text-[10px] text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-center sm:text-left">● VISUAL MEDIA DATABASE: FULLY INDEXED AND VERIFIED BY UE5 SPECTRAL ANALYZER ●</p>
          <p className="font-bold text-orange-500">RENDER SCALE: 4K UHD NATIVE 60FPS</p>
        </div>

      </div>

      {/* Lightbox Fullscreen Modal */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/98 backdrop-blur-xl"
            id="gallery-lightbox"
          >
            {/* Close Button */}
            <button
              onClick={() => setLightboxIndex(null)}
              className="absolute top-6 right-6 p-2.5 rounded-full bg-slate-900/85 hover:bg-slate-800 text-slate-300 hover:text-white border border-white/10 transition-all focus:outline-none cursor-pointer z-50"
              id="lightbox-close-btn"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Previous Slider trigger */}
            <button
              onClick={handlePrev}
              className="absolute left-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-slate-900/80 hover:bg-orange-500 text-slate-300 hover:text-white border border-white/10 transition-all focus:outline-none cursor-pointer z-50"
              id="lightbox-prev-btn"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Next Slider trigger */}
            <button
              onClick={handleNext}
              className="absolute right-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-slate-900/80 hover:bg-orange-500 text-slate-300 hover:text-white border border-white/10 transition-all focus:outline-none cursor-pointer z-50"
              id="lightbox-next-btn"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Slider view contents */}
            <div className="relative w-full max-w-5xl flex flex-col items-center justify-center gap-6" id="lightbox-viewport-container">
              <motion.div
                key={lightboxIndex}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl w-full aspect-video bg-slate-950 flex items-center justify-center"
                id="lightbox-active-slide"
              >
                <img
                  src={galleryItems[lightboxIndex].image}
                  alt={galleryItems[lightboxIndex].title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain"
                />
              </motion.div>

              {/* Slide Text Dossier overlay */}
              <div className="text-center max-w-2xl space-y-2 select-none" id="lightbox-slide-dossier">
                <span className="font-mono text-xs font-bold text-sky-400 bg-sky-500/10 px-3 py-1 rounded-md border border-sky-500/20">
                  {galleryItems[lightboxIndex].category} SCREENSHOT
                </span>
                <h4 className="font-display font-extrabold text-xl sm:text-2xl text-white uppercase tracking-wide">
                  {galleryItems[lightboxIndex].title}
                </h4>
                <p className="font-sans text-sm text-slate-400 leading-relaxed">
                  {galleryItems[lightboxIndex].description}
                </p>
                <p className="font-mono text-[10px] text-slate-600">
                  IMAGE {lightboxIndex + 1} OF {galleryItems.length}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
