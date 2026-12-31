import { useState } from 'react';
import { ChevronDown, ChevronUp, Loader2, Save, Star, X } from 'lucide-react';
import {
  ACHIEVEMENT_ICON_OPTIONS,
  DynamicIcon,
  SKILL_ICON_OPTIONS,
} from '../components/DynamicIcon';

const INPUT_CLASS =
  'w-full rounded-xl border border-[#E7E5E4] bg-[#FAF9F6] px-3.5 py-2 text-sm text-[#18181B] placeholder-[#71717A] transition-colors duration-200 focus:border-[#D97706] focus:bg-white focus:outline-none dark:border-[#2E2925] dark:bg-[#141210] dark:text-[#F5F1EA] dark:placeholder-[#78716C] dark:focus:border-[#F59E0B] dark:focus:bg-[#1C1917]';

const LABEL_CLASS =
  'mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#18181B] dark:text-[#D6D3D1]';

const SKILL_CATEGORY_PRESETS = [
  { name: 'Languages', subtitle: 'Core programming & query languages' },
  { name: 'Backend & AI Engineering', subtitle: 'APIs, microservices, persistence & Spring AI' },
  { name: 'Frontend', subtitle: 'Modern responsive web interfaces' },
  { name: 'Cloud / DevOps', subtitle: 'Cloud platforms, containers & CI/CD' },
  { name: 'Databases & Tools', subtitle: 'Data stores, vector search & dev workflow' },
];

function VisibilityFeaturedRow({ featured, isVisible, onChangeFeatured, onChangeVisible }) {
  return (
    <div className="flex flex-wrap items-center gap-5 rounded-xl border border-[#E7E5E4] bg-[#F5F1EA] px-4 py-3 dark:border-[#2E2925] dark:bg-[#141210]">
      <label className="flex cursor-pointer items-center gap-2 text-xs font-semibold text-[#18181B] dark:text-[#F5F1EA]">
        <input
          type="checkbox"
          checked={featured}
          onChange={(e) => onChangeFeatured(e.target.checked)}
          className="h-4 w-4 rounded border-[#D6D3D1] accent-[#D97706]"
        />
        <Star className="h-3.5 w-3.5 text-[#D97706] dark:text-[#F59E0B]" aria-hidden="true" />
        Featured (displays first)
      </label>

      <label className="flex cursor-pointer items-center gap-2 text-xs font-semibold text-[#18181B] dark:text-[#F5F1EA]">
        <input
          type="checkbox"
          checked={isVisible}
          onChange={(e) => onChangeVisible(e.target.checked)}
          className="h-4 w-4 rounded border-[#D6D3D1] accent-[#18181B] dark:accent-[#D97706]"
        />
        Show on live site (uncheck to hide)
      </label>
    </div>
  );
}

function FormActions({ saving, isEditing, onCancel }) {
  return (
    <div className="flex flex-wrap items-center justify-end gap-3 border-t border-[#E7E5E4] pt-4 dark:border-[#2E2925]">
      <button
        type="button"
        onClick={onCancel}
        disabled={saving}
        className="inline-flex items-center gap-1.5 rounded-xl border border-[#E7E5E4] bg-white px-4 py-2 text-xs font-semibold text-[#18181B] transition-colors duration-200 hover:border-[#D97706] hover:bg-[#FEF3C7] hover:text-[#92400E] disabled:opacity-60 dark:border-[#2E2925] dark:bg-[#24201C] dark:text-[#F5F1EA] dark:hover:border-[#D97706] dark:hover:bg-[#292218]"
      >
        <X className="h-3.5 w-3.5" aria-hidden="true" />
        Cancel
      </button>

      <button
        type="submit"
        disabled={saving}
        className="inline-flex items-center gap-1.5 rounded-xl bg-[#D97706] px-5 py-2 text-xs font-semibold text-white shadow-xs transition-colors duration-200 hover:bg-[#B45309] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {saving ? (
          <>
            <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
            Saving...
          </>
        ) : (
          <>
            <Save className="h-3.5 w-3.5" aria-hidden="true" />
            {isEditing ? 'Update & Publish' : 'Save & Publish'}
          </>
        )}
      </button>
    </div>
  );
}

/**
 * Internship Form: Title, Organization, Location, Period, Highlights, Featured, Visible, Sort Order
 */
export function InternshipForm({ initialData, saving, onSave, onCancel }) {
  const [values, setValues] = useState({
    title: initialData?.title || '',
    organization: initialData?.organization || '',
    location: initialData?.location || '',
    period: initialData?.period || '',
    highlightsText: Array.isArray(initialData?.highlights)
      ? initialData.highlights.join('\n')
      : '',
    featured: Boolean(initialData?.featured),
    is_visible: initialData?.is_visible !== false,
    sort_order: initialData?.sort_order ?? 0,
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      title: values.title.trim(),
      organization: values.organization.trim(),
      location: values.location.trim(),
      period: values.period.trim(),
      highlights: values.highlightsText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      featured: Boolean(values.featured),
      is_visible: Boolean(values.is_visible),
      sort_order: Number(values.sort_order) || 0,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="int-title" className={LABEL_CLASS}>
            Role / Title <span className="text-[#B91C1C] dark:text-[#F87171]">*</span>
          </label>
          <input
            id="int-title"
            type="text"
            required
            value={values.title}
            onChange={(e) => setValues((v) => ({ ...v, title: e.target.value }))}
            placeholder="Backend Engineering Intern"
            className={INPUT_CLASS}
          />
        </div>
        <div>
          <label htmlFor="int-org" className={LABEL_CLASS}>
            Company / Organization <span className="text-[#B91C1C] dark:text-[#F87171]">*</span>
          </label>
          <input
            id="int-org"
            type="text"
            required
            value={values.organization}
            onChange={(e) => setValues((v) => ({ ...v, organization: e.target.value }))}
            placeholder="Acme Cloud Systems"
            className={INPUT_CLASS}
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label htmlFor="int-location" className={LABEL_CLASS}>
            Location
          </label>
          <input
            id="int-location"
            type="text"
            value={values.location}
            onChange={(e) => setValues((v) => ({ ...v, location: e.target.value }))}
            placeholder="Remote / Hyderabad, India"
            className={INPUT_CLASS}
          />
        </div>
        <div>
          <label htmlFor="int-period" className={LABEL_CLASS}>
            Period
          </label>
          <input
            id="int-period"
            type="text"
            value={values.period}
            onChange={(e) => setValues((v) => ({ ...v, period: e.target.value }))}
            placeholder="May 2027 – Jul 2027"
            className={INPUT_CLASS}
          />
        </div>
        <div>
          <label htmlFor="int-order" className={LABEL_CLASS}>
            Sort Order
          </label>
          <input
            id="int-order"
            type="number"
            value={values.sort_order}
            onChange={(e) => setValues((v) => ({ ...v, sort_order: e.target.value }))}
            className={INPUT_CLASS}
          />
        </div>
      </div>

      <div>
        <label htmlFor="int-highlights" className={LABEL_CLASS}>
          Highlights / Bullet Points (one per line)
        </label>
        <textarea
          id="int-highlights"
          rows={3}
          value={values.highlightsText}
          onChange={(e) => setValues((v) => ({ ...v, highlightsText: e.target.value }))}
          placeholder={'Built REST APIs in Spring Boot\nReduced query latency by 30%'}
          className={INPUT_CLASS}
        />
      </div>

      <VisibilityFeaturedRow
        featured={values.featured}
        isVisible={values.is_visible}
        onChangeFeatured={(v) => setValues((prev) => ({ ...prev, featured: v }))}
        onChangeVisible={(v) => setValues((prev) => ({ ...prev, is_visible: v }))}
      />

      <FormActions saving={saving} isEditing={Boolean(initialData)} onCancel={onCancel} />
    </form>
  );
}

/**
 * Hackathon Form: Title, Organization, Role, Period, Highlights, Featured, Visible, Sort Order
 */
export function HackathonForm({ initialData, saving, onSave, onCancel }) {
  const [values, setValues] = useState({
    title: initialData?.title || '',
    organization: initialData?.organization || '',
    role: initialData?.role || '',
    period: initialData?.period || '',
    highlightsText: Array.isArray(initialData?.highlights)
      ? initialData.highlights.join('\n')
      : '',
    featured: Boolean(initialData?.featured),
    is_visible: initialData?.is_visible !== false,
    sort_order: initialData?.sort_order ?? 0,
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      title: values.title.trim(),
      organization: values.organization.trim(),
      role: values.role.trim(),
      period: values.period.trim(),
      highlights: values.highlightsText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      featured: Boolean(values.featured),
      is_visible: Boolean(values.is_visible),
      sort_order: Number(values.sort_order) || 0,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="hack-title" className={LABEL_CLASS}>
            Hackathon Title <span className="text-[#B91C1C] dark:text-[#F87171]">*</span>
          </label>
          <input
            id="hack-title"
            type="text"
            required
            value={values.title}
            onChange={(e) => setValues((v) => ({ ...v, title: e.target.value }))}
            placeholder="Smart India Hackathon (SIH)"
            className={INPUT_CLASS}
          />
        </div>
        <div>
          <label htmlFor="hack-org" className={LABEL_CLASS}>
            Organization / Event <span className="text-[#B91C1C] dark:text-[#F87171]">*</span>
          </label>
          <input
            id="hack-org"
            type="text"
            required
            value={values.organization}
            onChange={(e) => setValues((v) => ({ ...v, organization: e.target.value }))}
            placeholder="K L University (KLEF)"
            className={INPUT_CLASS}
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label htmlFor="hack-role" className={LABEL_CLASS}>
            Role / Achievement Badge
          </label>
          <input
            id="hack-role"
            type="text"
            value={values.role}
            onChange={(e) => setValues((v) => ({ ...v, role: e.target.value }))}
            placeholder="Team Lead & Backend Developer"
            className={INPUT_CLASS}
          />
        </div>
        <div>
          <label htmlFor="hack-period" className={LABEL_CLASS}>
            Problem ID / Date
          </label>
          <input
            id="hack-period"
            type="text"
            value={values.period}
            onChange={(e) => setValues((v) => ({ ...v, period: e.target.value }))}
            placeholder="SIH26101 / Dec 2026"
            className={INPUT_CLASS}
          />
        </div>
        <div>
          <label htmlFor="hack-order" className={LABEL_CLASS}>
            Sort Order
          </label>
          <input
            id="hack-order"
            type="number"
            value={values.sort_order}
            onChange={(e) => setValues((v) => ({ ...v, sort_order: e.target.value }))}
            className={INPUT_CLASS}
          />
        </div>
      </div>

      <div>
        <label htmlFor="hack-highlights" className={LABEL_CLASS}>
          Highlights / Bullet Points (one per line)
        </label>
        <textarea
          id="hack-highlights"
          rows={3}
          value={values.highlightsText}
          onChange={(e) => setValues((v) => ({ ...v, highlightsText: e.target.value }))}
          placeholder={'Designed layered Spring Boot APIs\nCoordinated a 6-member team'}
          className={INPUT_CLASS}
        />
      </div>

      <VisibilityFeaturedRow
        featured={values.featured}
        isVisible={values.is_visible}
        onChangeFeatured={(v) => setValues((prev) => ({ ...prev, featured: v }))}
        onChangeVisible={(v) => setValues((prev) => ({ ...prev, is_visible: v }))}
      />

      <FormActions saving={saving} isEditing={Boolean(initialData)} onCancel={onCancel} />
    </form>
  );
}

/**
 * Certification Form
 */
export function CertificationForm({ initialData, saving, onSave, onCancel }) {
  const [values, setValues] = useState({
    title: initialData?.title || '',
    issuer: initialData?.issuer || '',
    date: initialData?.date || '',
    credential_url: initialData?.credential_url || '',
    image_url: initialData?.image_url || '',
    category: initialData?.category || 'Cloud',
    featured: Boolean(initialData?.featured),
    is_visible: initialData?.is_visible !== false,
    sort_order: initialData?.sort_order ?? 0,
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      title: values.title.trim(),
      issuer: values.issuer.trim(),
      date: values.date.trim(),
      credential_url: values.credential_url.trim(),
      image_url: values.image_url.trim(),
      category: values.category.trim() || 'Certification',
      featured: Boolean(values.featured),
      is_visible: Boolean(values.is_visible),
      sort_order: Number(values.sort_order) || 0,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="cert-title" className={LABEL_CLASS}>
            Title <span className="text-[#B91C1C] dark:text-[#F87171]">*</span>
          </label>
          <input
            id="cert-title"
            type="text"
            required
            value={values.title}
            onChange={(e) => setValues((v) => ({ ...v, title: e.target.value }))}
            placeholder="AWS Certified Cloud Practitioner"
            className={INPUT_CLASS}
          />
        </div>

        <div>
          <label htmlFor="cert-issuer" className={LABEL_CLASS}>
            Issuer <span className="text-[#B91C1C] dark:text-[#F87171]">*</span>
          </label>
          <input
            id="cert-issuer"
            type="text"
            required
            value={values.issuer}
            onChange={(e) => setValues((v) => ({ ...v, issuer: e.target.value }))}
            placeholder="Amazon Web Services"
            className={INPUT_CLASS}
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label htmlFor="cert-date" className={LABEL_CLASS}>
            Date
          </label>
          <input
            id="cert-date"
            type="text"
            value={values.date}
            onChange={(e) => setValues((v) => ({ ...v, date: e.target.value }))}
            placeholder="Dec 2026"
            className={INPUT_CLASS}
          />
        </div>

        <div>
          <label htmlFor="cert-category" className={LABEL_CLASS}>
            Category
          </label>
          <input
            id="cert-category"
            type="text"
            list="cert-category-options"
            value={values.category}
            onChange={(e) => setValues((v) => ({ ...v, category: e.target.value }))}
            placeholder="Cloud"
            className={INPUT_CLASS}
          />
          <datalist id="cert-category-options">
            <option value="Cloud" />
            <option value="Backend" />
            <option value="Java & Spring" />
            <option value="DevOps" />
            <option value="AI / GenAI" />
            <option value="Web Development" />
            <option value="Certification" />
          </datalist>
        </div>

        <div>
          <label htmlFor="cert-order" className={LABEL_CLASS}>
            Sort Order
          </label>
          <input
            id="cert-order"
            type="number"
            value={values.sort_order}
            onChange={(e) => setValues((v) => ({ ...v, sort_order: e.target.value }))}
            className={INPUT_CLASS}
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="cert-url" className={LABEL_CLASS}>
            Credential URL
          </label>
          <input
            id="cert-url"
            type="url"
            value={values.credential_url}
            onChange={(e) => setValues((v) => ({ ...v, credential_url: e.target.value }))}
            placeholder="https://www.credly.com/badges/..."
            className={INPUT_CLASS}
          />
        </div>

        <div>
          <label htmlFor="cert-image" className={LABEL_CLASS}>
            Image URL (Optional)
          </label>
          <input
            id="cert-image"
            type="text"
            value={values.image_url}
            onChange={(e) => setValues((v) => ({ ...v, image_url: e.target.value }))}
            placeholder="https://... or images/cert.png"
            className={INPUT_CLASS}
          />
        </div>
      </div>

      <VisibilityFeaturedRow
        featured={values.featured}
        isVisible={values.is_visible}
        onChangeFeatured={(v) => setValues((prev) => ({ ...prev, featured: v }))}
        onChangeVisible={(v) => setValues((prev) => ({ ...prev, is_visible: v }))}
      />

      <FormActions saving={saving} isEditing={Boolean(initialData)} onCancel={onCancel} />
    </form>
  );
}

/**
 * Achievement Form
 */
export function AchievementForm({ initialData, saving, onSave, onCancel }) {
  const [values, setValues] = useState({
    title: initialData?.title || '',
    organization: initialData?.organization || '',
    date: initialData?.date || '',
    description: initialData?.description || '',
    icon: initialData?.icon || 'trophy',
    credential_url: initialData?.credential_url || '',
    featured: Boolean(initialData?.featured),
    is_visible: initialData?.is_visible !== false,
    sort_order: initialData?.sort_order ?? 0,
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      title: values.title.trim(),
      organization: values.organization.trim(),
      date: values.date.trim(),
      description: values.description.trim(),
      icon: values.icon || 'trophy',
      credential_url: values.credential_url.trim(),
      featured: Boolean(values.featured),
      is_visible: Boolean(values.is_visible),
      sort_order: Number(values.sort_order) || 0,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="ach-title" className={LABEL_CLASS}>
            Title <span className="text-[#B91C1C] dark:text-[#F87171]">*</span>
          </label>
          <input
            id="ach-title"
            type="text"
            required
            value={values.title}
            onChange={(e) => setValues((v) => ({ ...v, title: e.target.value }))}
            placeholder="300+ Problems Solved on LeetCode"
            className={INPUT_CLASS}
          />
        </div>

        <div>
          <label htmlFor="ach-org" className={LABEL_CLASS}>
            Organization <span className="text-[#B91C1C] dark:text-[#F87171]">*</span>
          </label>
          <input
            id="ach-org"
            type="text"
            required
            value={values.organization}
            onChange={(e) => setValues((v) => ({ ...v, organization: e.target.value }))}
            placeholder="LeetCode"
            className={INPUT_CLASS}
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label htmlFor="ach-date" className={LABEL_CLASS}>
            Date
          </label>
          <input
            id="ach-date"
            type="text"
            value={values.date}
            onChange={(e) => setValues((v) => ({ ...v, date: e.target.value }))}
            placeholder="2026"
            className={INPUT_CLASS}
          />
        </div>

        <div>
          <label htmlFor="ach-icon" className={LABEL_CLASS}>
            Icon
          </label>
          <div className="flex items-center gap-2">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#E7E5E4] bg-[#F5F1EA] dark:border-[#2E2925] dark:bg-[#24201C]">
              <DynamicIcon
                name={values.icon}
                className="h-4 w-4 text-[#D97706] dark:text-[#F59E0B]"
              />
            </span>
            <select
              id="ach-icon"
              value={values.icon}
              onChange={(e) => setValues((v) => ({ ...v, icon: e.target.value }))}
              className={INPUT_CLASS}
            >
              {ACHIEVEMENT_ICON_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="ach-order" className={LABEL_CLASS}>
            Sort Order
          </label>
          <input
            id="ach-order"
            type="number"
            value={values.sort_order}
            onChange={(e) => setValues((v) => ({ ...v, sort_order: e.target.value }))}
            className={INPUT_CLASS}
          />
        </div>
      </div>

      <div>
        <label htmlFor="ach-desc" className={LABEL_CLASS}>
          Description <span className="text-[#B91C1C] dark:text-[#F87171]">*</span>
        </label>
        <textarea
          id="ach-desc"
          rows={3}
          required
          value={values.description}
          onChange={(e) => setValues((v) => ({ ...v, description: e.target.value }))}
          placeholder="Concise summary of the achievement or milestone..."
          className={INPUT_CLASS}
        />
      </div>

      <div>
        <label htmlFor="ach-url" className={LABEL_CLASS}>
          Profile / Link URL (Optional)
        </label>
        <input
          id="ach-url"
          type="url"
          value={values.credential_url}
          onChange={(e) => setValues((v) => ({ ...v, credential_url: e.target.value }))}
          placeholder="https://leetcode.com/..."
          className={INPUT_CLASS}
        />
      </div>

      <VisibilityFeaturedRow
        featured={values.featured}
        isVisible={values.is_visible}
        onChangeFeatured={(v) => setValues((prev) => ({ ...prev, featured: v }))}
        onChangeVisible={(v) => setValues((prev) => ({ ...prev, is_visible: v }))}
      />

      <FormActions saving={saving} isEditing={Boolean(initialData)} onCancel={onCancel} />
    </form>
  );
}

/**
 * Project Form
 */
export function ProjectForm({ initialData, saving, onSave, onCancel }) {
  const [showDetails, setShowDetails] = useState(
    Boolean(
      initialData?.problem ||
        initialData?.solution ||
        initialData?.features?.length ||
        initialData?.architecture?.length ||
        initialData?.outcome,
    ),
  );

  const [values, setValues] = useState({
    title: initialData?.title || '',
    category: initialData?.category || 'Backend',
    description: initialData?.description || '',
    techText: Array.isArray(initialData?.tech) ? initialData.tech.join(', ') : '',
    thumbnail: initialData?.thumbnail || '',
    thumbnail_alt: initialData?.thumbnail_alt || '',
    live_url: initialData?.live_url || '',
    github_url: initialData?.github_url || '',
    featured: Boolean(initialData?.featured),
    is_visible: initialData?.is_visible !== false,
    problem: initialData?.problem || '',
    solution: initialData?.solution || '',
    featuresText: Array.isArray(initialData?.features) ? initialData.features.join('\n') : '',
    architectureText: Array.isArray(initialData?.architecture)
      ? initialData.architecture.join('\n')
      : '',
    outcome: initialData?.outcome || '',
    sort_order: initialData?.sort_order ?? 0,
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      title: values.title.trim(),
      category: values.category.trim() || 'Backend',
      description: values.description.trim(),
      tech: values.techText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      thumbnail: values.thumbnail.trim(),
      thumbnail_alt: values.thumbnail_alt.trim(),
      live_url: values.live_url.trim(),
      github_url: values.github_url.trim(),
      featured: Boolean(values.featured),
      is_visible: Boolean(values.is_visible),
      problem: values.problem.trim(),
      solution: values.solution.trim(),
      features: values.featuresText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      architecture: values.architectureText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      outcome: values.outcome.trim(),
      sort_order: Number(values.sort_order) || 0,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="sm:col-span-2">
          <label htmlFor="proj-title" className={LABEL_CLASS}>
            Title <span className="text-[#B91C1C] dark:text-[#F87171]">*</span>
          </label>
          <input
            id="proj-title"
            type="text"
            required
            value={values.title}
            onChange={(e) => setValues((v) => ({ ...v, title: e.target.value }))}
            placeholder="Microservices Order Engine"
            className={INPUT_CLASS}
          />
        </div>

        <div>
          <label htmlFor="proj-category" className={LABEL_CLASS}>
            Category
          </label>
          <input
            id="proj-category"
            type="text"
            list="proj-category-options"
            value={values.category}
            onChange={(e) => setValues((v) => ({ ...v, category: e.target.value }))}
            className={INPUT_CLASS}
          />
          <datalist id="proj-category-options">
            <option value="Backend" />
            <option value="Web" />
            <option value="Cloud/DevOps" />
            <option value="AI/ML" />
          </datalist>
        </div>
      </div>

      <div>
        <label htmlFor="proj-desc" className={LABEL_CLASS}>
          Short Description <span className="text-[#B91C1C] dark:text-[#F87171]">*</span>
        </label>
        <textarea
          id="proj-desc"
          rows={2}
          required
          value={values.description}
          onChange={(e) => setValues((v) => ({ ...v, description: e.target.value }))}
          placeholder="1-2 line summary shown on the project card..."
          className={INPUT_CLASS}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="proj-tech" className={LABEL_CLASS}>
            Tech Stack (comma separated)
          </label>
          <input
            id="proj-tech"
            type="text"
            value={values.techText}
            onChange={(e) => setValues((v) => ({ ...v, techText: e.target.value }))}
            placeholder="Java, Spring Boot, PostgreSQL, Docker"
            className={INPUT_CLASS}
          />
        </div>

        <div>
          <label htmlFor="proj-order" className={LABEL_CLASS}>
            Sort Order
          </label>
          <input
            id="proj-order"
            type="number"
            value={values.sort_order}
            onChange={(e) => setValues((v) => ({ ...v, sort_order: e.target.value }))}
            className={INPUT_CLASS}
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="proj-github" className={LABEL_CLASS}>
            GitHub URL
          </label>
          <input
            id="proj-github"
            type="url"
            value={values.github_url}
            onChange={(e) => setValues((v) => ({ ...v, github_url: e.target.value }))}
            placeholder="https://github.com/SCChintha/..."
            className={INPUT_CLASS}
          />
        </div>

        <div>
          <label htmlFor="proj-live" className={LABEL_CLASS}>
            Live Demo URL (Optional)
          </label>
          <input
            id="proj-live"
            type="url"
            value={values.live_url}
            onChange={(e) => setValues((v) => ({ ...v, live_url: e.target.value }))}
            placeholder="https://..."
            className={INPUT_CLASS}
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="proj-thumb" className={LABEL_CLASS}>
            Thumbnail URL or public path
          </label>
          <input
            id="proj-thumb"
            type="text"
            value={values.thumbnail}
            onChange={(e) => setValues((v) => ({ ...v, thumbnail: e.target.value }))}
            placeholder="images/projects/sih26101.svg or https://..."
            className={INPUT_CLASS}
          />
        </div>

        <div>
          <label htmlFor="proj-thumb-alt" className={LABEL_CLASS}>
            Thumbnail Alt Text
          </label>
          <input
            id="proj-thumb-alt"
            type="text"
            value={values.thumbnail_alt}
            onChange={(e) => setValues((v) => ({ ...v, thumbnail_alt: e.target.value }))}
            placeholder="Architecture diagram preview"
            className={INPUT_CLASS}
          />
        </div>
      </div>

      {/* Expandable Case Study Modal Details */}
      <div className="rounded-xl border border-[#E7E5E4] bg-[#F5F1EA] p-4 dark:border-[#2E2925] dark:bg-[#141210]">
        <button
          type="button"
          onClick={() => setShowDetails((prev) => !prev)}
          className="flex w-full items-center justify-between text-left text-xs font-bold uppercase tracking-wider text-[#18181B] dark:text-[#F5F1EA]"
        >
          <span>Case Study Modal Details (Optional)</span>
          {showDetails ? (
            <ChevronUp className="h-4 w-4" aria-hidden="true" />
          ) : (
            <ChevronDown className="h-4 w-4" aria-hidden="true" />
          )}
        </button>

        {showDetails && (
          <div className="mt-4 space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="proj-problem" className={LABEL_CLASS}>
                  Problem
                </label>
                <textarea
                  id="proj-problem"
                  rows={3}
                  value={values.problem}
                  onChange={(e) => setValues((v) => ({ ...v, problem: e.target.value }))}
                  className={INPUT_CLASS}
                />
              </div>

              <div>
                <label htmlFor="proj-solution" className={LABEL_CLASS}>
                  Solution
                </label>
                <textarea
                  id="proj-solution"
                  rows={3}
                  value={values.solution}
                  onChange={(e) => setValues((v) => ({ ...v, solution: e.target.value }))}
                  className={INPUT_CLASS}
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="proj-features" className={LABEL_CLASS}>
                  Key Features (one per line)
                </label>
                <textarea
                  id="proj-features"
                  rows={3}
                  value={values.featuresText}
                  onChange={(e) => setValues((v) => ({ ...v, featuresText: e.target.value }))}
                  placeholder={'Feature one\nFeature two'}
                  className={INPUT_CLASS}
                />
              </div>

              <div>
                <label htmlFor="proj-arch" className={LABEL_CLASS}>
                  Architecture Steps (one per line)
                </label>
                <textarea
                  id="proj-arch"
                  rows={3}
                  value={values.architectureText}
                  onChange={(e) => setValues((v) => ({ ...v, architectureText: e.target.value }))}
                  placeholder={'Step one\nStep two'}
                  className={INPUT_CLASS}
                />
              </div>
            </div>

            <div>
              <label htmlFor="proj-outcome" className={LABEL_CLASS}>
                Outcome &amp; Impact
              </label>
              <textarea
                id="proj-outcome"
                rows={2}
                value={values.outcome}
                onChange={(e) => setValues((v) => ({ ...v, outcome: e.target.value }))}
                className={INPUT_CLASS}
              />
            </div>
          </div>
        )}
      </div>

      <VisibilityFeaturedRow
        featured={values.featured}
        isVisible={values.is_visible}
        onChangeFeatured={(v) => setValues((prev) => ({ ...prev, featured: v }))}
        onChangeVisible={(v) => setValues((prev) => ({ ...prev, is_visible: v }))}
      />

      <FormActions saving={saving} isEditing={Boolean(initialData)} onCancel={onCancel} />
    </form>
  );
}

/**
 * Skill Form
 */
export function SkillForm({ initialData, saving, onSave, onCancel }) {
  const [values, setValues] = useState({
    name: initialData?.name || '',
    category: initialData?.category || 'Backend & AI Engineering',
    category_subtitle:
      initialData?.category_subtitle || 'APIs, microservices, persistence & Spring AI',
    icon: initialData?.icon || 'code',
    featured: Boolean(initialData?.featured),
    is_visible: initialData?.is_visible !== false,
    sort_order: initialData?.sort_order ?? 10,
  });

  const handleCategoryChange = (nextCategory) => {
    const preset = SKILL_CATEGORY_PRESETS.find((p) => p.name === nextCategory);
    setValues((v) => ({
      ...v,
      category: nextCategory,
      category_subtitle: preset ? preset.subtitle : v.category_subtitle,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      name: values.name.trim(),
      category: values.category.trim(),
      category_subtitle: values.category_subtitle.trim(),
      icon: values.icon || 'code',
      featured: Boolean(values.featured),
      is_visible: Boolean(values.is_visible),
      sort_order: Number(values.sort_order) || 0,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="skill-name" className={LABEL_CLASS}>
            Skill Name <span className="text-[#B91C1C] dark:text-[#F87171]">*</span>
          </label>
          <input
            id="skill-name"
            type="text"
            required
            value={values.name}
            onChange={(e) => setValues((v) => ({ ...v, name: e.target.value }))}
            placeholder="Kafka / Redis / Terraform"
            className={INPUT_CLASS}
          />
        </div>

        <div>
          <label htmlFor="skill-category" className={LABEL_CLASS}>
            Category <span className="text-[#B91C1C] dark:text-[#F87171]">*</span>
          </label>
          <input
            id="skill-category"
            type="text"
            required
            list="skill-category-options"
            value={values.category}
            onChange={(e) => handleCategoryChange(e.target.value)}
            className={INPUT_CLASS}
          />
          <datalist id="skill-category-options">
            {SKILL_CATEGORY_PRESETS.map((preset) => (
              <option key={preset.name} value={preset.name} />
            ))}
          </datalist>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label htmlFor="skill-subtitle" className={LABEL_CLASS}>
            Category Subtitle
          </label>
          <input
            id="skill-subtitle"
            type="text"
            value={values.category_subtitle}
            onChange={(e) => setValues((v) => ({ ...v, category_subtitle: e.target.value }))}
            placeholder="Shown below the card title"
            className={INPUT_CLASS}
          />
        </div>

        <div>
          <label htmlFor="skill-icon" className={LABEL_CLASS}>
            Icon
          </label>
          <div className="flex items-center gap-2">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#E7E5E4] bg-[#F5F1EA] dark:border-[#2E2925] dark:bg-[#24201C]">
              <DynamicIcon name={values.icon} />
            </span>
            <select
              id="skill-icon"
              value={values.icon}
              onChange={(e) => setValues((v) => ({ ...v, icon: e.target.value }))}
              className={INPUT_CLASS}
            >
              {SKILL_ICON_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="skill-order" className={LABEL_CLASS}>
            Sort Order
          </label>
          <input
            id="skill-order"
            type="number"
            value={values.sort_order}
            onChange={(e) => setValues((v) => ({ ...v, sort_order: e.target.value }))}
            className={INPUT_CLASS}
          />
        </div>
      </div>

      <VisibilityFeaturedRow
        featured={values.featured}
        isVisible={values.is_visible}
        onChangeFeatured={(v) => setValues((prev) => ({ ...prev, featured: v }))}
        onChangeVisible={(v) => setValues((prev) => ({ ...prev, is_visible: v }))}
      />

      <FormActions saving={saving} isEditing={Boolean(initialData)} onCancel={onCancel} />
    </form>
  );
}
