import { useEffect, useState } from 'react';
import {
  AlertCircle,
  ExternalLink,
  FileText,
  Image as ImageIcon,
  Loader2,
  Save,
  Upload,
} from 'lucide-react';
import { profileData as defaultProfile } from '../data/profile';
import { supabase } from '../lib/supabase';
import { sanitizeUrl } from '../utils/safeUrl';

const INPUT_CLASS =
  'w-full rounded-xl border border-[#E7E5E4] bg-[#FAF9F6] px-3.5 py-2 text-sm text-[#18181B] placeholder-[#71717A] transition-colors duration-200 focus:border-[#D97706] focus:bg-white focus:outline-none dark:border-[#2E2925] dark:bg-[#141210] dark:text-[#F5F1EA] dark:placeholder-[#78716C] dark:focus:border-[#F59E0B] dark:focus:bg-[#1C1917]';

const LABEL_CLASS =
  'mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#18181B] dark:text-[#D6D3D1]';

const STORAGE_BUCKET = 'portfolio-assets';

function sanitizeFileName(name) {
  return name.toLowerCase().replace(/[^a-z0-9.\-_]+/g, '-').slice(-60);
}

export function ProfileEditor({ onSaved }) {
  const [values, setValues] = useState({
    name: defaultProfile.name,
    initials: defaultProfile.initials,
    role: defaultProfile.role,
    rolesText: defaultProfile.roles.join('\n'),
    hero_intro: defaultProfile.heroIntro,
    availability: defaultProfile.availability,
    location: defaultProfile.location,
    email: defaultProfile.email,
    github_url: defaultProfile.githubUrl,
    linkedin_url: defaultProfile.linkedinUrl,
    leetcode_url: defaultProfile.leetcodeUrl || '',
    codechef_url: defaultProfile.codechefUrl || '',
    avatar_url: defaultProfile.avatarUrl,
    avatar_alt: defaultProfile.avatarAlt,
    resume_url: defaultProfile.resumeUrl,
    aboutText: defaultProfile.aboutParagraphs.join('\n\n'),
    spec_degree: defaultProfile.heroSpec.degree,
    spec_cgpa: defaultProfile.heroSpec.cgpa,
    spec_stack: defaultProfile.heroSpec.stack.join(', '),
    spec_exploring: defaultProfile.heroSpec.currentlyExploring,
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const [uploadingResume, setUploadingResume] = useState(false);
  const [error, setError] = useState('');
  const [tableMissing, setTableMissing] = useState(false);

  useEffect(() => {
    let active = true;
    async function loadProfile() {
      if (!supabase) return;
      setLoading(true);
      setError('');
      setTableMissing(false);
      try {
        const { data, error: fetchError } = await supabase
          .from('site_profile')
          .select('*')
          .eq('id', 'main')
          .maybeSingle();

        if (fetchError) {
          setTableMissing(true);
          throw new Error(fetchError.message);
        }

        if (data && active) {
          setValues({
            name: data.name || defaultProfile.name,
            initials: data.initials || defaultProfile.initials,
            role: data.role || defaultProfile.role,
            rolesText: Array.isArray(data.roles)
              ? data.roles.join('\n')
              : defaultProfile.roles.join('\n'),
            hero_intro: data.hero_intro || defaultProfile.heroIntro,
            availability: data.availability || defaultProfile.availability,
            location: data.location || defaultProfile.location,
            email: data.email || defaultProfile.email,
            github_url: data.github_url || '',
            linkedin_url: data.linkedin_url || '',
            leetcode_url: data.leetcode_url || '',
            codechef_url: data.codechef_url || '',
            avatar_url: data.avatar_url || defaultProfile.avatarUrl,
            avatar_alt: data.avatar_alt || defaultProfile.avatarAlt,
            resume_url: data.resume_url || defaultProfile.resumeUrl,
            aboutText: Array.isArray(data.about_paragraphs)
              ? data.about_paragraphs.join('\n\n')
              : defaultProfile.aboutParagraphs.join('\n\n'),
            spec_degree: data.hero_spec?.degree || defaultProfile.heroSpec.degree,
            spec_cgpa: data.hero_spec?.cgpa || defaultProfile.heroSpec.cgpa,
            spec_stack: Array.isArray(data.hero_spec?.stack)
              ? data.hero_spec.stack.join(', ')
              : defaultProfile.heroSpec.stack.join(', '),
            spec_exploring:
              data.hero_spec?.currentlyExploring || defaultProfile.heroSpec.currentlyExploring,
          });
        }
      } catch (err) {
        if (active) setError(err instanceof Error ? err.message : 'Unable to load profile.');
      } finally {
        if (active) setLoading(false);
      }
    }
    loadProfile();
    return () => {
      active = false;
    };
  }, []);

  const uploadToStorage = async (file, folder, maxBytes, allowedTypes, setUploading, field) => {
    if (!supabase || !file) return;
    setError('');

    if (!allowedTypes.includes(file.type)) {
      setError(`Unsupported file type (${file.type}). Allowed: ${allowedTypes.join(', ')}`);
      return;
    }
    if (file.size > maxBytes) {
      setError(`File is too large. Max allowed is ${Math.round(maxBytes / 1024 / 1024)} MB.`);
      return;
    }

    setUploading(true);
    try {
      const filePath = `${folder}/${Date.now()}-${sanitizeFileName(file.name)}`;
      const { error: uploadError } = await supabase.storage
        .from(STORAGE_BUCKET)
        .upload(filePath, file, {
          cacheControl: '3600',
          upsert: true,
          contentType: file.type,
        });

      if (uploadError) throw new Error(uploadError.message);

      const { data: pubData } = supabase.storage.from(STORAGE_BUCKET).getPublicUrl(filePath);
      if (!pubData?.publicUrl) {
        throw new Error('Uploaded, but could not retrieve public URL.');
      }

      setValues((v) => ({ ...v, [field]: pubData.publicUrl }));
    } catch (err) {
      setError(
        err instanceof Error
          ? `${err.message} (Make sure supabase/upgrade_v2.sql was run to create the portfolio-assets bucket.)`
          : 'Upload failed.',
      );
    } finally {
      setUploading(false);
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!supabase) return;
    setSaving(true);
    setError('');

    try {
      const payload = {
        id: 'main',
        name: values.name.trim(),
        initials: values.initials.trim() || 'CSC',
        role: values.role.trim(),
        roles: values.rolesText
          .split('\n')
          .map((s) => s.trim())
          .filter(Boolean),
        hero_intro: values.hero_intro.trim(),
        availability: values.availability.trim(),
        location: values.location.trim(),
        email: values.email.trim(),
        github_url: values.github_url.trim(),
        linkedin_url: values.linkedin_url.trim(),
        leetcode_url: values.leetcode_url.trim(),
        codechef_url: values.codechef_url.trim(),
        avatar_url: values.avatar_url.trim(),
        avatar_alt: values.avatar_alt.trim() || `${values.name.trim()} portrait`,
        resume_url: values.resume_url.trim(),
        about_paragraphs: values.aboutText
          .split(/\n{2,}/)
          .map((s) => s.trim())
          .filter(Boolean),
        hero_spec: {
          degree: values.spec_degree.trim(),
          cgpa: values.spec_cgpa.trim(),
          stack: values.spec_stack
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean),
          currentlyExploring: values.spec_exploring.trim(),
        },
      };

      const { data, error: upsertError } = await supabase
        .from('site_profile')
        .upsert(payload, { onConflict: 'id' })
        .select();

      if (upsertError) throw new Error(upsertError.message);
      if (!data || data.length === 0) {
        throw new Error('Save blocked by Row Level Security. Verify your admin email matches upgrade_v2.sql.');
      }

      onSaved?.('Profile Saved & Live!');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not save profile.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="h-72 animate-pulse rounded-2xl border border-[#E7E5E4] bg-white dark:border-[#2E2925] dark:bg-[#1C1917]" />
    );
  }

  const avatarPreview = sanitizeUrl(values.avatar_url);
  const resumePreview = sanitizeUrl(values.resume_url);

  return (
    <form onSubmit={handleSave} className="space-y-6">
      {tableMissing && (
        <div
          role="alert"
          className="rounded-2xl border border-dashed border-[#D97706]/50 bg-[#FEF3C7] p-5 text-xs leading-relaxed text-[#78350F] dark:border-[#F59E0B]/35 dark:bg-[#D97706]/15 dark:text-[#FCD34D]"
        >
          <strong>Run <code className="font-mono">supabase/upgrade_v2.sql</code> first</strong> to create the{' '}
          <code className="font-mono">site_profile</code> table and{' '}
          <code className="font-mono">portfolio-assets</code> storage bucket for Photo/Resume uploads.
        </div>
      )}

      {error && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-2xl border border-[#DC2626]/30 bg-[#FEF2F2] px-4 py-3 text-xs text-[#B91C1C] dark:border-[#F87171]/35 dark:bg-[#7F1D1D]/20 dark:text-[#FCA5A5]"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}

      {/* Photo & Resume Uploads */}
      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-[#E7E5E4] bg-white p-5 shadow-xs dark:border-[#2E2925] dark:bg-[#1C1917]">
          <h3 className="font-sans mb-3 flex items-center gap-2 text-sm font-bold text-[#18181B] dark:text-[#F5F1EA]">
            <ImageIcon className="h-4 w-4 text-[#D97706] dark:text-[#F59E0B]" aria-hidden="true" />
            Profile Photo
          </h3>
          <div className="flex items-center gap-4">
            <div className="h-20 w-20 shrink-0 overflow-hidden rounded-2xl border border-[#E7E5E4] bg-[#F5F1EA] dark:border-[#2E2925] dark:bg-[#24201C]">
              {avatarPreview && (
                <img src={avatarPreview} alt="Profile preview" className="h-full w-full object-cover" />
              )}
            </div>
            <div className="min-w-0 flex-1 space-y-2">
              <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#D97706] px-3.5 py-2 text-xs font-semibold text-white transition-colors duration-200 hover:bg-[#B45309]">
                {uploadingPhoto ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                ) : (
                  <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                {uploadingPhoto ? 'Uploading...' : 'Upload Photo'}
                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp,image/svg+xml"
                  className="sr-only"
                  disabled={uploadingPhoto || tableMissing}
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                      uploadToStorage(
                        file,
                        'avatar',
                        5 * 1024 * 1024,
                        ['image/png', 'image/jpeg', 'image/webp', 'image/svg+xml'],
                        setUploadingPhoto,
                        'avatar_url',
                      );
                    }
                    e.target.value = '';
                  }}
                />
              </label>
              <p className="text-[11px] text-[#71717A] dark:text-[#A8A29E]">
                PNG, JPG, WebP or SVG (max 5 MB). Remember to click <strong>Save &amp; Publish</strong>.
              </p>
            </div>
          </div>
          <input
            type="text"
            aria-label="Profile Photo URL"
            value={values.avatar_url}
            onChange={(e) => setValues((v) => ({ ...v, avatar_url: e.target.value }))}
            placeholder="images/avatar.svg or https://..."
            className={`${INPUT_CLASS} mt-3`}
          />
        </div>

        <div className="rounded-2xl border border-[#E7E5E4] bg-white p-5 shadow-xs dark:border-[#2E2925] dark:bg-[#1C1917]">
          <h3 className="font-sans mb-3 flex items-center gap-2 text-sm font-bold text-[#18181B] dark:text-[#F5F1EA]">
            <FileText className="h-4 w-4 text-[#18181B] dark:text-[#F5F1EA]" aria-hidden="true" />
            Resume PDF
          </h3>
          <div className="flex flex-wrap items-center gap-3">
            <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#18181B] px-3.5 py-2 text-xs font-semibold text-[#FAF9F6] transition-colors duration-200 hover:bg-[#27272A] dark:bg-[#D97706] dark:text-white dark:hover:bg-[#B45309]">
              {uploadingResume ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
              ) : (
                <Upload className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              {uploadingResume ? 'Uploading...' : 'Upload PDF'}
              <input
                type="file"
                accept="application/pdf"
                className="sr-only"
                disabled={uploadingResume || tableMissing}
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    uploadToStorage(
                      file,
                      'resume',
                      10 * 1024 * 1024,
                      ['application/pdf'],
                      setUploadingResume,
                      'resume_url',
                    );
                  }
                  e.target.value = '';
                }}
              />
            </label>

            {resumePreview && (
              <a
                href={resumePreview}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#E7E5E4] bg-white px-3 py-2 text-xs font-semibold text-[#18181B] transition-colors duration-200 hover:border-[#D97706] hover:bg-[#FEF3C7] hover:text-[#92400E] dark:border-[#2E2925] dark:bg-[#24201C] dark:text-[#F5F1EA] dark:hover:border-[#D97706] dark:hover:bg-[#292218]"
              >
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                Open Current PDF
              </a>
            )}
          </div>
          <p className="mt-2 text-[11px] text-[#71717A] dark:text-[#A8A29E]">
            PDF only (max 10 MB). Stored in Supabase Storage bucket <code className="font-mono">portfolio-assets</code>.
          </p>
          <input
            type="text"
            aria-label="Resume PDF URL"
            value={values.resume_url}
            onChange={(e) => setValues((v) => ({ ...v, resume_url: e.target.value }))}
            placeholder="resume.pdf or https://..."
            className={`${INPUT_CLASS} mt-3`}
          />
        </div>
      </div>

      {/* Identity & Links */}
      <div className="space-y-4 rounded-2xl border border-[#E7E5E4] bg-white p-6 shadow-xs dark:border-[#2E2925] dark:bg-[#1C1917]">
        <h3 className="font-sans text-sm font-bold text-[#18181B] dark:text-[#F5F1EA]">
          Identity, Bio &amp; Social Links
        </h3>

        <div className="grid gap-4 sm:grid-cols-4">
          <div className="sm:col-span-2">
            <label htmlFor="prof-name" className={LABEL_CLASS}>Name *</label>
            <input
              id="prof-name"
              type="text"
              required
              value={values.name}
              onChange={(e) => setValues((v) => ({ ...v, name: e.target.value }))}
              className={INPUT_CLASS}
            />
          </div>
          <div>
            <label htmlFor="prof-initials" className={LABEL_CLASS}>Initials</label>
            <input
              id="prof-initials"
              type="text"
              value={values.initials}
              onChange={(e) => setValues((v) => ({ ...v, initials: e.target.value }))}
              className={INPUT_CLASS}
            />
          </div>
          <div>
            <label htmlFor="prof-location" className={LABEL_CLASS}>Location</label>
            <input
              id="prof-location"
              type="text"
              value={values.location}
              onChange={(e) => setValues((v) => ({ ...v, location: e.target.value }))}
              className={INPUT_CLASS}
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="prof-role" className={LABEL_CLASS}>Title / Headline</label>
            <input
              id="prof-role"
              type="text"
              value={values.role}
              onChange={(e) => setValues((v) => ({ ...v, role: e.target.value }))}
              className={INPUT_CLASS}
            />
          </div>
          <div>
            <label htmlFor="prof-avail" className={LABEL_CLASS}>Availability Badge</label>
            <input
              id="prof-avail"
              type="text"
              value={values.availability}
              onChange={(e) => setValues((v) => ({ ...v, availability: e.target.value }))}
              className={INPUT_CLASS}
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="prof-hero" className={LABEL_CLASS}>Hero Intro</label>
            <textarea
              id="prof-hero"
              rows={3}
              value={values.hero_intro}
              onChange={(e) => setValues((v) => ({ ...v, hero_intro: e.target.value }))}
              className={INPUT_CLASS}
            />
          </div>
          <div>
            <label htmlFor="prof-roles" className={LABEL_CLASS}>Typing Effect Titles (one per line)</label>
            <textarea
              id="prof-roles"
              rows={3}
              value={values.rolesText}
              onChange={(e) => setValues((v) => ({ ...v, rolesText: e.target.value }))}
              className={INPUT_CLASS}
            />
          </div>
        </div>

        <div>
          <label htmlFor="prof-about" className={LABEL_CLASS}>
            About Bio Paragraphs (blank line between paragraphs)
          </label>
          <textarea
            id="prof-about"
            rows={5}
            value={values.aboutText}
            onChange={(e) => setValues((v) => ({ ...v, aboutText: e.target.value }))}
            className={INPUT_CLASS}
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <label htmlFor="prof-email" className={LABEL_CLASS}>Public Email</label>
            <input
              id="prof-email"
              type="email"
              value={values.email}
              onChange={(e) => setValues((v) => ({ ...v, email: e.target.value }))}
              className={INPUT_CLASS}
            />
          </div>
          <div>
            <label htmlFor="prof-github" className={LABEL_CLASS}>GitHub URL</label>
            <input
              id="prof-github"
              type="url"
              value={values.github_url}
              onChange={(e) => setValues((v) => ({ ...v, github_url: e.target.value }))}
              className={INPUT_CLASS}
            />
          </div>
          <div>
            <label htmlFor="prof-linkedin" className={LABEL_CLASS}>LinkedIn URL</label>
            <input
              id="prof-linkedin"
              type="url"
              value={values.linkedin_url}
              onChange={(e) => setValues((v) => ({ ...v, linkedin_url: e.target.value }))}
              className={INPUT_CLASS}
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="prof-leetcode" className={LABEL_CLASS}>LeetCode Profile URL</label>
            <input
              id="prof-leetcode"
              type="url"
              value={values.leetcode_url}
              onChange={(e) => setValues((v) => ({ ...v, leetcode_url: e.target.value }))}
              placeholder="https://leetcode.com/u/your-username/"
              className={INPUT_CLASS}
            />
          </div>
          <div>
            <label htmlFor="prof-codechef" className={LABEL_CLASS}>CodeChef Profile URL</label>
            <input
              id="prof-codechef"
              type="url"
              value={values.codechef_url}
              onChange={(e) => setValues((v) => ({ ...v, codechef_url: e.target.value }))}
              placeholder="https://www.codechef.com/users/your-username"
              className={INPUT_CLASS}
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <label htmlFor="prof-degree" className={LABEL_CLASS}>Hero Card: Degree</label>
            <input
              id="prof-degree"
              type="text"
              value={values.spec_degree}
              onChange={(e) => setValues((v) => ({ ...v, spec_degree: e.target.value }))}
              className={INPUT_CLASS}
            />
          </div>
          <div>
            <label htmlFor="prof-cgpa" className={LABEL_CLASS}>Hero Card: CGPA</label>
            <input
              id="prof-cgpa"
              type="text"
              value={values.spec_cgpa}
              onChange={(e) => setValues((v) => ({ ...v, spec_cgpa: e.target.value }))}
              className={INPUT_CLASS}
            />
          </div>
          <div>
            <label htmlFor="prof-stack" className={LABEL_CLASS}>Hero Card: Stack (comma)</label>
            <input
              id="prof-stack"
              type="text"
              value={values.spec_stack}
              onChange={(e) => setValues((v) => ({ ...v, spec_stack: e.target.value }))}
              className={INPUT_CLASS}
            />
          </div>
          <div>
            <label htmlFor="prof-exp" className={LABEL_CLASS}>Hero Card: Exploring</label>
            <input
              id="prof-exp"
              type="text"
              value={values.spec_exploring}
              onChange={(e) => setValues((v) => ({ ...v, spec_exploring: e.target.value }))}
              className={INPUT_CLASS}
            />
          </div>
        </div>

        <div className="flex justify-end border-t border-[#E7E5E4] pt-4 dark:border-[#2E2925]">
          <button
            type="submit"
            disabled={saving || tableMissing}
            className="inline-flex items-center gap-2 rounded-xl bg-[#D97706] px-6 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors duration-200 hover:bg-[#B45309] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {saving ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                Saving...
              </>
            ) : (
              <>
                <Save className="h-4 w-4" aria-hidden="true" />
                Save Profile &amp; Publish
              </>
            )}
          </button>
        </div>
      </div>
    </form>
  );
}
