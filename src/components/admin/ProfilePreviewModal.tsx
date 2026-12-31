import { useState } from 'react';
import { Monitor, Smartphone, X } from 'lucide-react';
import type { ProfileData } from '../../types/profile';
import { About } from '../About';
import { Contact } from '../Contact';
import { Contributions } from '../Contributions';
import { Education } from '../Education';
import { Experience } from '../Experience';
import { Expertise } from '../Expertise';
import { Footer } from '../Footer';
import { Hero } from '../Hero';
import { ResumeSection } from '../ResumeSection';
import { Tools } from '../Tools';

interface ProfilePreviewModalProps {
  open: boolean;
  draft: ProfileData;
  onClose: () => void;
}

export function ProfilePreviewModal({ open, draft, onClose }: ProfilePreviewModalProps) {
  const [viewport, setViewport] = useState<'desktop' | 'mobile'>('desktop');

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[90] flex flex-col bg-[#0E2038]/85 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Profile Preview"
    >
      {/* Preview Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/15 bg-[#142B49] px-5 py-3 text-white">
        <div className="flex items-center gap-3">
          <span className="rounded-full bg-[#4779A8]/30 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9DC0E0]">
            Draft Preview
          </span>
          <span className="hidden text-xs text-[#CBD7E6] sm:inline">
            Changes shown here are not live until you click Publish Changes.
          </span>
        </div>

        <div className="flex items-center gap-2">
          <div className="inline-flex rounded-lg border border-white/15 bg-white/5 p-1">
            <button
              type="button"
              onClick={() => setViewport('desktop')}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                viewport === 'desktop'
                  ? 'bg-white text-[#142B49]'
                  : 'text-[#CBD7E6] hover:text-white'
              }`}
            >
              <Monitor className="h-3.5 w-3.5" />
              Desktop
            </button>
            <button
              type="button"
              onClick={() => setViewport('mobile')}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                viewport === 'mobile'
                  ? 'bg-white text-[#142B49]'
                  : 'text-[#CBD7E6] hover:text-white'
              }`}
            >
              <Smartphone className="h-3.5 w-3.5" />
              Mobile
            </button>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-white/20"
          >
            <X className="h-3.5 w-3.5" />
            Close
          </button>
        </div>
      </div>

      {/* Preview Canvas */}
      <div className="flex flex-1 justify-center overflow-y-auto bg-[#0B1729] p-4 sm:p-6">
        <div
          className={`w-full overflow-hidden rounded-xl bg-[#F7F9FC] shadow-2xl transition-all duration-300 ${
            viewport === 'mobile' ? 'max-w-[390px] border-8 border-[#1F2D3D]' : 'max-w-[1280px]'
          }`}
        >
          <Hero profileOverride={draft} previewMode />
          <About profileOverride={draft} />
          <Experience profileOverride={draft} />
          <Expertise profileOverride={draft} />
          <Tools profileOverride={draft} />
          <Contributions profileOverride={draft} />
          <ResumeSection profileOverride={draft} previewMode />
          <Education profileOverride={draft} />
          <Contact profileOverride={draft} />
          <Footer profileOverride={draft} />
        </div>
      </div>
    </div>
  );
}
