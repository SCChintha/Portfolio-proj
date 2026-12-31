import { useCallback, useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowDown,
  ArrowUp,
  Award,
  BadgeCheck,
  BarChart3,
  Briefcase,
  CheckCircle2,
  ExternalLink,
  Eye,
  EyeOff,
  FolderGit2,
  GripVertical,
  Inbox,
  Loader2,
  LogOut,
  Mail,
  MailOpen,
  Moon,
  Pencil,
  Plus,
  RefreshCw,
  Reply,
  ShieldCheck,
  Star,
  Sun,
  Trash2,
  Trophy,
  UserCog,
  Wrench,
} from 'lucide-react';
import { DynamicIcon } from '../components/DynamicIcon';
import { supabase } from '../lib/supabase';
import { sanitizeUrl } from '../utils/safeUrl';
import {
  AchievementForm,
  CertificationForm,
  HackathonForm,
  InternshipForm,
  ProjectForm,
  SkillForm,
} from './AdminForms';
import { AnalyticsPanel } from './AnalyticsPanel';
import { ProfileEditor } from './ProfileEditor';

const TABS = [
  { id: 'analytics', label: 'Analytics', singular: 'Analytics', icon: BarChart3, kind: 'special' },
  { id: 'profile', label: 'Profile', singular: 'Profile', icon: UserCog, kind: 'special' },
  { id: 'projects', label: 'Projects', singular: 'Project', icon: FolderGit2, kind: 'crud' },
  { id: 'internships', label: 'Internships', singular: 'Internship', icon: Briefcase, kind: 'crud' },
  { id: 'hackathons', label: 'Hackathons', singular: 'Hackathon', icon: Trophy, kind: 'crud' },
  { id: 'certifications', label: 'Certifications', singular: 'Certification', icon: BadgeCheck, kind: 'crud' },
  { id: 'achievements', label: 'Achievements', singular: 'Achievement', icon: Award, kind: 'crud' },
  { id: 'skills', label: 'Skills', singular: 'Skill', icon: Wrench, kind: 'crud' },
  { id: 'messages', label: 'Messages', singular: 'Message', icon: Inbox, kind: 'messages' },
];

function formatMessageDate(iso) {
  if (!iso) return '';
  try {
    return new Date(iso).toLocaleString(undefined, {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return iso;
  }
}

export function AdminDashboard({ user, isDark, onToggleTheme, onLogout }) {
  const [activeTab, setActiveTab] = useState('projects');
  const [records, setRecords] = useState({
    projects: [],
    internships: [],
    hackathons: [],
    certifications: [],
    achievements: [],
    skills: [],
    messages: [],
  });
  const [optionalErrors, setOptionalErrors] = useState({
    internships: '',
    hackathons: '',
    messages: '',
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [reordering, setReordering] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);
  const [togglingId, setTogglingId] = useState(null);
  const [dragIndex, setDragIndex] = useState(null);
  const [dragOverIndex, setDragOverIndex] = useState(null);
  const [formOpen, setFormOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [toast, setToast] = useState(null);
  const [error, setError] = useState('');

  const showToast = useCallback((message) => {
    setToast({ message, id: Date.now() });
  }, []);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = window.setTimeout(() => setToast(null), 4000);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const loadAll = useCallback(async () => {
    if (!supabase) return;
    setLoading(true);
    setError('');

    try {
      const [projRes, intRes, hackRes, certsRes, achRes, skillsRes, msgRes] = await Promise.all([
        supabase
          .from('projects')
          .select('*')
          .order('sort_order', { ascending: true })
          .order('created_at', { ascending: false }),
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
          .from('messages')
          .select('*')
          .order('created_at', { ascending: false }),
      ]);

      const coreError = projRes.error || certsRes.error || achRes.error || skillsRes.error;
      if (coreError) throw new Error(coreError.message);

      setOptionalErrors({
        internships: intRes.error ? intRes.error.message : '',
        hackathons: hackRes.error ? hackRes.error.message : '',
        messages: msgRes.error ? msgRes.error.message : '',
      });

      setRecords({
        projects: projRes.data || [],
        internships: intRes.error ? [] : intRes.data || [],
        hackathons: hackRes.error ? [] : hackRes.data || [],
        certifications: certsRes.data || [],
        achievements: achRes.data || [],
        skills: skillsRes.data || [],
        messages: msgRes.error ? [] : msgRes.data || [],
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load data from Supabase.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  const openAddForm = () => {
    setEditingItem(null);
    setFormOpen(true);
    setConfirmDeleteId(null);
    setError('');
  };

  const openEditForm = (item) => {
    setEditingItem(item);
    setFormOpen(true);
    setConfirmDeleteId(null);
    setError('');
  };

  const closeForm = () => {
    setFormOpen(false);
    setEditingItem(null);
  };

  const switchTab = (tabId) => {
    setActiveTab(tabId);
    setFormOpen(false);
    setEditingItem(null);
    setConfirmDeleteId(null);
    setDragIndex(null);
    setDragOverIndex(null);
    setError('');
  };

  const handleSave = async (payload) => {
    if (!supabase) return;
    setSaving(true);
    setError('');

    try {
      let result;
      if (editingItem?.id) {
        result = await supabase
          .from(activeTab)
          .update(payload)
          .eq('id', editingItem.id)
          .select();
      } else {
        result = await supabase.from(activeTab).insert([payload]).select();
      }

      if (result.error) {
        throw new Error(
          result.error.message.includes('is_visible') || result.error.message.includes('featured')
            ? `${result.error.message} — Run supabase/upgrade_v2.sql in Supabase SQL Editor first.`
            : result.error.message,
        );
      }

      if (!result.data || result.data.length === 0) {
        throw new Error('Save blocked by Row Level Security. Verify your admin email matches schema.sql.');
      }

      await loadAll();
      closeForm();
      showToast('Saved & Live!');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not save entry.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!supabase) return;
    setDeletingId(id);
    setError('');

    try {
      const { data: deletedRows, error: deleteError } = await supabase
        .from(activeTab)
        .delete()
        .eq('id', id)
        .select();
      if (deleteError) throw new Error(deleteError.message);
      if (!deletedRows || deletedRows.length === 0) {
        throw new Error('Delete blocked by Row Level Security. Verify your admin email matches schema.sql.');
      }

      setConfirmDeleteId(null);
      if (editingItem?.id === id) closeForm();
      await loadAll();
      showToast(activeTab === 'messages' ? 'Message deleted!' : 'Deleted & Live!');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not delete entry.');
    } finally {
      setDeletingId(null);
    }
  };

  const handleToggleField = async (item, field, successOn, successOff) => {
    if (!supabase) return;
    const key = `${field}:${item.id}`;
    setTogglingId(key);
    setError('');

    const currentValue = field === 'is_visible' ? item.is_visible !== false : Boolean(item[field]);
    const nextValue = !currentValue;

    try {
      const { data, error: updateError } = await supabase
        .from(activeTab)
        .update({ [field]: nextValue })
        .eq('id', item.id)
        .select();

      if (updateError) {
        throw new Error(
          updateError.message.includes(field)
            ? `${updateError.message} — Run supabase/upgrade_v2.sql in Supabase SQL Editor first.`
            : updateError.message,
        );
      }
      if (!data || data.length === 0) {
        throw new Error('Update blocked by Row Level Security.');
      }

      setRecords((prev) => ({
        ...prev,
        [activeTab]: prev[activeTab].map((row) =>
          row.id === item.id ? { ...row, [field]: nextValue } : row,
        ),
      }));
      showToast(nextValue ? successOn : successOff);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not update item.');
    } finally {
      setTogglingId(null);
    }
  };

  const persistReorder = async (fromIndex, toIndex) => {
    if (!supabase || fromIndex === null || toIndex === null || fromIndex === toIndex) return;
    const currentList = records[activeTab] || [];
    if (toIndex < 0 || toIndex >= currentList.length) return;

    const reordered = [...currentList];
    const [moved] = reordered.splice(fromIndex, 1);
    reordered.splice(toIndex, 0, moved);

    const updated = reordered.map((item, idx) => ({ ...item, sort_order: idx * 10 }));
    const previous = currentList;

    // Optimistic update
    setRecords((prev) => ({ ...prev, [activeTab]: updated }));
    setReordering(true);
    setError('');

    try {
      const results = await Promise.all(
        updated.map((item) =>
          supabase
            .from(activeTab)
            .update({ sort_order: item.sort_order })
            .eq('id', item.id)
            .select('id'),
        ),
      );
      const firstErr = results.find((r) => r.error)?.error;
      if (firstErr) throw new Error(firstErr.message);

      showToast('Order saved & Live!');
    } catch (err) {
      setRecords((prev) => ({ ...prev, [activeTab]: previous }));
      setError(err instanceof Error ? err.message : 'Failed to save new order.');
    } finally {
      setReordering(false);
    }
  };

  const activeItems = records[activeTab] || [];
  const activeTabMeta = TABS.find((t) => t.id === activeTab);
  const unreadMessagesCount = records.messages.filter((m) => !m.is_read).length;
  const isCrudTab = activeTabMeta?.kind === 'crud';
  const isMessagesTab = activeTab === 'messages';
  const missingTableError = optionalErrors[activeTab] || '';

  return (
    <div className="min-h-screen bg-[#FAF9F6] dark:bg-[#141210]">
      {/* Sticky Admin Header */}
      <header className="sticky top-0 z-30 border-b border-[#E7E5E4] bg-[#FAF9F6]/95 backdrop-blur-sm dark:border-[#2E2925] dark:bg-[#141210]/95">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <span className="flex h-9 min-w-9 items-center justify-center rounded-lg bg-[#18181B] px-2 font-mono text-xs font-bold text-[#FAF9F6] shadow-xs transition-colors hover:bg-[#D97706] dark:bg-[#D97706] dark:text-white">
              CSC
            </span>
            <div>
              <h1 className="font-sans text-sm font-bold text-[#18181B] sm:text-base dark:text-[#F5F1EA]">
                Portfolio Admin
              </h1>
              <p className="hidden items-center gap-1 text-[11px] text-[#71717A] sm:flex dark:text-[#A8A29E]">
                <ShieldCheck className="h-3 w-3 text-[#D97706] dark:text-[#F59E0B]" aria-hidden="true" />
                {user?.email}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={import.meta.env.BASE_URL || '/'}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1.5 rounded-xl border border-[#E7E5E4] bg-white px-3 py-2 text-xs font-semibold text-[#18181B] transition-colors duration-200 hover:border-[#D97706] hover:bg-[#FEF3C7] hover:text-[#92400E] sm:inline-flex dark:border-[#2E2925] dark:bg-[#1C1917] dark:text-[#F5F1EA] dark:hover:border-[#D97706] dark:hover:bg-[#292218]"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              View Live Site
            </a>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#E7E5E4] bg-white text-[#18181B] transition-colors duration-200 hover:border-[#D97706] hover:bg-[#FEF3C7] hover:text-[#92400E] dark:border-[#2E2925] dark:bg-[#1C1917] dark:text-[#F5F1EA] dark:hover:border-[#D97706] dark:hover:bg-[#292218]"
            >
              {isDark ? <Sun className="h-4 w-4" aria-hidden="true" /> : <Moon className="h-4 w-4" aria-hidden="true" />}
            </button>

            <button
              type="button"
              onClick={onLogout}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#DC2626]/25 bg-[#FEF2F2] px-3 py-2 text-xs font-semibold text-[#B91C1C] transition-colors duration-200 hover:bg-[#FEE2E2] dark:border-[#F87171]/30 dark:bg-[#7F1D1D]/20 dark:text-[#FCA5A5] dark:hover:bg-[#7F1D1D]/35"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
        {/* Live Toast */}
        {toast && (
          <div
            role="status"
            aria-live="polite"
            className="flex items-center gap-2.5 rounded-2xl border border-[#D97706]/40 bg-[#FEF3C7] px-4 py-3 text-sm font-semibold text-[#92400E] shadow-xs dark:border-[#F59E0B]/40 dark:bg-[#D97706]/20 dark:text-[#FCD34D]"
          >
            <CheckCircle2 className="h-5 w-5 shrink-0 text-[#D97706] dark:text-[#F59E0B]" aria-hidden="true" />
            <span>{toast.message}</span>
            {activeTabMeta?.kind === 'crud' && (
              <span className="ml-auto hidden text-xs font-normal opacity-80 sm:inline">
                Refresh the live portfolio to view changes.
              </span>
            )}
          </div>
        )}

        {/* Global Error */}
        {error && (
          <div
            role="alert"
            className="flex items-start gap-2.5 rounded-2xl border border-[#DC2626]/30 bg-[#FEF2F2] px-4 py-3 text-sm text-[#B91C1C] dark:border-[#F87171]/35 dark:bg-[#7F1D1D]/20 dark:text-[#FCA5A5]"
          >
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
            <span>{error}</span>
          </div>
        )}

        {/* Responsive 9-Tab Bar */}
        <div
          role="tablist"
          aria-label="Manage portfolio sections"
          className="flex flex-wrap gap-2"
        >
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            const hasCount = tab.kind === 'crud' || tab.kind === 'messages';
            const count = records[tab.id]?.length ?? 0;
            const showUnread = tab.id === 'messages' && unreadMessagesCount > 0;
            const badgeText = showUnread ? `${unreadMessagesCount} new` : String(count);

            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => switchTab(tab.id)}
                className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2.5 text-xs font-semibold transition-all duration-200 sm:text-sm ${
                  isActive
                    ? 'border-[#D97706] bg-[#D97706] text-white shadow-xs hover:bg-[#B45309]'
                    : 'border-[#E7E5E4] bg-white text-[#18181B] hover:border-[#D97706] hover:bg-[#FEF3C7] hover:text-[#92400E] dark:border-[#2E2925] dark:bg-[#1C1917] dark:text-[#F5F1EA] dark:hover:border-[#D97706] dark:hover:bg-[#292218]'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{tab.label}</span>
                {hasCount && (
                  <span
                    className={`rounded-full px-2 py-0.5 font-mono text-[10px] font-bold ${
                      isActive
                        ? 'bg-white/25 text-white'
                        : showUnread
                          ? 'bg-[#FEF3C7] text-[#92400E] dark:bg-[#D97706]/25 dark:text-[#FCD34D]'
                          : 'bg-[#F5F1EA] text-[#52525B] dark:bg-[#24201C] dark:text-[#D6D3D1]'
                    }`}
                  >
                    {loading ? '…' : badgeText}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Analytics View */}
        {activeTab === 'analytics' && <AnalyticsPanel />}

        {/* Profile Editor View */}
        {activeTab === 'profile' && <ProfileEditor onSaved={showToast} />}

        {/* CRUD & Messages Header */}
        {(isCrudTab || isMessagesTab) && (
          <>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-bold text-[#18181B] dark:text-[#F5F1EA]">
                  {activeTabMeta?.label}
                </h2>
                <p className="text-xs text-[#71717A] dark:text-[#A8A29E]">
                  {isMessagesTab
                    ? 'Private inbox submitted from your public contact form — visible only to you.'
                    : 'Drag rows (or use arrows) to reorder • Star items to feature first • Eye button hides items from the live site.'}
                </p>
              </div>

              <div className="flex items-center gap-2">
                {reordering && (
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-[#B45309] dark:text-[#F59E0B]">
                    <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                    Saving order...
                  </span>
                )}

                <button
                  type="button"
                  onClick={loadAll}
                  disabled={loading}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#E7E5E4] bg-white px-3.5 py-2 text-xs font-semibold text-[#18181B] transition-colors duration-200 hover:border-[#D97706] hover:bg-[#FEF3C7] hover:text-[#92400E] disabled:opacity-60 dark:border-[#2E2925] dark:bg-[#1C1917] dark:text-[#F5F1EA] dark:hover:border-[#D97706] dark:hover:bg-[#292218]"
                >
                  <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} aria-hidden="true" />
                  Refresh
                </button>

                {isCrudTab && !missingTableError && (
                  <button
                    type="button"
                    onClick={openAddForm}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#D97706] px-4 py-2 text-xs font-semibold text-white shadow-xs transition-colors duration-200 hover:bg-[#B45309]"
                  >
                    <Plus className="h-4 w-4" aria-hidden="true" />
                    Add New
                  </button>
                )}
              </div>
            </div>

            {/* Add / Edit Form Panel */}
            {formOpen && isCrudTab && (
              <section
                aria-label={editingItem ? `Edit ${activeTabMeta?.singular}` : `Add ${activeTabMeta?.singular}`}
                className="rounded-2xl border border-[#D97706]/50 bg-white p-6 shadow-md dark:border-[#D97706]/40 dark:bg-[#1C1917]"
              >
                <h3 className="mb-4 text-base font-bold text-[#18181B] dark:text-[#F5F1EA]">
                  {editingItem
                    ? `Edit ${activeTabMeta?.singular}`
                    : `Add New ${activeTabMeta?.singular}`}
                </h3>

                {activeTab === 'projects' && (
                  <ProjectForm
                    key={editingItem?.id || 'new-proj'}
                    initialData={editingItem}
                    saving={saving}
                    onSave={handleSave}
                    onCancel={closeForm}
                  />
                )}
                {activeTab === 'internships' && (
                  <InternshipForm
                    key={editingItem?.id || 'new-int'}
                    initialData={editingItem}
                    saving={saving}
                    onSave={handleSave}
                    onCancel={closeForm}
                  />
                )}
                {activeTab === 'hackathons' && (
                  <HackathonForm
                    key={editingItem?.id || 'new-hack'}
                    initialData={editingItem}
                    saving={saving}
                    onSave={handleSave}
                    onCancel={closeForm}
                  />
                )}
                {activeTab === 'certifications' && (
                  <CertificationForm
                    key={editingItem?.id || 'new-cert'}
                    initialData={editingItem}
                    saving={saving}
                    onSave={handleSave}
                    onCancel={closeForm}
                  />
                )}
                {activeTab === 'achievements' && (
                  <AchievementForm
                    key={editingItem?.id || 'new-ach'}
                    initialData={editingItem}
                    saving={saving}
                    onSave={handleSave}
                    onCancel={closeForm}
                  />
                )}
                {activeTab === 'skills' && (
                  <SkillForm
                    key={editingItem?.id || 'new-skill'}
                    initialData={editingItem}
                    saving={saving}
                    onSave={handleSave}
                    onCancel={closeForm}
                  />
                )}
              </section>
            )}

            {/* Missing Table Setup Notice */}
            {missingTableError ? (
              <div
                role="alert"
                className="rounded-2xl border border-dashed border-[#D97706]/50 bg-[#FEF3C7] p-6 text-sm text-[#78350F] dark:border-[#F59E0B]/35 dark:bg-[#D97706]/15 dark:text-[#FCD34D]"
              >
                <p className="font-bold">{activeTabMeta?.label} table is not set up yet</p>
                <p className="mt-1 text-xs leading-relaxed">
                  Run <code className="font-mono">supabase/upgrade_v2.sql</code> (or{' '}
                  <code className="font-mono">supabase/messages.sql</code>) in your Supabase SQL
                  Editor, then click <strong>Refresh</strong>. ({missingTableError})
                </p>
              </div>
            ) : loading ? (
              <div className="space-y-3">
                {[0, 1, 2].map((i) => (
                  <div
                    key={i}
                    className="h-20 animate-pulse rounded-2xl border border-[#E7E5E4] bg-white dark:border-[#2E2925] dark:bg-[#1C1917]"
                  />
                ))}
              </div>
            ) : isMessagesTab ? (
              activeItems.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-[#E7E5E4] bg-white p-10 text-center dark:border-[#2E2925] dark:bg-[#1C1917]">
                  <p className="text-sm font-semibold text-[#18181B] dark:text-[#F5F1EA]">
                    No messages yet.
                  </p>
                  <p className="mt-1 text-xs text-[#71717A] dark:text-[#A8A29E]">
                    Submissions from your public contact form will appear here privately.
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {activeItems.map((msg) => {
                    const isConfirming = confirmDeleteId === msg.id;
                    const isDeleting = deletingId === msg.id;
                    const isToggling = togglingId === `is_read:${msg.id}`;
                    const replyHref = `mailto:${msg.email}?subject=${encodeURIComponent(
                      msg.subject ? `Re: ${msg.subject}` : 'Re: Portfolio Inquiry',
                    )}`;

                    return (
                      <article
                        key={msg.id}
                        className={`rounded-2xl border p-5 shadow-xs transition-colors duration-200 ${
                          msg.is_read
                            ? 'border-[#E7E5E4] bg-white dark:border-[#2E2925] dark:bg-[#1C1917]'
                            : 'border-[#D97706] bg-white ring-1 ring-[#D97706]/20 dark:border-[#F59E0B]/60 dark:bg-[#1C1917]'
                        }`}
                      >
                        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                              {!msg.is_read && (
                                <span className="h-2 w-2 rounded-full bg-[#D97706] dark:bg-[#F59E0B]" aria-label="Unread" />
                              )}
                              <h3 className="font-sans text-sm font-bold text-[#18181B] dark:text-[#F5F1EA]">
                                {msg.subject || '(No subject)'}
                              </h3>
                              <span
                                className={`rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold ${
                                  msg.is_read
                                    ? 'bg-[#F5F1EA] text-[#52525B] dark:bg-[#24201C] dark:text-[#A8A29E]'
                                    : 'border border-[#D97706]/30 bg-[#FEF3C7] text-[#92400E] dark:border-[#F59E0B]/30 dark:bg-[#D97706]/20 dark:text-[#FCD34D]'
                                }`}
                              >
                                {msg.is_read ? 'Read' : 'New'}
                              </span>
                            </div>
                            <p className="mt-1 text-xs text-[#71717A] dark:text-[#A8A29E]">
                              <strong className="text-[#18181B] dark:text-[#F5F1EA]">{msg.name}</strong>{' '}
                              &lt;
                              <a
                                href={replyHref}
                                className="text-[#B45309] hover:underline dark:text-[#F59E0B]"
                              >
                                {msg.email}
                              </a>
                              &gt;
                              {msg.created_at && (
                                <span> &bull; {formatMessageDate(msg.created_at)}</span>
                              )}
                            </p>
                          </div>

                          <div className="flex shrink-0 flex-wrap items-center gap-2">
                            <a
                              href={replyHref}
                              className="inline-flex items-center gap-1.5 rounded-xl bg-[#D97706] px-3 py-1.5 text-xs font-semibold text-white transition-colors duration-200 hover:bg-[#B45309]"
                            >
                              <Reply className="h-3.5 w-3.5" aria-hidden="true" />
                              Reply
                            </a>

                            <button
                              type="button"
                              disabled={isToggling}
                              onClick={() =>
                                handleToggleField(msg, 'is_read', 'Marked as read', 'Marked as unread')
                              }
                              className="inline-flex items-center gap-1.5 rounded-xl border border-[#E7E5E4] bg-white px-3 py-1.5 text-xs font-semibold text-[#18181B] transition-colors duration-200 hover:border-[#D97706] hover:bg-[#FEF3C7] hover:text-[#92400E] disabled:opacity-60 dark:border-[#2E2925] dark:bg-[#24201C] dark:text-[#F5F1EA] dark:hover:border-[#D97706] dark:hover:bg-[#292218]"
                            >
                              {msg.is_read ? (
                                <>
                                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                                  Mark Unread
                                </>
                              ) : (
                                <>
                                  <MailOpen className="h-3.5 w-3.5" aria-hidden="true" />
                                  Mark Read
                                </>
                              )}
                            </button>

                            {isConfirming ? (
                              <div className="flex items-center gap-1.5">
                                <button
                                  type="button"
                                  disabled={isDeleting}
                                  onClick={() => handleDelete(msg.id)}
                                  className="inline-flex items-center gap-1 rounded-xl bg-[#B91C1C] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#991B1B] disabled:opacity-60"
                                >
                                  {isDeleting ? (
                                    <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                                  ) : (
                                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                                  )}
                                  Confirm
                                </button>
                                <button
                                  type="button"
                                  disabled={isDeleting}
                                  onClick={() => setConfirmDeleteId(null)}
                                  className="rounded-xl border border-[#E7E5E4] bg-white px-2.5 py-1.5 text-xs font-semibold text-[#18181B] dark:border-[#2E2925] dark:bg-[#24201C] dark:text-[#F5F1EA]"
                                >
                                  Cancel
                                </button>
                              </div>
                            ) : (
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteId(msg.id)}
                                className="inline-flex items-center gap-1.5 rounded-xl border border-[#DC2626]/25 bg-[#FEF2F2] px-3 py-1.5 text-xs font-semibold text-[#B91C1C] transition-colors duration-200 hover:bg-[#FEE2E2] dark:border-[#F87171]/30 dark:bg-[#7F1D1D]/20 dark:text-[#FCA5A5]"
                              >
                                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                                Delete
                              </button>
                            )}
                          </div>
                        </div>

                        <p className="mt-4 whitespace-pre-wrap break-words rounded-xl border border-[#E7E5E4] bg-[#F5F1EA] p-3.5 text-sm leading-relaxed text-[#18181B] dark:border-[#2E2925] dark:bg-[#141210] dark:text-[#D6D3D1]">
                          {msg.message}
                        </p>
                      </article>
                    );
                  })}
                </div>
              )
            ) : activeItems.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-[#E7E5E4] bg-white p-10 text-center dark:border-[#2E2925] dark:bg-[#1C1917]">
                <p className="text-sm font-semibold text-[#18181B] dark:text-[#F5F1EA]">
                  No {activeTab} in Supabase yet.
                </p>
                <p className="mt-1 text-xs text-[#71717A] dark:text-[#A8A29E]">
                  Click <strong>Add New</strong> above to publish your first entry live.
                </p>
              </div>
            ) : (
              <div className="space-y-2.5">
                {activeItems.map((item, idx) => {
                  const isVisible = item.is_visible !== false;
                  const isFeatured = Boolean(item.featured);
                  const isConfirming = confirmDeleteId === item.id;
                  const isDeleting = deletingId === item.id;
                  const isTogglingVis = togglingId === `is_visible:${item.id}`;
                  const isTogglingFeat = togglingId === `featured:${item.id}`;
                  const isDragOver = dragOverIndex === idx && dragIndex !== idx;

                  const title = activeTab === 'skills' ? item.name : item.title;
                  const subtitle =
                    activeTab === 'certifications'
                      ? `${item.issuer}${item.date ? ` • ${item.date}` : ''}`
                      : activeTab === 'achievements'
                        ? `${item.organization}${item.date ? ` • ${item.date}` : ''}`
                        : activeTab === 'internships'
                          ? `${item.organization}${item.period ? ` • ${item.period}` : ''}`
                          : activeTab === 'hackathons'
                            ? `${item.organization}${item.role ? ` • ${item.role}` : ''}`
                            : activeTab === 'projects'
                              ? `${item.category}${item.tech?.length ? ` • ${item.tech.join(', ')}` : ''}`
                              : `${item.category} • order #${item.sort_order ?? 0}`;

                  const iconName =
                    activeTab === 'achievements' || activeTab === 'skills' ? item.icon : null;
                  const previewImg =
                    activeTab === 'certifications'
                      ? sanitizeUrl(item.image_url)
                      : activeTab === 'projects'
                        ? sanitizeUrl(item.thumbnail)
                        : '';

                  return (
                    <article
                      key={item.id}
                      draggable={!reordering}
                      onDragStart={(e) => {
                        setDragIndex(idx);
                        e.dataTransfer.effectAllowed = 'move';
                        e.dataTransfer.setData('text/plain', String(idx));
                      }}
                      onDragOver={(e) => {
                        e.preventDefault();
                        e.dataTransfer.dropEffect = 'move';
                        if (dragOverIndex !== idx) setDragOverIndex(idx);
                      }}
                      onDragLeave={() => {
                        if (dragOverIndex === idx) setDragOverIndex(null);
                      }}
                      onDrop={(e) => {
                        e.preventDefault();
                        const from =
                          dragIndex !== null
                            ? dragIndex
                            : Number(e.dataTransfer.getData('text/plain'));
                        setDragIndex(null);
                        setDragOverIndex(null);
                        if (!Number.isNaN(from)) persistReorder(from, idx);
                      }}
                      onDragEnd={() => {
                        setDragIndex(null);
                        setDragOverIndex(null);
                      }}
                      className={`flex flex-col justify-between gap-4 rounded-2xl border p-4 shadow-xs transition-all duration-200 sm:flex-row sm:items-center ${
                        isDragOver
                          ? 'border-[#D97706] bg-[#FEF3C7]/70 ring-2 ring-[#D97706]/30 dark:bg-[#D97706]/15'
                          : !isVisible
                            ? 'border-dashed border-[#D6D3D1] bg-[#F5F1EA] opacity-75 dark:border-[#3E3731] dark:bg-[#1A1714]'
                            : 'border-[#E7E5E4] bg-white hover:border-[#D97706] dark:border-[#2E2925] dark:bg-[#1C1917] dark:hover:border-[#D97706]/60'
                      }`}
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        {/* Drag Handle + Up/Down controls */}
                        <div className="flex shrink-0 items-center gap-1">
                          <span
                            title="Drag to reorder"
                            className="cursor-grab text-[#A1A1AA] hover:text-[#18181B] active:cursor-grabbing dark:text-[#78716C] dark:hover:text-[#F5F1EA]"
                          >
                            <GripVertical className="h-4 w-4" aria-hidden="true" />
                          </span>
                          <div className="flex flex-col">
                            <button
                              type="button"
                              disabled={idx === 0 || reordering}
                              aria-label={`Move ${title} up`}
                              onClick={() => persistReorder(idx, idx - 1)}
                              className="rounded p-0.5 text-[#71717A] hover:bg-[#FEF3C7] hover:text-[#B45309] disabled:opacity-30 dark:text-[#A8A29E] dark:hover:bg-[#292218] dark:hover:text-[#F59E0B]"
                            >
                              <ArrowUp className="h-3 w-3" aria-hidden="true" />
                            </button>
                            <button
                              type="button"
                              disabled={idx === activeItems.length - 1 || reordering}
                              aria-label={`Move ${title} down`}
                              onClick={() => persistReorder(idx, idx + 1)}
                              className="rounded p-0.5 text-[#71717A] hover:bg-[#FEF3C7] hover:text-[#B45309] disabled:opacity-30 dark:text-[#A8A29E] dark:hover:bg-[#292218] dark:hover:text-[#F59E0B]"
                            >
                              <ArrowDown className="h-3 w-3" aria-hidden="true" />
                            </button>
                          </div>
                        </div>

                        {previewImg ? (
                          <img
                            src={previewImg}
                            alt=""
                            className="h-12 w-16 shrink-0 rounded-lg border border-[#E7E5E4] object-cover dark:border-[#2E2925]"
                          />
                        ) : iconName ? (
                          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#E7E5E4] bg-[#F5F1EA] dark:border-[#2E2925] dark:bg-[#24201C]">
                            <DynamicIcon name={iconName} />
                          </span>
                        ) : (
                          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#D97706]/25 bg-[#FEF3C7] text-[#B45309] dark:border-[#F59E0B]/30 dark:bg-[#D97706]/15 dark:text-[#F59E0B]">
                            {activeTab === 'internships' ? (
                              <Briefcase className="h-4 w-4" aria-hidden="true" />
                            ) : activeTab === 'hackathons' ? (
                              <Trophy className="h-4 w-4" aria-hidden="true" />
                            ) : (
                              <BadgeCheck className="h-4 w-4" aria-hidden="true" />
                            )}
                          </span>
                        )}

                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <h3 className="font-sans truncate text-sm font-bold text-[#18181B] dark:text-[#F5F1EA]">
                              {title}
                            </h3>
                            {isFeatured && (
                              <span className="inline-flex items-center gap-1 rounded-full border border-[#D97706]/35 bg-[#FEF3C7] px-2 py-0.5 font-mono text-[10px] font-bold text-[#92400E] dark:border-[#F59E0B]/35 dark:bg-[#D97706]/20 dark:text-[#FCD34D]">
                                <Star className="h-2.5 w-2.5 fill-current" aria-hidden="true" />
                                Featured
                              </span>
                            )}
                            {!isVisible && (
                              <span className="inline-flex items-center gap-1 rounded-full border border-[#D6D3D1] bg-[#E7E5E4] px-2 py-0.5 font-mono text-[10px] font-bold text-[#52525B] dark:border-[#3E3731] dark:bg-[#2E2925] dark:text-[#A8A29E]">
                                <EyeOff className="h-2.5 w-2.5" aria-hidden="true" />
                                Hidden
                              </span>
                            )}
                          </div>
                          <p className="mt-0.5 truncate text-xs text-[#71717A] dark:text-[#A8A29E]">
                            {subtitle}
                          </p>
                        </div>
                      </div>

                      {/* Row Action Controls */}
                      <div className="flex shrink-0 flex-wrap items-center gap-1.5 self-end sm:self-center">
                        {/* Featured Toggle */}
                        <button
                          type="button"
                          disabled={isTogglingFeat}
                          onClick={() =>
                            handleToggleField(item, 'featured', 'Marked as Featured & Live!', 'Removed from Featured')
                          }
                          title={isFeatured ? 'Unfeature item' : 'Feature item (shows first)'}
                          aria-label={isFeatured ? `Unfeature ${title}` : `Feature ${title}`}
                          className={`inline-flex items-center gap-1 rounded-xl border px-2.5 py-1.5 text-xs font-semibold transition-colors duration-200 disabled:opacity-60 ${
                            isFeatured
                              ? 'border-[#D97706]/40 bg-[#FEF3C7] text-[#92400E] hover:bg-[#FDE68A] dark:border-[#F59E0B]/40 dark:bg-[#D97706]/20 dark:text-[#FCD34D]'
                              : 'border-[#E7E5E4] bg-white text-[#52525B] hover:border-[#D97706] hover:bg-[#FEF3C7] hover:text-[#92400E] dark:border-[#2E2925] dark:bg-[#24201C] dark:text-[#D6D3D1]'
                          }`}
                        >
                          <Star
                            className={`h-3.5 w-3.5 ${isFeatured ? 'fill-current' : ''}`}
                            aria-hidden="true"
                          />
                          <span className="hidden xl:inline">{isFeatured ? 'Featured' : 'Feature'}</span>
                        </button>

                        {/* Show / Hide Toggle */}
                        <button
                          type="button"
                          disabled={isTogglingVis}
                          onClick={() =>
                            handleToggleField(
                              item,
                              'is_visible',
                              'Visible on live site!',
                              'Hidden from live site!',
                            )
                          }
                          title={isVisible ? 'Hide from live site' : 'Show on live site'}
                          aria-label={isVisible ? `Hide ${title}` : `Show ${title}`}
                          className={`inline-flex items-center gap-1 rounded-xl border px-2.5 py-1.5 text-xs font-semibold transition-colors duration-200 disabled:opacity-60 ${
                            isVisible
                              ? 'border-[#18181B]/15 bg-[#18181B] text-[#FAF9F6] hover:bg-[#27272A] dark:border-[#D6D3D1]/20 dark:bg-[#D6D3D1] dark:text-[#18181B]'
                              : 'border-[#D6D3D1] bg-[#E7E5E4] text-[#52525B] hover:bg-[#D6D3D1] dark:border-[#3E3731] dark:bg-[#2E2925] dark:text-[#A8A29E]'
                          }`}
                        >
                          {isVisible ? (
                            <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                          ) : (
                            <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                          )}
                          <span>{isVisible ? 'Live' : 'Hidden'}</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => openEditForm(item)}
                          className="inline-flex items-center gap-1 rounded-xl border border-[#E7E5E4] bg-white px-2.5 py-1.5 text-xs font-semibold text-[#18181B] transition-colors duration-200 hover:border-[#D97706] hover:bg-[#FEF3C7] hover:text-[#92400E] dark:border-[#2E2925] dark:bg-[#24201C] dark:text-[#F5F1EA] dark:hover:border-[#D97706] dark:hover:bg-[#292218]"
                        >
                          <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                          Edit
                        </button>

                        {isConfirming ? (
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              disabled={isDeleting}
                              onClick={() => handleDelete(item.id)}
                              className="inline-flex items-center gap-1 rounded-xl bg-[#B91C1C] px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-[#991B1B] disabled:opacity-60"
                            >
                              {isDeleting ? (
                                <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                              ) : (
                                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                              )}
                              Confirm
                            </button>
                            <button
                              type="button"
                              disabled={isDeleting}
                              onClick={() => setConfirmDeleteId(null)}
                              className="rounded-xl border border-[#E7E5E4] bg-white px-2.5 py-1.5 text-xs font-semibold text-[#18181B] dark:border-[#2E2925] dark:bg-[#24201C] dark:text-[#F5F1EA]"
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(item.id)}
                            aria-label={`Delete ${title}`}
                            className="inline-flex items-center gap-1 rounded-xl border border-[#DC2626]/25 bg-[#FEF2F2] px-2.5 py-1.5 text-xs font-semibold text-[#B91C1C] transition-colors duration-200 hover:bg-[#FEE2E2] dark:border-[#F87171]/30 dark:bg-[#7F1D1D]/20 dark:text-[#FCA5A5]"
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}
