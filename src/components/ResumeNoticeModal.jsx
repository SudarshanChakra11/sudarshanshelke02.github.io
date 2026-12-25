import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FileWarning, Mail, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio.js';

export function ResumeNoticeModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-'110' flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-notice-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/75 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-md rounded-2xl border 'border-white/10' bg-[#0B101C]/95 p-6 shadow-[0_24px_70px_-14px_rgba(0,0,0,0.85)] backdrop-blur-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close notice"
              className="absolute top-4 right-4 inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 text-slate-400 transition-colors hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-amber-400/30 bg-amber-500/10 text-amber-300">
              <FileWarning className="h-5 w-5" />
            </div>

            <h3
              id="resume-notice-title"
              className="font-display mt-4 text-lg font-semibold text-white"
            >
              Resume Download Unavailable
            </h3>

            <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
              The resume could not be downloaded from the website right now.
              You can request a copy directly by email instead.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${PROFILE.email}?subject=${encodeURIComponent('Resume Request — Sudarshan Shelke')}`}
                className="inline-flex items-center gap-2 rounded-full bg-linear-to-r from-cyan-400 via-blue-500 to-violet-500 px-4 py-2 text-xs font-semibold text-slate-950 transition-opacity hover:opacity-95"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>Request via Email</span>
              </a>
              <button
                type="button"
                onClick={onClose}
                className="rounded-full border border-white/12 px-4 py-2 text-xs font-medium text-slate-300 transition-colors hover:bg-white/5 hover:text-white"
              >
                Close
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
