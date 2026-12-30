import { useState } from 'react';
import { ChevronDown, ChevronUp, Loader2, Save, X } from 'lucide-react';
import {
  ACHIEVEMENT_ICON_OPTIONS,
  DynamicIcon,
  SKILL_ICON_OPTIONS,
} from '../components/DynamicIcon';

const INPUT_CLASS =
  'w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2 text-sm text-slate-900 placeholder-slate-400 transition-colors focus:border-indigo-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950/70 dark:text-slate-100 dark:placeholder-slate-500 dark:focus:border-teal-400 dark:focus:bg-slate-950';

const LABEL_CLASS =
  'mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300';

const SKILL_CATEGORY_PRESETS = [
  { name: 'Languages', subtitle: 'Core programming & query languages' },
  { name: 'Backend & AI Engineering', subtitle: 'APIs, microservices, persistence & Spring AI' },
  { name: 'Frontend', subtitle: 'Modern responsive web interfaces' },
  { name: 'Cloud / DevOps', subtitle: 'Cloud platforms, containers & CI/CD' },
  { name: 'Databases & Tools', subtitle: 'Data stores, vector search & dev workflow' },
];

function FormActions({ saving, isEditing, onCancel }) {
  return (
    <div className="flex flex-wrap items-center justify-end gap-3 border-t border-slate-200 pt-4 dark:border-slate-800">
      <button
        type="button"
        onClick={onCancel}
        disabled={saving}
        className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 disabled:opacity-60 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
      >
        <X className="h-3.5 w-3.5" aria-hidden="true" />
        Cancel
      </button>

      <button
        type="submit"
        disabled={saving}
        className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-5 py-2 text-xs font-semibold text-white shadow-sm shadow-indigo-600/20 transition-colors hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-60"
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
 * Form for creating/editing a Certification row.
 * Fields: Title, Issuer, Date, Credential URL, Image URL, Category (+ Sort Order)
 */
export function CertificationForm({ initialData, saving, onSave, onCancel }) {
  const [values, setValues] = useState({
    title: initialData?.title || '',
    issuer: initialData?.issuer || '',
    date: initialData?.date || '',
    credential_url: initialData?.credential_url || '',
    image_url: initialData?.image_url || '',
    category: initialData?.category || 'Cloud',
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
      sort_order: Number(values.sort_order) || 0,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="cert-title" className={LABEL_CLASS}>
            Title <span className="text-rose-500">*</span>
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
            Issuer <span className="text-rose-500">*</span>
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

      <FormActions saving={saving} isEditing={Boolean(initialData)} onCancel={onCancel} />
    </form>
  );
}

/**
 * Form for creating/editing an Achievement row.
 * Fields: Title, Organization, Date, Description, Icon (+ Credential URL, Sort Order)
 */
export function AchievementForm({ initialData, saving, onSave, onCancel }) {
  const [values, setValues] = useState({
    title: initialData?.title || '',
    organization: initialData?.organization || '',
    date: initialData?.date || '',
    description: initialData?.description || '',
    icon: initialData?.icon || 'trophy',
    credential_url: initialData?.credential_url || '',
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
      sort_order: Number(values.sort_order) || 0,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="ach-title" className={LABEL_CLASS}>
            Title <span className="text-rose-500">*</span>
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
            Organization <span className="text-rose-500">*</span>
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
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-purple-50 dark:border-slate-700 dark:bg-purple-500/15">
              <DynamicIcon
                name={values.icon}
                className="h-4 w-4 text-purple-700 dark:text-purple-300"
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
          Description <span className="text-rose-500">*</span>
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

      <FormActions saving={saving} isEditing={Boolean(initialData)} onCancel={onCancel} />
    </form>
  );
}

/**
 * Form for creating/editing a Project row (including full case-study modal fields).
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
            Title <span className="text-rose-500">*</span>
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
          Short Description <span className="text-rose-500">*</span>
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
          <div className="flex items-center gap-4">
            <input
              id="proj-order"
              type="number"
              value={values.sort_order}
              onChange={(e) => setValues((v) => ({ ...v, sort_order: e.target.value }))}
              className={INPUT_CLASS}
            />
            <label className="flex shrink-0 items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-300">
              <input
                type="checkbox"
                checked={values.featured}
                onChange={(e) => setValues((v) => ({ ...v, featured: e.target.checked }))}
                className="h-4 w-4 rounded border-slate-300 accent-indigo-600"
              />
              Featured
            </label>
          </div>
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
      <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/50">
        <button
          type="button"
          onClick={() => setShowDetails((prev) => !prev)}
          className="flex w-full items-center justify-between text-left text-xs font-bold uppercase tracking-wider text-slate-800 dark:text-slate-200"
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

      <FormActions saving={saving} isEditing={Boolean(initialData)} onCancel={onCancel} />
    </form>
  );
}

/**
 * Form for creating/editing a Skill chip row.
 */
export function SkillForm({ initialData, saving, onSave, onCancel }) {
  const [values, setValues] = useState({
    name: initialData?.name || '',
    category: initialData?.category || 'Backend & AI Engineering',
    category_subtitle:
      initialData?.category_subtitle || 'APIs, microservices, persistence & Spring AI',
    icon: initialData?.icon || 'code',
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
      sort_order: Number(values.sort_order) || 0,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="skill-name" className={LABEL_CLASS}>
            Skill Name <span className="text-rose-500">*</span>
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
            Category <span className="text-rose-500">*</span>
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
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-indigo-50 dark:border-slate-700 dark:bg-slate-800">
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

      <FormActions saving={saving} isEditing={Boolean(initialData)} onCancel={onCancel} />
    </form>
  );
}
