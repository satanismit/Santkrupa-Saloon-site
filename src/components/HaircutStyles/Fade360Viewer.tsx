import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Camera, Layers, RotateCw, Sparkles, Trash2, Upload } from 'lucide-react';
import type { HaircutCategory } from '../../types/salon';

type AngleKey = 'front' | 'left' | 'back' | 'right';

interface StyleAngleConfig {
  fadeHeightLabel: string;
  guardRange: string;
  fadeLineBottomPct: number;
  blendTopPct: number;
  taperNote: string;
  frontImage: string;
  leftImage: string;
  backImage: string;
  rightImage: string;
}

const ANGLE_STORAGE_KEY = 'smart_salon_4angle_uploads_v1';

const STYLE_4_ANGLE_DATA: Record<HaircutCategory, StyleAngleConfig> = {
  'Low Fade': {
    fadeHeightLabel: 'Low Drop Contour',
    guardRange: '0.0 Skin → #1.5 → Scissor Top',
    fadeLineBottomPct: 26,
    blendTopPct: 44,
    taperNote: 'Starts just above the ear and drops cleanly behind the mastoid.',
    frontImage: '/images/haircuts/low-fade.jpg',
    leftImage: '/images/angles/left-fade.jpg',
    backImage: '/images/angles/back-taper.jpg',
    rightImage: '/images/angles/right-fade.jpg',
  },
  'Mid Fade': {
    fadeHeightLabel: 'Balanced Temple Level',
    guardRange: '0.0 Skin → #2 → Textured Crown',
    fadeLineBottomPct: 38,
    blendTopPct: 58,
    taperNote: 'Evenly balanced at the temple ridge for sharp profile contrast.',
    frontImage: '/images/haircuts/mid-fade.jpg',
    leftImage: '/images/angles/left-fade.jpg',
    backImage: '/images/angles/back-fade.jpg',
    rightImage: '/images/angles/right-fade.jpg',
  },
  'High Fade': {
    fadeHeightLabel: 'High Contrast Ridge',
    guardRange: '0.0 Foil → #1 → Defined Top',
    fadeLineBottomPct: 52,
    blendTopPct: 68,
    taperNote: 'High skin transition that accentuates jawline and crown structure.',
    frontImage: '/images/haircuts/high-fade.jpg',
    leftImage: '/images/angles/left-fade.jpg',
    backImage: '/images/angles/back-fade.jpg',
    rightImage: '/images/angles/right-fade.jpg',
  },
  'Taper Fade': {
    fadeHeightLabel: 'Temple & Nape Taper',
    guardRange: '0.5 Taper → Natural Sides',
    fadeLineBottomPct: 20,
    blendTopPct: 34,
    taperNote: 'Preserves side fullness while tapering cleanly at sideburns and neck.',
    frontImage: '/images/haircuts/taper-fade.jpg',
    leftImage: '/images/angles/left-pompadour.jpg',
    backImage: '/images/angles/back-taper.jpg',
    rightImage: '/images/angles/right-fade.jpg',
  },
  'Textured Crop': {
    fadeHeightLabel: 'Matte Crop + Mid Taper',
    guardRange: '0.5 → #2 → Point-Cut Fringe',
    fadeLineBottomPct: 34,
    blendTopPct: 52,
    taperNote: 'Choppy point-cut crown paired with a clean temple-to-nape gradient.',
    frontImage: '/images/haircuts/textured-crop.jpg',
    leftImage: '/images/angles/left-fade.jpg',
    backImage: '/images/angles/back-fade.jpg',
    rightImage: '/images/angles/right-fade.jpg',
  },
  Pompadour: {
    fadeHeightLabel: 'Classic Tapered Sides',
    guardRange: '#1 Taper → Scissor Volume',
    fadeLineBottomPct: 24,
    blendTopPct: 42,
    taperNote: 'Graduated side taper supporting a voluminous swept-back front.',
    frontImage: '/images/haircuts/pompadour.jpg',
    leftImage: '/images/angles/left-pompadour.jpg',
    backImage: '/images/angles/back-taper.jpg',
    rightImage: '/images/angles/right-fade.jpg',
  },
  Undercut: {
    fadeHeightLabel: 'Disconnected Line',
    guardRange: '#1 Clipped → Sharp Disconnect',
    fadeLineBottomPct: 54,
    blendTopPct: 58,
    taperNote: 'Crisp disconnection between tight sides and sleek crown length.',
    frontImage: '/images/haircuts/undercut.jpg',
    leftImage: '/images/angles/left-pompadour.jpg',
    backImage: '/images/angles/back-undercut.jpg',
    rightImage: '/images/angles/right-fade.jpg',
  },
  'Crew Cut': {
    fadeHeightLabel: 'Athletic Short Fade',
    guardRange: '0.0 Skin → #3 Crown',
    fadeLineBottomPct: 36,
    blendTopPct: 54,
    taperNote: 'Tightly tapered sides blending into a short, structured top.',
    frontImage: '/images/haircuts/crew-cut.jpg',
    leftImage: '/images/angles/left-fade.jpg',
    backImage: '/images/angles/back-fade.jpg',
    rightImage: '/images/angles/right-fade.jpg',
  },
  'Buzz Cut': {
    fadeHeightLabel: 'Uniform Guard + Razor Line',
    guardRange: '0.0 Fade → #2 Uniform',
    fadeLineBottomPct: 30,
    blendTopPct: 48,
    taperNote: 'Even crown guard with a razor-sharp hairline and beard blend.',
    frontImage: '/images/haircuts/buzz-cut.jpg',
    leftImage: '/images/angles/left-fade.jpg',
    backImage: '/images/angles/back-fade.jpg',
    rightImage: '/images/angles/right-fade.jpg',
  },
  'Classic Haircuts': {
    fadeHeightLabel: 'Scissor-Over-Comb Taper',
    guardRange: 'Shears Only → Soft Nape',
    fadeLineBottomPct: 18,
    blendTopPct: 32,
    taperNote: 'Natural scissor graduation for a timeless gentleman’s silhouette.',
    frontImage: '/images/haircuts/taper-fade.jpg',
    leftImage: '/images/angles/left-pompadour.jpg',
    backImage: '/images/angles/back-taper.jpg',
    rightImage: '/images/angles/right-fade.jpg',
  },
  'Modern Hairstyles': {
    fadeHeightLabel: 'Modern Skin-to-Quiff',
    guardRange: '0.0 Skin → #2.5 → Lifted Front',
    fadeLineBottomPct: 36,
    blendTopPct: 54,
    taperNote: 'Seamless modern fade flowing into airy, lifted front texture.',
    frontImage: '/images/haircuts/mid-fade.jpg',
    leftImage: '/images/angles/left-fade.jpg',
    backImage: '/images/angles/back-undercut.jpg',
    rightImage: '/images/angles/right-fade.jpg',
  },
};

const ANGLE_META: { key: AngleKey; label: string; shortLabel: string }[] = [
  { key: 'front', label: 'Front / 3-Quarter View', shortLabel: 'Front' },
  { key: 'left', label: 'Left Side Profile', shortLabel: 'Left Side' },
  { key: 'back', label: 'Back & Nape View', shortLabel: 'Back Side' },
  { key: 'right', label: 'Right Side Profile', shortLabel: 'Right Side' },
];

const QUICK_FADES: HaircutCategory[] = [
  'Low Fade',
  'Mid Fade',
  'High Fade',
  'Taper Fade',
  'Textured Crop',
  'Pompadour',
  'Undercut',
  'Crew Cut',
  'Buzz Cut',
];

type CustomAngleMap = Record<string, Partial<Record<AngleKey, string>>>;

function loadCustomAngles(): CustomAngleMap {
  try {
    const raw = window.localStorage.getItem(ANGLE_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as CustomAngleMap) : {};
  } catch {
    return {};
  }
}

interface Fade360ViewerProps {
  category: HaircutCategory;
  onSelectCategory?: (category: HaircutCategory) => void;
  compact?: boolean;
}

export const Fade360Viewer: React.FC<Fade360ViewerProps> = ({
  category,
  onSelectCategory,
  compact = false,
}) => {
  const meta = STYLE_4_ANGLE_DATA[category] || STYLE_4_ANGLE_DATA['Mid Fade'];
  const [activeAngle, setActiveAngle] = useState<AngleKey>('front');
  const [autoCycle, setAutoCycle] = useState<boolean>(false);
  const [showGuide, setShowGuide] = useState<boolean>(true);
  const [customAngles, setCustomAngles] = useState<CustomAngleMap>(() => loadCustomAngles());

  useEffect(() => {
    try {
      window.localStorage.setItem(ANGLE_STORAGE_KEY, JSON.stringify(customAngles));
    } catch {
      // ignore storage quota errors
    }
  }, [customAngles]);

  useEffect(() => {
    if (!autoCycle) return;
    const timer = window.setInterval(() => {
      setActiveAngle((prev) => {
        const idx = ANGLE_META.findIndex((a) => a.key === prev);
        return ANGLE_META[(idx + 1) % ANGLE_META.length].key;
      });
    }, 2400);
    return () => window.clearInterval(timer);
  }, [autoCycle]);

  const getImageForAngle = (key: AngleKey): string => {
    const uploaded = customAngles[category]?.[key];
    if (uploaded) return uploaded;
    if (key === 'front') return meta.frontImage;
    if (key === 'left') return meta.leftImage;
    if (key === 'back') return meta.backImage;
    return meta.rightImage;
  };

  const handleUploadAngle = (key: AngleKey, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        const dataUrl = reader.result;
        setCustomAngles((prev) => ({
          ...prev,
          [category]: {
            ...prev[category],
            [key]: dataUrl,
          },
        }));
        setActiveAngle(key);
      }
    };
    reader.readAsDataURL(file);
  };

  const clearUploadedAngle = (key: AngleKey) => {
    setCustomAngles((prev) => {
      const nextCat = { ...prev[category] };
      delete nextCat[key];
      return { ...prev, [category]: nextCat };
    });
  };

  const currentAngleInfo = ANGLE_META.find((a) => a.key === activeAngle) || ANGLE_META[0];
  const currentImage = getImageForAngle(activeAngle);
  const isCustomUploaded = Boolean(customAngles[category]?.[activeAngle]);

  return (
    <div className="glass-panel overflow-hidden rounded-3xl border border-[#8B7355]/45">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#8B7355]/25 bg-[#111315]/80 px-4 py-3 sm:px-6">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-[#C6A66B]/45 bg-[#292522] text-[#C6A66B]">
            <Sparkles className="h-4 w-4" />
          </span>
          <div>
            <h3 className="font-display text-sm font-bold text-[#F4EBDD] sm:text-base">
              4-Angle Fade &amp; Style Explorer
            </h3>
            <p className="text-[11px] text-[#F4EBDD]/75">
              Front, Left, Back &amp; Right studio views •{' '}
              <span className="font-semibold text-[#C6A66B]">{category}</span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowGuide((g) => !g)}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
              showGuide
                ? 'border-[#C6A66B] bg-[#C6A66B] text-[#111315]'
                : 'border-[#8B7355]/45 bg-[#292522] text-[#F4EBDD]'
            }`}
          >
            <Layers className="h-3.5 w-3.5" />
            <span>Fade Guide</span>
          </button>

          <button
            type="button"
            onClick={() => setAutoCycle((s) => !s)}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
              autoCycle
                ? 'gold-gradient-btn border-transparent'
                : 'border-[#8B7355]/45 bg-[#292522] text-[#F4EBDD]'
            }`}
          >
            <RotateCw className={`h-3.5 w-3.5 ${autoCycle ? 'animate-spin' : ''}`} />
            <span>Auto Tour</span>
          </button>
        </div>
      </div>

      {/* Main 4-Angle Stage */}
      <div
        className={`relative grid w-full items-center gap-6 bg-[radial-gradient(circle_at_35%_40%,rgba(198,166,107,0.14),#111315_72%)] px-4 py-6 sm:px-6 lg:grid-cols-12 ${
          compact ? 'min-h-[320px]' : 'min-h-[380px]'
        }`}
      >
        {/* Active Angle Portrait */}
        <div className="flex flex-col items-center lg:col-span-6">
          <div className="relative aspect-[3/4] w-56 overflow-hidden rounded-3xl border border-[#C6A66B]/45 bg-[#111315] shadow-[0_24px_60px_rgba(0,0,0,0.65)] sm:w-64">
            <AnimatePresence mode="wait">
              <motion.img
                key={`${category}-${activeAngle}-${isCustomUploaded ? 'custom' : 'default'}`}
                src={currentImage}
                alt={`${category} - ${currentAngleInfo.label}`}
                initial={{ opacity: 0.25, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0.25 }}
                transition={{ duration: 0.22 }}
                className="h-full w-full object-cover object-top"
              />
            </AnimatePresence>

            {/* Upload / Replace Angle Photo */}
            <div className="absolute right-3 top-3 z-10 flex items-center gap-1.5">
              {isCustomUploaded && (
                <button
                  type="button"
                  aria-label="Reset angle photo"
                  onClick={() => clearUploadedAngle(activeAngle)}
                  className="cursor-pointer rounded-full bg-[#111315]/85 p-2 text-red-400 backdrop-blur-md transition hover:bg-red-600 hover:text-white"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              )}
              <label
                title="Upload custom photo for this angle"
                className="cursor-pointer rounded-full border border-[#C6A66B]/45 bg-[#111315]/85 p-2 text-[#C6A66B] backdrop-blur-md transition hover:bg-[#C6A66B] hover:text-[#111315]"
              >
                <Upload className="h-3.5 w-3.5" />
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleUploadAngle(activeAngle, e)}
                  className="hidden"
                />
              </label>
            </div>

            {showGuide && (
              <div className="pointer-events-none absolute inset-0">
                <div
                  className="absolute inset-x-0 border-t border-dashed border-[#C6A66B]/90"
                  style={{ bottom: `${meta.blendTopPct}%` }}
                >
                  <span className="ml-2.5 -mt-5 inline-block rounded bg-[#111315]/90 px-1.5 py-0.5 text-[10px] font-semibold text-[#C6A66B]">
                    Blend Zone
                  </span>
                </div>
                <div
                  className="absolute inset-x-0 border-t border-[#C6A66B]"
                  style={{ bottom: `${meta.fadeLineBottomPct}%` }}
                >
                  <span className="mr-2.5 float-right -mt-5 inline-block rounded bg-[#C6A66B] px-1.5 py-0.5 text-[10px] font-bold text-[#111315]">
                    Skin Line
                  </span>
                </div>
              </div>
            )}

            <div className="pointer-events-none absolute bottom-3 left-3 right-3 rounded-xl border border-[#8B7355]/45 bg-[#111315]/88 px-3 py-2 backdrop-blur-md">
              <div className="flex items-center justify-between text-[11px]">
                <span className="inline-flex items-center gap-1.5 font-bold text-[#C6A66B]">
                  <Camera className="h-3.5 w-3.5" />
                  {currentAngleInfo.label}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right: 4-Angle Selector & Specs */}
        <div className="space-y-4 lg:col-span-6">
          <div className="rounded-2xl border border-[#8B7355]/35 bg-[#292522]/85 p-4 backdrop-blur-md">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#C6A66B]">
              {meta.fadeHeightLabel}
            </p>
            <h4 className="font-display mt-1 text-xl font-bold text-[#F4EBDD]">{category}</h4>
            <p className="mt-1.5 text-xs leading-relaxed text-[#F4EBDD]/80">{meta.taperNote}</p>
            <div className="mt-3 rounded-xl border border-[#8B7355]/30 bg-[#111315]/75 px-3 py-2 text-xs font-medium text-[#F4EBDD]">
              Guard Progression: <span className="font-bold text-[#C6A66B]">{meta.guardRange}</span>
            </div>
          </div>

          {/* 4-Angle Thumbnail Grid */}
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#F4EBDD]/75">
              Select Angle (4 Views)
            </p>
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {ANGLE_META.map((slot) => {
                const isActive = slot.key === activeAngle;
                const img = getImageForAngle(slot.key);
                return (
                  <button
                    key={slot.key}
                    type="button"
                    onClick={() => {
                      setAutoCycle(false);
                      setActiveAngle(slot.key);
                    }}
                    className={`flex cursor-pointer flex-col overflow-hidden rounded-2xl border text-left transition ${
                      isActive
                        ? 'border-[#C6A66B] bg-[#292522] ring-1 ring-[#C6A66B]'
                        : 'border-[#8B7355]/30 bg-[#292522]/60 hover:border-[#C6A66B]/60'
                    }`}
                  >
                    <div className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden bg-[#111315]">
                      <img
                        src={img}
                        alt={slot.label}
                        className="h-full w-full object-cover object-top"
                      />
                    </div>
                    <div className="px-2.5 py-2">
                      <p
                        className={`text-xs font-bold ${
                          isActive ? 'text-[#C6A66B]' : 'text-[#F4EBDD]'
                        }`}
                      >
                        {slot.shortLabel}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Quick Fade Switcher Strip */}
      {onSelectCategory && (
        <div className="no-scrollbar flex gap-2 overflow-x-auto border-t border-[#8B7355]/25 bg-[#111315]/80 px-4 py-3">
          {QUICK_FADES.map((fade) => {
            const active = category === fade;
            return (
              <button
                key={fade}
                type="button"
                onClick={() => {
                  onSelectCategory(fade);
                  setActiveAngle('front');
                }}
                className={`shrink-0 cursor-pointer rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                  active
                    ? 'gold-gradient-btn border-transparent'
                    : 'border-[#8B7355]/35 bg-[#292522] text-[#F4EBDD]/85 hover:border-[#C6A66B] hover:text-[#F4EBDD]'
                }`}
              >
                {fade}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
