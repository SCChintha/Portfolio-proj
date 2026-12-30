import { useCallback, useEffect, useState } from 'react';
import {
  AlertCircle,
  Award,
  BadgeCheck,
  CheckCircle2,
  ExternalLink,
  FolderGit2,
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
  Sun,
  Trash2,
  Wrench,
} from 'lucide-react';
import { DynamicIcon } from '../components/DynamicIcon';
import { supabase } from '../lib/supabase';
import { sanitizeUrl } from '../utils/safeUrl';
import {
  AchievementForm,
  CertificationForm,
  ProjectForm,
  SkillForm,
} from './AdminForms';

const TABS = [
  { id: 'certifications', label: 'Certifications', icon: BadgeCheck },
  { id: 'achievements', label: 'Achievements', icon: Award },
  { id: 'projects', label: 'Projects', icon: FolderGit2 },
  { id: 'skills', label: 'Skills', icon: Wrench },
  { id: 'messages', label: 'Messages', icon: Inbox },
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
  const [activeTab, setActiveTab] = useState('certifications');
  const [records, setRecords] = useState({
    certifications: [],
    achievements: [],
    projects: [],
    skills: [],
    messages: [],
  });
  const [messagesError, setMessagesError] = useState('');
  const [togglingReadId, setTogglingReadId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);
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
      const [certsRes, achRes, projRes, skillsRes, msgRes] = await Promise.all([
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
          .from('projects')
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

      const firstError = certsRes.error || achRes.error || projRes.error || skillsRes.error;
      if (firstError) throw new Error(firstError.message);

      // Handle `messages` independently so the other 4 tabs keep working before messages.sql is run
      if (msgRes.error) {
        setMessagesError(msgRes.error.message);
      } else {
        setMessagesError('');
      }

      setRecords({
        certifications: certsRes.data || [],
        achievements: achRes.data || [],
        projects: projRes.data || [],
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
        throw new Error(result.error.message);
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

  const handleToggleRead = async (msg) => {
    if (!supabase) return;
    setTogglingReadId(msg.id);
    setError('');

    try {
      const nextRead = !msg.is_read;
      const { data, error: updateError } = await supabase
        .from('messages')
        .update({ is_read: nextRead })
        .eq('id', msg.id)
        .select();
      if (updateError) throw new Error(updateError.message);
      if (!data || data.length === 0) {
        throw new Error('Update blocked by Row Level Security. Verify your admin email matches messages.sql.');
      }

      setRecords((prev) => ({
        ...prev,
        messages: prev.messages.map((item) =>
          item.id === msg.id ? { ...item, is_read: nextRead } : item,
        ),
      }));
      showToast(nextRead ? 'Marked as read' : 'Marked as unread');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not update message status.');
    } finally {
      setTogglingReadId(null);
    }
  };

  const activeItems = records[activeTab] || [];
  const activeTabMeta = TABS.find((t) => t.id === activeTab);
  const unreadMessagesCount = records.messages.filter((m) => !m.is_read).length;
  const isMessagesTab = activeTab === 'messages';

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#090d16]">
      {/* Sticky Admin Header */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur-md dark:border-slate-800 dark:bg-[#090d16]/90">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <span className="flex h-9 min-w-9 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-600 to-teal-500 px-2 font-mono text-xs font-bold text-white shadow-sm">
              CSC
            </span>
            <div>
              <h1 className="text-sm font-bold text-slate-900 sm:text-base dark:text-slate-50">
                Portfolio Admin
              </h1>
              <p className="hidden items-center gap-1 text-[11px] text-slate-600 sm:flex dark:text-slate-400">
                <ShieldCheck className="h-3 w-3 text-teal-600 dark:text-teal-400" aria-hidden="true" />
                {user?.email}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={import.meta.env.BASE_URL || '/'}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-indigo-300 hover:text-indigo-700 sm:inline-flex dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-teal-400/50 dark:hover:text-teal-300"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              View Live Site
            </a>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition-colors hover:border-indigo-300 hover:text-indigo-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-teal-400/50"
            >
              {isDark ? <Sun className="h-4 w-4" aria-hidden="true" /> : <Moon className="h-4 w-4" aria-hidden="true" />}
            </button>

            <button
              type="button"
              onClick={onLogout}
              className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700 transition-colors hover:bg-rose-100 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-300 dark:hover:bg-rose-500/20"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
        {/* Live Toast Success Message */}
        {toast && (
          <div
            role="status"
            aria-live="polite"
            className="flex items-center gap-2.5 rounded-2xl border border-teal-300 bg-teal-50 px-4 py-3 text-sm font-semibold text-teal-900 shadow-sm dark:border-teal-500/40 dark:bg-teal-500/15 dark:text-teal-200"
          >
            <CheckCircle2 className="h-5 w-5 shrink-0 text-teal-600 dark:text-teal-400" aria-hidden="true" />
            <span>{toast.message}</span>
            {!isMessagesTab && (
              <span className="ml-auto text-xs font-normal opacity-80">
                Refresh the public portfolio to see changes.
              </span>
            )}
          </div>
        )}

        {/* Global Error Banner */}
        {error && (
          <div
            role="alert"
            className="flex items-start gap-2.5 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-900 dark:border-rose-500/35 dark:bg-rose-500/10 dark:text-rose-200"
          >
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
            <span>{error}</span>
          </div>
        )}

        {/* Tab Bar + Live Counters */}
        <div
          role="tablist"
          aria-label="Manage portfolio sections"
          className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5"
        >
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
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
                className={`flex items-center justify-between gap-2 rounded-2xl border p-4 text-left transition-all ${
                  isActive
                    ? 'border-indigo-500 bg-indigo-600 text-white shadow-md shadow-indigo-600/20'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-indigo-300 dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-200 dark:hover:border-teal-400/50'
                }`}
              >
                <div className="flex min-w-0 items-center gap-2">
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="truncate text-xs font-bold sm:text-sm">{tab.label}</span>
                </div>
                <span
                  className={`shrink-0 rounded-full px-2 py-0.5 font-mono text-[11px] font-bold ${
                    isActive
                      ? 'bg-white/20 text-white'
                      : showUnread
                        ? 'bg-teal-100 text-teal-800 dark:bg-teal-500/20 dark:text-teal-300'
                        : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  {loading ? '…' : badgeText}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Section Action Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-slate-50">
              {activeTabMeta?.label}
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              {isMessagesTab
                ? 'Private inbox submitted from your public contact form — visible only to you.'
                : 'Changes write directly to Supabase and appear live on refresh.'}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={loadAll}
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-indigo-300 disabled:opacity-60 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} aria-hidden="true" />
              Refresh
            </button>

            {!isMessagesTab && (
              <button
                type="button"
                onClick={openAddForm}
                className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white shadow-sm shadow-indigo-600/20 transition-colors hover:bg-indigo-500"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                Add New
              </button>
            )}
          </div>
        </div>

        {/* Add / Edit Form Panel */}
        {formOpen && (
          <section
            aria-label={editingItem ? `Edit ${activeTabMeta?.label}` : `Add ${activeTabMeta?.label}`}
            className="rounded-2xl border border-indigo-300 bg-white p-6 shadow-md dark:border-indigo-500/40 dark:bg-slate-900"
          >
            <h3 className="mb-4 text-base font-bold text-slate-900 dark:text-slate-50">
              {editingItem ? `Edit ${activeTabMeta?.label.slice(0, -1)}` : `Add New ${activeTabMeta?.label.slice(0, -1)}`}
            </h3>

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

            {activeTab === 'projects' && (
              <ProjectForm
                key={editingItem?.id || 'new-proj'}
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

        {/* Item List */}
        {loading ? (
          <div className="space-y-3">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="h-20 animate-pulse rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900/70"
              />
            ))}
          </div>
        ) : isMessagesTab && messagesError ? (
          <div
            role="alert"
            className="rounded-2xl border border-dashed border-amber-300 bg-amber-50/70 p-6 text-sm text-amber-950 dark:border-amber-500/35 dark:bg-amber-500/10 dark:text-amber-200"
          >
            <p className="font-bold">Messages table is not set up yet</p>
            <p className="mt-1 text-xs leading-relaxed">
              Run <code className="font-mono">supabase/messages.sql</code> in your Supabase SQL Editor, then click <strong>Refresh</strong>. ({messagesError})
            </p>
          </div>
        ) : isMessagesTab ? (
          activeItems.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center dark:border-slate-800 dark:bg-slate-900/60">
              <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                No messages yet.
              </p>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                Submissions from your public contact form will appear here privately.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {activeItems.map((msg) => {
                const isConfirming = confirmDeleteId === msg.id;
                const isDeleting = deletingId === msg.id;
                const isToggling = togglingReadId === msg.id;
                const replyHref = `mailto:${msg.email}?subject=${encodeURIComponent(
                  msg.subject ? `Re: ${msg.subject}` : 'Re: Portfolio Inquiry',
                )}`;

                return (
                  <article
                    key={msg.id}
                    className={`rounded-2xl border p-5 shadow-xs transition-colors ${
                      msg.is_read
                        ? 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900/70'
                        : 'border-teal-300 bg-white ring-1 ring-teal-500/20 dark:border-teal-500/45 dark:bg-slate-900'
                    }`}
                  >
                    <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          {!msg.is_read && (
                            <span className="h-2 w-2 rounded-full bg-teal-500" aria-label="Unread" />
                          )}
                          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-50">
                            {msg.subject || '(No subject)'}
                          </h3>
                          <span
                            className={`rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold ${
                              msg.is_read
                                ? 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400'
                                : 'bg-teal-100 text-teal-800 dark:bg-teal-500/20 dark:text-teal-300'
                            }`}
                          >
                            {msg.is_read ? 'Read' : 'New'}
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                          <strong className="text-slate-800 dark:text-slate-200">{msg.name}</strong>{' '}
                          &lt;
                          <a
                            href={replyHref}
                            className="text-indigo-700 hover:underline dark:text-teal-300"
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
                          className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-indigo-500"
                        >
                          <Reply className="h-3.5 w-3.5" aria-hidden="true" />
                          Reply
                        </a>

                        <button
                          type="button"
                          disabled={isToggling}
                          onClick={() => handleToggleRead(msg)}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-indigo-300 hover:text-indigo-700 disabled:opacity-60 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-teal-400/50"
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
                              className="inline-flex items-center gap-1 rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-rose-500 disabled:opacity-60"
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
                              className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(msg.id)}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-700 transition-colors hover:bg-rose-100 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-300 dark:hover:bg-rose-500/20"
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                            Delete
                          </button>
                        )}
                      </div>
                    </div>

                    <p className="mt-4 whitespace-pre-wrap break-words rounded-xl border border-slate-100 bg-slate-50/80 p-3.5 text-sm leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-200">
                      {msg.message}
                    </p>
                  </article>
                );
              })}
            </div>
          )
        ) : activeItems.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center dark:border-slate-800 dark:bg-slate-900/60">
            <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
              No {activeTab} in Supabase yet.
            </p>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
              Click <strong>Add New</strong> above to publish your first entry live.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {activeItems.map((item) => {
              const isConfirming = confirmDeleteId === item.id;
              const isDeleting = deletingId === item.id;

              const title = activeTab === 'skills' ? item.name : item.title;
              const subtitle =
                activeTab === 'certifications'
                  ? `${item.issuer}${item.date ? ` • ${item.date}` : ''}`
                  : activeTab === 'achievements'
                    ? `${item.organization}${item.date ? ` • ${item.date}` : ''}`
                    : activeTab === 'projects'
                      ? `${item.category}${item.tech?.length ? ` • ${item.tech.join(', ')}` : ''}`
                      : `${item.category} • sort #${item.sort_order ?? 0}`;

              const badge =
                activeTab === 'certifications'
                  ? item.category
                  : activeTab === 'projects'
                    ? item.featured
                      ? 'Featured'
                      : item.category
                    : activeTab === 'skills'
                      ? item.category
                      : item.date || '';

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
                  className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs transition-colors hover:border-indigo-300 sm:flex-row sm:items-center dark:border-slate-800 dark:bg-slate-900/80 dark:hover:border-indigo-500/40"
                >
                  <div className="flex min-w-0 items-center gap-3.5">
                    {previewImg ? (
                      <img
                        src={previewImg}
                        alt=""
                        className="h-12 w-16 shrink-0 rounded-lg border border-slate-200 object-cover dark:border-slate-700"
                      />
                    ) : iconName ? (
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 dark:bg-slate-800">
                        <DynamicIcon name={iconName} />
                      </span>
                    ) : (
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300">
                        <BadgeCheck className="h-4 w-4" aria-hidden="true" />
                      </span>
                    )}

                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="truncate text-sm font-bold text-slate-900 dark:text-slate-50">
                          {title}
                        </h3>
                        {badge && (
                          <span className="rounded-full border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[10px] font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
                            {badge}
                          </span>
                        )}
                      </div>
                      <p className="mt-0.5 truncate text-xs text-slate-600 dark:text-slate-400">
                        {subtitle}
                      </p>
                      {activeTab === 'achievements' && item.description && (
                        <p className="mt-1 line-clamp-1 text-xs text-slate-600 dark:text-slate-400">
                          {item.description}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Row Actions */}
                  <div className="flex shrink-0 items-center gap-2 self-end sm:self-center">
                    <button
                      type="button"
                      onClick={() => openEditForm(item)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-indigo-300 hover:text-indigo-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-teal-400/50"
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
                          className="inline-flex items-center gap-1 rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-rose-500 disabled:opacity-60"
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
                          className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(item.id)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-700 transition-colors hover:bg-rose-100 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-300 dark:hover:bg-rose-500/20"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        Delete
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
