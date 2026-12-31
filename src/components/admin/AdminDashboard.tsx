import { useEffect, useMemo, useState } from 'react';
import {
  Award,
  Briefcase,
  Camera,
  CheckCircle2,
  Eye,
  FileText,
  Globe,
  GraduationCap,
  Image as ImageIcon,
  Layers,
  LayoutDashboard,
  LayoutTemplate,
  LogOut,
  Mail,
  Plus,
  RotateCcw,
  Save,
  Send,
  Settings2,
  Sparkles,
  Trash2,
  User,
  Wrench,
} from 'lucide-react';
import { useProfile } from '../../context/ProfileContext';
import {
  fetchDraftProfile,
  publishProfile,
  removeProfilePhoto,
  saveDraftProfile,
  uploadProfilePhoto,
} from '../../lib/profileService';
import { SEED_PROFILE } from '../../lib/seedProfile';
import { isSupabaseConfigured, supabase } from '../../lib/supabase';
import {
  getInitials,
  type PhotoPosition,
  type ProfileData,
  sanitizePhoneHref,
} from '../../types/profile';
import {
  ContributionsManager,
  DashboardOverview,
  EducationManager,
  ExperienceManager,
  ExpertiseManager,
  ResumeManager,
  SkillsManager,
} from './AdminSectionEditors';
import { PhotoEditorModal } from './PhotoEditorModal';
import { ProfilePreviewModal } from './ProfilePreviewModal';

type TabKey =
  | 'dashboard'
  | 'personal'
  | 'photo'
  | 'hero'
  | 'experience'
  | 'expertise'
  | 'skills'
  | 'contributions'
  | 'education'
  | 'resume'
  | 'contact'
  | 'branding'
  | 'settings';

interface AdminDashboardProps {
  adminEmail: string;
  onExit: () => void;
  onSignedOut: () => void;
}

export function AdminDashboard({ adminEmail, onExit, onSignedOut }: AdminDashboardProps) {
  const { setLiveProfile } = useProfile();

  const [tab, setTab] = useState<TabKey>('dashboard');
  const [baseline, setBaseline] = useState<ProfileData | null>(null);
  const [draft, setDraft] = useState<ProfileData | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [publishing, setPublishing] = useState(false);
  const [lastSaved, setLastSaved] = useState<string | null>(null);
  const [toast, setToast] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const [previewOpen, setPreviewOpen] = useState(false);
  const [photoModal, setPhotoModal] = useState<'profile' | 'hero' | null>(null);

  const [newExpertise, setNewExpertise] = useState('');
  const [newInterest, setNewInterest] = useState('');

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const res = await fetchDraftProfile();
        if (!active) return;
        setBaseline(structuredClone(res.profile));
        setDraft(structuredClone(res.profile));
        setLastSaved(res.updatedAt);
      } catch (err) {
        if (!active) return;
        setToast({
          type: 'error',
          text: err instanceof Error ? err.message : 'Unable to load draft profile.',
        });
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  const isDirty = useMemo(() => {
    if (!baseline || !draft) return false;
    return JSON.stringify(baseline) !== JSON.stringify(draft);
  }, [baseline, draft]);

  const showNotice = (type: 'success' | 'error', text: string) => {
    setToast({ type, text });
    window.setTimeout(() => {
      setToast((prev) => (prev?.text === text ? null : prev));
    }, 5000);
  };

  const updateField = <K extends keyof ProfileData>(key: K, value: ProfileData[K]) => {
    setDraft((prev) => (prev ? { ...prev, [key]: value } : prev));
  };

  const updateHeroField = <K extends keyof ProfileData['hero']>(
    key: K,
    value: ProfileData['hero'][K]
  ) => {
    setDraft((prev) => (prev ? { ...prev, hero: { ...prev.hero, [key]: value } } : prev));
  };

  const updateSeoField = <K extends keyof NonNullable<ProfileData['seo']>>(
    key: K,
    value: NonNullable<ProfileData['seo']>[K]
  ) => {
    setDraft((prev) =>
      prev
        ? {
            ...prev,
            seo: {
              ...(prev.seo ?? SEED_PROFILE.seo!),
              [key]: value,
            },
          }
        : prev
    );
  };

  const handlePhotoApply = async (
    kind: 'profile' | 'hero',
    blob: Blob | null,
    position: PhotoPosition
  ) => {
    if (!draft) return;
    try {
      if (blob) {
        const uploaded = await uploadProfilePhoto(blob, kind);
        if (kind === 'profile') {
          const oldPath = draft.profilePhotoPath;
          setDraft({
            ...draft,
            profilePhotoUrl: uploaded.url,
            profilePhotoPath: uploaded.path,
            profilePhotoPosition: position,
          });
          if (oldPath && oldPath !== uploaded.path) {
            void removeProfilePhoto(oldPath);
          }
        } else {
          const oldPath = draft.hero.heroPhotoPath;
          setDraft({
            ...draft,
            hero: {
              ...draft.hero,
              heroPhotoUrl: uploaded.url,
              heroPhotoPath: uploaded.path,
              heroPhotoPosition: position,
              showHeroPhoto: true,
            },
          });
          if (oldPath && oldPath !== uploaded.path) {
            void removeProfilePhoto(oldPath);
          }
        }
        showNotice('success', 'Photograph uploaded and framed. Click Save as Draft or Publish.');
      } else {
        if (kind === 'profile') {
          updateField('profilePhotoPosition', position);
        } else {
          updateHeroField('heroPhotoPosition', position);
        }
        showNotice('success', 'Photograph framing updated.');
      }
    } catch (err) {
      showNotice('error', err instanceof Error ? err.message : 'Photo upload failed.');
    }
  };

  const handleRemovePhoto = async (kind: 'profile' | 'hero') => {
    if (!draft) return;
    if (!window.confirm('Remove this photograph from the draft?')) return;

    if (kind === 'profile') {
      const oldPath = draft.profilePhotoPath;
      setDraft({
        ...draft,
        profilePhotoUrl: '',
        profilePhotoPath: '',
        profilePhotoPosition: { x: 50, y: 25 },
      });
      if (oldPath) void removeProfilePhoto(oldPath);
    } else {
      const oldPath = draft.hero.heroPhotoPath;
      setDraft({
        ...draft,
        hero: {
          ...draft.hero,
          heroPhotoUrl: '',
          heroPhotoPath: '',
          heroPhotoPosition: { x: 50, y: 25 },
        },
      });
      if (oldPath) void removeProfilePhoto(oldPath);
    }
    showNotice('success', 'Photograph removed from draft. Publish to update the live site.');
  };

  const handleSaveDraft = async () => {
    if (!draft) return;
    setSaving(true);
    try {
      const res = await saveDraftProfile(draft);
      setBaseline(structuredClone(draft));
      setLastSaved(res.updatedAt);
      showNotice('success', 'Draft saved securely.');
    } catch (err) {
      showNotice('error', err instanceof Error ? err.message : 'Failed to save draft.');
    } finally {
      setSaving(false);
    }
  };

  const handlePublish = async () => {
    if (!draft) return;
    setPublishing(true);
    try {
      const res = await publishProfile(draft);
      const publishedCopy: ProfileData = { ...draft, lastPublishedAt: res.updatedAt };
      setBaseline(structuredClone(publishedCopy));
      setDraft(structuredClone(publishedCopy));
      setLiveProfile(structuredClone(publishedCopy));
      setLastSaved(res.updatedAt);
      showNotice(
        'success',
        isSupabaseConfigured
          ? 'Changes published to Supabase and reflected on the live portfolio.'
          : 'Changes published in Local Preview Mode and reflected on the portfolio.'
      );
    } catch (err) {
      showNotice('error', err instanceof Error ? err.message : 'Failed to publish changes.');
    } finally {
      setPublishing(false);
    }
  };

  const handleCancel = () => {
    if (!baseline) return;
    setDraft(structuredClone(baseline));
    showNotice('success', 'Unsaved changes reverted.');
  };

  const handleSignOut = async () => {
    if (isSupabaseConfigured && supabase) {
      await supabase.auth.signOut();
    }
    onSignedOut();
  };

  if (loading || !draft) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F7F9FC] text-sm text-[#697586]">
        Loading profile workspace...
      </div>
    );
  }

  const tabs: Array<{ key: TabKey; label: string; icon: typeof User }> = [
    { key: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { key: 'personal', label: 'Personal Profile', icon: User },
    { key: 'photo', label: 'Profile Photograph', icon: Camera },
    { key: 'hero', label: 'Hero Section', icon: LayoutTemplate },
    { key: 'experience', label: 'Experience', icon: Briefcase },
    { key: 'expertise', label: 'Expertise', icon: Award },
    { key: 'skills', label: 'Skills', icon: Wrench },
    { key: 'contributions', label: 'Contributions', icon: Layers },
    { key: 'education', label: 'Education', icon: GraduationCap },
    { key: 'resume', label: 'Resume Management', icon: FileText },
    { key: 'contact', label: 'Contact Information', icon: Mail },
    { key: 'branding', label: 'SEO & Branding', icon: Sparkles },
    { key: 'settings', label: 'Website Settings', icon: Settings2 },
  ];

  const inputCls =
    'w-full rounded-lg border border-[#D8E5F2] bg-[#F7F9FC] px-4 py-2.5 text-sm text-[#202A35] placeholder:text-[#8B96A5] focus:border-[#4779A8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#4779A8]/20';
  const labelCls =
    'mb-1.5 block text-xs font-semibold uppercase tracking-[0.12em] text-[#203F63]';

  const seo = draft.seo ?? SEED_PROFILE.seo!;

  return (
    <div className="min-h-screen bg-[#F7F9FC] text-[#202A35]">
      {/* Sticky Top Action Bar */}
      <header className="sticky top-0 z-40 border-b border-[#E3E9F2] bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#142B49] font-heading text-xs font-bold text-white">
              {draft.initials || getInitials(draft.fullName)}
            </span>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="font-heading text-sm font-bold text-[#142B49] sm:text-base">
                  Portfolio Admin
                </h1>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${
                    isSupabaseConfigured
                      ? 'bg-emerald-50 text-emerald-700'
                      : 'bg-amber-50 text-amber-700'
                  }`}
                >
                  {isSupabaseConfigured ? 'Supabase Sync' : 'Local Preview'}
                </span>
                {isDirty && (
                  <span className="rounded-full bg-[#EEF3F9] px-2.5 py-0.5 text-[10px] font-semibold text-[#4779A8]">
                    Unsaved changes
                  </span>
                )}
              </div>
              <p className="text-[11px] text-[#697586]">
                Signed in as {adminEmail}
                {lastSaved ? ` · Saved ${new Date(lastSaved).toLocaleString()}` : ''}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setPreviewOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#CBD7E6] bg-white px-3.5 py-2 text-xs font-semibold text-[#142B49] hover:bg-[#EEF3F9]"
            >
              <Eye className="h-3.5 w-3.5 text-[#4779A8]" />
              Preview Profile
            </button>
            <button
              type="button"
              disabled={!isDirty || saving || publishing}
              onClick={handleCancel}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#CBD7E6] bg-white px-3 py-2 text-xs font-medium text-[#697586] hover:bg-[#F7F9FC] hover:text-[#142B49] disabled:opacity-40"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Cancel
            </button>
            <button
              type="button"
              disabled={saving || publishing}
              onClick={handleSaveDraft}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#142B49] bg-white px-3.5 py-2 text-xs font-semibold text-[#142B49] hover:bg-[#EEF3F9] disabled:opacity-50"
            >
              <Save className="h-3.5 w-3.5" />
              {saving ? 'Saving...' : 'Save as Draft'}
            </button>
            <button
              type="button"
              disabled={publishing || saving}
              onClick={handlePublish}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#142B49] px-4 py-2 text-xs font-semibold text-white hover:bg-[#203F63] disabled:opacity-50"
            >
              <Send className="h-3.5 w-3.5" />
              {publishing ? 'Publishing...' : 'Publish Changes'}
            </button>
          </div>
        </div>
      </header>

      {/* Main Layout */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-5 py-8 sm:px-8 lg:grid-cols-12">
        {/* Sidebar Navigation */}
        <aside className="lg:col-span-3">
          <div className="corporate-card sticky top-24 space-y-1 rounded-2xl p-3">
            {tabs.map((item) => {
              const Icon = item.icon;
              const active = tab === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setTab(item.key)}
                  className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-left text-sm font-medium transition-colors ${
                    active
                      ? 'bg-[#142B49] text-white'
                      : 'text-[#4C5868] hover:bg-[#EEF3F9] hover:text-[#142B49]'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}

            <div className="my-2 border-t border-[#EDF1F7]" />

            <button
              type="button"
              onClick={onExit}
              className="flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-left text-sm font-medium text-[#4779A8] hover:bg-[#EEF3F9]"
            >
              <Globe className="h-4 w-4 shrink-0" />
              <span>View Live Site</span>
            </button>
            <button
              type="button"
              onClick={handleSignOut}
              className="flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-left text-sm font-medium text-[#697586] hover:bg-red-50 hover:text-red-600"
            >
              <LogOut className="h-4 w-4 shrink-0" />
              <span>Sign Out</span>
            </button>
          </div>
        </aside>

        {/* Editor Content Panel */}
        <main className="lg:col-span-9">
          {toast && (
            <div
              role="status"
              className={`mb-5 flex items-center gap-2.5 rounded-xl border px-4 py-3 text-sm ${
                toast.type === 'success'
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                  : 'border-red-200 bg-red-50 text-red-700'
              }`}
            >
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>{toast.text}</span>
            </div>
          )}

          {tab === 'dashboard' && (
            <DashboardOverview
              draft={draft}
              lastSaved={lastSaved}
              onNavigate={(nextTab) => setTab(nextTab as TabKey)}
            />
          )}

          {/* TAB: PERSONAL PROFILE & BIO */}
          {tab === 'personal' && (
            <section className="corporate-card space-y-8 rounded-2xl p-6 sm:p-8">
              <div>
                <h2 className="font-heading text-xl font-bold text-[#142B49]">
                  Personal Profile &amp; Bio
                </h2>
                <p className="mt-1 text-sm text-[#697586]">
                  Updates reflect across the navigation bar, hero section, About Me narrative, and
                  profile cards.
                </p>

                <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label className={labelCls}>Full Name</label>
                    <input
                      className={inputCls}
                      value={draft.fullName}
                      onChange={(e) => {
                        const name = e.target.value;
                        setDraft({
                          ...draft,
                          fullName: name,
                          brandLabel: name.toUpperCase(),
                          initials: getInitials(name),
                        });
                      }}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Professional Designation</label>
                    <input
                      className={inputCls}
                      value={draft.designation}
                      onChange={(e) => updateField('designation', e.target.value)}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Professional Headline</label>
                    <input
                      className={inputCls}
                      value={draft.professionalHeadline}
                      onChange={(e) => updateField('professionalHeadline', e.target.value)}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Current Company</label>
                    <input
                      className={inputCls}
                      value={draft.currentCompany}
                      onChange={(e) => updateField('currentCompany', e.target.value)}
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-5 border-t border-[#EDF1F7] pt-6">
                <h3 className="font-heading text-base font-bold text-[#142B49]">About Section</h3>
                <div>
                  <label className={labelCls}>Professional Summary</label>
                  <textarea
                    rows={2}
                    className={inputCls}
                    value={draft.professionalSummary}
                    onChange={(e) => updateField('professionalSummary', e.target.value)}
                  />
                </div>
                <div>
                  <label className={labelCls}>About Me Subheading</label>
                  <input
                    className={inputCls}
                    value={draft.aboutSubheading}
                    onChange={(e) => updateField('aboutSubheading', e.target.value)}
                  />
                </div>
                <div>
                  <label className={labelCls}>
                    About Me Description (separate paragraphs with a blank line)
                  </label>
                  <textarea
                    rows={6}
                    className={inputCls}
                    value={draft.aboutDescription}
                    onChange={(e) => updateField('aboutDescription', e.target.value)}
                  />
                </div>
                <div>
                  <label className={labelCls}>Career Objective</label>
                  <textarea
                    rows={2}
                    className={inputCls}
                    value={draft.careerObjective}
                    onChange={(e) => updateField('careerObjective', e.target.value)}
                  />
                </div>

                {/* Expertise Tags */}
                <div>
                  <label className={labelCls}>Expertise Highlight Tags</label>
                  <div className="flex flex-wrap gap-2">
                    {draft.expertiseTags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#EEF3F9] px-3 py-1.5 text-xs font-medium text-[#142B49]"
                      >
                        {tag}
                        <button
                          type="button"
                          onClick={() =>
                            updateField(
                              'expertiseTags',
                              draft.expertiseTags.filter((t) => t !== tag)
                            )
                          }
                          className="text-[#697586] hover:text-red-600"
                        >
                          ×
                        </button>
                      </span>
                    ))}
                  </div>
                  <div className="mt-2.5 flex gap-2">
                    <input
                      className={inputCls}
                      placeholder="Add expertise tag..."
                      value={newExpertise}
                      onChange={(e) => setNewExpertise(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && newExpertise.trim()) {
                          e.preventDefault();
                          updateField('expertiseTags', [
                            ...draft.expertiseTags,
                            newExpertise.trim(),
                          ]);
                          setNewExpertise('');
                        }
                      }}
                    />
                    <button
                      type="button"
                      onClick={() => {
                        if (!newExpertise.trim()) return;
                        updateField('expertiseTags', [...draft.expertiseTags, newExpertise.trim()]);
                        setNewExpertise('');
                      }}
                      className="rounded-lg bg-[#142B49] px-4 text-xs font-semibold text-white hover:bg-[#203F63]"
                    >
                      Add
                    </button>
                  </div>
                </div>

                {/* Career Interests */}
                <div>
                  <label className={labelCls}>Career Interests</label>
                  <div className="flex flex-wrap gap-2">
                    {draft.careerInterests.map((interest) => (
                      <span
                        key={interest}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#D8E5F2] bg-white px-3 py-1.5 text-xs font-medium text-[#203F63]"
                      >
                        {interest}
                        <button
                          type="button"
                          onClick={() =>
                            updateField(
                              'careerInterests',
                              draft.careerInterests.filter((t) => t !== interest)
                            )
                          }
                          className="text-[#697586] hover:text-red-600"
                        >
                          ×
                        </button>
                      </span>
                    ))}
                  </div>
                  <div className="mt-2.5 flex gap-2">
                    <input
                      className={inputCls}
                      placeholder="Add career interest..."
                      value={newInterest}
                      onChange={(e) => setNewInterest(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && newInterest.trim()) {
                          e.preventDefault();
                          updateField('careerInterests', [
                            ...draft.careerInterests,
                            newInterest.trim(),
                          ]);
                          setNewInterest('');
                        }
                      }}
                    />
                    <button
                      type="button"
                      onClick={() => {
                        if (!newInterest.trim()) return;
                        updateField('careerInterests', [
                          ...draft.careerInterests,
                          newInterest.trim(),
                        ]);
                        setNewInterest('');
                      }}
                      className="rounded-lg bg-[#142B49] px-4 text-xs font-semibold text-white hover:bg-[#203F63]"
                    >
                      Add
                    </button>
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* TAB: PROFILE PHOTO */}
          {tab === 'photo' && (
            <section className="corporate-card rounded-2xl p-6 sm:p-8">
              <h2 className="font-heading text-xl font-bold text-[#142B49]">
                Profile Photograph Management
              </h2>
              <p className="mt-1 text-sm text-[#697586]">
                Upload, preview, crop, reposition, replace, or remove your authentic photograph via
                existing Supabase Storage.
              </p>

              <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
                <div className="flex flex-col items-center rounded-2xl border border-[#E3E9F2] bg-[#F7F9FC] p-6">
                  <div className="relative aspect-[4/5] w-full max-w-[260px] overflow-hidden rounded-2xl border border-[#D8E5F2] bg-white shadow-sm">
                    {draft.profilePhotoUrl ? (
                      <img
                        src={draft.profilePhotoUrl}
                        alt={draft.fullName}
                        className="h-full w-full object-cover"
                        style={{
                          objectPosition: `${draft.profilePhotoPosition.x}% ${draft.profilePhotoPosition.y}%`,
                        }}
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-[#8B96A5]">
                        <ImageIcon className="h-10 w-10" />
                        <span className="text-xs font-medium">No profile photo uploaded</span>
                      </div>
                    )}
                  </div>
                  <p className="mt-4 text-xs text-[#697586]">
                    Recommended: vertical portrait, high resolution, JPG/PNG/WebP under 5 MB.
                  </p>
                </div>

                <div className="flex flex-col justify-center gap-4">
                  <button
                    type="button"
                    onClick={() => setPhotoModal('profile')}
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#142B49] px-5 py-3 text-sm font-semibold text-white hover:bg-[#203F63]"
                  >
                    <Camera className="h-4 w-4" />
                    {draft.profilePhotoUrl
                      ? 'Replace, Crop or Reposition Photo'
                      : 'Upload Profile Photograph'}
                  </button>

                  {draft.profilePhotoUrl && (
                    <button
                      type="button"
                      onClick={() => handleRemovePhoto('profile')}
                      className="inline-flex items-center justify-center gap-2 rounded-lg border border-red-200 bg-red-50 px-5 py-3 text-sm font-medium text-red-700 hover:bg-red-100"
                    >
                      <Trash2 className="h-4 w-4" />
                      Remove Current Photograph
                    </button>
                  )}

                  <div className="rounded-xl border border-[#E3E9F2] bg-[#F7F9FC] p-4 text-xs leading-relaxed text-[#4C5868]">
                    Your original photograph is uploaded cleanly without alteration. When saved and
                    published, it automatically updates on the public homepage.
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* TAB: HERO SECTION */}
          {tab === 'hero' && (
            <section className="corporate-card rounded-2xl p-6 sm:p-8">
              <h2 className="font-heading text-xl font-bold text-[#142B49]">
                Hero Section Customization
              </h2>
              <p className="mt-1 text-sm text-[#697586]">
                Customize your homepage headline, introduction, button labels, and optional hero
                photo.
              </p>

              <div className="mt-7 space-y-5">
                <div>
                  <label className={labelCls}>Professional Tagline</label>
                  <input
                    className={inputCls}
                    value={draft.hero.tagline}
                    onChange={(e) => updateHeroField('tagline', e.target.value)}
                  />
                </div>
                <div>
                  <label className={labelCls}>Main Headline</label>
                  <input
                    className={inputCls}
                    value={draft.hero.headline}
                    onChange={(e) => updateHeroField('headline', e.target.value)}
                  />
                </div>
                <div>
                  <label className={labelCls}>Introduction Paragraph</label>
                  <textarea
                    rows={4}
                    className={inputCls}
                    value={draft.hero.introParagraph}
                    onChange={(e) => updateHeroField('introParagraph', e.target.value)}
                  />
                </div>
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                  <div>
                    <label className={labelCls}>Primary Button</label>
                    <input
                      className={inputCls}
                      value={draft.hero.primaryButtonText}
                      onChange={(e) => updateHeroField('primaryButtonText', e.target.value)}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Resume Button</label>
                    <input
                      className={inputCls}
                      value={draft.hero.resumeButtonText ?? 'Download Resume'}
                      onChange={(e) => updateHeroField('resumeButtonText', e.target.value)}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Connect Button</label>
                    <input
                      className={inputCls}
                      value={draft.hero.secondaryButtonText}
                      onChange={(e) => updateHeroField('secondaryButtonText', e.target.value)}
                    />
                  </div>
                </div>

                <div className="border-t border-[#EDF1F7] pt-6">
                  <label className="flex cursor-pointer items-center gap-3">
                    <input
                      type="checkbox"
                      checked={draft.hero.showHeroPhoto}
                      onChange={(e) => updateHeroField('showHeroPhoto', e.target.checked)}
                      className="h-4 w-4 rounded accent-[#142B49]"
                    />
                    <span className="text-sm font-semibold text-[#142B49]">
                      Display uploaded portrait in the Hero section
                    </span>
                  </label>

                  <div className="mt-5 flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={() => setPhotoModal('hero')}
                      className="inline-flex items-center gap-2 rounded-lg border border-[#CBD7E6] bg-white px-4 py-2.5 text-sm font-medium text-[#142B49] hover:bg-[#EEF3F9]"
                    >
                      <Camera className="h-4 w-4 text-[#4779A8]" />
                      {draft.hero.heroPhotoUrl
                        ? 'Replace or Reposition Hero Photo'
                        : 'Upload Dedicated Hero Photo (Optional)'}
                    </button>

                    {draft.hero.heroPhotoUrl && (
                      <button
                        type="button"
                        onClick={() => handleRemovePhoto('hero')}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-red-600 hover:underline"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        Remove dedicated Hero photo
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </section>
          )}

          {tab === 'experience' && (
            <ExperienceManager
              items={draft.experiences ?? SEED_PROFILE.experiences ?? []}
              onChange={(next) => updateField('experiences', next)}
            />
          )}

          {tab === 'expertise' && (
            <ExpertiseManager
              items={draft.expertiseCategories ?? SEED_PROFILE.expertiseCategories ?? []}
              onChange={(next) => updateField('expertiseCategories', next)}
            />
          )}

          {tab === 'skills' && (
            <SkillsManager
              categories={draft.skillCategories ?? SEED_PROFILE.skillCategories ?? []}
              onChange={(next) => updateField('skillCategories', next)}
            />
          )}

          {tab === 'contributions' && (
            <ContributionsManager
              items={draft.contributions ?? SEED_PROFILE.contributions ?? []}
              onChange={(next) => updateField('contributions', next)}
            />
          )}

          {tab === 'education' && (
            <EducationManager
              items={draft.education ?? SEED_PROFILE.education ?? []}
              onChange={(next) => updateField('education', next)}
            />
          )}

          {tab === 'resume' && (
            <ResumeManager
              draft={draft}
              onChange={(next) => updateField('resume', next)}
              onNotify={showNotice}
            />
          )}

          {/* TAB: CONTACT INFORMATION */}
          {tab === 'contact' && (
            <section className="corporate-card rounded-2xl p-6 sm:p-8">
              <h2 className="font-heading text-xl font-bold text-[#142B49]">
                Contact Information
              </h2>
              <p className="mt-1 text-sm text-[#697586]">
                Manage public contact details shown in the dark navy Contact section.
              </p>

              <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label className={labelCls}>Email Address</label>
                  <input
                    type="email"
                    className={inputCls}
                    value={draft.email}
                    onChange={(e) => updateField('email', e.target.value)}
                  />
                </div>
                <div>
                  <label className={labelCls}>Location</label>
                  <input
                    className={inputCls}
                    value={draft.currentLocation}
                    onChange={(e) => updateField('currentLocation', e.target.value)}
                  />
                </div>
                <div>
                  <label className={labelCls}>Phone Number</label>
                  <input
                    className={inputCls}
                    value={draft.phoneDisplay}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        phoneDisplay: e.target.value,
                        phoneHref: sanitizePhoneHref(e.target.value),
                      })
                    }
                  />
                </div>
                <div className="flex items-end">
                  <label className="flex w-full cursor-pointer items-center gap-3 rounded-lg border border-[#D8E5F2] bg-[#F7F9FC] px-4 py-2.5">
                    <input
                      type="checkbox"
                      checked={draft.showPhonePublicly !== false}
                      onChange={(e) => updateField('showPhonePublicly', e.target.checked)}
                      className="h-4 w-4 accent-[#142B49]"
                    />
                    <span className="text-xs font-semibold text-[#142B49]">
                      Show phone number publicly
                    </span>
                  </label>
                </div>
                <div className="sm:col-span-2">
                  <label className={labelCls}>LinkedIn Profile URL</label>
                  <input
                    type="url"
                    className={inputCls}
                    value={draft.linkedinUrl}
                    onChange={(e) => updateField('linkedinUrl', e.target.value)}
                  />
                </div>
              </div>

              {/* Additional Social Links */}
              <div className="mt-8 border-t border-[#EDF1F7] pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-heading text-sm font-bold text-[#142B49]">
                      Additional Social Links
                    </h3>
                    <p className="text-xs text-[#697586]">
                      Add optional links such as Naukri, Medium, or another profile.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      updateField('socialLinks', [
                        ...draft.socialLinks,
                        { id: `soc-${Date.now()}`, label: '', url: '' },
                      ])
                    }
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#CBD7E6] bg-white px-3 py-1.5 text-xs font-semibold text-[#142B49] hover:bg-[#EEF3F9]"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Add Link
                  </button>
                </div>

                <div className="mt-4 space-y-3">
                  {draft.socialLinks.map((link, idx) => (
                    <div key={link.id} className="flex flex-col gap-2 sm:flex-row sm:items-center">
                      <input
                        className={`${inputCls} sm:w-44`}
                        placeholder="Label"
                        value={link.label}
                        onChange={(e) => {
                          const next = [...draft.socialLinks];
                          next[idx] = { ...next[idx], label: e.target.value };
                          updateField('socialLinks', next);
                        }}
                      />
                      <input
                        className={`${inputCls} flex-1`}
                        placeholder="https://..."
                        value={link.url}
                        onChange={(e) => {
                          const next = [...draft.socialLinks];
                          next[idx] = { ...next[idx], url: e.target.value };
                          updateField('socialLinks', next);
                        }}
                      />
                      <button
                        type="button"
                        onClick={() =>
                          updateField(
                            'socialLinks',
                            draft.socialLinks.filter((item) => item.id !== link.id)
                          )
                        }
                        className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E3E9F2] text-[#697586] hover:bg-red-50 hover:text-red-600"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                  {draft.socialLinks.length === 0 && (
                    <p className="text-xs text-[#8B96A5]">No additional social links added yet.</p>
                  )}
                </div>
              </div>
            </section>
          )}

          {/* TAB: SEO & BRANDING */}
          {tab === 'branding' && (
            <section className="corporate-card space-y-6 rounded-2xl p-6 sm:p-8">
              <div>
                <h2 className="font-heading text-xl font-bold text-[#142B49]">SEO &amp; Branding</h2>
                <p className="mt-1 text-sm text-[#697586]">
                  Optimize recruiter discoverability and footer signature lines.
                </p>
              </div>

              <div className="space-y-5">
                <div>
                  <label className={labelCls}>Page Title</label>
                  <input
                    className={inputCls}
                    value={seo.pageTitle}
                    onChange={(e) => updateSeoField('pageTitle', e.target.value)}
                  />
                </div>
                <div>
                  <label className={labelCls}>Meta Description</label>
                  <textarea
                    rows={3}
                    className={inputCls}
                    value={seo.metaDescription}
                    onChange={(e) => updateSeoField('metaDescription', e.target.value)}
                  />
                </div>
                <div>
                  <label className={labelCls}>Open Graph Title</label>
                  <input
                    className={inputCls}
                    value={seo.ogTitle}
                    onChange={(e) => updateSeoField('ogTitle', e.target.value)}
                  />
                </div>
                <div>
                  <label className={labelCls}>Open Graph Description</label>
                  <textarea
                    rows={2}
                    className={inputCls}
                    value={seo.ogDescription}
                    onChange={(e) => updateSeoField('ogDescription', e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-5 border-t border-[#EDF1F7] pt-6">
                <h3 className="font-heading text-base font-bold text-[#142B49]">Footer Branding</h3>
                <div>
                  <label className={labelCls}>Footer Role Line</label>
                  <input
                    className={inputCls}
                    value={draft.footerRole}
                    onChange={(e) => updateField('footerRole', e.target.value)}
                  />
                </div>
                <div>
                  <label className={labelCls}>Footer Tagline</label>
                  <input
                    className={inputCls}
                    value={draft.footerTagline}
                    onChange={(e) => updateField('footerTagline', e.target.value)}
                  />
                </div>
              </div>
            </section>
          )}

          {/* TAB: WEBSITE SETTINGS */}
          {tab === 'settings' && (
            <section className="corporate-card space-y-6 rounded-2xl p-6 sm:p-8">
              <div>
                <h2 className="font-heading text-xl font-bold text-[#142B49]">Website Settings</h2>
                <p className="mt-1 text-sm text-[#697586]">
                  Configure navigation branding, employment status, and homepage availability
                  indicator.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label className={labelCls}>Navigation Brand Label</label>
                  <input
                    className={inputCls}
                    value={draft.brandLabel}
                    onChange={(e) => updateField('brandLabel', e.target.value)}
                  />
                </div>
                <div>
                  <label className={labelCls}>Monogram Initials</label>
                  <input
                    className={inputCls}
                    maxLength={3}
                    value={draft.initials}
                    onChange={(e) => updateField('initials', e.target.value.toUpperCase())}
                  />
                </div>
                <div>
                  <label className={labelCls}>Current Employment Status</label>
                  <input
                    className={inputCls}
                    value={draft.employmentStatus}
                    onChange={(e) => updateField('employmentStatus', e.target.value)}
                  />
                </div>
                <div>
                  <label className={labelCls}>Availability Label</label>
                  <input
                    className={inputCls}
                    value={draft.availabilityText}
                    onChange={(e) => updateField('availabilityText', e.target.value)}
                  />
                </div>
              </div>

              <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-[#D8E5F2] bg-[#F7F9FC] p-4">
                <input
                  type="checkbox"
                  checked={draft.availableForOpportunities}
                  onChange={(e) => updateField('availableForOpportunities', e.target.checked)}
                  className="h-4 w-4 rounded accent-[#142B49]"
                />
                <div>
                  <p className="text-sm font-semibold text-[#142B49]">
                    Show Availability Statement on Homepage
                  </p>
                  <p className="text-xs text-[#697586]">
                    When enabled, &ldquo;{draft.availabilityText}&rdquo; appears subtly in the Hero
                    section.
                  </p>
                </div>
              </label>

              <div className="rounded-xl border border-[#E3E9F2] bg-[#F7F9FC] p-4 text-xs leading-relaxed text-[#4C5868]">
                <p className="font-semibold text-[#142B49]">Supabase Protection Status</p>
                <p className="mt-1">
                  This admin panel connects directly to your existing{' '}
                  <code className="rounded bg-white px-1">site_profile</code> table,{' '}
                  <code className="rounded bg-white px-1">admin_users</code> authorization, and{' '}
                  <code className="rounded bg-white px-1">profile-media</code> storage bucket. No
                  database schema changes or duplicate tables were created.
                </p>
              </div>
            </section>
          )}
        </main>
      </div>

      {/* Crop & Reposition Modal */}
      <PhotoEditorModal
        open={photoModal !== null}
        title={photoModal === 'hero' ? 'Edit Hero Photograph' : 'Edit Profile Photograph'}
        initialImageUrl={
          photoModal === 'hero'
            ? draft.hero.heroPhotoUrl || draft.profilePhotoUrl
            : draft.profilePhotoUrl
        }
        initialPosition={
          photoModal === 'hero' ? draft.hero.heroPhotoPosition : draft.profilePhotoPosition
        }
        aspectRatio="portrait"
        onClose={() => setPhotoModal(null)}
        onApply={(blob, pos) => {
          if (photoModal) {
            void handlePhotoApply(photoModal, blob, pos);
          }
        }}
      />

      {/* Desktop / Mobile Draft Preview Modal */}
      <ProfilePreviewModal
        open={previewOpen}
        draft={draft}
        onClose={() => setPreviewOpen(false)}
      />
    </div>
  );
}
