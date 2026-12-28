import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Box, Clock, Eye, Image as ImageIcon, Scissors, Sparkles, X } from 'lucide-react';
import { useSalon } from '../../context/SalonContext';
import { HAIRCUT_CATEGORIES } from '../../data/haircutData';
import type { HaircutCategory, HaircutStyle } from '../../types/salon';
import { Fade360Viewer } from './Fade360Viewer';

export const HaircutStylesSection: React.FC = () => {
  const { haircuts } = useSalon();
  const [selectedCategory, setSelectedCategory] = useState<'All' | HaircutCategory>('All');
  const [preview360Category, setPreview360Category] = useState<HaircutCategory>('Mid Fade');
  const [show360Studio, setShow360Studio] = useState<boolean>(true);
  const [activeStyle, setActiveStyle] = useState<HaircutStyle | null>(null);
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);
  const [modalViewMode, setModalViewMode] = useState<'photo' | '360'>('photo');

  const filteredStyles = useMemo(() => {
    if (selectedCategory === 'All') return haircuts;
    return haircuts.filter((cut) => cut.category === selectedCategory);
  }, [haircuts, selectedCategory]);

  const handleSelectCategory = (category: 'All' | HaircutCategory) => {
    setSelectedCategory(category);
    if (category !== 'All') {
      setPreview360Category(category);
    }
  };

  const openStyleDetail = (style: HaircutStyle) => {
    setActiveStyle(style);
    setActivePhotoIndex(0);
    setModalViewMode('photo');
  };

  return (
    <section id="styles" className="relative py-14 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-7 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#C6A66B]/40 bg-[#292522] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#C6A66B]">
              <Scissors className="h-3.5 w-3.5" />
              Haircut Showcase
            </span>
            <h2 className="font-display mt-3 text-3xl font-bold text-[#F4EBDD] sm:text-4xl">
              Signature Cuts &amp; Modern Fades
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#F4EBDD]/75 sm:text-base">
              Inspect any fade across 4 angles, or tap a style card below for full grooming notes
              and studio inspiration.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShow360Studio((v) => !v)}
            className={`inline-flex cursor-pointer items-center gap-2 self-start rounded-2xl border px-4 py-2.5 text-xs font-semibold transition ${
              show360Studio
                ? 'gold-gradient-btn border-transparent'
                : 'border-[#8B7355]/50 bg-[#292522] text-[#F4EBDD] hover:border-[#C6A66B]'
            }`}
          >
            <Box className="h-4 w-4" />
            <span>{show360Studio ? 'Hide 4-Angle Studio' : 'Open 4-Angle Studio'}</span>
          </button>
        </div>

        {/* Interactive 4-Angle Fade & Style Studio */}
        {show360Studio && (
          <div className="mb-8">
            <Fade360Viewer
              category={preview360Category}
              onSelectCategory={(cat) => {
                setPreview360Category(cat);
              }}
            />
          </div>
        )}

        {/* Category Filter Chips */}
        <div className="no-scrollbar -mx-4 mb-8 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:px-0">
          {HAIRCUT_CATEGORIES.map((category) => {
            const isSelected = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => handleSelectCategory(category)}
                className={`shrink-0 cursor-pointer rounded-full border px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                  isSelected
                    ? 'gold-gradient-btn border-transparent shadow-[0_6px_18px_rgba(198,166,107,0.22)]'
                    : 'border-[#8B7355]/35 bg-[#292522]/80 text-[#F4EBDD]/85 hover:border-[#C6A66B] hover:text-[#F4EBDD]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Haircuts Grid */}
        {filteredStyles.length === 0 ? (
          <div className="glass-surface rounded-3xl p-10 text-center">
            <p className="text-base font-medium text-[#F4EBDD]">
              No hairstyles found in &ldquo;{selectedCategory}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => setSelectedCategory('All')}
              className="gold-gradient-btn mt-4 rounded-xl px-4 py-2 text-xs font-bold"
            >
              Show All Styles
            </button>
          </div>
        ) : (
          <motion.div
            layout
            className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          >
            <AnimatePresence mode="popLayout">
              {filteredStyles.map((style) => (
                <motion.article
                  key={style.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.25 }}
                  onClick={() => openStyleDetail(style)}
                  className="group glass-surface flex cursor-pointer flex-col overflow-hidden rounded-3xl transition-all duration-300 hover:-translate-y-1 hover:border-[#C6A66B] hover:shadow-[0_18px_40px_rgba(0,0,0,0.5)]"
                >
                  <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#111315]">
                    <img
                      src={style.image}
                      alt={style.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111315] via-transparent to-transparent opacity-80" />
                    <span className="absolute left-3.5 top-3.5 rounded-full border border-[#C6A66B]/45 bg-[#111315]/85 px-3 py-1 text-[11px] font-semibold text-[#C6A66B] backdrop-blur-md">
                      {style.category}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <h3 className="font-display text-lg font-bold text-[#F4EBDD] transition-colors group-hover:text-[#C6A66B]">
                        {style.name}
                      </h3>
                      <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#F4EBDD]/75 sm:text-sm">
                        {style.shortDescription}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-[#8B7355]/25 pt-3.5">
                      <span className="inline-flex items-center gap-1.5 text-xs text-[#F4EBDD]/75">
                        <Clock className="h-3.5 w-3.5 text-[#C6A66B]" />
                        {style.estimatedTime}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#C6A66B]">
                        <Eye className="h-3.5 w-3.5" />
                        View Details
                      </span>
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>

      {/* Haircut Detail Modal / Mobile Bottom Sheet */}
      <AnimatePresence>
        {activeStyle && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveStyle(null)}
            className="fixed inset-0 z-50 flex items-end justify-center bg-[#111315]/80 backdrop-blur-sm md:items-center md:p-6"
          >
            <motion.div
              initial={{ y: 60, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 60, opacity: 0 }}
              transition={{ type: 'spring', damping: 28, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-surface relative max-h-[92vh] w-full overflow-y-auto rounded-t-3xl md:max-w-3xl md:rounded-3xl"
            >
              <button
                type="button"
                aria-label="Close style details"
                onClick={() => setActiveStyle(null)}
                className="absolute right-4 top-4 z-10 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#111315]/85 text-[#F4EBDD] backdrop-blur-md transition hover:bg-[#C6A66B] hover:text-[#111315]"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="grid md:grid-cols-12">
                {/* Image / 4-Angle Column */}
                <div className="relative flex flex-col bg-[#111315] md:col-span-6">
                  <div className="absolute left-3 top-3 z-10 flex gap-1.5 rounded-full border border-[#8B7355]/45 bg-[#111315]/85 p-1 backdrop-blur-md">
                    <button
                      type="button"
                      onClick={() => setModalViewMode('photo')}
                      className={`inline-flex cursor-pointer items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold transition ${
                        modalViewMode === 'photo'
                          ? 'bg-[#C6A66B] text-[#111315]'
                          : 'text-[#F4EBDD] hover:text-[#C6A66B]'
                      }`}
                    >
                      <ImageIcon className="h-3.5 w-3.5" />
                      Photo
                    </button>
                    <button
                      type="button"
                      onClick={() => setModalViewMode('360')}
                      className={`inline-flex cursor-pointer items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold transition ${
                        modalViewMode === '360'
                          ? 'bg-[#C6A66B] text-[#111315]'
                          : 'text-[#F4EBDD] hover:text-[#C6A66B]'
                      }`}
                    >
                      <Box className="h-3.5 w-3.5" />
                      4-Angle
                    </button>
                  </div>

                  {modalViewMode === '360' ? (
                    <div className="p-3 pt-14 md:p-4 md:pt-14">
                      <Fade360Viewer category={activeStyle.category} compact />
                    </div>
                  ) : (
                    <>
                      <img
                        src={
                          activeStyle.additionalImages[activePhotoIndex] || activeStyle.image
                        }
                        alt={activeStyle.name}
                        className="h-72 w-full object-cover sm:h-96 md:h-full"
                      />
                      {activeStyle.additionalImages.length > 1 && (
                        <div className="absolute bottom-3 left-3 right-3 flex justify-center gap-2">
                          {activeStyle.additionalImages.map((img, idx) => (
                            <button
                              key={`${img}-${idx}`}
                              type="button"
                              onClick={() => setActivePhotoIndex(idx)}
                              className={`h-12 w-12 cursor-pointer overflow-hidden rounded-xl border-2 transition ${
                                activePhotoIndex === idx
                                  ? 'border-[#C6A66B] scale-105'
                                  : 'border-[#F4EBDD]/40 opacity-75 hover:opacity-100'
                              }`}
                            >
                              <img src={img} alt="" className="h-full w-full object-cover" />
                            </button>
                          ))}
                        </div>
                      )}
                    </>
                  )}
                </div>

                {/* Details Column */}
                <div className="flex flex-col justify-between p-6 md:col-span-6 md:p-8">
                  <div>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C6A66B]/40 bg-[#111315]/70 px-3 py-1 text-xs font-semibold text-[#C6A66B]">
                      <Sparkles className="h-3.5 w-3.5" />
                      {activeStyle.category}
                    </span>

                    <h3 className="font-display mt-3 text-2xl font-bold text-[#F4EBDD] sm:text-3xl">
                      {activeStyle.name}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-[#F4EBDD]/80">
                      {activeStyle.fullDescription}
                    </p>

                    <div className="mt-6 grid grid-cols-2 gap-3">
                      <div className="rounded-2xl border border-[#8B7355]/25 bg-[#111315]/65 p-3.5">
                        <p className="text-[11px] uppercase tracking-wider text-[#F4EBDD]/65">
                          Est. Session
                        </p>
                        <p className="mt-1 text-sm font-bold text-[#F4EBDD]">
                          {activeStyle.estimatedTime}
                        </p>
                      </div>
                      <div className="rounded-2xl border border-[#8B7355]/25 bg-[#111315]/65 p-3.5">
                        <p className="text-[11px] uppercase tracking-wider text-[#F4EBDD]/65">
                          Maintenance
                        </p>
                        <p className="mt-1 text-sm font-bold text-[#C6A66B]">
                          {activeStyle.maintenance}
                        </p>
                      </div>
                    </div>

                    <div className="mt-5">
                      <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#F4EBDD]/70">
                        Best For Face Shapes
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {activeStyle.faceShapes.map((shape) => (
                          <span
                            key={shape}
                            className="rounded-xl border border-[#8B7355]/35 bg-[#111315]/60 px-3 py-1 text-xs font-medium text-[#F4EBDD]"
                          >
                            {shape}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 border-t border-[#8B7355]/25 pt-4">
                    <p className="text-xs text-[#F4EBDD]/70">
                      Show this style to your barber on arrival. Check our Live Status before
                      heading in.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
