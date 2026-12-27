import { useMemo, useState } from 'react';
import { Eye, LockKeyhole, ShieldAlert, ShieldCheck, UserCheck } from 'lucide-react';
import type { AuditAction, AuditEvent, PopupConfig } from './types';
import { PageHeader } from './PageParts';
import { counsellors, monthlyAdmissions } from './mockData';
import { flaggedEvents, revealedToday, viewsToday } from './stats';
import { BarChartMini, MetricPopup } from './Popup';

type AuditFilter = { person: string; range: 'All' | 'Today' | '7 days'; action: AuditAction | 'All' };

export function AuditPage({ session, audit, onOpenList }: {
  session: { name: string; role: AuditEvent['role'] };
  audit: AuditEvent[];
  onOpenList: (config: PopupConfig) => void;
}) {
  const [filter, setFilter] = useState<AuditFilter>({ person: 'All', range: 'All', action: 'All' });
  const isCounsellor = session.role === 'Counsellor';
  const scoped = isCounsellor ? audit.filter((event) => event.user === session.name) : audit;

  const startOfToday = useMemo(() => { const date = new Date(); date.setHours(0, 0, 0, 0); return date.getTime(); }, []);
  const startOfYesterday = startOfToday - 24 * 60 * 60 * 1000;

  const reveals = revealedToday(scoped);
  const revealsYesterday = scoped.filter((event) => event.action === 'Revealed' && event.createdAt >= startOfYesterday && event.createdAt < startOfToday).length;
  const flaggedToday = flaggedEvents(scoped).filter((event) => event.createdAt >= startOfToday);
  const latestFlag = flaggedToday[flaggedToday.length - 1];

  const perCounsellor = counsellors.map((name) => {
    const mine = scoped.filter((event) => event.user === name && event.createdAt >= startOfToday);
    return {
      name,
      opened: mine.filter((event) => event.action === 'Viewed' && event.target.startsWith('Lead')).length,
      assigned: mine.filter((event) => event.action === 'Allocated').length,
      moved: mine.filter((event) => event.action === 'Moved').length,
    };
  });
  const busiest = [...perCounsellor].sort((a, b) => (b.opened + b.assigned + b.moved) - (a.opened + a.assigned + a.moved))[0];

  const visible = scoped
    .filter((event) => filter.action === 'All' || event.action === filter.action)
    .filter((event) => filter.person === 'All' || event.user === filter.person)
    .filter((event) => filter.range === 'All' || (filter.range === 'Today' ? event.createdAt >= startOfToday : event.createdAt >= Date.now() - 7 * 24 * 60 * 60 * 1000))
    .sort((a, b) => b.createdAt - a.createdAt);

  const statusOk = flaggedToday.length === 0;

  if (isCounsellor) {
    return <>
      <PageHeader eyebrow="Governance" title="Audit log" description="Your own views and contact reveals only." actions={<div className="audit-status"><span className="pulse-dot" /> Recording all activity</div>} />
      <div className="panel audit-panel">
        <div className="audit-toolbar">
          <div>
            <h2>Activity history</h2>
            <p>Only your own record opens and reveals appear here, newest first.</p>
          </div>
          <div className="audit-filters">
            <select value={filter.range} onChange={(event) => setFilter({ ...filter, range: event.target.value as AuditFilter['range'] })}>
              <option value="All">All dates</option>
              <option value="Today">Today</option>
              <option value="7 days">Last 7 days</option>
            </select>
            <select value={filter.action} onChange={(event) => setFilter({ ...filter, action: event.target.value as AuditFilter['action'] })}>
              <option value="All">All events</option>
              <option value="Viewed">Views</option>
              <option value="Revealed">Reveals</option>
            </select>
          </div>
        </div>
        <div className="audit-table">
          <div className="audit-table-head"><span>Event</span><span>Student</span><span>Time</span></div>
          {visible.map((event) => <div className={`audit-row ${event.flagged ? 'flagged-row' : ''}`} key={event.id}>
            <span>
              {event.flagged && <ShieldAlert size={13} className="flag-mark" />}
              <span className={`audit-action-icon ${event.action.toLowerCase()}`}><ActionIcon action={event.action} /></span>
              <span className="audit-event-copy">
                <strong>{event.action}</strong>
                <small>{event.detail}</small>
                {event.before && event.after && <small className="change-note">{event.before} → {event.after}</small>}
              </span>
            </span>
            <span className="audit-target">{event.target}</span>
            <span className="audit-time">{event.timestamp}</span>
          </div>)}
        </div>
      </div>
      <div className="privacy-strip"><LockKeyhole size={17} /><span><strong>Audit integrity.</strong> Reveals always show their reason, and history is retained for one year.</span></div>
    </>;
  }

  return <>
    <PageHeader eyebrow="Governance" title="Audit log" description="Every view, reveal and allocation across the workspace." actions={<div className="audit-status"><span className="pulse-dot" /> Recording all activity</div>} />

    <div className="metric-grid audit-metrics">
      <button className="metric-card" onClick={() => onOpenList({
        title: 'Items needing review',
        description: 'Flagged events from the last 24 hours',
        breakdowns: [{ heading: 'Flagged events', rows: flaggedToday.map((event) => ({ label: `${event.user} · ${event.action}`, value: event.flaggedReason ?? 'Review', tone: 'bad' as const })) }],
      })}>
        <div className="metric-card-top"><span>Today's status</span><span className={`metric-icon ${statusOk ? 'good' : 'down'}`}><ShieldCheck size={16} /></span></div>
        <strong className={statusOk ? 'success-text' : 'warning-text'}>{statusOk ? 'All normal' : `${flaggedToday.length} need review`}</strong>
        <small>{statusOk ? 'No flagged events in the last 24 hours' : latestFlag?.flaggedReason ?? 'Flagged events need review'}</small>
      </button>

      <button className="metric-card" onClick={() => onOpenList({
        title: 'Sensitive data opened today',
        description: 'Phone numbers revealed, with reasons',
        chart: { kind: 'bar', labels: ['7d', '6d', '5d', '4d', '3d', '2d', 'Yesterday', 'Today'], values: [...monthlyAdmissions.revealsPerDay.slice(-7), reveals.length], color: '#bf6d4d' },
        chartNote: 'Reveals per day over the last week.',
        breakdowns: [{ heading: "Today's reveals", rows: reveals.map((event) => ({ label: `${event.user} · ${event.target}`, value: event.detail.replace('Reason: ', ''), tone: 'bad' as const })) }],
      })}>
        <div className="metric-card-top"><span>Sensitive data opened</span><span className={`metric-icon ${reveals.length > revealsYesterday ? 'down' : 'good'}`}><Eye size={16} /></span></div>
        <strong>{reveals.length}</strong>
        <small className={reveals.length > revealsYesterday ? 'warning-text' : 'success-text'}>{reveals.length > revealsYesterday ? 'Up' : reveals.length < revealsYesterday ? 'Down' : 'Flat'} vs yesterday ({revealsYesterday})</small>
      </button>

      <button className="metric-card" onClick={() => onOpenList({
        title: 'Counsellor activity today',
        description: 'Leads opened, assigned and stage changes per counsellor',
        breakdowns: [{ heading: 'Per counsellor', rows: perCounsellor.map((row) => ({ label: row.name, value: `${row.opened} opened · ${row.assigned} assigned · ${row.moved} moved` })) }],
      })}>
        <div className="metric-card-top"><span>Counsellor activity</span><span className="metric-icon"><UserCheck size={16} /></span></div>
        <strong>{busiest?.name ?? '—'}</strong>
        <small>{busiest ? `${busiest.opened + busiest.assigned + busiest.moved} events today` : 'No activity yet today'}</small>
      </button>

      <button className="metric-card" onClick={() => onOpenList({
        title: 'Suspicious activity',
        description: 'Night logins, bulk reveals and unusual access',
        breakdowns: [{ heading: 'All flagged events', rows: flaggedEvents(scoped).map((event) => ({ label: `${event.user} · ${event.timestamp}`, value: event.flaggedReason ?? 'Review', tone: 'bad' as const })) }],
      })}>
        <div className="metric-card-top"><span>Suspicious activity</span><span className={`metric-icon ${flaggedToday.length ? 'down' : 'good'}`}><ShieldAlert size={16} /></span></div>
        <strong className={flaggedToday.length ? 'warning-text' : 'success-text'}>{flaggedToday.length}</strong>
        <small>{latestFlag ? `${latestFlag.user} · ${latestFlag.flaggedReason}` : 'Nothing flagged in the last 24 hours'}</small>
      </button>
    </div>

    <div className="panel audit-panel">
      <div className="audit-toolbar">
        <div>
          <h2>Activity history</h2>
          <p>Changes show before and after values.</p>
        </div>
        <div className="audit-filters">
          <select value={filter.person} onChange={(event) => setFilter({ ...filter, person: event.target.value })}>
            <option value="All">All counsellors</option>
            {counsellors.map((person) => <option key={person}>{person}</option>)}
          </select>
          <select value={filter.range} onChange={(event) => setFilter({ ...filter, range: event.target.value as AuditFilter['range'] })}>
            <option value="All">All dates</option>
            <option value="Today">Today</option>
            <option value="7 days">Last 7 days</option>
          </select>
          <select value={filter.action} onChange={(event) => setFilter({ ...filter, action: event.target.value as AuditFilter['action'] })}>
            <option value="All">All events</option>
            <option value="Viewed">Views</option>
            <option value="Revealed">Reveals</option>
            <option value="Allocated">Allocations</option>
            <option value="Moved">Stage moves</option>
          </select>
        </div>
      </div>
      <div className="audit-table">
        <div className="audit-table-head"><span>Event</span><span>Target</span><span>Performed by</span><span>Time</span></div>
        {visible.map((event) => <div className={`audit-row ${event.flagged ? 'flagged-row' : ''}`} key={event.id}>
          <span>
            {event.flagged && <ShieldAlert size={13} className="flag-mark" />}
            <span className={`audit-action-icon ${event.action.toLowerCase().replace(' ', '')}`}><ActionIcon action={event.action} /></span>
            <span className="audit-event-copy">
              <strong>{event.action}{event.sensitive ? ' · sensitive' : ''}</strong>
              <small>{event.detail}</small>
              {event.before && event.after && <small className="change-note">{event.before} → {event.after}</small>}
            </span>
          </span>
          <span className="audit-target">{event.target}</span>
          <span className="audit-user"><span className="mini-avatar">{event.user.split(' ').map((part) => part[0]).join('')}</span>{event.user}</span>
          <span className="audit-time">{event.timestamp}</span>
        </div>)}
      </div>
    </div>

    <div className="privacy-strip"><LockKeyhole size={17} /><span><strong>Audit integrity.</strong> Logs are ordered by event time, reveals always show their reason, and history is retained for one year.</span></div>
  </>;
}

function ActionIcon({ action }: { action: AuditAction }) {
  if (action === 'Revealed') return <Eye size={15} />;
  if (action === 'Allocated') return <UserCheck size={15} />;
  return <ShieldCheck size={15} />;
}
