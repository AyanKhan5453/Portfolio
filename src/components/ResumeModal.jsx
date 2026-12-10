import React, { useEffect } from 'react';
import { X, FileDown, ExternalLink, FileText } from 'lucide-react';

export default function ResumeModal({ isOpen, onClose }) {
  // Close modal when pressing Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian/85 backdrop-blur-md p-3 sm:p-6"
      onClick={onClose}
    >
      <div
        className="bg-slate-midnight border border-slate-border rounded-xl w-full max-w-4xl h-[88vh] flex flex-col overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Action Bar */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 border-b border-slate-border bg-obsidian">
          <div className="flex items-center gap-2.5">
            <FileText className="w-4 h-4 text-cyan-electric" />
            <span className="font-mono text-xs sm:text-sm font-semibold text-alabaster">
              Mohd_Ayan_Khan_Resume.pdf
            </span>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-midnight border border-slate-border font-mono text-xs text-slate-steel hover:text-cyan-electric hover:border-cyan-electric transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>New Tab</span>
            </a>

            <a
              href="/resume.pdf"
              download="Mohd_Ayan_Khan_Resume.pdf"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-amber-spark text-obsidian font-display font-semibold text-xs hover:bg-amber-spark/90 transition-colors"
            >
              <FileDown className="w-3.5 h-3.5" />
              <span>Download PDF</span>
            </a>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close Resume Preview"
              className="p-1.5 rounded-lg bg-slate-midnight border border-slate-border text-slate-steel hover:text-alabaster hover:border-cyan-electric transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Embedded PDF Viewer */}
        <div className="flex-1 w-full bg-obsidian">
          <iframe
            src="/resume.pdf#toolbar=0"
            title="Mohd Ayan Khan Resume"
            className="w-full h-full border-0"
          />
        </div>
      </div>
    </div>
  );
}