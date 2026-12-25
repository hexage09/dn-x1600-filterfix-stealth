import React, { useEffect, useMemo, useState } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  limit,
  onSnapshot,
  query,
  serverTimestamp,
  where,
  type Timestamp,
} from 'firebase/firestore';
import {
  AlertTriangle,
  CheckCircle2,
  LogIn,
  LogOut,
  MessageSquarePlus,
  ShieldAlert,
  Star,
  Trash2,
  UserCheck,
  UserX,
} from 'lucide-react';
import { FILTER_CHARACTERS, QUICK_EMOJIS } from '../data/firmwareMeta';
import {
  auth,
  db,
  handleFirestoreError,
  OperationType,
  signInWithGoogleAccount,
  signOutGoogleAccount,
} from '../firebase';
import type { Locale, TranslationDictionary } from '../i18n/translations';

type ReviewVersionKey = '3.4A' | '3.4B' | '3.4C';
type ReviewFilterKey = 'ALL' | '3.4A' | '3.4B' | '3.4C';
type SafetyStatus = 'safe' | 'minor_issue' | 'danger_crash';
type PlatformChoice = 'Windows' | 'macOS' | 'Linux' | 'Other';

const V34_VERSIONS = new Set<string>(['3.4A', '3.4B', '3.4C']);

function formatReviewVersion(v: string): string {
  return V34_VERSIONS.has(v) ? `v${v}` : v;
}

interface FeedbackReportDoc {
  id: string;
  version: ReviewVersionKey;
  rating: number;
  safetyStatus: SafetyStatus;
  favoriteFilter: string;
  platform: PlatformChoice;
  isAnonymous: boolean;
  authorName: string;
  authorUid?: string | null;
  comment: string;
  language: Locale;
  isPublic: boolean;
  createdAt?: Timestamp | null;
}

interface CommunityBoardSectionProps {
  t: TranslationDictionary;
  lang: Locale;
}

const ADMIN_EMAIL = 'hexage09@gmail.com';

export function CommunityBoardSection({ t, lang }: CommunityBoardSectionProps) {
  const { board } = t;

  const [reports, setReports] = useState<FeedbackReportDoc[]>([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<User | null>(null);

  // Filters for list
  const [filterVersion, setFilterVersion] = useState<ReviewFilterKey>('ALL');
  const [filterSafety, setFilterSafety] = useState<'ALL' | SafetyStatus>('ALL');

  // Form states
  const [isAnonymous, setIsAnonymous] = useState(true);
  const [authorHandle, setAuthorHandle] = useState('');
  const [version, setVersion] = useState<ReviewVersionKey>('3.4B');
  const [rating, setRating] = useState<number>(5);
  const [safetyStatus, setSafetyStatus] = useState<SafetyStatus>('safe');
  const [favoriteFilter, setFavoriteFilter] = useState<string>('');
  const [platform, setPlatform] = useState<PlatformChoice>('Windows');
  const [comment, setComment] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [feedbackNotice, setFeedbackNotice] = useState<{ type: 'ok' | 'err'; text: string } | null>(
    null,
  );

  useEffect(() => {
    const unsubAuth = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      if (currentUser?.displayName && !authorHandle) {
        setAuthorHandle(currentUser.displayName.slice(0, 40));
      }
    });
    return unsubAuth;
  }, [authorHandle]);

  useEffect(() => {
    const path = 'feedback_reports';
    const q = query(collection(db, path), where('isPublic', '==', true), limit(80));
    const unsub = onSnapshot(
      q,
      (snap) => {
        const list: FeedbackReportDoc[] = snap.docs
          .map((d) => ({
            id: d.id,
            ...(d.data() as Omit<FeedbackReportDoc, 'id'>),
          }))
          .filter((item) => V34_VERSIONS.has(item.version));
        list.sort((a, b) => {
          const aSec = a.createdAt?.seconds ?? Number.MAX_SAFE_INTEGER;
          const bSec = b.createdAt?.seconds ?? Number.MAX_SAFE_INTEGER;
          return bSec - aSec;
        });
        setReports(list);
        setLoading(false);
      },
      (err) => {
        setLoading(false);
        handleFirestoreError(err, OperationType.LIST, path);
      },
    );
    return unsub;
  }, []);

  const stats = useMemo(() => {
    if (reports.length === 0) {
      return { total: 0, avgRating: '—', safePct: '—' };
    }
    const sum = reports.reduce((acc, r) => acc + (Number(r.rating) || 0), 0);
    const safeCount = reports.filter((r) => r.safetyStatus === 'safe').length;
    return {
      total: reports.length,
      avgRating: (sum / reports.length).toFixed(1),
      safePct: `${Math.round((safeCount / reports.length) * 100)}%`,
    };
  }, [reports]);

  const filteredReports = useMemo(() => {
    return reports.filter((r) => {
      if (filterVersion !== 'ALL' && r.version !== filterVersion) {
        return false;
      }
      if (filterSafety !== 'ALL' && r.safetyStatus !== filterSafety) return false;
      return true;
    });
  }, [reports, filterVersion, filterSafety]);

  const handleGoogleSignIn = async () => {
    try {
      const cred = await signInWithGoogleAccount();
      setIsAnonymous(false);
      if (cred.user.displayName) {
        setAuthorHandle(cred.user.displayName.slice(0, 40));
      }
    } catch (err) {
      console.error('Google Sign-In failed:', err);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedbackNotice(null);

    const trimmedComment = comment.trim().slice(0, 1000);
    if (!trimmedComment) {
      setFeedbackNotice({ type: 'err', text: board.submitError });
      return;
    }

    const displayName = isAnonymous
      ? 'Anonymous'
      : (authorHandle.trim() || user?.displayName || 'Anonymous').slice(0, 40);

    const attachUid =
      !isAnonymous && user && user.emailVerified ? user.uid : null;

    setSubmitting(true);
    const path = 'feedback_reports';
    try {
      await addDoc(collection(db, path), {
        version,
        rating: Math.max(1, Math.min(5, Math.round(rating))),
        safetyStatus,
        favoriteFilter: favoriteFilter.slice(0, 32),
        platform,
        isAnonymous,
        authorName: displayName,
        authorUid: attachUid,
        comment: trimmedComment,
        language: lang,
        isPublic: true,
        createdAt: serverTimestamp(),
      });
      setComment('');
      setFeedbackNotice({ type: 'ok', text: board.submitSuccess });
    } catch (err) {
      setFeedbackNotice({ type: 'err', text: board.submitError });
      handleFirestoreError(err, OperationType.CREATE, path);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (reportId: string) => {
    const path = `feedback_reports/${reportId}`;
    try {
      await deleteDoc(doc(db, 'feedback_reports', reportId));
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, path);
    }
  };

  const canDeleteReport = (r: FeedbackReportDoc) => {
    if (!user || !user.emailVerified) return false;
    if (user.email === ADMIN_EMAIL) return true;
    return Boolean(r.authorUid && r.authorUid === user.uid);
  };

  const filterSelectOptions = useMemo(() => {
    const list: string[] = [];
    for (const fc of FILTER_CHARACTERS) {
      list.push(fc.normalLabel);
      list.push(fc.isolatorLabel.replace(/\s+/g, ' '));
    }
    return list;
  }, []);

  const formatTime = (ts?: Timestamp | null) => {
    if (!ts || typeof ts.toDate !== 'function') return '';
    return ts.toDate().toLocaleDateString(t.meta.dateLocale, {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <section id="board" className="scroll-mt-24 py-16 md:py-20 border-t border-slate-800/80">
      <div className="max-w-6xl mx-auto px-6 space-y-10">
        {/* Header & Live Aggregates */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-mono tracking-wider uppercase text-cyan-400">
              05 · Community Field Reports
            </p>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white">
              {board.sectionTitle}
            </h2>
            <p className="text-base text-slate-300 leading-relaxed">{board.sectionSubtitle}</p>
          </div>

          <div className="grid grid-cols-3 gap-4 rounded-xl border border-slate-800 bg-[#0F1624] px-5 py-4 shrink-0">
            <div>
              <p className="text-[11px] font-mono text-slate-400">{board.statsTotal}</p>
              <p className="text-xl font-mono font-bold text-white tabular-nums">{stats.total}</p>
            </div>
            <div>
              <p className="text-[11px] font-mono text-slate-400">{board.statsAvg}</p>
              <p className="text-xl font-mono font-bold text-amber-300 tabular-nums">
                {stats.avgRating}
              </p>
            </div>
            <div>
              <p className="text-[11px] font-mono text-slate-400">{board.statsSafe}</p>
              <p className="text-xl font-mono font-bold text-emerald-300 tabular-nums">
                {stats.safePct}
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Submission Form */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-5 rounded-xl border border-blue-500/30 bg-[#0F1624] p-6 space-y-5"
          >
            <div className="flex items-center gap-2 text-blue-300">
              <MessageSquarePlus className="w-5 h-5" />
              <h3 className="text-lg font-bold text-white">{board.formTitle}</h3>
            </div>

            {/* Identity Toggle: Anonymous vs Named/Account */}
            <div className="space-y-2.5">
              <label className="text-xs font-semibold text-slate-300 block">
                {board.identityModeLabel}
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setIsAnonymous(true)}
                  className={`flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg border text-xs font-semibold transition-colors cursor-pointer ${
                    isAnonymous
                      ? 'border-cyan-400/70 bg-cyan-950/30 text-cyan-200'
                      : 'border-slate-800 bg-[#0A101B] text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <UserX className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">{board.anonOption}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setIsAnonymous(false)}
                  className={`flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg border text-xs font-semibold transition-colors cursor-pointer ${
                    !isAnonymous
                      ? 'border-blue-400/70 bg-blue-950/35 text-blue-200'
                      : 'border-slate-800 bg-[#0A101B] text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <UserCheck className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">{board.namedOption}</span>
                </button>
              </div>

              {!isAnonymous && (
                <div className="space-y-2 pt-1">
                  <input
                    type="text"
                    maxLength={40}
                    value={authorHandle}
                    onChange={(e) => setAuthorHandle(e.target.value)}
                    placeholder={board.handlePlaceholder}
                    className="w-full rounded-lg border border-slate-700 bg-[#080D17] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-blue-400"
                  />
                  {user ? (
                    <div className="flex items-center justify-between text-xs text-emerald-300 bg-emerald-950/20 border border-emerald-500/30 rounded-lg px-3 py-2">
                      <span className="truncate">
                        {board.googleSignedInAs} {user.displayName || user.email}
                      </span>
                      <button
                        type="button"
                        onClick={() => signOutGoogleAccount()}
                        className="inline-flex items-center gap-1 text-slate-300 hover:text-white ml-2 shrink-0 cursor-pointer"
                      >
                        <LogOut className="w-3 h-3" />
                        <span>{board.googleSignOutBtn}</span>
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={handleGoogleSignIn}
                      className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 rounded-lg border border-slate-700 hover:border-blue-400/60 bg-[#0A101B] text-xs text-slate-300 hover:text-white transition-colors cursor-pointer"
                    >
                      <LogIn className="w-3.5 h-3.5 text-blue-400" />
                      <span>{board.googleFillBtn}</span>
                    </button>
                  )}
                </div>
              )}
            </div>

            {/* Version & Star Rating */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-xs font-semibold text-slate-300 block">
                  {board.versionLabel}
                </label>
                <div className="grid grid-cols-3 gap-1.5">
                  {(['3.4A', '3.4B', '3.4C'] as const).map((v) => (
                    <button
                      key={v}
                      type="button"
                      onClick={() => setVersion(v)}
                      className={`py-2.5 rounded-lg border font-mono text-xs font-bold transition-colors cursor-pointer ${
                        version === v
                          ? v === '3.4A'
                            ? 'border-rose-400 bg-rose-950/35 text-rose-200'
                            : v === '3.4B'
                            ? 'border-cyan-400 bg-cyan-950/35 text-cyan-200'
                            : 'border-amber-400 bg-amber-950/35 text-amber-200'
                          : 'border-slate-700 bg-[#0A101B] text-slate-300 hover:text-white'
                      }`}
                    >
                      v{v}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-semibold text-slate-300 block">
                  {board.ratingLabel}
                </label>
                <div className="flex items-center gap-1 pt-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      aria-label={`${star} stars`}
                      className="p-1 cursor-pointer transition-transform hover:scale-110"
                    >
                      <Star
                        className={`w-6 h-6 ${
                          star <= rating
                            ? 'fill-amber-400 text-amber-400'
                            : 'text-slate-600 hover:text-slate-400'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Safety Impression */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-300 block">
                {board.safetyLabel}
              </label>
              <div className="grid grid-cols-1 gap-2">
                {(
                  [
                    ['safe', board.safetyOptions.safe, 'emerald'],
                    ['minor_issue', board.safetyOptions.minor_issue, 'amber'],
                    ['danger_crash', board.safetyOptions.danger_crash, 'rose'],
                  ] as const
                ).map(([val, label, tone]) => {
                  const selected = safetyStatus === val;
                  const activeCls =
                    tone === 'emerald'
                      ? 'border-emerald-400/70 bg-emerald-950/30 text-emerald-200'
                      : tone === 'amber'
                      ? 'border-amber-400/70 bg-amber-950/30 text-amber-200'
                      : 'border-rose-400/70 bg-rose-950/30 text-rose-200';
                  return (
                    <button
                      key={val}
                      type="button"
                      onClick={() => setSafetyStatus(val)}
                      className={`text-left px-3.5 py-2.5 rounded-lg border text-xs font-semibold transition-colors cursor-pointer flex items-center gap-2 ${
                        selected
                          ? activeCls
                          : 'border-slate-800 bg-[#0A101B] text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {val === 'safe' && <CheckCircle2 className="w-4 h-4 shrink-0" />}
                      {val === 'minor_issue' && <AlertTriangle className="w-4 h-4 shrink-0" />}
                      {val === 'danger_crash' && <ShieldAlert className="w-4 h-4 shrink-0" />}
                      <span>{label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Favorite Filter & OS */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300 block">
                  {board.filterLabel}
                </label>
                <select
                  value={favoriteFilter}
                  onChange={(e) => setFavoriteFilter(e.target.value)}
                  className="w-full rounded-lg border border-slate-700 bg-[#080D17] px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-400"
                >
                  <option value="">{board.filterNone}</option>
                  {filterSelectOptions.map((name) => (
                    <option key={name} value={name}>
                      {name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300 block">
                  {board.platformLabel}
                </label>
                <select
                  value={platform}
                  onChange={(e) => setPlatform(e.target.value as PlatformChoice)}
                  className="w-full rounded-lg border border-slate-700 bg-[#080D17] px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-400"
                >
                  <option value="Windows">Windows</option>
                  <option value="macOS">macOS</option>
                  <option value="Linux">Linux</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>

            {/* Emoji-Friendly Comment Box */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-slate-300">
                  {board.commentLabel}
                </label>
                <span className="text-[11px] font-mono text-slate-500 tabular-nums">
                  {comment.length} / 1000
                </span>
              </div>
              <textarea
                rows={4}
                required
                maxLength={1000}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder={board.commentPlaceholder}
                className="w-full rounded-lg border border-slate-700 bg-[#080D17] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-blue-400 leading-relaxed"
              />
              <div className="space-y-1.5">
                <p className="text-[11px] text-slate-400">{board.emojiHint}</p>
                <div className="flex flex-wrap gap-1.5">
                  {QUICK_EMOJIS.map((em) => (
                    <button
                      key={em}
                      type="button"
                      onClick={() => setComment((prev) => `${prev}${em}`.slice(0, 1000))}
                      className="w-8 h-8 rounded-md border border-slate-800 bg-[#0A101B] hover:border-blue-400/60 hover:bg-slate-800 text-base flex items-center justify-center transition-colors cursor-pointer"
                    >
                      {em}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {feedbackNotice && (
              <div
                className={`rounded-lg border px-3.5 py-2.5 text-xs leading-relaxed ${
                  feedbackNotice.type === 'ok'
                    ? 'border-emerald-500/40 bg-emerald-950/25 text-emerald-200'
                    : 'border-rose-500/40 bg-rose-950/25 text-rose-200'
                }`}
              >
                {feedbackNotice.text}
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3 px-4 rounded-lg bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              {submitting ? board.submittingBtn : board.submitBtn}
            </button>
          </form>

          {/* Live Feed */}
          <div className="lg:col-span-7 space-y-5">
            {/* Filter Controls */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-[#0F1624] border border-slate-800">
                {(
                  [
                    ['ALL', board.filterAllVersions],
                    ['3.4A', 'v3.4A'],
                    ['3.4B', 'v3.4B'],
                    ['3.4C', 'v3.4C'],
                  ] as const
                ).map(([v, lbl]) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => setFilterVersion(v)}
                    className={`px-2.5 py-1.5 rounded-md text-xs font-mono font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                      filterVersion === v
                        ? 'bg-blue-600 text-white'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {lbl}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-1 p-1 rounded-lg bg-[#0F1624] border border-slate-800">
                {(
                  [
                    ['ALL', board.filterAllSafety],
                    ['safe', 'OK'],
                    ['minor_issue', 'BUG'],
                    ['danger_crash', 'ALERT'],
                  ] as const
                ).map(([st, lbl]) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setFilterSafety(st)}
                    className={`px-2.5 py-1.5 rounded-md text-xs font-mono font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                      filterSafety === st
                        ? 'bg-slate-700 text-white'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {lbl}
                  </button>
                ))}
              </div>
            </div>

            {loading ? (
              <div className="rounded-xl border border-slate-800 bg-[#0F1624] p-10 text-center text-sm text-slate-400">
                {board.loadingList}
              </div>
            ) : filteredReports.length === 0 ? (
              <div className="rounded-xl border border-slate-800 bg-[#0F1624] p-10 text-center text-sm text-slate-400">
                {board.emptyList}
              </div>
            ) : (
              <div className="space-y-4">
                {filteredReports.map((r) => {
                  const safetyBorder =
                    r.safetyStatus === 'safe'
                      ? 'border-emerald-500/30'
                      : r.safetyStatus === 'minor_issue'
                      ? 'border-amber-500/35'
                      : 'border-rose-500/45';
                  const safetyText =
                    r.safetyStatus === 'safe'
                      ? 'text-emerald-300'
                      : r.safetyStatus === 'minor_issue'
                      ? 'text-amber-300'
                      : 'text-rose-300';
                  const safetyLabel = board.safetyOptions[r.safetyStatus];

                  return (
                    <article
                      key={r.id}
                      className={`rounded-xl border ${safetyBorder} bg-[#0F1624] p-5 space-y-3`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs">
                          <span className="font-semibold text-white">
                            {r.isAnonymous ? board.anonymousBadge : r.authorName}
                          </span>
                          {r.authorUid && !r.isAnonymous && (
                            <span className="text-cyan-300 font-mono">· {board.verifiedBadge}</span>
                          )}
                          <span className="text-slate-500">·</span>
                          <span className="font-mono font-bold text-cyan-300">
                            {formatReviewVersion(r.version)}
                          </span>
                          <span className="text-slate-500">·</span>
                          <span className="font-mono text-slate-400">{r.platform}</span>
                          {r.favoriteFilter && (
                            <>
                              <span className="text-slate-500">·</span>
                              <span className="font-mono text-cyan-300">
                                Filter: {r.favoriteFilter}
                              </span>
                            </>
                          )}
                        </div>

                        <div className="flex items-center gap-3">
                          <div className="flex items-center gap-0.5" aria-label={`${r.rating} stars`}>
                            {[1, 2, 3, 4, 5].map((s) => (
                              <Star
                                key={s}
                                className={`w-3.5 h-3.5 ${
                                  s <= r.rating
                                    ? 'fill-amber-400 text-amber-400'
                                    : 'text-slate-700'
                                }`}
                              />
                            ))}
                          </div>
                          {canDeleteReport(r) && (
                            <button
                              type="button"
                              onClick={() => handleDelete(r.id)}
                              title={board.deleteBtn}
                              className="text-slate-500 hover:text-rose-400 transition-colors cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </div>

                      <div className={`text-xs font-semibold flex items-center gap-1.5 ${safetyText}`}>
                        {r.safetyStatus === 'safe' && <CheckCircle2 className="w-3.5 h-3.5" />}
                        {r.safetyStatus === 'minor_issue' && (
                          <AlertTriangle className="w-3.5 h-3.5" />
                        )}
                        {r.safetyStatus === 'danger_crash' && <ShieldAlert className="w-3.5 h-3.5" />}
                        <span>{safetyLabel}</span>
                        {r.createdAt && (
                          <span className="text-slate-500 font-normal ml-auto font-mono">
                            {formatTime(r.createdAt)}
                          </span>
                        )}
                      </div>

                      <p className="text-sm text-slate-200 leading-relaxed whitespace-pre-wrap break-words">
                        {r.comment}
                      </p>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
