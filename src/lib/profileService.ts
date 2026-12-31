import { isSupabaseConfigured, PROFILE_MEDIA_BUCKET, supabase } from './supabase';
import { SEED_PROFILE } from './seedProfile';
import type { ProfileData } from '../types/profile';

const LOCAL_PUBLISHED_KEY = 'mt_portfolio_profile_published_v1';
const LOCAL_DRAFT_KEY = 'mt_portfolio_profile_draft_v1';

function mergeProfile(raw: Partial<ProfileData> | null | undefined): ProfileData {
  if (!raw) return structuredClone(SEED_PROFILE);
  return {
    ...SEED_PROFILE,
    ...raw,
    profilePhotoPosition: {
      ...SEED_PROFILE.profilePhotoPosition,
      ...(raw.profilePhotoPosition ?? {}),
    },
    socialLinks: Array.isArray(raw.socialLinks) ? raw.socialLinks : [],
    expertiseTags: Array.isArray(raw.expertiseTags) ? raw.expertiseTags : SEED_PROFILE.expertiseTags,
    careerInterests: Array.isArray(raw.careerInterests)
      ? raw.careerInterests
      : SEED_PROFILE.careerInterests,
    hero: {
      ...SEED_PROFILE.hero,
      ...(raw.hero ?? {}),
      heroPhotoPosition: {
        ...SEED_PROFILE.hero.heroPhotoPosition,
        ...(raw.hero?.heroPhotoPosition ?? {}),
      },
    },
    showPhonePublicly:
      typeof raw.showPhonePublicly === 'boolean'
        ? raw.showPhonePublicly
        : SEED_PROFILE.showPhonePublicly,
    experiences:
      Array.isArray(raw.experiences) && raw.experiences.length > 0
        ? raw.experiences
        : SEED_PROFILE.experiences,
    expertiseCategories:
      Array.isArray(raw.expertiseCategories) && raw.expertiseCategories.length > 0
        ? raw.expertiseCategories
        : SEED_PROFILE.expertiseCategories,
    skillCategories:
      Array.isArray(raw.skillCategories) && raw.skillCategories.length > 0
        ? raw.skillCategories
        : SEED_PROFILE.skillCategories,
    contributions:
      Array.isArray(raw.contributions) && raw.contributions.length > 0
        ? raw.contributions
        : SEED_PROFILE.contributions,
    education:
      Array.isArray(raw.education) && raw.education.length > 0
        ? raw.education
        : SEED_PROFILE.education,
    resume: {
      ...SEED_PROFILE.resume!,
      ...(raw.resume ?? {}),
    },
    seo: {
      ...SEED_PROFILE.seo!,
      ...(raw.seo ?? {}),
    },
  };
}

function readLocal(key: string): ProfileData | null {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return null;
    return mergeProfile(JSON.parse(raw) as Partial<ProfileData>);
  } catch {
    return null;
  }
}

function writeLocal(key: string, data: ProfileData) {
  try {
    window.localStorage.setItem(key, JSON.stringify(data));
  } catch {
    throw new Error(
      'Local browser storage is full. Please upload a smaller file or connect Supabase Storage for persistent cloud uploads.'
    );
  }
}

export async function fetchPublishedProfile(): Promise<{
  profile: ProfileData;
  updatedAt: string | null;
  source: 'supabase' | 'local';
}> {
  if (!isSupabaseConfigured || !supabase) {
    const local = readLocal(LOCAL_PUBLISHED_KEY);
    return {
      profile: local ?? structuredClone(SEED_PROFILE),
      updatedAt: null,
      source: 'local',
    };
  }

  const { data, error } = await supabase
    .from('site_profile')
    .select('data, updated_at')
    .eq('id', 'published')
    .maybeSingle();

  if (error) {
    throw new Error(`Failed to load profile from database: ${error.message}`);
  }

  return {
    profile: mergeProfile(data?.data as Partial<ProfileData> | undefined),
    updatedAt: data?.updated_at ?? null,
    source: 'supabase',
  };
}

export async function fetchDraftProfile(): Promise<{
  profile: ProfileData;
  updatedAt: string | null;
}> {
  if (!isSupabaseConfigured || !supabase) {
    const draft = readLocal(LOCAL_DRAFT_KEY) ?? readLocal(LOCAL_PUBLISHED_KEY);
    return {
      profile: draft ?? structuredClone(SEED_PROFILE),
      updatedAt: null,
    };
  }

  const { data, error } = await supabase
    .from('site_profile')
    .select('data, updated_at')
    .eq('id', 'draft')
    .maybeSingle();

  if (error) {
    throw new Error(`Failed to load draft profile: ${error.message}`);
  }

  if (!data) {
    const pub = await fetchPublishedProfile();
    return { profile: pub.profile, updatedAt: pub.updatedAt };
  }

  return {
    profile: mergeProfile(data.data as Partial<ProfileData>),
    updatedAt: data.updated_at ?? null,
  };
}

export async function saveDraftProfile(profile: ProfileData): Promise<{ updatedAt: string }> {
  const clean = mergeProfile(profile);

  if (!isSupabaseConfigured || !supabase) {
    writeLocal(LOCAL_DRAFT_KEY, clean);
    return { updatedAt: new Date().toISOString() };
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data, error } = await supabase
    .from('site_profile')
    .upsert(
      {
        id: 'draft',
        data: clean,
        updated_by: user?.id ?? null,
      },
      { onConflict: 'id' }
    )
    .select('updated_at')
    .single();

  if (error) {
    throw new Error(`Could not save draft: ${error.message}`);
  }

  return { updatedAt: data.updated_at };
}

export async function publishProfile(profile: ProfileData): Promise<{ updatedAt: string }> {
  const nowIso = new Date().toISOString();
  const clean = mergeProfile({ ...profile, lastPublishedAt: nowIso });

  if (!isSupabaseConfigured || !supabase) {
    writeLocal(LOCAL_PUBLISHED_KEY, clean);
    writeLocal(LOCAL_DRAFT_KEY, clean);
    return { updatedAt: nowIso };
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data, error } = await supabase
    .from('site_profile')
    .upsert(
      [
        { id: 'published', data: clean, updated_by: user?.id ?? null },
        { id: 'draft', data: clean, updated_by: user?.id ?? null },
      ],
      { onConflict: 'id' }
    )
    .select('id, updated_at');

  if (error) {
    throw new Error(`Could not publish profile: ${error.message}`);
  }

  const pubRow = data?.find((row) => row.id === 'published');
  return { updatedAt: pubRow?.updated_at ?? nowIso };
}

export async function uploadProfilePhoto(
  blob: Blob,
  kind: 'profile' | 'hero'
): Promise<{ url: string; path: string }> {
  if (!isSupabaseConfigured || !supabase) {
    // Convert to data URL for local preview mode
    const url = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result));
      reader.onerror = () => reject(new Error('Failed to read cropped image.'));
      reader.readAsDataURL(blob);
    });
    return { url, path: `local-${kind}-${Date.now()}` };
  }

  const filePath = `${kind}/${Date.now()}-${kind}.webp`;
  const { error: uploadError } = await supabase.storage
    .from(PROFILE_MEDIA_BUCKET)
    .upload(filePath, blob, {
      contentType: blob.type || 'image/webp',
      cacheControl: '31536000',
      upsert: false,
    });

  if (uploadError) {
    throw new Error(`Photo upload failed: ${uploadError.message}`);
  }

  const { data } = supabase.storage.from(PROFILE_MEDIA_BUCKET).getPublicUrl(filePath);
  return { url: data.publicUrl, path: filePath };
}

export async function removeProfilePhoto(storagePath: string): Promise<void> {
  if (!storagePath || storagePath.startsWith('local-')) return;
  if (!isSupabaseConfigured || !supabase) return;

  await supabase.storage.from(PROFILE_MEDIA_BUCKET).remove([storagePath]);
}

export async function uploadResumePdf(
  file: File
): Promise<{ url: string; path: string; fileName: string }> {
  if (file.type !== 'application/pdf') {
    throw new Error('Please upload a valid PDF document (.pdf).');
  }
  if (file.size > 5 * 1024 * 1024) {
    throw new Error('Please select a PDF file smaller than 5 MB.');
  }

  if (!isSupabaseConfigured || !supabase) {
    const url = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result));
      reader.onerror = () => reject(new Error('Failed to read PDF file.'));
      reader.readAsDataURL(file);
    });
    return { url, path: `local-resume-${Date.now()}`, fileName: file.name };
  }

  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '-').toLowerCase();
  const filePath = `resume/${Date.now()}-${safeName}`;
  const { error: uploadError } = await supabase.storage
    .from(PROFILE_MEDIA_BUCKET)
    .upload(filePath, file, {
      contentType: 'application/pdf',
      cacheControl: '3600',
      upsert: false,
    });

  if (uploadError) {
    throw new Error(
      `PDF upload failed (${uploadError.message}). If the existing Supabase Storage bucket only allows images, you can paste a public PDF URL below or allow 'application/pdf' in the profile-media bucket settings.`
    );
  }

  const { data } = supabase.storage.from(PROFILE_MEDIA_BUCKET).getPublicUrl(filePath);
  return { url: data.publicUrl, path: filePath, fileName: file.name };
}

export async function removeResumeFile(storagePath: string): Promise<void> {
  if (!storagePath || storagePath.startsWith('local-')) return;
  if (!isSupabaseConfigured || !supabase) return;

  await supabase.storage.from(PROFILE_MEDIA_BUCKET).remove([storagePath]);
}

export async function verifyIsAdmin(userId: string): Promise<boolean> {
  if (!isSupabaseConfigured || !supabase) return false;
  const { data, error } = await supabase
    .from('admin_users')
    .select('user_id')
    .eq('user_id', userId)
    .maybeSingle();
  if (error) return false;
  return Boolean(data);
}
