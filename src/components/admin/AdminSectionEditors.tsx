import { useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Briefcase,
  CheckCircle2,
  ExternalLink,
  FileText,
  GraduationCap,
  Layers,
  Plus,
  Trash2,
  Upload,
  Wrench,
} from 'lucide-react';
import { removeResumeFile, uploadResumePdf } from '../../lib/profileService';
import type {
  ContributionItem,
  EducationEntry,
  ExperienceEntry,
  ExpertiseCategory,
  ExpertiseIconKey,
  ProfileData,
  SkillCategory,
} from '../../types/profile';
import { safeUrl } from '../../types/profile';

const inputCls =
  'w-full rounded-lg border border-[#D8E5F2] bg-[#F7F9FC] px-3.5 py-2.5 text-sm text-[#202A35] placeholder:text-[#8B96A5] focus:border-[#4779A8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#4779A8]/20';
const labelCls =
  'mb-1.5 block text-xs font-semibold uppercase tracking-[0.12em] text-[#203F63]';

function moveItem<T>(arr: T[], index: number, direction: -1 | 1): T[] {
  const next = [...arr];
  const target = index + direction;
  if (target < 0 || target >= next.length) return arr;
  [next[index], next[target]] = [next[target], next[index]];
  return next;
}

/* ============================================================================
 * DASHBOARD OVERVIEW
 * ============================================================================ */
export function DashboardOverview({
  draft,
  lastSaved,
  onNavigate,
}: {
  draft: ProfileData;
  lastSaved: string | null;
  onNavigate: (tab: string) => void;
}) {
  const experiences = draft.experiences ?? [];
  const education = draft.education ?? [];
  const skillCategories = draft.skillCategories ?? [];
  const totalSkills = skillCategories.reduce((sum, c) => sum + c.skills.length, 0);

  const checks = [
    Boolean(draft.fullName?.trim()),
    Boolean(draft.designation?.trim()),
    Boolean(draft.email?.trim()),
    Boolean(draft.linkedinUrl?.trim()),
    Boolean(draft.profilePhotoUrl?.trim()),
    experiences.length > 0,
    education.length > 0,
    totalSkills > 0,
    Boolean(draft.resume?.url?.trim()),
  ];
  const completionPct = Math.round((checks.filter(Boolean).length / checks.length) * 100);

  const stats = [
    { label: 'Experience Entries', value: experiences.length, icon: Briefcase, tab: 'experience' },
    { label: 'Education Entries', value: education.length, icon: GraduationCap, tab: 'education' },
    { label: 'Listed Skills', value: totalSkills, icon: Wrench, tab: 'skills' },
    {
      label: 'Contributions',
      value: (draft.contributions ?? []).length,
      icon: Layers,
      tab: 'contributions',
    },
  ];

  return (
    <div className="space-y-6">
      <section className="corporate-card rounded-2xl p-6 sm:p-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#4779A8]">
              PORTFOLIO OVERVIEW
            </p>
            <h2 className="mt-1 font-heading text-2xl font-bold text-[#142B49]">
              {draft.fullName}
            </h2>
            <p className="mt-1 text-sm text-[#4C5868]">{draft.designation}</p>
            <p className="mt-0.5 text-xs text-[#697586]">{draft.currentCompany}</p>
          </div>

          <div className="rounded-xl border border-[#D8E5F2] bg-[#F7F9FC] px-5 py-4 text-center sm:min-w-[180px]">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#697586]">
              Profile Completion
            </p>
            <p className="mt-1 font-heading text-3xl font-bold text-[#142B49]">{completionPct}%</p>
            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#E3E9F2]">
              <div
                className="h-full rounded-full bg-[#4779A8] transition-all duration-300"
                style={{ width: `${completionPct}%` }}
              />
            </div>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 border-t border-[#EDF1F7] pt-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <button
                key={stat.label}
                type="button"
                onClick={() => onNavigate(stat.tab)}
                className="flex items-center gap-3.5 rounded-xl border border-[#E3E9F2] bg-[#F7F9FC] p-4 text-left transition-colors hover:border-[#4779A8] hover:bg-[#EEF3F9]"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-[#142B49] shadow-sm">
                  <Icon className="h-4 w-4 text-[#4779A8]" />
                </span>
                <div>
                  <p className="font-heading text-xl font-bold text-[#142B49]">{stat.value}</p>
                  <p className="text-xs text-[#697586]">{stat.label}</p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      <section className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="corporate-card rounded-2xl p-6">
          <h3 className="font-heading text-sm font-bold text-[#142B49]">Publishing Status</h3>
          <div className="mt-4 space-y-2.5 text-sm text-[#4C5868]">
            <p className="flex items-center justify-between">
              <span>Last Saved</span>
              <span className="font-medium text-[#142B49]">
                {lastSaved ? new Date(lastSaved).toLocaleString() : 'Not saved yet'}
              </span>
            </p>
            <p className="flex items-center justify-between">
              <span>Last Published</span>
              <span className="font-medium text-[#142B49]">
                {draft.lastPublishedAt
                  ? new Date(draft.lastPublishedAt).toLocaleString()
                  : 'Default / Initial'}
              </span>
            </p>
            <p className="flex items-center justify-between">
              <span>Resume PDF</span>
              <span className="inline-flex items-center gap-1.5 font-medium text-[#142B49]">
                <CheckCircle2
                  className={`h-4 w-4 ${draft.resume?.url ? 'text-emerald-600' : 'text-[#8B96A5]'}`}
                />
                {draft.resume?.url ? 'Uploaded / Linked' : 'Not set'}
              </span>
            </p>
          </div>
        </div>

        <div className="corporate-card rounded-2xl p-6">
          <h3 className="font-heading text-sm font-bold text-[#142B49]">Quick Actions</h3>
          <div className="mt-4 flex flex-wrap gap-2">
            {[
              { label: 'Upload Photo', tab: 'photo' },
              { label: 'Manage Experience', tab: 'experience' },
              { label: 'Upload Resume', tab: 'resume' },
              { label: 'Update Skills', tab: 'skills' },
              { label: 'SEO & Branding', tab: 'branding' },
            ].map((action) => (
              <button
                key={action.tab}
                type="button"
                onClick={() => onNavigate(action.tab)}
                className="rounded-lg border border-[#D8E5F2] bg-[#F7F9FC] px-3.5 py-2 text-xs font-semibold text-[#142B49] transition-colors hover:border-[#4779A8] hover:bg-[#EEF3F9]"
              >
                {action.label}
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

/* ============================================================================
 * EXPERIENCE MANAGEMENT
 * ============================================================================ */
export function ExperienceManager({
  items,
  onChange,
}: {
  items: ExperienceEntry[];
  onChange: (next: ExperienceEntry[]) => void;
}) {
  const [editingId, setEditingId] = useState<string | null>(items[0]?.id ?? null);

  const handleAdd = () => {
    const newItem: ExperienceEntry = {
      id: `exp-${Date.now()}`,
      title: 'New Role',
      company: 'Company Name',
      duration: 'Month Year – Present',
      current: false,
      description: '',
      responsibilities: ['Key responsibility'],
      toolsLabel: 'Systems & Tools',
      tools: [],
    };
    onChange([newItem, ...items]);
    setEditingId(newItem.id);
  };

  const handleUpdate = (id: string, patch: Partial<ExperienceEntry>) => {
    onChange(items.map((item) => (item.id === id ? { ...item, ...patch } : item)));
  };

  const handleDelete = (id: string) => {
    if (!window.confirm('Delete this experience entry? You can revert with Cancel before saving.')) {
      return;
    }
    onChange(items.filter((item) => item.id !== id));
    if (editingId === id) setEditingId(null);
  };

  return (
    <section className="corporate-card rounded-2xl p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-heading text-xl font-bold text-[#142B49]">Experience Management</h2>
          <p className="mt-1 text-sm text-[#697586]">
            Add, edit, reorder, or remove roles displayed on the career timeline.
          </p>
        </div>
        <button
          type="button"
          onClick={handleAdd}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#142B49] px-4 py-2 text-xs font-semibold text-white hover:bg-[#203F63]"
        >
          <Plus className="h-3.5 w-3.5" />
          Add Experience
        </button>
      </div>

      <div className="mt-6 space-y-4">
        {items.map((exp, idx) => {
          const isOpen = editingId === exp.id;
          return (
            <div key={exp.id} className="overflow-hidden rounded-xl border border-[#D8E5F2] bg-white">
              <div className="flex flex-wrap items-center justify-between gap-3 bg-[#F7F9FC] px-4 py-3">
                <button
                  type="button"
                  onClick={() => setEditingId(isOpen ? null : exp.id)}
                  className="flex min-w-0 flex-1 items-center gap-3 text-left"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#142B49] text-xs font-bold text-white">
                    {idx + 1}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-[#142B49]">{exp.title}</p>
                    <p className="truncate text-xs text-[#697586]">
                      {exp.company} · {exp.duration}
                    </p>
                  </div>
                </button>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() => onChange(moveItem(items, idx, -1))}
                    title="Move up"
                    className="rounded-md border border-[#E3E9F2] bg-white p-1.5 text-[#4C5868] hover:bg-[#EEF3F9] disabled:opacity-30"
                  >
                    <ArrowUp className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    disabled={idx === items.length - 1}
                    onClick={() => onChange(moveItem(items, idx, 1))}
                    title="Move down"
                    className="rounded-md border border-[#E3E9F2] bg-white p-1.5 text-[#4C5868] hover:bg-[#EEF3F9] disabled:opacity-30"
                  >
                    <ArrowDown className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditingId(isOpen ? null : exp.id)}
                    className="rounded-md border border-[#CBD7E6] bg-white px-2.5 py-1.5 text-xs font-semibold text-[#142B49] hover:bg-[#EEF3F9]"
                  >
                    {isOpen ? 'Collapse' : 'Edit'}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(exp.id)}
                    title="Delete experience"
                    className="rounded-md border border-[#E3E9F2] bg-white p-1.5 text-[#697586] hover:bg-red-50 hover:text-red-600"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              {isOpen && (
                <div className="grid grid-cols-1 gap-4 p-5 sm:grid-cols-2">
                  <div>
                    <label className={labelCls}>Designation / Title</label>
                    <input
                      className={inputCls}
                      value={exp.title}
                      onChange={(e) => handleUpdate(exp.id, { title: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Company Name</label>
                    <input
                      className={inputCls}
                      value={exp.company}
                      onChange={(e) => handleUpdate(exp.id, { company: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Duration</label>
                    <input
                      className={inputCls}
                      value={exp.duration}
                      onChange={(e) => handleUpdate(exp.id, { duration: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Location (Optional)</label>
                    <input
                      className={inputCls}
                      value={exp.location ?? ''}
                      onChange={(e) => handleUpdate(exp.id, { location: e.target.value })}
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="flex cursor-pointer items-center gap-2 text-xs font-semibold text-[#142B49]">
                      <input
                        type="checkbox"
                        checked={Boolean(exp.current)}
                        onChange={(e) => handleUpdate(exp.id, { current: e.target.checked })}
                        className="h-4 w-4 accent-[#142B49]"
                      />
                      Mark as Current Position
                    </label>
                  </div>
                  <div className="sm:col-span-2">
                    <label className={labelCls}>Role Summary</label>
                    <textarea
                      rows={2}
                      className={inputCls}
                      value={exp.description}
                      onChange={(e) => handleUpdate(exp.id, { description: e.target.value })}
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className={labelCls}>Responsibilities (one per line)</label>
                    <textarea
                      rows={6}
                      className={inputCls}
                      value={exp.responsibilities.join('\n')}
                      onChange={(e) =>
                        handleUpdate(exp.id, {
                          responsibilities: e.target.value
                            .split('\n')
                            .map((line) => line.trim())
                            .filter(Boolean),
                        })
                      }
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Tools / Platforms (comma-separated)</label>
                    <input
                      className={inputCls}
                      value={(exp.tools ?? []).join(', ')}
                      onChange={(e) =>
                        handleUpdate(exp.id, {
                          tools: e.target.value
                            .split(',')
                            .map((s) => s.trim())
                            .filter(Boolean),
                        })
                      }
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Company Logo URL (Optional)</label>
                    <input
                      className={inputCls}
                      placeholder="https://..."
                      value={exp.logoUrl ?? ''}
                      onChange={(e) => handleUpdate(exp.id, { logoUrl: e.target.value })}
                    />
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* ============================================================================
 * EXPERTISE MANAGEMENT
 * ============================================================================ */
const ICON_OPTIONS: Array<{ value: ExpertiseIconKey; label: string }> = [
  { value: 'operations', label: 'Operations' },
  { value: 'lifecycle', label: 'Lifecycle' },
  { value: 'talent', label: 'Talent' },
  { value: 'payroll', label: 'Payroll & Compliance' },
  { value: 'experience', label: 'Employee Relations' },
  { value: 'technology', label: 'Technology' },
  { value: 'admin', label: 'Administration' },
];

export function ExpertiseManager({
  items,
  onChange,
}: {
  items: ExpertiseCategory[];
  onChange: (next: ExpertiseCategory[]) => void;
}) {
  const handleAdd = () => {
    onChange([
      ...items,
      {
        id: `exp-cat-${Date.now()}`,
        title: 'New Expertise Category',
        description: '',
        iconKey: 'operations',
        items: ['Competency 1'],
      },
    ]);
  };

  const handleUpdate = (id: string, patch: Partial<ExpertiseCategory>) => {
    onChange(items.map((item) => (item.id === id ? { ...item, ...patch } : item)));
  };

  const handleDelete = (id: string) => {
    if (!window.confirm('Remove this expertise category?')) return;
    onChange(items.filter((item) => item.id !== id));
  };

  return (
    <section className="corporate-card rounded-2xl p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-heading text-xl font-bold text-[#142B49]">Expertise Management</h2>
          <p className="mt-1 text-sm text-[#697586]">
            Manage the categories and competencies shown in the Professional Expertise section.
          </p>
        </div>
        <button
          type="button"
          onClick={handleAdd}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#142B49] px-4 py-2 text-xs font-semibold text-white hover:bg-[#203F63]"
        >
          <Plus className="h-3.5 w-3.5" />
          Add Category
        </button>
      </div>

      <div className="mt-6 space-y-5">
        {items.map((cat) => (
          <div key={cat.id} className="rounded-xl border border-[#D8E5F2] bg-[#F7F9FC] p-5">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
              <div className="sm:col-span-7">
                <label className={labelCls}>Category Title</label>
                <input
                  className={inputCls}
                  value={cat.title}
                  onChange={(e) => handleUpdate(cat.id, { title: e.target.value })}
                />
              </div>
              <div className="sm:col-span-4">
                <label className={labelCls}>Icon</label>
                <select
                  className={inputCls}
                  value={cat.iconKey}
                  onChange={(e) =>
                    handleUpdate(cat.id, { iconKey: e.target.value as ExpertiseIconKey })
                  }
                >
                  {ICON_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex items-end sm:col-span-1">
                <button
                  type="button"
                  onClick={() => handleDelete(cat.id)}
                  title="Delete category"
                  className="inline-flex h-10 w-full items-center justify-center rounded-lg border border-[#E3E9F2] bg-white text-[#697586] hover:bg-red-50 hover:text-red-600"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
              <div className="sm:col-span-12">
                <label className={labelCls}>Short Description</label>
                <input
                  className={inputCls}
                  value={cat.description}
                  onChange={(e) => handleUpdate(cat.id, { description: e.target.value })}
                />
              </div>
              <div className="sm:col-span-12">
                <label className={labelCls}>Competencies (one per line)</label>
                <textarea
                  rows={4}
                  className={inputCls}
                  value={cat.items.join('\n')}
                  onChange={(e) =>
                    handleUpdate(cat.id, {
                      items: e.target.value
                        .split('\n')
                        .map((s) => s.trim())
                        .filter(Boolean),
                    })
                  }
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ============================================================================
 * SKILLS MANAGEMENT
 * ============================================================================ */
export function SkillsManager({
  categories,
  onChange,
}: {
  categories: SkillCategory[];
  onChange: (next: SkillCategory[]) => void;
}) {
  const [newSkillText, setNewSkillText] = useState<Record<string, string>>({});

  const handleAddCategory = () => {
    onChange([
      ...categories,
      {
        id: `skill-cat-${Date.now()}`,
        title: 'New Skill Category',
        description: '',
        skills: [],
      },
    ]);
  };

  const handleUpdate = (id: string, patch: Partial<SkillCategory>) => {
    onChange(categories.map((cat) => (cat.id === id ? { ...cat, ...patch } : cat)));
  };

  const handleDeleteCategory = (id: string) => {
    if (!window.confirm('Delete this skill category and its listed skills?')) return;
    onChange(categories.filter((cat) => cat.id !== id));
  };

  const handleAddSkill = (cat: SkillCategory) => {
    const val = (newSkillText[cat.id] ?? '').trim();
    if (!val) return;
    handleUpdate(cat.id, { skills: [...cat.skills, val] });
    setNewSkillText((prev) => ({ ...prev, [cat.id]: '' }));
  };

  return (
    <section className="corporate-card rounded-2xl p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-heading text-xl font-bold text-[#142B49]">Skills Management</h2>
          <p className="mt-1 text-sm text-[#697586]">
            Add, edit, remove, and categorize HR tools, platforms and operational skills.
          </p>
        </div>
        <button
          type="button"
          onClick={handleAddCategory}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#142B49] px-4 py-2 text-xs font-semibold text-white hover:bg-[#203F63]"
        >
          <Plus className="h-3.5 w-3.5" />
          Add Category
        </button>
      </div>

      <div className="mt-6 space-y-5">
        {categories.map((cat) => (
          <div key={cat.id} className="rounded-xl border border-[#D8E5F2] bg-[#F7F9FC] p-5">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
              <div className="flex-1">
                <label className={labelCls}>Category Name</label>
                <input
                  className={inputCls}
                  value={cat.title}
                  onChange={(e) => handleUpdate(cat.id, { title: e.target.value })}
                />
              </div>
              <div className="flex-1">
                <label className={labelCls}>Short Description</label>
                <input
                  className={inputCls}
                  value={cat.description ?? ''}
                  onChange={(e) => handleUpdate(cat.id, { description: e.target.value })}
                />
              </div>
              <button
                type="button"
                onClick={() => handleDeleteCategory(cat.id)}
                title="Delete category"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E3E9F2] bg-white text-[#697586] hover:bg-red-50 hover:text-red-600"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {cat.skills.map((skill) => (
                <span
                  key={skill}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#D8E5F2] bg-white px-3 py-1.5 text-xs font-medium text-[#142B49]"
                >
                  {skill}
                  <button
                    type="button"
                    onClick={() =>
                      handleUpdate(cat.id, {
                        skills: cat.skills.filter((s) => s !== skill),
                      })
                    }
                    className="text-[#697586] hover:text-red-600"
                    aria-label={`Remove ${skill}`}
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>

            <div className="mt-3 flex gap-2">
              <input
                className={inputCls}
                placeholder="Add skill or tool..."
                value={newSkillText[cat.id] ?? ''}
                onChange={(e) => setNewSkillText((prev) => ({ ...prev, [cat.id]: e.target.value }))}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddSkill(cat);
                  }
                }}
              />
              <button
                type="button"
                onClick={() => handleAddSkill(cat)}
                className="rounded-lg bg-[#142B49] px-4 text-xs font-semibold text-white hover:bg-[#203F63]"
              >
                Add
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ============================================================================
 * CONTRIBUTIONS MANAGEMENT
 * ============================================================================ */
export function ContributionsManager({
  items,
  onChange,
}: {
  items: ContributionItem[];
  onChange: (next: ContributionItem[]) => void;
}) {
  const handleAdd = () => {
    onChange([
      ...items,
      {
        id: `contrib-${Date.now()}`,
        title: 'New Contribution Area',
        description: '',
        iconKey: 'operations',
      },
    ]);
  };

  const handleUpdate = (id: string, patch: Partial<ContributionItem>) => {
    onChange(items.map((item) => (item.id === id ? { ...item, ...patch } : item)));
  };

  const handleDelete = (id: string) => {
    if (!window.confirm('Remove this contribution card?')) return;
    onChange(items.filter((item) => item.id !== id));
  };

  return (
    <section className="corporate-card rounded-2xl p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-heading text-xl font-bold text-[#142B49]">
            Professional Contributions
          </h2>
          <p className="mt-1 text-sm text-[#697586]">
            Edit the cards highlighting your verified day-to-day HR support areas.
          </p>
        </div>
        <button
          type="button"
          onClick={handleAdd}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#142B49] px-4 py-2 text-xs font-semibold text-white hover:bg-[#203F63]"
        >
          <Plus className="h-3.5 w-3.5" />
          Add Card
        </button>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
        {items.map((item) => (
          <div key={item.id} className="rounded-xl border border-[#D8E5F2] bg-[#F7F9FC] p-4 space-y-3">
            <div className="flex items-start justify-between gap-2">
              <div className="flex-1">
                <label className={labelCls}>Title</label>
                <input
                  className={inputCls}
                  value={item.title}
                  onChange={(e) => handleUpdate(item.id, { title: e.target.value })}
                />
              </div>
              <button
                type="button"
                onClick={() => handleDelete(item.id)}
                className="mt-6 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E3E9F2] bg-white text-[#697586] hover:bg-red-50 hover:text-red-600"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
            <div>
              <label className={labelCls}>Icon</label>
              <select
                className={inputCls}
                value={item.iconKey}
                onChange={(e) =>
                  handleUpdate(item.id, {
                    iconKey: e.target.value as ContributionItem['iconKey'],
                  })
                }
              >
                <option value="lifecycle">Employee Lifecycle</option>
                <option value="operations">HR Operations</option>
                <option value="compliance">Statutory Coordination</option>
                <option value="talent">Talent Acquisition</option>
              </select>
            </div>
            <div>
              <label className={labelCls}>Description</label>
              <textarea
                rows={3}
                className={inputCls}
                value={item.description}
                onChange={(e) => handleUpdate(item.id, { description: e.target.value })}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ============================================================================
 * EDUCATION MANAGEMENT
 * ============================================================================ */
export function EducationManager({
  items,
  onChange,
}: {
  items: EducationEntry[];
  onChange: (next: EducationEntry[]) => void;
}) {
  const handleAdd = () => {
    onChange([
      {
        id: `edu-${Date.now()}`,
        degree: 'New Qualification',
        specialization: '',
        institution: 'Institution Name',
        year: '2026',
        result: '',
      },
      ...items,
    ]);
  };

  const handleUpdate = (id: string, patch: Partial<EducationEntry>) => {
    onChange(items.map((item) => (item.id === id ? { ...item, ...patch } : item)));
  };

  const handleDelete = (id: string) => {
    if (!window.confirm('Delete this education entry?')) return;
    onChange(items.filter((item) => item.id !== id));
  };

  return (
    <section className="corporate-card rounded-2xl p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-heading text-xl font-bold text-[#142B49]">Education Management</h2>
          <p className="mt-1 text-sm text-[#697586]">
            Add, edit, reorder, or remove academic qualifications.
          </p>
        </div>
        <button
          type="button"
          onClick={handleAdd}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#142B49] px-4 py-2 text-xs font-semibold text-white hover:bg-[#203F63]"
        >
          <Plus className="h-3.5 w-3.5" />
          Add Qualification
        </button>
      </div>

      <div className="mt-6 space-y-4">
        {items.map((edu, idx) => (
          <div key={edu.id} className="rounded-xl border border-[#D8E5F2] bg-[#F7F9FC] p-5">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#4779A8]">
                Qualification 0{idx + 1}
              </span>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  disabled={idx === 0}
                  onClick={() => onChange(moveItem(items, idx, -1))}
                  className="rounded-md border border-[#E3E9F2] bg-white p-1.5 text-[#4C5868] hover:bg-[#EEF3F9] disabled:opacity-30"
                >
                  <ArrowUp className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  disabled={idx === items.length - 1}
                  onClick={() => onChange(moveItem(items, idx, 1))}
                  className="rounded-md border border-[#E3E9F2] bg-white p-1.5 text-[#4C5868] hover:bg-[#EEF3F9] disabled:opacity-30"
                >
                  <ArrowDown className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(edu.id)}
                  className="rounded-md border border-[#E3E9F2] bg-white p-1.5 text-[#697586] hover:bg-red-50 hover:text-red-600"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className={labelCls}>Degree</label>
                <input
                  className={inputCls}
                  value={edu.degree}
                  onChange={(e) => handleUpdate(edu.id, { degree: e.target.value })}
                />
              </div>
              <div>
                <label className={labelCls}>Specialization (Optional)</label>
                <input
                  className={inputCls}
                  value={edu.specialization ?? ''}
                  onChange={(e) => handleUpdate(edu.id, { specialization: e.target.value })}
                />
              </div>
              <div className="sm:col-span-2">
                <label className={labelCls}>Institution</label>
                <input
                  className={inputCls}
                  value={edu.institution}
                  onChange={(e) => handleUpdate(edu.id, { institution: e.target.value })}
                />
              </div>
              <div>
                <label className={labelCls}>Graduation Year</label>
                <input
                  className={inputCls}
                  value={edu.year}
                  onChange={(e) => handleUpdate(edu.id, { year: e.target.value })}
                />
              </div>
              <div>
                <label className={labelCls}>Result / Percentage</label>
                <input
                  className={inputCls}
                  value={edu.result}
                  onChange={(e) => handleUpdate(edu.id, { result: e.target.value })}
                />
              </div>
              <div className="sm:col-span-2">
                <label className={labelCls}>Institution Logo URL (Optional)</label>
                <input
                  className={inputCls}
                  placeholder="https://..."
                  value={edu.logoUrl ?? ''}
                  onChange={(e) => handleUpdate(edu.id, { logoUrl: e.target.value })}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ============================================================================
 * RESUME MANAGEMENT
 * ============================================================================ */
export function ResumeManager({
  draft,
  onChange,
  onNotify,
}: {
  draft: ProfileData;
  onChange: (next: NonNullable<ProfileData['resume']>) => void;
  onNotify: (type: 'success' | 'error', text: string) => void;
}) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);

  const resume = draft.resume ?? {
    url: '',
    path: '',
    displayName: `${draft.fullName} — HR Resume`,
    fileName: '',
    updatedAt: '',
  };

  const handleFileSelected = async (file: File | undefined) => {
    if (!file) return;
    setUploading(true);
    try {
      const uploaded = await uploadResumePdf(file);
      const oldPath = resume.path;
      onChange({
        ...resume,
        url: uploaded.url,
        path: uploaded.path,
        fileName: uploaded.fileName,
        updatedAt: new Date().toISOString(),
      });
      if (oldPath && oldPath !== uploaded.path) {
        void removeResumeFile(oldPath);
      }
      onNotify('success', 'Resume PDF uploaded. Click Save as Draft or Publish Changes.');
    } catch (err) {
      onNotify('error', err instanceof Error ? err.message : 'Resume upload failed.');
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = '';
    }
  };

  const handleRemove = () => {
    if (!window.confirm('Remove the current resume? You can cancel before publishing to restore.')) {
      return;
    }
    if (resume.path) void removeResumeFile(resume.path);
    onChange({
      ...resume,
      url: '',
      path: '',
      fileName: '',
      updatedAt: '',
    });
    onNotify('success', 'Resume removed from draft. Publish to update the live site.');
  };

  return (
    <section className="corporate-card rounded-2xl p-6 sm:p-8">
      <h2 className="font-heading text-xl font-bold text-[#142B49]">Resume Management</h2>
      <p className="mt-1 text-sm text-[#697586]">
        Upload a PDF resume to existing Supabase Storage or paste a direct public PDF URL.
      </p>

      <div className="mt-6 space-y-5">
        <div>
          <label className={labelCls}>Resume Display Name</label>
          <input
            className={inputCls}
            value={resume.displayName}
            onChange={(e) => onChange({ ...resume, displayName: e.target.value })}
          />
        </div>

        <div className="rounded-xl border border-[#D8E5F2] bg-[#F7F9FC] p-5">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#142B49] text-white">
                <FileText className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-bold text-[#142B49]">
                  {resume.fileName || (resume.url ? 'Linked PDF Resume' : 'No PDF Uploaded')}
                </p>
                <p className="text-xs text-[#697586]">
                  {resume.updatedAt
                    ? `Updated ${new Date(resume.updatedAt).toLocaleDateString()}`
                    : 'PDF format, max 5 MB'}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <input
                ref={fileRef}
                type="file"
                accept="application/pdf"
                className="hidden"
                onChange={(e) => void handleFileSelected(e.target.files?.[0])}
              />
              <button
                type="button"
                disabled={uploading}
                onClick={() => fileRef.current?.click()}
                className="inline-flex items-center gap-2 rounded-lg bg-[#142B49] px-4 py-2 text-xs font-semibold text-white hover:bg-[#203F63] disabled:opacity-50"
              >
                <Upload className="h-3.5 w-3.5" />
                {uploading ? 'Uploading...' : resume.url ? 'Replace PDF' : 'Upload PDF'}
              </button>
              {resume.url && (
                <>
                  <a
                    href={safeUrl(resume.url)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#CBD7E6] bg-white px-3.5 py-2 text-xs font-semibold text-[#142B49] hover:bg-[#EEF3F9]"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Preview
                  </a>
                  <button
                    type="button"
                    onClick={handleRemove}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2 text-xs font-semibold text-red-700 hover:bg-red-100"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Remove
                  </button>
                </>
              )}
            </div>
          </div>
        </div>

        <div>
          <label className={labelCls}>Or Paste Direct Public PDF URL</label>
          <input
            type="url"
            className={inputCls}
            placeholder="https://example.com/mahak-tripathi-resume.pdf"
            value={resume.url.startsWith('data:') ? '' : resume.url}
            onChange={(e) =>
              onChange({
                ...resume,
                url: e.target.value,
                fileName: resume.fileName || 'Mahak-Tripathi-Resume.pdf',
                updatedAt: e.target.value.trim() ? new Date().toISOString() : resume.updatedAt,
              })
            }
          />
          <p className="mt-1.5 text-xs text-[#697586]">
            Note: If your existing Supabase Storage bucket restricts MIME types to images only, use
            a public PDF link here or enable <code className="rounded bg-[#EEF3F9] px-1">application/pdf</code> in the <code className="rounded bg-[#EEF3F9] px-1">profile-media</code> bucket settings.
          </p>
        </div>
      </div>
    </section>
  );
}
