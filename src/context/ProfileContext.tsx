import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react';
import { fetchPublishedProfile } from '../lib/profileService';
import { SEED_PROFILE } from '../lib/seedProfile';
import type { ProfileData } from '../types/profile';

interface ProfileContextValue {
  profile: ProfileData;
  loading: boolean;
  error: string | null;
  source: 'supabase' | 'local';
  updatedAt: string | null;
  refreshProfile: () => Promise<void>;
  setLiveProfile: (next: ProfileData) => void;
}

const ProfileContext = createContext<ProfileContextValue>({
  profile: SEED_PROFILE,
  loading: true,
  error: null,
  source: 'local',
  updatedAt: null,
  refreshProfile: async () => {},
  setLiveProfile: () => {},
});

export function ProfileProvider({ children }: { children: ReactNode }) {
  const [profile, setProfile] = useState<ProfileData>(SEED_PROFILE);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [source, setSource] = useState<'supabase' | 'local'>('local');
  const [updatedAt, setUpdatedAt] = useState<string | null>(null);

  const refreshProfile = useCallback(async () => {
    try {
      setError(null);
      const res = await fetchPublishedProfile();
      setProfile(res.profile);
      setSource(res.source);
      setUpdatedAt(res.updatedAt);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load profile data.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refreshProfile();
  }, [refreshProfile]);

  useEffect(() => {
    if (profile.fullName) {
      document.title = `${profile.fullName} | ${profile.professionalHeadline || profile.designation}`;
    }
  }, [profile.fullName, profile.professionalHeadline, profile.designation]);

  return (
    <ProfileContext.Provider
      value={{
        profile,
        loading,
        error,
        source,
        updatedAt,
        refreshProfile,
        setLiveProfile: setProfile,
      }}
    >
      {children}
    </ProfileContext.Provider>
  );
}

export function useProfile() {
  return useContext(ProfileContext);
}
