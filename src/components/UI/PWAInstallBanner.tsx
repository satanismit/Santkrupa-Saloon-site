import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, PlusSquare, Share, Smartphone, X } from 'lucide-react';
import { usePWAInstall } from '../../hooks/usePWAInstall';

export const PWAInstallBanner: React.FC = () => {
  const { canPromptInstall, isIOS, showIOSGuide, setShowIOSGuide, triggerInstall, isInstalled } =
    usePWAInstall();
  const [dismissed, setDismissed] = React.useState(false);

  if (isInstalled || dismissed || !canPromptInstall) {
    return <IOSInstallModal open={showIOSGuide} onClose={() => setShowIOSGuide(false)} />;
  }

  return (
    <>
      <div className="fixed bottom-20 left-3 right-3 z-40 md:bottom-6 md:left-auto md:right-6 md:w-96">
        <div className="glass-surface flex items-center justify-between gap-3 rounded-2xl p-3.5 shadow-[0_12px_40px_rgba(0,0,0,0.55)]">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#111315] border border-[#C6A66B]/35 text-[#C6A66B]">
              <Smartphone className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-semibold text-[#F4EBDD]">Install SMART SALON App</p>
              <p className="text-[11px] text-[#F4EBDD]/75">
                {isIOS ? 'Add to your iPhone Home Screen' : 'Instant access & offline support'}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={triggerInstall}
              className="gold-gradient-btn inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold transition"
            >
              <Download className="h-3.5 w-3.5" />
              {isIOS ? 'How' : 'Install'}
            </button>
            <button
              type="button"
              aria-label="Dismiss install prompt"
              onClick={() => setDismissed(true)}
              className="rounded-lg p-1.5 text-[#F4EBDD]/70 hover:bg-[#8B7355]/25 hover:text-[#F4EBDD]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      <IOSInstallModal open={showIOSGuide} onClose={() => setShowIOSGuide(false)} />
    </>
  );
};

export const IOSInstallModal: React.FC<{ open: boolean; onClose: () => void }> = ({
  open,
  onClose,
}) => (
  <AnimatePresence>
    {open && (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-end justify-center bg-[#111315]/80 p-4 backdrop-blur-sm sm:items-center"
        onClick={onClose}
      >
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 40, opacity: 0 }}
          onClick={(e) => e.stopPropagation()}
          className="glass-surface w-full max-w-md rounded-3xl p-6 text-[#F4EBDD] shadow-2xl"
        >
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-display text-lg font-bold text-[#F4EBDD]">
              Add to iPhone Home Screen
            </h3>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close iOS install instructions"
              className="rounded-full bg-[#111315]/70 p-1.5 text-[#F4EBDD]/75 hover:text-[#C6A66B]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <p className="mb-4 text-sm text-[#F4EBDD]/80">
            Install SMART SALON on iOS for a full-screen native app experience:
          </p>
          <ol className="space-y-3 text-sm">
            <li className="flex items-start gap-3 rounded-xl bg-[#111315]/70 p-3 border border-[#8B7355]/25">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#C6A66B] text-xs font-bold text-[#111315]">
                1
              </span>
              <span className="flex items-center gap-1.5 text-[#F4EBDD]/85">
                Open this site in <strong className="text-[#F4EBDD]">Safari</strong> and tap the{' '}
                <Share className="inline h-4 w-4 text-[#C6A66B]" />{' '}
                <strong className="text-[#F4EBDD]">Share</strong> button.
              </span>
            </li>
            <li className="flex items-start gap-3 rounded-xl bg-[#111315]/70 p-3 border border-[#8B7355]/25">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#C6A66B] text-xs font-bold text-[#111315]">
                2
              </span>
              <span className="flex items-center gap-1.5 text-[#F4EBDD]/85">
                Scroll down and select{' '}
                <PlusSquare className="inline h-4 w-4 text-[#C6A66B]" />{' '}
                <strong className="text-[#F4EBDD]">Add to Home Screen</strong>.
              </span>
            </li>
            <li className="flex items-start gap-3 rounded-xl bg-[#111315]/70 p-3 border border-[#8B7355]/25">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#C6A66B] text-xs font-bold text-[#111315]">
                3
              </span>
              <span className="text-[#F4EBDD]/85">
                Tap <strong className="text-[#F4EBDD]">Add</strong> in the top-right corner.
              </span>
            </li>
          </ol>
        </motion.div>
      </motion.div>
    )}
  </AnimatePresence>
);
