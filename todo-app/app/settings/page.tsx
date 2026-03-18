'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Check, Pencil, Trash2, Plus, RotateCcw } from 'lucide-react';
import { useUser } from '@/src/hooks/useUser';
import { usePreferences } from '@/src/hooks/usePreferences';
import { useCategories, BUILT_IN_IDS, COLOR_OPTIONS } from '@/src/hooks/useCategories';
import { Button } from '@/src/components/ui/button';
import { Input } from '@/src/components/ui/Input';
import { Card } from '@/src/components/ui/Card';
import { Badge } from '@/src/components/ui/Badge';
import { Avatar } from '@/src/components/ui/Avatar';
import { Spinner } from '@/src/components/ui/Spinner';
import { CardVariant } from '@/src/types/preferences';
import clsx from 'clsx';

const CARD_VARIANTS: { value: CardVariant; label: string; desc: string }[] = [
  { value: 'default',  label: 'Default',  desc: 'Clean & minimal' },
  { value: 'elevated', label: 'Elevated', desc: 'Floating look' },
  { value: 'bordered', label: 'Bordered', desc: 'Clear edges' },
  { value: 'ghost',    label: 'Ghost',    desc: 'Transparent' },
  { value: 'glass',    label: 'Glass',    desc: 'Frosted glass' },
];

export default function SettingsPage() {
  const router = useRouter();
  const { user, isLoggedIn, isHydrated, updateProfile, changePassword, logout } = useUser();
  const { preferences, setCardVariant, setBadgeSize } = usePreferences();
  const {
    allCategories, updateBuiltIn, resetBuiltIn,
    addCustom, updateCustom, deleteCustom,
  } = useCategories();

  // Profile state
  const [username, setUsername] = useState('');
  const [avatarUrl, setAvatarUrl] = useState('');
  const [bio, setBio] = useState('');
  const [profileSaved, setProfileSaved] = useState(false);

  // Password state
  const [currentPw, setCurrentPw] = useState('');
  const [newPw, setNewPw] = useState('');
  const [confirmPw, setConfirmPw] = useState('');
  const [pwError, setPwError] = useState('');
  const [pwSaved, setPwSaved] = useState(false);

  // Category editing state
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editLabel, setEditLabel] = useState('');
  const [editEmoji, setEditEmoji] = useState('');
  const [editColor, setEditColor] = useState(COLOR_OPTIONS[6].colorClass);

  // New category form state
  const [showAddForm, setShowAddForm] = useState(false);
  const [newLabel, setNewLabel] = useState('');
  const [newEmoji, setNewEmoji] = useState('');
  const [newColor, setNewColor] = useState(COLOR_OPTIONS[6].colorClass);

  useEffect(() => {
    if (isHydrated && !isLoggedIn) router.replace('/login');
  }, [isHydrated, isLoggedIn, router]);

  useEffect(() => {
    if (user) {
      setUsername(user.username);
      setAvatarUrl(user.avatarUrl ?? '');
      setBio(user.bio ?? '');
    }
  }, [user]);

  const handleSaveProfile = () => {
    updateProfile({ username: username.trim(), avatarUrl: avatarUrl.trim(), bio: bio.trim() });
    setProfileSaved(true);
    setTimeout(() => setProfileSaved(false), 2000);
  };

  const handleChangePassword = () => {
    setPwError('');
    if (newPw !== confirmPw) { setPwError('Passwords do not match'); return; }
    const result = changePassword(currentPw, newPw);
    if (!result.ok) { setPwError(result.error ?? 'Error'); return; }
    setCurrentPw(''); setNewPw(''); setConfirmPw('');
    setPwSaved(true);
    setTimeout(() => setPwSaved(false), 2000);
  };

  const startEdit = (id: string, label: string, emoji: string, colorClass: string) => {
    setEditingId(id);
    setEditLabel(label);
    setEditEmoji(emoji);
    setEditColor(colorClass);
    setShowAddForm(false);
  };

  const saveEdit = () => {
    if (!editingId) return;
    const isBuiltIn = BUILT_IN_IDS.includes(editingId as typeof BUILT_IN_IDS[number]);
    if (isBuiltIn) {
      updateBuiltIn(editingId, { label: editLabel.trim(), emoji: editEmoji.trim() });
    } else {
      updateCustom(editingId, { label: editLabel.trim(), emoji: editEmoji.trim(), colorClass: editColor });
    }
    setEditingId(null);
  };

  const handleAddCustom = () => {
    if (!newLabel.trim()) return;
    addCustom(newLabel.trim(), newEmoji.trim() || '🏷️', newColor);
    setNewLabel(''); setNewEmoji(''); setNewColor(COLOR_OPTIONS[6].colorClass);
    setShowAddForm(false);
  };

  if (!isHydrated || !isLoggedIn) {
    return (
      <div className="min-h-screen bg-zinc-50 flex items-center justify-center">
        <Spinner size="md" />
      </div>
    );
  }

  const { badgeSize, cardVariant } = preferences;

  return (
    <div className="min-h-screen bg-zinc-50">
      <div className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-zinc-100">
        <div className="max-w-2xl mx-auto px-4 h-14 flex items-center gap-3">
          <Link href="/" className="flex items-center gap-1.5 text-xs font-medium text-zinc-400 hover:text-zinc-700 transition-colors">
            <ArrowLeft size={13} />
            back to tasks
          </Link>
          <span className="text-zinc-200">/</span>
          <span className="text-sm font-semibold text-zinc-800">Settings</span>
        </div>
      </div>

      <main className="max-w-2xl mx-auto px-4 py-10 space-y-10">

        {/* ── Profile ── */}
        <section>
          <h2 className="text-xs font-semibold uppercase tracking-widest text-zinc-400 mb-4">Profile</h2>
          <Card variant="elevated" padding="lg">
            <div className="flex items-start gap-5 mb-6">
              <Avatar name={username || 'You'} src={avatarUrl || undefined} size="lg" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-zinc-800">{username || 'Your Name'}</p>
                <p className="text-xs text-zinc-400 mt-0.5 truncate">{bio || 'No bio yet'}</p>
              </div>
            </div>
            <div className="space-y-4">
              <Input label="Username" value={username} onChange={e => setUsername(e.target.value)} placeholder="yourname" />
              <Input label="Bio" value={bio} onChange={e => setBio(e.target.value)} placeholder="a short bio..." />
              <Input label="Avatar URL" value={avatarUrl} onChange={e => setAvatarUrl(e.target.value)} placeholder="https://..." hint="Paste a direct image URL" />
            </div>
            <div className="flex items-center gap-3 mt-5">
              <Button variant="primary" size="md" onClick={handleSaveProfile} disabled={!username.trim()}>
                Save Profile
              </Button>
              {profileSaved && <span className="text-xs text-emerald-600 font-medium">Saved ✓</span>}
            </div>
          </Card>
        </section>

        {/* ── Appearance ── */}
        <section>
          <h2 className="text-xs font-semibold uppercase tracking-widest text-zinc-400 mb-4">Appearance</h2>
          <Card variant="elevated" padding="lg" className="space-y-6">
            <div>
              <p className="text-xs font-medium text-zinc-500 mb-3">Todo Card Style</p>
              <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                {CARD_VARIANTS.map(v => (
                  <button key={v.value} onClick={() => setCardVariant(v.value)} className="text-left focus:outline-none">
                    <Card variant={v.value} padding="sm" className={clsx('transition-all', cardVariant === v.value && 'ring-2 ring-primary-500')}>
                      <div className="flex items-start justify-between mb-1">
                        <p className="text-[11px] font-semibold text-zinc-800">{v.label}</p>
                        {cardVariant === v.value && <Check size={10} className="text-primary-600 flex-shrink-0" />}
                      </div>
                      <p className="text-[10px] text-zinc-400">{v.desc}</p>
                    </Card>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-medium text-zinc-500 mb-3">Badge Size</p>
              <div className="flex gap-2">
                {(['sm', 'md'] as const).map(size => (
                  <button
                    key={size}
                    onClick={() => setBadgeSize(size)}
                    className={clsx(
                      'px-4 py-1.5 text-xs font-semibold rounded-xl border transition-all',
                      badgeSize === size ? 'bg-zinc-900 text-white border-zinc-900' : 'bg-zinc-50 text-zinc-400 border-zinc-200 hover:bg-zinc-100'
                    )}
                  >
                    {size === 'sm' ? 'Small' : 'Medium'}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-medium text-zinc-500 mb-3">Preview</p>
              <div className="space-y-2">
                {[
                  { label: 'Design homepage', done: true, priorityColor: 'bg-rose-400', categoryLabel: 'Work', categoryColor: 'bg-indigo-100 text-indigo-700', priorityLabel: 'Urgent', priorityEmoji: '🔥', priorityVariant: 'urgent' as const },
                  { label: 'Write unit tests', done: false, priorityColor: 'bg-blue-400', categoryLabel: 'Learning', categoryColor: 'bg-amber-100 text-amber-700', priorityLabel: 'Medium', priorityEmoji: '✨', priorityVariant: 'medium' as const },
                ].map(item => (
                  <Card key={item.label} variant={cardVariant} padding="none">
                    <div className="flex items-center gap-3 px-4 py-3.5">
                      <div className={clsx('w-1 h-7 rounded-full flex-shrink-0', item.priorityColor)} />
                      <div className={clsx('w-5 h-5 rounded-md border-2 flex items-center justify-center flex-shrink-0', item.done ? 'bg-zinc-900 border-zinc-900' : 'border-zinc-300')}>
                        {item.done && <svg width="10" height="8" viewBox="0 0 10 8" fill="none"><path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>}
                      </div>
                      <p className={clsx('flex-1 text-sm font-medium truncate', item.done ? 'line-through text-zinc-400' : 'text-zinc-800')}>{item.label}</p>
                      <div className="flex items-center gap-1.5 flex-shrink-0">
                        <Badge variant="default" className={item.categoryColor} size={badgeSize}>{item.categoryLabel}</Badge>
                        <Badge variant={item.priorityVariant} emoji={item.priorityEmoji} size={badgeSize}>{item.priorityLabel}</Badge>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </Card>
        </section>

        {/* ── Categories ── */}
        <section>
          <h2 className="text-xs font-semibold uppercase tracking-widest text-zinc-400 mb-4">Categories</h2>
          <Card variant="elevated" padding="lg" className="space-y-1">

            {allCategories.map(cat => (
              <div key={cat.id}>
                {editingId === cat.id ? (
                  /* Inline edit form */
                  <div className="flex flex-col gap-3 py-3 px-1 border-b border-zinc-100 last:border-0">
                    <div className="flex items-center gap-2">
                      <input
                        value={editEmoji}
                        onChange={e => setEditEmoji(e.target.value)}
                        placeholder="😀"
                        className="w-12 text-center text-lg border border-zinc-200 rounded-lg py-1.5 outline-none focus:border-zinc-400"
                      />
                      <input
                        value={editLabel}
                        onChange={e => setEditLabel(e.target.value)}
                        placeholder="Category name"
                        className="flex-1 text-sm font-medium border border-zinc-200 rounded-lg px-3 py-1.5 outline-none focus:border-zinc-400"
                        onKeyDown={e => e.key === 'Enter' && saveEdit()}
                      />
                    </div>
                    {!cat.isBuiltIn && (
                      <div className="flex gap-1.5 flex-wrap">
                        {COLOR_OPTIONS.map(opt => (
                          <button
                            key={opt.colorClass}
                            type="button"
                            onClick={() => setEditColor(opt.colorClass)}
                            className={clsx('w-6 h-6 rounded-full border-2 transition-all', editColor === opt.colorClass ? 'border-zinc-700 scale-110' : 'border-transparent')}
                            style={{ backgroundColor: opt.hex }}
                          />
                        ))}
                      </div>
                    )}
                    <div className="flex gap-2">
                      <Button variant="primary" size="sm" onClick={saveEdit} disabled={!editLabel.trim()}>Save</Button>
                      <Button variant="ghost" size="sm" onClick={() => setEditingId(null)}>Cancel</Button>
                      {cat.isBuiltIn && (
                        <Button variant="ghost" size="sm" onClick={() => { resetBuiltIn(cat.id); setEditingId(null); }} className="ml-auto text-zinc-400">
                          <RotateCcw size={12} className="mr-1" /> Reset
                        </Button>
                      )}
                    </div>
                  </div>
                ) : (
                  /* Display row */
                  <div className="flex items-center gap-3 py-2.5 px-1 border-b border-zinc-50 last:border-0 group/row">
                    <span className="text-base leading-none w-6 text-center">{cat.emoji}</span>
                    <span className="flex-1 text-sm font-medium text-zinc-800">{cat.label}</span>
                    <Badge variant="default" className={cat.colorClass} size="sm">{cat.label}</Badge>
                    <div className="flex gap-1 opacity-0 group-hover/row:opacity-100 transition-opacity">
                      <button
                        onClick={() => startEdit(cat.id, cat.label, cat.emoji, cat.colorClass)}
                        className="p-1.5 rounded-lg hover:bg-zinc-100 text-zinc-400 hover:text-zinc-600 transition-colors"
                      >
                        <Pencil size={12} />
                      </button>
                      {!cat.isBuiltIn && (
                        <button
                          onClick={() => deleteCustom(cat.id)}
                          className="p-1.5 rounded-lg hover:bg-rose-50 text-zinc-400 hover:text-rose-500 transition-colors"
                        >
                          <Trash2 size={12} />
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>
            ))}

            {/* Add custom category */}
            {showAddForm ? (
              <div className="flex flex-col gap-3 pt-4 mt-2 border-t border-zinc-100">
                <div className="flex items-center gap-2">
                  <input
                    value={newEmoji}
                    onChange={e => setNewEmoji(e.target.value)}
                    placeholder="😀"
                    className="w-12 text-center text-lg border border-zinc-200 rounded-lg py-1.5 outline-none focus:border-zinc-400"
                    autoFocus
                  />
                  <input
                    value={newLabel}
                    onChange={e => setNewLabel(e.target.value)}
                    placeholder="Category name"
                    className="flex-1 text-sm font-medium border border-zinc-200 rounded-lg px-3 py-1.5 outline-none focus:border-zinc-400"
                    onKeyDown={e => e.key === 'Enter' && handleAddCustom()}
                  />
                </div>
                <div className="flex gap-1.5 flex-wrap">
                  {COLOR_OPTIONS.map(opt => (
                    <button
                      key={opt.colorClass}
                      type="button"
                      onClick={() => setNewColor(opt.colorClass)}
                      className={clsx('w-6 h-6 rounded-full border-2 transition-all', newColor === opt.colorClass ? 'border-zinc-700 scale-110' : 'border-transparent')}
                      style={{ backgroundColor: opt.hex }}
                    />
                  ))}
                </div>
                <div className="flex gap-2">
                  <Button variant="primary" size="sm" onClick={handleAddCustom} disabled={!newLabel.trim()}>Add</Button>
                  <Button variant="ghost" size="sm" onClick={() => setShowAddForm(false)}>Cancel</Button>
                </div>
              </div>
            ) : (
              <button
                onClick={() => { setShowAddForm(true); setEditingId(null); }}
                className="flex items-center gap-2 mt-3 pt-3 border-t border-zinc-100 text-xs font-semibold text-zinc-400 hover:text-zinc-600 transition-colors w-full"
              >
                <Plus size={13} />
                Add custom category
              </button>
            )}
          </Card>
        </section>

        {/* ── Account ── */}
        <section>
          <h2 className="text-xs font-semibold uppercase tracking-widest text-zinc-400 mb-4">Account</h2>
          <Card variant="elevated" padding="lg" className="space-y-6">
            <div>
              <p className="text-xs font-medium text-zinc-500 mb-3">Change Password</p>
              <div className="space-y-3">
                <Input label="Current Password" type="password" value={currentPw} onChange={e => setCurrentPw(e.target.value)} placeholder="••••••••" />
                <Input label="New Password" type="password" value={newPw} onChange={e => setNewPw(e.target.value)} placeholder="••••••••" />
                <Input label="Confirm New Password" type="password" value={confirmPw} onChange={e => setConfirmPw(e.target.value)} placeholder="••••••••" />
                {pwError && <p className="text-sm text-rose-600 bg-rose-50 rounded-xl px-3 py-2">{pwError}</p>}
                <div className="flex items-center gap-3">
                  <Button variant="outline" size="md" onClick={handleChangePassword} disabled={!currentPw || !newPw || !confirmPw}>
                    Update Password
                  </Button>
                  {pwSaved && <span className="text-xs text-emerald-600 font-medium">Updated ✓</span>}
                </div>
              </div>
            </div>
            <div className="pt-4 border-t border-zinc-100">
              <p className="text-xs text-zinc-400 mb-3">Signing out will keep your todos saved on this device.</p>
              <Button variant="danger" size="md" onClick={() => { logout(); router.replace('/login'); }}>
                Log out
              </Button>
            </div>
          </Card>
        </section>

      </main>
    </div>
  );
}
