import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Image as ImageIcon, X, ZoomIn, ZoomOut } from 'lucide-react';
import { useSalon } from '../../context/SalonContext';
import { GALLERY_CATEGORIES } from '../../data/galleryData';
import type { GalleryCategory, GalleryItem } from '../../types/salon';

export const GallerySection: React.FC = () => {
  const { gallery } = useSalon();
  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory>('All');
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);
  const [zoomed, setZoomed] = useState(false);

  const filteredItems = useMemo(() => {
    if (selectedCategory === 'All') return gallery;
    return gallery.filter((item) => item.category === selectedCategory);
  }, [gallery, selectedCategory]);

  const currentIndex = lightboxItem
    ? filteredItems.findIndex((i) => i.id === lightboxItem.id)
    : -1;

  const navigateLightbox = (dir: -1 | 1) => {
    if (currentIndex < 0 || filteredItems.length === 0) return;
    const nextIdx = (currentIndex + dir + filteredItems.length) % filteredItems.length;
    setLightboxItem(filteredItems[nextIdx]);
    setZoomed(false);
  };

  return (
    <section id="gallery" className="relative py-14 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-7 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#C6A66B]/40 bg-[#292522] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#C6A66B]">
              <ImageIcon className="h-3.5 w-3.5" />
              Salon Portfolio
            </span>
            <h2 className="font-display mt-3 text-3xl font-bold text-[#F4EBDD] sm:text-4xl">
              Craftsmanship in Every Detail
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#F4EBDD]/75 sm:text-base">
              Browse recent haircuts, precision beard work, styling finishes, and our studio
              atmosphere.
            </p>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="no-scrollbar -mx-4 mb-8 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:px-0">
          {GALLERY_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`shrink-0 cursor-pointer rounded-full border px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                  active
                    ? 'gold-gradient-btn border-transparent'
                    : 'border-[#8B7355]/35 bg-[#292522]/80 text-[#F4EBDD]/85 hover:border-[#C6A66B] hover:text-[#F4EBDD]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Masonry-style Responsive Grid */}
        <div className="columns-1 gap-4 space-y-4 sm:columns-2 lg:columns-3">
          {filteredItems.map((item) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => {
                setLightboxItem(item);
                setZoomed(false);
              }}
              className="group relative break-inside-avoid cursor-pointer overflow-hidden rounded-3xl border border-[#8B7355]/35 bg-[#292522]"
            >
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className="w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-[#111315]/95 via-[#111315]/30 to-transparent p-5 opacity-95 transition-opacity sm:opacity-0 sm:group-hover:opacity-100">
                <span className="mb-1.5 inline-block w-fit rounded-full bg-[#C6A66B] px-2.5 py-0.5 text-[11px] font-bold text-[#111315]">
                  {item.category}
                </span>
                <h3 className="font-display text-base font-bold text-[#F4EBDD]">{item.title}</h3>
                <p className="mt-1 text-xs text-[#F4EBDD]/80">{item.caption}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxItem(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#111315]/92 p-4 backdrop-blur-md"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[92vh] w-full max-w-4xl flex-col items-center"
            >
              {/* Top Controls */}
              <div className="mb-3 flex w-full items-center justify-between text-[#F4EBDD]">
                <div>
                  <span className="text-xs font-semibold text-[#C6A66B]">
                    {lightboxItem.category}
                  </span>
                  <h3 className="font-display text-lg font-bold">{lightboxItem.title}</h3>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label={zoomed ? 'Zoom out' : 'Zoom in'}
                    onClick={() => setZoomed((z) => !z)}
                    className="cursor-pointer rounded-full bg-[#292522] p-2.5 text-[#F4EBDD] transition hover:bg-[#C6A66B] hover:text-[#111315]"
                  >
                    {zoomed ? <ZoomOut className="h-4 w-4" /> : <ZoomIn className="h-4 w-4" />}
                  </button>
                  <button
                    type="button"
                    aria-label="Close lightbox"
                    onClick={() => setLightboxItem(null)}
                    className="cursor-pointer rounded-full bg-[#292522] p-2.5 text-[#F4EBDD] transition hover:bg-[#C6A66B] hover:text-[#111315]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Image Container */}
              <div className="relative flex max-h-[72vh] w-full items-center justify-center overflow-hidden rounded-2xl border border-[#8B7355]/40 bg-[#111315]">
                <img
                  src={lightboxItem.image}
                  alt={lightboxItem.title}
                  onClick={() => setZoomed((z) => !z)}
                  className={`max-h-[72vh] w-auto cursor-zoom-in object-contain transition-transform duration-300 ${
                    zoomed ? 'scale-150 cursor-zoom-out' : 'scale-100'
                  }`}
                />

                {filteredItems.length > 1 && (
                  <>
                    <button
                      type="button"
                      aria-label="Previous image"
                      onClick={() => navigateLightbox(-1)}
                      className="absolute left-3 top-1/2 -translate-y-1/2 cursor-pointer rounded-full bg-[#292522]/90 p-2.5 text-[#F4EBDD] backdrop-blur-md hover:bg-[#C6A66B] hover:text-[#111315]"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      aria-label="Next image"
                      onClick={() => navigateLightbox(1)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer rounded-full bg-[#292522]/90 p-2.5 text-[#F4EBDD] backdrop-blur-md hover:bg-[#C6A66B] hover:text-[#111315]"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>

              <p className="mt-3 text-center text-sm text-[#F4EBDD]/80">{lightboxItem.caption}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
