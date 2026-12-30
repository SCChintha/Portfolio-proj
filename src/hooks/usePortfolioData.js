import { useCallback, useEffect, useState } from 'react';
import { isSupabaseConfigured, supabase } from '../lib/supabase';

function mapProjectRow(row) {
  return {
    id: row.id,
    title: row.title || '',
    category: row.category || 'Backend',
    description: row.description || '',
    thumbnail: row.thumbnail || '',
    thumbnailAlt: row.thumbnail_alt || `${row.title || 'Project'} preview`,
    tech: Array.isArray(row.tech) ? row.tech : [],
    liveUrl: row.live_url || '',
    githubUrl: row.github_url || '',
    featured: Boolean(row.featured),
    sortOrder: row.sort_order ?? 0,
    details: {
      problem: row.problem || '',
      solution: row.solution || '',
      features: Array.isArray(row.features) ? row.features : [],
      architecture: Array.isArray(row.architecture) ? row.architecture : [],
      outcome: row.outcome || '',
    },
  };
}

function mapCertificationRow(row) {
  return {
    id: row.id,
    title: row.title || '',
    issuer: row.issuer || '',
    date: row.date || '',
    credentialUrl: row.credential_url || '',
    imageUrl: row.image_url || '',
    category: row.category || 'Certification',
    sortOrder: row.sort_order ?? 0,
  };
}

function mapAchievementRow(row) {
  return {
    id: row.id,
    title: row.title || '',
    organization: row.organization || '',
    date: row.date || '',
    description: row.description || '',
    icon: row.icon || 'trophy',
    credentialUrl: row.credential_url || '',
    sortOrder: row.sort_order ?? 0,
  };
}

function mapSkillRow(row) {
  return {
    id: row.id,
    name: row.name || '',
    category: row.category || 'Tools',
    categorySubtitle: row.category_subtitle || '',
    icon: row.icon || 'code',
    sortOrder: row.sort_order ?? 0,
  };
}

/**
 * Fetches Projects, Certifications, Achievements, and Skills live from Supabase.
 * Zero hardcoded fallback arrays — displays loading skeletons while fetching and
 * clear error/setup states if Supabase is unavailable or unconfigured.
 */
export function usePortfolioData() {
  const [state, setState] = useState({
    projects: [],
    certifications: [],
    achievements: [],
    skills: [],
    loading: Boolean(supabase),
    error: '',
  });

  const fetchAll = useCallback(async () => {
    if (!supabase) {
      setState({
        projects: [],
        certifications: [],
        achievements: [],
        skills: [],
        loading: false,
        error: '',
      });
      return;
    }

    setState((prev) => ({ ...prev, loading: true, error: '' }));

    try {
      const [projectsRes, certsRes, achievementsRes, skillsRes] = await Promise.all([
        supabase
          .from('projects')
          .select('*')
          .order('sort_order', { ascending: true })
          .order('created_at', { ascending: false }),
        supabase
          .from('certifications')
          .select('*')
          .order('sort_order', { ascending: true })
          .order('created_at', { ascending: false }),
        supabase
          .from('achievements')
          .select('*')
          .order('sort_order', { ascending: true })
          .order('created_at', { ascending: false }),
        supabase
          .from('skills')
          .select('*')
          .order('sort_order', { ascending: true })
          .order('created_at', { ascending: true }),
      ]);

      const firstError =
        projectsRes.error || certsRes.error || achievementsRes.error || skillsRes.error;

      if (firstError) {
        throw new Error(firstError.message || 'Unable to load portfolio data from Supabase.');
      }

      setState({
        projects: (projectsRes.data || []).map(mapProjectRow),
        certifications: (certsRes.data || []).map(mapCertificationRow),
        achievements: (achievementsRes.data || []).map(mapAchievementRow),
        skills: (skillsRes.data || []).map(mapSkillRow),
        loading: false,
        error: '',
      });
    } catch (err) {
      setState((prev) => ({
        ...prev,
        loading: false,
        error:
          err instanceof Error
            ? err.message
            : 'Failed to connect to Supabase. Please retry in a moment.',
      }));
    }
  }, []);

  useEffect(() => {
    fetchAll();
  }, [fetchAll]);

  return {
    ...state,
    isConfigured: isSupabaseConfigured && Boolean(supabase),
    refetch: fetchAll,
  };
}
