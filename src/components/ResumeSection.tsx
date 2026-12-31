import { motion } from 'framer-motion';
import { Calendar, Download, ExternalLink, FileText, Mail } from 'lucide-react';
import { useProfile } from '../context/ProfileContext';
import { type ProfileData, safeUrl } from '../types/profile';
import { SectionHeader } from './SectionHeader';

interface ResumeSectionProps {
  profileOverride?: ProfileData;
  previewMode?: boolean;
}

export function ResumeSection({ profileOverride, previewMode = false }: ResumeSectionProps) {
  const { profile: ctxProfile } = useProfile();
  const profile = profileOverride ?? ctxProfile;
  const resume = profile.resume;
  const hasResume = Boolean(resume?.url && resume.url.trim());
  const displayName = resume?.displayName?.trim() || `${profile.fullName} — HR Resume`;
  const formattedDate = resume?.updatedAt
    ? new Date(resume.updatedAt).toLocaleDateString('en-IN', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : null;

  const isInlinePdf =
    hasResume &&
    (resume!.url.startsWith('data:application/pdf') || /\.pdf(\?|$)/i.test(resume!.url));

  return (
    <section id="resume" className="relative bg-[#F7F9FC] py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <SectionHeader
          eyebrow="CURRICULUM VITAE"
          title="Explore My Professional Resume"
          subtitle="Discover my professional experience, HR expertise, educational background and capabilities."
          align="center"
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="corporate-card mx-auto mt-12 max-w-4xl overflow-hidden rounded-2xl"
        >
          {/* Document Header Bar */}
          <div className="flex flex-col gap-5 border-b border-[#E3E9F2] bg-white p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#142B49] text-white">
                <FileText className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <h3 className="font-heading text-lg font-bold text-[#142B49]">{displayName}</h3>
                <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#697586]">
                  <span>PDF Document</span>
                  {formattedDate && (
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-[#4779A8]" />
                      Updated {formattedDate}
                    </span>
                  )}
                  {!hasResume && (
                    <span className="rounded-full bg-[#EEF3F9] px-2.5 py-0.5 font-medium text-[#4779A8]">
                      Available on request
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {hasResume ? (
                <>
                  {!resume!.url.startsWith('data:') && (
                    <a
                      href={safeUrl(resume!.url)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg border border-[#CBD7E6] bg-white px-4 py-2.5 text-sm font-medium text-[#142B49] transition-colors hover:border-[#4779A8] hover:bg-[#EEF3F9]"
                    >
                      <ExternalLink className="h-4 w-4 text-[#4779A8]" />
                      <span>Open</span>
                    </a>
                  )}
                  <a
                    href={safeUrl(resume!.url)}
                    download={resume?.fileName || `${profile.fullName.replace(/\s+/g, '-')}-Resume.pdf`}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#142B49] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#203F63]"
                  >
                    <Download className="h-4 w-4" />
                    <span>Download Resume</span>
                  </a>
                </>
              ) : (
                <a
                  href={`mailto:${profile.email}?subject=${encodeURIComponent('Resume Request — ' + profile.fullName)}`}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#142B49] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#203F63]"
                >
                  <Mail className="h-4 w-4" />
                  <span>Request Latest Resume</span>
                </a>
              )}
            </div>
          </div>

          {/* Preview Area */}
          {hasResume && isInlinePdf && !previewMode ? (
            <div className="bg-[#EEF3F9] p-4 sm:p-6">
              <div className="overflow-hidden rounded-xl border border-[#D8E5F2] bg-white shadow-sm">
                <iframe
                  src={`${safeUrl(resume!.url)}#toolbar=0&navpanes=0`}
                  title={displayName}
                  className="h-[520px] w-full sm:h-[640px]"
                />
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center bg-[#F7F9FC] px-6 py-14 text-center sm:px-10">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#D8E5F2] bg-white text-[#4779A8] shadow-sm">
                <FileText className="h-6 w-6" />
              </div>
              <p className="mt-4 font-heading text-base font-bold text-[#142B49]">
                {hasResume
                  ? 'Resume ready for download'
                  : 'Detailed PDF Resume Available via Admin Upload'}
              </p>
              <p className="mt-1.5 max-w-md text-sm leading-relaxed text-[#697586]">
                {hasResume
                  ? 'Click Download Resume or Open above to view the full formatted PDF document.'
                  : 'A recruiter-ready PDF copy can be uploaded directly from the Admin Panel (Resume Management) or requested anytime via email.'}
              </p>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
