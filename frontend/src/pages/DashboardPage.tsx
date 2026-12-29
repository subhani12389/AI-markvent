import React, { useMemo } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Calendar,
  CalendarPlus,
  FileSpreadsheet,
  MapPin,
  ShieldAlert,
  Sparkles,
  Users,
  Wallet,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { EmptyState, ErrorState, LoadingState } from '../components/ui/FeedbackStates';
import { GarlandTimeline } from '../components/ui/GarlandTimeline';
import { EventStatusBadge, PermissionStatusBadge } from '../components/ui/StatusBadge';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { useLang } from '../i18n/LangContext';
import { getMandalLabel } from '../lib/constants';
import { formatDate, formatINR } from '../lib/format';

export const DashboardPage: React.FC = () => {
  const { lang } = useLang();
  const { user } = useAuth();
  const { events, quotations, permissions, tickets, loading, error, refresh } = useData();

  const upcomingEvents = useMemo(
    () =>
      events
        .filter((e) => e.status !== 'completed' && e.status !== 'cancelled')
        .sort((a, b) => a.eventDate.localeCompare(b.eventDate)),
    [events]
  );

  const featuredEvent = useMemo(
    () =>
      upcomingEvents.find((e) => e.status === 'quotes_received') ||
      upcomingEvents.find((e) => e.status !== 'draft') ||
      upcomingEvents[0],
    [upcomingEvents]
  );

  const newQuotes = useMemo(
    () => quotations.filter((q) => q.status === 'pending' && q.eventId !== 'evt-past-anniversary'),
    [quotations]
  );

  const permissionAlerts = useMemo(
    () =>
      permissions.filter(
        (p) => p.status === 'clarification_needed' || p.status === 'rejected'
      ),
    [permissions]
  );

  const drafts = useMemo(() => events.filter((e) => e.status === 'draft'), [events]);

  const openTickets = useMemo(() => tickets.filter((tk) => tk.status !== 'resolved'), [tickets]);

  const pendingActionsCount =
    drafts.length +
    permissionAlerts.length +
    (events.some((e) => e.status === 'quotes_received') ? 1 : 0);

  if (loading) return <LoadingState />;
  if (error) return <ErrorState message={error} onRetry={refresh} />;

  const isTe = lang === 'te';

  return (
    <div className="space-y-8">
      <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-ink-subtle">
            {isTe ? 'స్వాగతం' : 'Welcome back'}
            {user?.fullName ? `, ${user.fullName.split(' ')[0]}` : ''}
          </p>
          <h1 className="font-heading text-2xl sm:text-3xl font-bold text-ink mt-0.5">
            {isTe ? 'ఈవెంట్ డ్యాష్‌బోర్డ్' : 'Customer Dashboard'}
          </h1>
          <p className="mt-1 text-sm sm:text-base text-ink-muted">
            {isTe
              ? 'రాబోయే ఈవెంట్లు, పెండింగ్ పనులు, కొత్త కొటేషన్లు మరియు అనుమతి హెచ్చరికలు ఒకే చోట.'
              : 'Your upcoming events, pending actions, new quotations, and permission alerts in one calm view.'}
          </p>
        </div>
        <Link
          to="/book"
          className="inline-flex items-center justify-center gap-2 rounded-md toran-btn-primary px-5 py-2.5 text-sm font-heading font-bold shrink-0"
        >
          <CalendarPlus className="w-4 h-4" aria-hidden="true" />
          <span>{isTe ? 'ఈవెంట్ బుక్ చేయండి' : 'Book an event'}</span>
        </Link>
      </header>
      <div className="toran-divider -mt-5 w-28" aria-hidden="true" />

      <section
        aria-label={isTe ? 'సారాంశం' : 'Summary overview'}
        className="grid grid-cols-2 lg:grid-cols-4 gap-4 border-y border-hairline py-4"
      >
        <Link to="/events" className="group block pr-3 border-r border-hairline/80">
          <p className="text-xs font-semibold uppercase tracking-wider text-ink-subtle">
            {isTe ? 'రాబోయే ఈవెంట్లు' : 'Upcoming events'}
          </p>
          <p className="font-heading text-2xl sm:text-3xl font-bold text-ink tabular-nums mt-1 group-hover:text-kumkum transition-colors">
            {upcomingEvents.length}
          </p>
        </Link>
        <Link to="/quotations" className="group block pr-3 lg:border-r lg:border-hairline/80">
          <p className="text-xs font-semibold uppercase tracking-wider text-ink-subtle">
            {isTe ? 'కొత్త కొటేషన్లు' : 'New quotations'}
          </p>
          <p className="font-heading text-2xl sm:text-3xl font-bold text-ink tabular-nums mt-1 group-hover:text-kumkum transition-colors">
            {newQuotes.length}
          </p>
        </Link>
        <Link to="/permissions" className="group block pr-3 border-r border-hairline/80">
          <p className="text-xs font-semibold uppercase tracking-wider text-ink-subtle">
            {isTe ? 'అనుమతి హెచ్చరికలు' : 'Permission alerts'}
          </p>
          <p
            className={`font-heading text-2xl sm:text-3xl font-bold tabular-nums mt-1 ${
              permissionAlerts.length > 0 ? 'text-kumkum' : 'text-mango'
            }`}
          >
            {permissionAlerts.length}
          </p>
        </Link>
        <Link to="/support" className="group block">
          <p className="text-xs font-semibold uppercase tracking-wider text-ink-subtle">
            {isTe ? 'పెండింగ్ పనులు' : 'Pending actions'}
          </p>
          <p className="font-heading text-2xl sm:text-3xl font-bold text-ink tabular-nums mt-1 group-hover:text-kumkum transition-colors">
            {pendingActionsCount}
          </p>
        </Link>
      </section>

      {!featuredEvent ? (
        <EmptyState
          title={isTe ? 'ఇంకా రాబోయే ఈవెంట్లు లేవు' : 'No upcoming events yet'}
          body={
            isTe
              ? 'మీ మొదటి ఈవెంట్ అవసరాలను నమోదు చేసి ఎన్టీఆర్ జిల్లా వెండర్ల నుండి కొటేషన్లు పొందండి.'
              : 'Enter your event requirements once to receive comparable quotations from NTR District vendors.'
          }
          action={
            <Link
              to="/book"
              className="inline-flex items-center gap-2 rounded-md toran-btn-primary px-5 py-2.5 text-sm font-heading font-bold"
            >
              <CalendarPlus className="w-4 h-4" aria-hidden="true" />
              <span>{isTe ? 'ఈవెంట్ బుక్ చేయండి' : 'Book an event'}</span>
            </Link>
          }
        />
      ) : (
        <section className="toran-garland-wash rounded-xl border-y border-marigold/35 px-4 sm:px-6 pt-5 pb-2">
          <div className="flex flex-wrap items-start justify-between gap-3 pb-3 border-b border-ink/10">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 rounded-full bg-canvas/85 px-2 py-0.5 text-[11px] font-bold text-ink">
                  <Sparkles className="w-3 h-3 text-marigold" aria-hidden="true" />
                  {isTe ? 'ప్రధాన ఈవెంట్' : 'Featured upcoming event'}
                </span>
                <EventStatusBadge status={featuredEvent.status} />
              </div>
              <h2 className="font-heading text-xl sm:text-2xl font-bold text-ink mt-1.5">
                {featuredEvent.title}
              </h2>
              <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs sm:text-sm text-ink-muted">
                <span className="inline-flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-kumkum" aria-hidden="true" />
                  {formatDate(featuredEvent.eventDate, lang)}
                </span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-kumkum" aria-hidden="true" />
                  {getMandalLabel(featuredEvent.mandal, lang)}
                </span>
                <span className="inline-flex items-center gap-1 tabular-nums">
                  <Users className="w-3.5 h-3.5 text-kumkum" aria-hidden="true" />
                  {featuredEvent.guestCount}
                </span>
              </div>
            </div>
            <Link
              to={`/events?event=${encodeURIComponent(featuredEvent.id)}`}
              className="inline-flex items-center gap-1.5 text-sm font-heading font-bold text-kumkum hover:underline"
            >
              <span>{isTe ? 'వివరాలు చూడండి' : 'View details'}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <GarlandTimeline status={featuredEvent.status} />
        </section>
      )}

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        <section className="lg:col-span-6 space-y-6">
          <div>
            <div className="flex items-center justify-between gap-2 mb-3">
              <h2 className="font-heading text-lg font-semibold text-ink flex items-center gap-2">
                <ShieldAlert className="w-5 h-5 text-kumkum" aria-hidden="true" />
                <span>{isTe ? 'అనుమతి హెచ్చరికలు' : 'Permission alerts'}</span>
              </h2>
              <Link to="/permissions" className="text-xs font-semibold text-mango hover:underline">
                {isTe ? 'అన్నీ చూడండి' : 'Track all'} →
              </Link>
            </div>
            {permissionAlerts.length === 0 ? (
              <p className="text-sm text-ink-muted border-y border-hairline py-4">
                {isTe
                  ? 'ప్రస్తుతం పెండింగ్ అనుమతి వివరణలు లేవు.'
                  : 'No permission clarifications needed right now.'}
              </p>
            ) : (
              <ul className="divide-y divide-hairline border-y border-hairline">
                {permissionAlerts.map((perm) => (
                  <li key={perm.id} className="py-3.5 space-y-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="font-heading text-sm font-semibold text-ink">
                        {isTe ? perm.departmentPlaceholderTe : perm.departmentPlaceholderEn}
                      </p>
                      <PermissionStatusBadge status={perm.status} />
                    </div>
                    {perm.clarificationRequest && (
                      <p className="text-xs text-ink-muted leading-relaxed">
                        {perm.clarificationRequest}
                      </p>
                    )}
                    <Link
                      to="/permissions"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-kumkum hover:underline"
                    >
                      <span>{isTe ? 'స్పందించి మళ్లీ సమర్పించండి' : 'Respond & resubmit'}</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div>
            <h2 className="font-heading text-lg font-semibold text-ink mb-3">
              {isTe ? 'పెండింగ్ పనులు' : 'Pending actions'}
            </h2>
            <ul className="divide-y divide-hairline border-y border-hairline text-sm">
              {newQuotes.length > 0 && (
                <li className="py-3 flex items-center justify-between gap-3">
                  <div className="flex items-start gap-2.5">
                    <FileSpreadsheet className="w-4 h-4 text-marigold-deep shrink-0 mt-0.5" aria-hidden="true" />
                    <span className="text-ink">
                      {isTe
                        ? `${newQuotes.length} వెండర్ కొటేషన్లను పోల్చి నిర్ణయం తీసుకోండి.`
                        : `Compare ${newQuotes.length} pending vendor quotation(s).`}
                    </span>
                  </div>
                  <Link
                    to="/quotations"
                    className="text-xs font-bold text-kumkum hover:underline shrink-0"
                  >
                    {isTe ? 'పోల్చండి' : 'Compare'} →
                  </Link>
                </li>
              )}
              {drafts.map((d) => (
                <li key={d.id} className="py-3 flex items-center justify-between gap-3">
                  <div className="flex items-start gap-2.5">
                    <AlertTriangle className="w-4 h-4 text-ink shrink-0 mt-0.5" aria-hidden="true" />
                    <span className="text-ink">
                      {isTe
                        ? `డ్రాఫ్ట్ పూర్తి చేయండి: "${d.title}"`
                        : `Finish & submit draft: "${d.title}"`}
                    </span>
                  </div>
                  <Link
                    to={`/book?edit=${encodeURIComponent(d.id)}`}
                    className="text-xs font-bold text-mango hover:underline shrink-0"
                  >
                    {isTe ? 'సవరించు' : 'Edit'} →
                  </Link>
                </li>
              ))}
              {openTickets.length > 0 && (
                <li className="py-3 flex items-center justify-between gap-3">
                  <span className="text-ink-muted">
                    {isTe
                      ? `${openTickets.length} సహాయ అభ్యర్థన పరిశీలనలో ఉంది.`
                      : `${openTickets.length} support request(s) currently open.`}
                  </span>
                  <Link to="/support" className="text-xs font-bold text-mango hover:underline shrink-0">
                    {isTe ? 'చూడండి' : 'View'} →
                  </Link>
                </li>
              )}
              {newQuotes.length === 0 && drafts.length === 0 && openTickets.length === 0 && (
                <li className="py-4 text-ink-muted">
                  {isTe ? 'పెండింగ్ పనులు ఏవీ లేవు.' : 'Everything is up to date.'}
                </li>
              )}
            </ul>
          </div>
        </section>

        <section className="lg:col-span-6">
          <div className="flex items-center justify-between gap-2 mb-3">
            <h2 className="font-heading text-lg font-semibold text-ink">
              {isTe ? 'రాబోయే అన్ని ఈవెంట్లు' : 'All upcoming events'}
            </h2>
            <Link to="/budget" className="inline-flex items-center gap-1 text-xs font-semibold text-mango hover:underline">
              <Wallet className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{isTe ? 'బడ్జెట్ పోలిక' : 'Budget view'}</span>
            </Link>
          </div>
          <ul className="divide-y divide-hairline border-y border-hairline">
            {upcomingEvents.map((ev) => {
              const qCount = quotations.filter((q) => q.eventId === ev.id).length;
              return (
                <li key={ev.id} className="py-4">
                  <Link
                    to={`/events?event=${encodeURIComponent(ev.id)}`}
                    className="flex items-start justify-between gap-3 group"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="font-heading text-base font-semibold text-ink group-hover:text-kumkum transition-colors">
                          {ev.title}
                        </p>
                        <EventStatusBadge status={ev.status} />
                      </div>
                      <p className="mt-1 text-xs text-ink-muted">
                        {formatDate(ev.eventDate, lang)} · {getMandalLabel(ev.mandal, lang)} ·{' '}
                        {ev.guestCount} {isTe ? 'అతిథులు' : 'guests'}
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="font-heading text-sm font-bold text-ink tabular-nums">
                        {formatINR(ev.totalPlannedBudget)}
                      </p>
                      <p className="text-[11px] text-mango font-medium">
                        {qCount > 0
                          ? isTe
                            ? `${qCount} కొటేషన్లు`
                            : `${qCount} quote(s)`
                          : isTe
                            ? 'కొటేషన్లు లేవు'
                            : 'No quotes yet'}
                      </p>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
          <p className="mt-4 text-xs text-ink-subtle leading-relaxed">
            {isTe
              ? 'గమనిక: అనుమతుల విభాగంలోని వివరాలు సూచనాత్మక నమూనా (placeholder) మాత్రమే. తుది ఆమోదం సంబంధిత అధికారులదే.'
              : 'Note: Permission items shown in the portal are placeholders. Approval is given only by the competent authority.'}
          </p>
        </section>
      </div>
    </div>
  );
};
