import { useCallback, useEffect, useState } from 'react';
import { hackathons as fallbackHackathons, internships as fallbackInternships, profileData as defaultProfile } from '../data/profile';
import { isSupabaseConfigured, supabase } from '../lib/supabase';

function sortFeaturedFirst(items) {
  return [...items].sort((a, b) => {
    const featDiff = Number(Boolean(b.featured)) - Number(Boolean(a.featured));
    if (featDiff !== 0) return featDiff;
    return (a.sortOrder ?? 0) - (b.sortOrder ?? 0);
  });
}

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
    isVisible: row.is_visible !== false,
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

function mapInternshipRow(row) {
  return {
    id: row.id,
    title: row.title || '',
    organization: row.organization || '',
    location: row.location || '',
    period: row.period || '',
    highlights: Array.isArray(row.highlights) ? row.highlights : [],
    featured: Boolean(row.featured),
    isVisible: row.is_visible !== false,
    sortOrder: row.sort_order ?? 0,
  };
}

function mapHackathonRow(row) {
  return {
    id: row.id,
    title: row.title || '',
    organization: row.organization || '',
    role: row.role || '',
    period: row.period || '',
    highlights: Array.isArray(row.highlights) ? row.highlights : [],
    featured: Boolean(row.featured),
    isVisible: row.is_visible !== false,
    sortOrder: row.sort_order ?? 0,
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
    featured: Boolean(row.featured),
    isVisible: row.is_visible !== false,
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
    featured: Boolean(row.featured),
    isVisible: row.is_visible !== false,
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
    featured: Boolean(row.featured),
    isVisible: row.is_visible !== false,
    sortOrder: row.sort_order ?? 0,
  };
}

function mergeProfile(row) {
  if (!row) return defaultProfile;
  return {
    ...defaultProfile,
    name: row.name || defaultProfile.name,
    initials: row.initials || defaultProfile.initials,
    role: row.role || defaultProfile.role,
    roles: Array.isArray(row.roles) && row.roles.length > 0 ? row.roles : defaultProfile.roles,
    heroIntro: row.hero_intro || defaultProfile.heroIntro,
    location: row.location || defaultProfile.location,
    email: row.email || defaultProfile.email,
    githubUrl: row.github_url ?? defaultProfile.githubUrl,
    linkedinUrl: row.linkedin_url ?? defaultProfile.linkedinUrl,
    leetcodeUrl: row.leetcode_url ?? defaultProfile.leetcodeUrl,
    codechefUrl: row.codechef_url ?? defaultProfile.codechefUrl,
    avatarUrl: row.avatar_url || defaultProfile.avatarUrl,
    avatarAlt: row.avatar_alt || `${row.name || defaultProfile.name} portrait`,
    resumeUrl: row.resume_url || defaultProfile.resumeUrl,
    availability: row.availability ?? defaultProfile.availability,
    heroSpec:
      row.hero_spec && typeof row.hero_spec === 'object'
        ? { ...defaultProfile.heroSpec, ...row.hero_spec }
        : defaultProfile.heroSpec,
    aboutParagraphs:
      Array.isArray(row.about_paragraphs) && row.about_paragraphs.length > 0
        ? row.about_paragraphs
        : defaultProfile.aboutParagraphs,
  };
}

/**
 * Fetches live portfolio content from Supabase:
 * Projects, Internships, Hackathons, Certifications, Achievements, Skills, and Profile.
 * Filters hidden items (`is_visible === false`) and orders featured entries first.
 */
export function usePortfolioData() {
  const [state, setState] = useState({
    profile: defaultProfile,
    projects: [],
    internships: fallbackInternships,
    hackathons: fallbackHackathons,
    certifications: [],
    achievements: [],
    skills: [],
    loading: Boolean(supabase),
    error: '',
  });

  const fetchAll = useCallback(async () => {
    if (!supabase) {
      setState({
        profile: defaultProfile,
        projects: [],
        internships: fallbackInternships,
        hackathons: fallbackHackathons,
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
      const [
        projectsRes,
        certsRes,
        achievementsRes,
        skillsRes,
        internshipsRes,
        hackathonsRes,
        profileRes,
      ] = await Promise.all([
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
        supabase
          .from('internships')
          .select('*')
          .order('sort_order', { ascending: true })
          .order('created_at', { ascending: false }),
        supabase
          .from('hackathons')
          .select('*')
          .order('sort_order', { ascending: true })
          .order('created_at', { ascending: false }),
        supabase.from('site_profile').select('*').eq('id', 'main').maybeSingle(),
      ]);

      const coreError =
        projectsRes.error || certsRes.error || achievementsRes.error || skillsRes.error;

      if (coreError) {
        throw new Error(coreError.message || 'Unable to load portfolio data from Supabase.');
      }

      const visibleProjects = sortFeaturedFirst(
        (projectsRes.data || []).map(mapProjectRow).filter((p) => p.isVisible),
      );
      const visibleCerts = sortFeaturedFirst(
        (certsRes.data || []).map(mapCertificationRow).filter((c) => c.isVisible),
      );
      const visibleAchievements = sortFeaturedFirst(
        (achievementsRes.data || []).map(mapAchievementRow).filter((a) => a.isVisible),
      );
      const visibleSkills = sortFeaturedFirst(
        (skillsRes.data || []).map(mapSkillRow).filter((s) => s.isVisible),
      );

      // Graceful fallback for new v2 tables if upgrade_v2.sql has not been run yet
      const visibleInternships = internshipsRes.error
        ? fallbackInternships
        : sortFeaturedFirst(
            (internshipsRes.data || []).map(mapInternshipRow).filter((i) => i.isVisible),
          );
      const visibleHackathons = hackathonsRes.error
        ? fallbackHackathons
        : sortFeaturedFirst(
            (hackathonsRes.data || []).map(mapHackathonRow).filter((h) => h.isVisible),
          );
      const liveProfile = profileRes.error ? defaultProfile : mergeProfile(profileRes.data);

      setState({
        profile: liveProfile,
        projects: visibleProjects,
        internships: visibleInternships,
        hackathons: visibleHackathons,
        certifications: visibleCerts,
        achievements: visibleAchievements,
        skills: visibleSkills,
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
